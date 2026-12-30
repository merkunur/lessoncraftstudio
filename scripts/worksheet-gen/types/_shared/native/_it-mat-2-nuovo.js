/**
 * _it-mat-2-nuovo.js: the three new types of batch it-mat-2 (Daily Teaching System, 2026-12-30), Italian classe seconda only:
 * G2-214 with which rule were the things sorted · G2-215 estimate and measure with the own body · G2-280 the abacus with three rods.
 */
'use strict';
const P2 = require('./_it-mat-2-parti.js');
const { K, INK, th, mid, voce, conta, siNo, tavola } = P2;
const { T, W, part, lab, card, cols, col, row, text, fact, box, eq, choice, lines, svg, tx, note, page, pic, src, seat, SK } = K;
const S = require('./_it-mat-2-nuovo.dati.js');
const PAGES = {}, V0 = () => page().v - 1, AB = (i) => String.fromCharCode(65 + i);

/* ------------------------------------------------------------------ G2-280 */
const cdu = (n) => [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10], cont = (n) => { const [h, d, u] = cdu(n); return `${h} h, ${d} da, ${u} u`; };
const abaco = (n, o = {}) => { const r = 8.6, H = 9 * 2 * r + 12, w = 194, X = [40, 97, 154], b = cdu(n); return svg(w, H + 48, X.map((x, i) => `<path d="M${x} ${H + 4} V8" stroke="#8A7B66" stroke-width="5" stroke-linecap="round"/>` + Array.from({ length: b[i] }, (_, k) => `<ellipse cx="${x}" cy="${(H + 4 - r - k * 2 * r).toFixed(1)}" rx="15" ry="${r - 0.6}" fill="#7FA8C9" stroke="${INK}" stroke-width="1.8"/>`).join('')).join('') + `<rect x="8" y="${H + 4}" width="${w - 16}" height="13" rx="4" fill="#C98D52" stroke="${INK}" stroke-width="2"/>` + ['h', 'da', 'u'].map((s, i) => tx(X[i], H + 40, s, 20)).join(''), { attr: ` data-im-abaco="${b.join()}"`, ...(o.px ? { px: o.px } : {}) }); };
const cifre = (n, px, f) => { const k = px / 194; return `<div${fact(f)} style="display:flex;justify-content:center;gap:${Math.round(57 * k - 44)}px">${cdu(n).map((c) => box(String(c), { w: 44, h: 46 })).join('')}</div>`; };
const L1 = [[[124, 106, 230], [205, 150]], [[142, 203, 180], [107, 210]], [[231, 109, 160], [206, 130]], [[115, 204, 240], [102, 250]], [[213, 101, 170], [209, 140]]];
const sbagli = (n) => { const [h, d, u] = cdu(n); return u ? [h * 100 + u * 10, h * 10 + u] : [h * 100 + d, h * 10 + d]; };
const L2 = [[[135, 208, 180, 119], [105, 150, 115, 151]], [[142, 206, 170, 116], [108, 180, 118, 181]], [[126, 203, 190, 117], [103, 130, 113, 131]], [[153, 207, 170, 114], [106, 160, 116, 161]], [[164, 209, 170, 112], [104, 140, 114, 141]]];
const L3 = [[[109, 1], [199, 1], [195, 10]], [[129, 1], [199, 1], [196, 10]], [[139, 1], [299, 1], [193, 10]], [[159, 1], [199, 1], [191, 10]], [[189, 1], [299, 1], [198, 10]]];
const PAL = [[3, 1], [4, 2], [3, 2], [4, 1], [2, 1]], NUMP = { 2: 'due', 3: 'tre', 4: 'quattro' }, ZERO = [105, 205, 107, 203, 104];
PAGES['G2-280'] = {
  mode: 'abaco3', title: 'L’abaco con tre aste: centinaia, decine, unità',
  how: {
    1: 'Guardiamo l’abaco della classe: a destra le unità (u), al centro le decine (da), a sinistra le centinaia (h). Il bambino conta le palline di ogni asta e scrive la cifra sotto. Se l’asta è vuota, scrive 0.',
    2: 'Il bambino disegna prima le centinaia, poi le decine, poi le unità. Poi legge ad alta voce il numero in parola e lo scrive in cifre.',
    3: 'Dieci palline su un’asta non ci stanno: si tolgono e ne mettiamo una sull’asta a sinistra. Il bambino cancella le palline con una X e disegna quella nuova.',
  },
  need: 'L’abaco della classe, se c’è.',
  know: { 1: 'Lo zero tiene il posto: 106 ha 0 decine, 160 ha 0 unità.', 2: 'In parola si scrive tutto attaccato: centocinquanta. Davanti a otto e ottanta la o può cadere: centotto e centootto sono giusti tutti e due.', 3: 'Nel 199 il cambio si fa due volte: prima le unità, poi le decine.' },
  talk: { 1: 'Che cosa succede se scambi le palline di due aste?', 2: 'In «centocinque» lo zero non si sente: come fai a sapere dove scriverlo?', 3: 'Perché da 199 si passa a un numero con due zeri?' },
  fn(lv) {
    if (lv === 1) { const [R, Q] = th(L1); return { html: [
      part('Conta le palline di ogni asta. Scrivi le cifre.', () => cols(R.map((n, i) => { const l = lab(i); note(`${n} (${cont(n)})`); return card(`<div style="display:flex;flex-direction:column;gap:7px;width:100%;align-items:center"><div style="display:flex;width:100%">${l}${mid(abaco(n, { px: 176 }), 'flex:1;margin-left:-22px')}</div>${cifre(n, 176, { t: 'abaco3', n })}</div>`, { h: 296 }); }), 3)),
      part('Quale numero mostra l’abaco? Cerchia.', () => cols(Q.map((n, i) => { const l = lab(i); return card(`${l}${abaco(n, { px: 176 })}${choice(seat(String(n), sbagli(n).map(String), [1, 0, 2, 0, 1, 2][(V0() + i) % 6]), String(n), { stack: 1, minW: 70, fs: 20, fact: { t: 'abaco3q', n } })}`, { h: 252 }); }), 2))] }; }
    if (lv === 2) { const [D, P] = th(L2); return { html: [
      part('Disegna le palline sulle aste.', () => cols(D.map((n, i) => { const l = lab(i); note(`${n}: ${cont(n)}`); return card(`<div data-im-write="1"${fact({ t: 'drawab3', n })} style="display:flex;flex-direction:column;gap:7px;width:100%;align-items:center"><div style="display:flex;width:100%;align-items:center;gap:8px">${l}${text(String(n), { fs: 27 })}</div>${abaco(0, { px: 148 })}</div>`, { h: 250, st: 'padding:7px 4px' }); }), 4)),
      part('Leggi la parola. Scrivi il numero in cifre.', () => cols(P.map((n, i) => voce(i, () => { const w = S.PAROLE[n]; note(String(n)); return `<div style="flex:1 1 auto">${text(w, { fs: 20 })}</div>${box(String(n), { w: 76, h: 44, fact: { t: 'parola', w } })}`; }, { h: 82 })), 2)),
      part('Quante palline hai disegnato in tutto?', () => cols(D.slice(0, 2).map((n, i) => voce(i, () => `<div style="flex:1 1 auto">${text(`per il ${n}`)}</div>${conta(cdu(n).reduce((a, b) => a + b, 0), 'palline', { fact: { t: 'palline', n } })}`, { h: 66 })), 2))] }; }
    const [n, h] = th(PAL), N = Array.from({ length: n - h + 1 }, (_, i) => h * 100 + (n - h - i) * 10 + i), z = th(ZERO), slots = Math.min(5, N.length + 1);
    return { html: [
      part('Aggiungi le palline e cambia sull’abaco. Poi scrivi il numero.', () => cols(th(L3).map(([a, k], i) => { const l = lab(i); note(`${a} + ${k} = ${a + k} (${cont(a + k)})`); return card(`<div data-im-write="1"${fact({ t: 'cambio3', a, k })} style="display:flex;flex-direction:column;gap:9px;width:100%;align-items:center"><div style="display:flex;width:100%">${l}${mid(abaco(a, { px: 168 }), 'flex:1;margin-left:-22px')}</div>${eq(`${a} + ${k} = [${a + k}]`, { nokey: 1, fs: 21, w: 58, h: 42 })}</div>`, { h: 278 }); }), 3)),
      part(`Hai ${NUMP[n]} palline. ${h === 1 ? 'Solo una è' : 'Solo due sono'} sull’asta h. Quali numeri puoi fare?`, () => { note(`${N.join(', ')}: ${N.length} numeri`); return [`<div data-im-write="1"${fact({ t: 'combi3', n, h, N })} style="display:flex;justify-content:space-around;width:${W}px">${Array.from({ length: slots }, () => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${abaco(0, { px: 116 })}${box(null, { w: 74, h: 42 })}</div>`).join('')}</div>`, row([text('Disegna e scrivi. Forse avanza un abaco. I numeri sono'), box(String(N.length), { w: 48, h: 38 })], 8)]; }),
      part(`Perché nel numero ${z} scriviamo lo zero?`, () => lines(1, '', `le decine sono 0: senza lo zero sarebbe ${Math.floor(z / 100) * 10 + z % 10}`, W, 40))] };
  },
};

/* ------------------------------------------------------------------ G2-214 */
/** two groups A and B; the rule is one of three pairs of labels */
const coppia = ([a, b]) => `A: ${a}\nB: ${b}`;
const gruppo = (l, inner, o = {}) => `<div data-im-box style="box-sizing:border-box;width:${o.w || 196}px;height:${o.h || 118}px;border:2.4px solid ${T.teal};border-radius:12px;background:#FFFFFF;position:relative;display:flex;flex-wrap:wrap;align-items:center;align-content:center;justify-content:center;gap:${o.gap || '6px 18px'};padding:${l ? '6px 10px 6px 28px' : '6px 10px'}">${l ? `<span style="position:absolute;left:9px;top:4px;font-weight:800;font-size:18px;line-height:24px;color:${T.teal}">${l}</span>` : ''}${inner}</div>`;
const numeri = (L, fs = 22) => { page().printed.push(...L.map(String)); return L.map((n) => `<span style="font-weight:700;font-size:${fs}px;line-height:${fs + 6}px;width:${Math.round(fs * 2)}px;text-align:center">${n}</span>`).join(''); };
/** the figures: [kind, big, filled] */
const PF = { tri: 'M50 12 L90 84 H10 Z', trir: 'M14 14 V84 H88 Z', quad: 'M16 16 H84 V84 H16 Z', rect: 'M6 28 H94 V74 H6 Z', rombo: 'M50 6 L88 50 L50 94 L12 50 Z', trap: 'M28 24 H72 L94 78 H6 Z', cerchio: 'M50 10 A40 40 0 1 1 49.9 10 Z', mezzo: 'M8 70 A42 42 0 0 1 92 70 Z', goccia: 'M50 6 C70 36 86 48 86 64 A36 32 0 0 1 14 64 C14 48 30 36 50 6 Z', penta: 'M50 8 L92 40 L76 90 H24 L8 40 Z' };
const figure = (L) => L.map(([k, g, f]) => { const s = g ? 48 : 25; return `<div style="width:58px;height:50px;display:flex;align-items:center;justify-content:center;line-height:0">${svg(100, 100, `<path d="${PF[k]}" fill="${f ? '#F2C14E' : '#FFFFFF'}" stroke="${INK}" stroke-width="${g ? 5 : 9}" stroke-linejoin="round"/>`, { px: s })}</div>`; }).join('');
PAGES['G2-214'] = {
  mode: 'criterio', title: 'Con quale regola? Scopro il criterio, classe seconda',
  how: {
    1: 'Qualcuno ha diviso le cose in due gruppi, A e B. Il bambino guarda tutto il gruppo A e cerca che cosa hanno in comune. Poi controlla: la regola va bene anche per il gruppo B?',
    2: 'Il bambino scrive l’etichetta con le sue parole. Chiedetegli di controllare la regola su tutti gli elementi, uno per uno.',
    3: 'Gli stessi numeri si possono dividere in tanti modi. Il bambino trova due regole, poi ne inventa una sua.',
  },
  know: { 1: 'La regola deve valere per tutti: basta un elemento che non va bene e la regola è sbagliata.', 2: 'Se la regola del bambino è diversa ma vale per tutti gli elementi, è giusta.', 3: 'Esempi di regole: pari o dispari, una o due cifre, minori o maggiori di un numero, della tabellina del 5 o no.' },
  talk: { 1: 'Quale elemento ti ha fatto capire che la regola era sbagliata?', 2: 'Hai trovato un’altra regola che va bene?', 3: 'Chi indovina la regola che hai inventato tu?' },
  fn(lv) {
    if (lv === 1) { const X = S.G1[V0() % 5]; return { html: [part('Guarda i gruppi A e B. Quale regola va bene? Cerchia.', () => col(X.map(([k, A, B, r, w], i) => { const l = lab(i), inner = (L) => (k === 'n' ? numeri(L) : k === 'f' ? figure(L) : L.map((p) => pic(p, 58)).join('')), o = { h: 154, w: 200, gap: k === 'n' ? '12px 26px' : k === 'f' ? '10px 16px' : '6px 18px' };
      return card(row([l, gruppo('A', inner(A), o), gruppo('B', inner(B), o), choice(seat(coppia(r), w.map(coppia), [1, 2, 0, 0, 1, 2, 2, 0, 1][(V0() * 2 + i) % 9]), coppia(r), { stack: 1, fs: 15, key: r.join(' / '), fact: { t: 'regola', k, A, B } }).replace(/class="im-p"/g, 'class="im-p" lang="it"').replace(/style="font-size:15px;line-height:20px/g, 'style="white-space:pre-line;text-align:left;justify-content:flex-start;border-radius:11px;padding:4px 9px;width:188px;box-sizing:border-box;font-size:15px;line-height:19px')], 8), { h: 190, st: 'padding:6px 7px' }); }), 11))] }; }
    if (lv === 2) { const { G, O, E } = S.G2[V0() % 5]; return { html: [
      part('Che cosa hanno in comune? Scrivi l’etichetta.', () => cols(G.map(([L, k], i) => { const l = lab(i), num = typeof L[0] === 'number'; note(k); return card(`<div style="display:flex;flex-direction:column;gap:7px;width:100%"><div style="display:flex">${l}<div${fact({ t: 'gruppo', L })} style="flex:1;display:flex;flex-wrap:wrap;justify-content:center;gap:4px 20px">${num ? numeri(L, 23) : L.map((x) => text(x, { fs: 19 })).join('')}</div></div>${row([text('Etichetta:', { fs: 17 }), `<div data-im-write="1" style="width:206px;border-bottom:2px solid ${T.inkSoft};height:36px"></div>`], 6)}</div>`, { h: 134 }); }), 2)),
      part('Con quale regola sono in ordine?', () => [card(`<div${fact({ t: 'ordine2', O: O[0] })} style="display:flex;justify-content:center;align-items:center;gap:12px;width:100%">${O[0].map((x) => text(x, { fs: 20 })).join(text('→', { fs: 20 }))}</div>`, { h: 62 }), lines(1, 'Dal', O[1], W, 40)]),
      part(`Sull’etichetta c’è scritto «${E[0]}». Quale numero è nel gruppo sbagliato?`, () => row([choice(E[1].map(String), String(E[2]), { minW: 66, gap: 18, fs: 21, fact: { t: 'intruso', r: E[0], L: E[1] } })], 0, 'padding-left:36px')),
      part('Scrivi un altro numero che va bene nel gruppo.', () => { note(`libero: ogni numero che va bene per l’etichetta «${E[0]}»`); return row([box(null, { w: 84, h: 44 })], 0, 'padding-left:36px'); })] }; }
    const { N, R } = S.G3[V0() % 5], due = (i) => { const l = lab(i), [ka, kb, A, B] = R[i]; note(`${ka} / ${kb}`); return card(row([l, gruppo('A', numeri(A, 22), { h: 92, w: 194, gap: '4px 6px' }), gruppo('B', numeri(B, 22), { h: 92, w: 194, gap: '4px 6px' }), `<div style="display:flex;flex-direction:column;gap:2px">${['A', 'B'].map((x) => row([text(x + ':', { fs: 17, w: 20 }), `<div data-im-write="1" style="width:164px;border-bottom:2px solid ${T.inkSoft};height:42px"></div>`], 4)).join('')}</div>`], 9).replace('<div style', `<div${fact({ t: 'dueregole', N, A, B, ka, kb })} style`), { h: 132, st: 'padding:6px 8px' }); };
    return { html: [
      part(`Dividiamo i numeri ${K.list(N.map(String))} in due modi. Scrivi le regole.`, () => col([due(0), due(1)], 10)),
      part('Scegli una delle due regole e spiega perché è giusta.', () => lines(2, 'La regola va bene perché', 'per esempio: La regola va bene perché vale per tutti i numeri del gruppo.', W, 40)),
      part('Adesso inventa una regola tua. Dividi gli stessi numeri.', () => { note('regola libera: vale se va bene per tutti e sei i numeri'); return card(row([gruppo('A', '', { h: 116, w: 218 }).replace('data-im-box', 'data-im-box data-im-write="1"'), gruppo('B', '', { h: 116, w: 218 }).replace('data-im-box', 'data-im-box data-im-write="1"'), `<div style="display:flex;flex-direction:column;gap:2px">${['A', 'B'].map((x) => row([text(x + ':', { fs: 17, w: 20 }), `<div data-im-write="1" style="width:160px;border-bottom:2px solid ${T.inkSoft};height:40px"></div>`], 4)).join('')}</div>`], 10), { h: 140, st: 'padding:6px 8px' }); })] };
  },
};

/* ------------------------------------------------------------------ G2-215 */
const EA = require('../e2-math-art.js');
const braccia = (i, px) => svg(104, 78, `<g transform="translate(52 75)">${SK.kid(i, { la: [-10, 0, -21, 0], ra: [10, 0, 21, 0] })}</g><path d="M10 14 H94 M17 8 L9 14 L17 20 M87 8 L95 14 L87 20" fill="none" stroke="${T.coral}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`, { px, attr: ' data-im-corpo="braccia"' });
const CORPO = { dito: ['un dito', () => pic('body parts/finger', 74)], spanna: ['una spanna', () => EA.unitArt('span', (p) => src([].concat(p).join('/')), 104, 78)], braccia: ['le braccia aperte', () => braccia(V0(), 104)], passo: ['un passo', () => EA.unitArt('step', (p) => src([].concat(p).join('/')), 104, 78)] };
const PLUR = { dito: 'dita', spanna: 'spanne', braccia: 'braccia aperte', passo: 'passi' };
const riga2 = (H, R, o = {}) => tavola([H, ...R.map((r) => [r, ...H.slice(1).map(() => '[?]')])], { w: o.w, h: o.h || 48, h0: 38, fs: 18, left: 1 });
PAGES['G2-215'] = {
  mode: 'corpo', title: 'Passi, braccia, spanne: stimo e misuro con il corpo',
  how: {
    1: 'Il bambino resta seduto al suo posto e guarda. Prima pensa a quanti passi ci sono, scrive la stima e solo dopo conta. La stima non si cancella: non è un errore.',
    2: 'Per le cose piccole usiamo una parte piccola del corpo, per quelle grandi una parte grande. Poi il bambino stima, misura e trova la differenza.',
    3: 'Il bambino segna la partenza e l’arrivo dei suoi 10 passi e misura con il metro a nastro. Serve un compagno che tenga il metro.',
  },
  need: { 3: 'Un metro a nastro.' },
  know: { 1: 'I passi dipendono dal corpo: ogni bambino può avere numeri diversi, tutti giusti.', 2: 'La differenza dice quanto la stima è vicina. Si toglie il numero più piccolo dal più grande.', 3: 'Chi si muove in altro modo può contare i giri di ruota o le spinte: il ragionamento è lo stesso.' },
  talk: { 1: 'Quale stima era più vicina? Perché?', 2: 'Perché non misuriamo il corridoio con le dita?', 3: 'Perché esiste il metro, se abbiamo i passi?' },
  fn(lv) {
    if (lv === 1) { const { V, P, E } = S.C1[V0() % 5]; return { html: [
      part('Che cosa è più vicino a te? Scrivi 1, 2, 3. Il numero 1 è il più vicino.', () => cols([[1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0], [0, 2, 1]][V0() % 5].map((q) => V[q]).map((x, i) => { const l = lab(i), k = V.indexOf(x) + 1; note(`${x} ${k}`); return card(row([l, `<div style="flex:1 1 auto;text-align:center">${text(x)}</div>`, box(String(k), { w: 48, h: 44, fact: { t: 'vicino', x } })], 6), { h: 104 }); }), 3)),
      part('Quanti passi sono? Prima stima, poi cammina e conta.', () => { note('numeri propri: dipendono dal passo di ogni bambino'); return mid(riga2(['Percorso', 'Stimo', 'Conto'], [...P, 'scelgo io:'], { w: [395, 130], h: 68 })); }),
      part('Ci entri con tutto il corpo? Cerchia.', () => cols(E.map(([x, y], i) => voce(i, () => `<div style="flex:1 1 auto">${text(x)}</div>${siNo(y, { fact: { t: 'entro', x } })}`, { h: 90 })), 2))] }; }
    if (lv === 2) { const { Q, R } = S.C2[V0() % 5]; return { html: [
      part('Le misure del corpo:', () => `<div style="display:grid;grid-template-columns:repeat(4,1fr);width:${W}px;justify-items:center">${Object.values(CORPO).map(([n, f]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:5px"><div style="height:80px;display:flex;align-items:center;line-height:0">${f()}</div>${text(n)}</div>`).join('')}</div>`),
      part('Quale misura è più comoda? Cerchia.', () => cols(Q.map(([x, r, w], i) => voce(i, () => `<div style="flex:1 1 auto">${text(x)}</div>${choice([5, 10, 6, 9, 3][V0() % 5] >> i & 1 ? [PLUR[w], PLUR[r]] : [PLUR[r], PLUR[w]], PLUR[r], { stack: 1, fs: 17, minW: 96, fact: { t: 'comoda', x } })}`, { h: 86, st: 'padding:6px 10px' })), 2)),
      part('Prima stima, poi misura. Quanto è grande la differenza?', () => { note('numeri propri; differenza = il numero più grande meno il più piccolo'); return mid(riga2(['', 'Stimo', 'Conto', 'Differenza'], R, { w: [300, 112], h: 48 })); })] }; }
    const { A, B, C } = S.C3[V0() % 5], [who, n, m, n2] = A, cm = m * 100 / n; void B;
    return { html: [
      part(`${who} fa ${n} passi uguali e misura: sono ${m} metri.`, () => cols([[() => text('Un passo è lungo'), cm, 'cm', { t: 'passo1', n, m }], [() => text(`${n2} passi sono`), n2 * cm / 100, 'm', { t: 'passo2', n, m, n2 }]].map(([f, k, u, q], i) => voce(i, () => row([f(), conta(k, u, { fact: q })], 8), { h: 84 })), 2)),
      part('E il tuo passo? Fai 10 passi uguali e misura.', () => { note('misure proprie: la lunghezza dei 10 passi in centimetri diviso 10'); return card(col([row([text('10 passi sono lunghi'), box(null, { w: 60 }), text('m e'), box(null, { w: 60 }), text('cm.')], 8), row([text('Un mio passo è lungo circa'), box(null, { w: 74 }), text('cm.')], 8)], 18), { h: 138 }); }),
      part('Con il tuo passo misura due distanze. Poi calcola i metri.', () => { note('numeri propri: passi × lunghezza del passo'); return mid(riga2(['Distanza', 'Passi', 'Circa quanti metri?'], B, { w: [300, 130, 200], h: 52 })); }),
      part(C[0], () => { const [q, r, w] = C[1]; return [row([text(q), choice(V0() % 2 ? [r, w] : [w, r], r, { gap: 12, nw: 1, fact: { t: 'passilungo', C: C[0], q } })], 14, 'padding-left:36px'), lines(1, 'Lo so perché', 'Lo so perché ' + C[2], W, 40)]; })] };
  },
};

/** a new type module of this batch: it only needs its Italian page; age, line and skill sentence stand in _it-mat-2-nuovo.dati.js */
function makeType(def) {
  if (!PAGES[def.id]) throw new Error('it-mat-2-nuovo: no page ' + def.id);
  const [age, l, k] = S.STR[def.id], E = K.entry(PAGES[def.id], age, k);
  return {
    id: def.id, slug: def.slug, gradeBand: 'G2', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['it'],
    difficulty: { 1: {}, 2: {}, 3: {} }, i18n: { ...def.i18n, it: { title: PAGES[def.id].title, instruction: l[0] } },
    skillSentence: { it: { full: k, short: k } }, ageRangeByLocale: { it: age }, build: E.build, verify: E.verify, levelSetWords: E.levelSetWords,
  };
}
module.exports = { PAGES, makeType };
void AB;

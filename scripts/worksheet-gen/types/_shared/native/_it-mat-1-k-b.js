/** _it-mat-1-k-b.js: Italian matematica for the last year of the scuola dell'infanzia, part b (batch it-mat-1): K-955, K-087, K-821, K-180, K-956, K-135, K-885. The insegnante reads every task aloud. */
'use strict';
const K = require('./_it-mat-1-kit.js'), G = require('./_it-mat-1-disegni.js');
const { T, W, NB, A, SK, D4, rows, num, nOpt, pic, pOpt, dOpt, spots, yesNo, numOpts, deal, ri, pick, mix, seat, many, until, THING, NUMS, KIDS, piu, uno, quanti, fin, un, pre, up, list, word, box, draw, flex, colm, svg, tx, note, say, page } = K;
const { fontN, signWay, FURN, measured, LONGS, measuredBy, bal, cups, VWORD, vessel } = G, INK = T.ink;
const PAGES = {}, V = () => (page().v - 1) % 5 + 1, POS = ['a sinistra', 'in mezzo', 'a destra'];

/* ------------------------------------------------------------------ K-955: things that carry a number */
const thingN = (id, n, px) => {
  const S = (inner) => svg(100, 100, inner, { px, attr: ` data-im-thing="${id}" data-im-value="${n}"` }), st = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`;
  if (id === 'casa') return S(`<path d="M8 46 L50 12 L92 46 Z" fill="#C4603C" ${st}/><rect x="16" y="46" width="68" height="48" fill="#F2DDB0" ${st}/><rect x="57" y="58" width="19" height="36" fill="#4F7A4A" ${st}/><rect x="21" y="54" width="31" height="26" rx="3" fill="#FFFFFF" ${st}/>${fontN(36.5, 74, n, 20, '#2F67A8')}`);
  if (id === 'autobus') return S(`<rect x="10" y="12" width="80" height="72" rx="9" fill="#EE8E3C" ${st}/><rect x="18" y="38" width="64" height="26" rx="3" fill="#D6ECF7" ${st}/><rect x="22" y="16" width="56" height="19" rx="3" fill="#22262B"/>${tx(50, 32, n, 18, { c: '#FFC83D' })}<circle cx="22" cy="74" r="5" fill="#FFF3B0" ${st}/><circle cx="78" cy="74" r="5" fill="#FFF3B0" ${st}/><rect x="18" y="84" width="13" height="10" rx="3" fill="${INK}"/><rect x="69" y="84" width="13" height="10" rx="3" fill="${INK}"/>`);
  if (id === 'cartellino') return S(`<path d="M24 22 H95 V78 H24 L5 50 Z" fill="#FFF3C4" stroke="#B4752A" stroke-width="2.6" stroke-linejoin="round"/><circle cx="21" cy="50" r="4.4" fill="#FFFFFF" stroke="#B4752A" stroke-width="2"/>${tx(60, 61, `${n}${NB}€`, 31)}`);
  if (id === 'calendario') return S(`<rect x="14" y="14" width="72" height="78" rx="6" fill="#FFFFFF" ${st}/><path d="M14 20 q0 -6 6 -6 H80 q6 0 6 6 V36 H14 Z" fill="#D9483B" ${st}/><path d="M32 8 V22 M68 8 V22" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>${fontN(50, 78, n, 42)}`);
  if (id === 'maglia') return S(`<path d="M32 12 L10 24 L18 46 L27 42 V90 H73 V42 L82 46 L90 24 L68 12 Q50 26 32 12 Z" fill="#F4C542" ${st}/>${fontN(50, 74, n, 34)}`);
  if (id === 'ascensore') return S(`<rect x="16" y="8" width="68" height="84" rx="8" fill="#D5DADF" ${st}/><circle cx="50" cy="60" r="21" fill="#FFF8DC" stroke="#E08A3C" stroke-width="5"/>${fontN(50, 70, n, 28)}<path d="M50 14 L60 28 H40 Z" fill="#E08A3C" stroke="${INK}" stroke-width="1.6"/>`);
  if (id === 'torta') return S(`<rect x="12" y="58" width="76" height="32" rx="6" fill="#F7D3DE" ${st}/><path d="M12 66 q9 10 19 0 q9 10 19 0 q9 10 19 0 q9 10 19 0 V62 q0 -6 -6 -6 H18 q-6 0 -6 6 Z" fill="#FFFFFF" ${st}/>${tx(50, 54, n, 46, { f: "'Baloo 2'", b: 800, c: '#2F67A8' })}<path d="M50 4 q6 8 0 13 q-6 -5 0 -13 Z" fill="#F2A03D" stroke="${INK}" stroke-width="1.4"/>`);
  if (id === 'scarpe') return S(`<image href="${K.src('sachunterricht/gympasko')}" x="3" y="0" width="50" height="50"/><image href="${K.src('sachunterricht/gympasko')}" x="46" y="0" width="50" height="50"/><rect x="8" y="50" width="84" height="44" rx="3" fill="#E9A15B" ${st}/><rect x="4" y="42" width="92" height="13" rx="3" fill="#D98A3F" ${st}/><rect x="28" y="60" width="44" height="28" rx="3" fill="#FFFFFF" ${st}/>${fontN(50, 83, n, 25)}`);
  if (id === 'telefono') return S(`<rect x="24" y="4" width="52" height="92" rx="9" fill="#2A2F36" ${st}/><rect x="29" y="13" width="42" height="72" rx="3" fill="#EAF5FA"/>${tx(50, 42, n, 22)}<circle cx="50" cy="66" r="11" fill="#3FA45B"/><path d="M45 61 q-2 6 3 9 q6 4 8 0 l-3 -3 l-3 1 q-2 -1 -2 -4 l2 -2 Z" fill="#FFFFFF"/>`);
  throw new Error('it-mat-1: thing ' + id);
};
/** [where the number stands, the question of level 1, what the number tells, a number it can have] */
const DOVE = { casa: ['sulla casa', 'Che numero c’è sulla casa?', 'dove abita qualcuno', () => ri(2, 9)], autobus: ['sull’autobus', 'Che numero c’è sull’autobus?', 'quale autobus arriva', () => ri(2, 9)], cartellino: ['sul cartellino', 'Che numero c’è sul cartellino del prezzo?', 'quanto costa una cosa', () => ri(2, 9)], calendario: ['sul calendario', 'Che numero c’è sul calendario?', 'che giorno è', () => ri(2, 9)], maglia: ['sulla maglia', 'Che numero c’è sulla maglia?', 'chi è la giocatrice o il giocatore', () => ri(2, 9)], ascensore: ['sul pulsante dell’ascensore', 'Che numero c’è sul pulsante dell’ascensore?', 'a quale piano si va', () => ri(2, 6)], torta: ['sulla torta', 'Che numero c’è sulla torta?', 'quanti anni compie qualcuno', () => ri(4, 8)], scarpe: ['sulla scatola delle scarpe', '', 'quanto sono grandi le scarpe', () => ri(26, 32)] };
PAGES['K-955'] = {
  mode: 'numeri-intorno', title: 'Dove sono i numeri? I numeri intorno a me',
  how: {
    1: 'Guardiamo la figura e diciamo che cosa è. Il bambino trova il numero nella figura, lo dice ad alta voce e cerchia lo stesso numero nella fila.',
    2: 'Un numero ci dice qualcosa. Leggiamo la domanda: il bambino cerca la figura in cui il numero ci dice proprio questo e la cerchia.',
    3: 'Il bambino trova il numero per chiedere aiuto e l’autobus giusto; poi scrive i giorni che mancano nel calendario. In basso disegna tre numeri di casa sua. Il numero di emergenza si impara dicendolo, «uno uno due», non chiamando.',
  },
  need: { 1: 'Una matita. Dopo il foglio: caccia ai numeri in giro per la scuola.', 2: 'Una matita. Se possiamo, mettiamo sul tavolo cose vere con un numero.', 3: 'Una matita e matite colorate.' },
  talk: { 1: 'Che cosa succederebbe se le case non avessero un numero?', 2: 'Il numero sulla maglia dice quanti sono i giocatori?', 3: 'Quando si chiama il 112? Chi può aiutarti a chiamare?' },
  know: 'Non scriviamo mai sul foglio l’indirizzo o il telefono vero di un bambino.',
  fn(lv) {
    const v = V(), ids = Object.keys(DOVE).filter((k) => lv === 2 || k !== 'scarpe');
    if (lv === 1) {
      const S = v === 1 ? [['casa', 8], ['autobus', 3], ['maglia', 9], ['cartellino', 7], ['torta', 5]] : (() => { const L = deal(ids, 5, 'posto'), N = many(5, (i) => DOVE[L[i]][3]()); return L.map((k, i) => [k, N[i]]); })(), at = spots(5, 3);
      return { html: [rows(S.map(([k, n], i) => ({ say: DOVE[k][1], key: String(n), fact: { t: 'thing' }, lead: (w, h) => thingN(k, n, Math.min(h, 122)), opts: numOpts(n, 3, at[i], 1, 9) })), { avail: 704, leadW: 190 })] };
    }
    if (lv === 2) {
      const L = v === 1 ? ['cartellino', 'torta', 'autobus', 'calendario'] : deal(ids, 4, 'posto'), at = spots(4, 3);
      return { html: [rows(L.map((k, i) => { const o = mix(ids.filter((x) => x !== k && !(/casa|ascensore/.test(k) && /casa|ascensore/.test(x)) && !(/calendario|torta/.test(k) && /calendario|torta/.test(x)))).slice(0, 2); return { say: `In quale figura il numero dice ${DOVE[k][2]}?`, key: `il numero ${DOVE[k][0]}`, fact: { t: 'tells', k }, opts: seat(k, o, at[i]).map((x) => dOpt(x, x === k, (w, h) => thingN(x, DOVE[x][3](), Math.min(w, h, 130)))) }; }), { avail: 704 })] };
    }
    const at = spots(2, 3), hat = seat('112', v === 1 ? ['121', '12'] : mix(['121', '211', '12', '111']).slice(0, 2), at[0]), a = until(() => { const x = ri(1, 5), y = ri(1, 9); return x !== y ? [x, y] : null; }), b = `${a[0]}${a[1]}`, bus = seat(b, [`${a[1]}${a[0]}`, String(pick(a))], at[1]), d = ri(1, 4) + ri(0, 2) * 7, open = mix([1, 2, 3, 4, 5]).slice(0, 2), who = (v * 3) % 8;
    const r = rows([
      { say: 'Qualcuno si è fatto molto male. Quale numero chiamiamo per chiedere aiuto?', key: '112 (uno uno due)', fact: { t: 'sos' }, lead: () => pic('sachunterricht/it-ambulanza', 112), opts: hat.map((x) => dOpt(x, x === '112', (w, h) => thingN('telefono', x, Math.min(h, 122)))) },
      { say: `${KIDS[who]} aspetta l’autobus numero ${b}. Qual è? (Diciamo le cifre una alla volta: ${NUMS[a[0]]}, ${NUMS[a[1]]}.)`, key: b, fact: { t: 'bus', b }, lead: () => K.kid(who, 96), opts: bus.map((x) => dOpt(x, x === b, (w, h) => thingN('autobus', x, Math.min(w, h, 122)))) },
      { say: 'Quali giorni mancano nel calendario? Scrivi i numeri.', key: open.slice().sort().map((i) => d + i).join(', '), fact: { t: 'week', d, open }, leadW: 0, tail: () => `<div data-im-week="1" style="display:grid;grid-template-columns:repeat(7,79px);gap:4px">${['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom'].map((x) => `<div style="height:26px;border-radius:7px;background:${T.teal};color:#FFFFFF;font-weight:800;font-size:17px;line-height:26px;text-align:center">${x}</div>`).join('')}${[0, 1, 2, 3, 4, 5, 6].map((i) => (open.includes(i) ? box(String(d + i), { w: 79, h: 62 }) : `<div class="im-o" style="height:62px">${num(d + i, 58, { k: 0.56 })}</div>`)).join('')}</div>` },
    ], { avail: 440, leadW: 118 });
    say('Disegna tre numeri che ci sono a casa tua: dove sono?'); note('I numeri di casa sono del bambino.');
    return { html: [r, `<div style="display:flex;gap:10px;width:${W}px">${[0, 1, 2].map(() => draw(218, 240)).join('')}</div>`] };
  },
};

/* ------------------------------------------------------------------ K-087 */
const TAGLIO = { pizza: 'la pizza', smorgas: 'la fetta di pane', ost: 'il formaggio', choklad: 'la tavoletta di cioccolato', kaka: 'il biscotto', melon: 'l’anguria', pannkaka: 'la focaccia', servett: 'il tovagliolo' };
PAGES['K-087'] = {
  mode: 'intero-meta', title: 'L’intero e la metà',
  how: {
    1: 'In ogni riga il bambino cerca la figura con due parti uguali e la cerchia. Ogni parte è una metà.',
    2: 'Il bambino cerchia le forme divise in due parti uguali e colora una metà di ognuna. Le altre forme restano bianche. Le forme giuste sono più di una.',
    3: 'Due bambini dividono in parti uguali. Il bambino traccia una linea da ogni cosa a uno dei due piatti e scrive quanti ne riceve ciascuno. Diciamo insieme: a ognuno tocca la metà.',
  },
  need: 'Prima del foglio: una fetta di pane o una mela da dividere davvero in due parti uguali. Il coltello lo usa l’adulto.',
  talk: { 1: 'Se una parte è più grande, sono due metà? Perché no?', 2: 'Come pieghi un foglio per avere due metà?', 3: 'Che cosa fai se ne avanza uno?' },
  know: 'La metà non dipende dalla direzione del taglio: contano solo le due parti uguali. Anche il quadrato tagliato da un angolo all’altro ha due metà.',
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const L = v === 1 ? ['pannkaka', 'smorgas', 'pizza', 'choklad'] : deal(Object.keys(TAGLIO), 4, 'cibi'), at = spots(4, 3);
      return { html: [rows(L.map((id, i) => { const c = [pick(['v', 'h']), pick(['v', 'h'])], o = mix([0.52, -0.52, 0.44, -0.44]), wrong = [[c[0], o[0]], [c[0] === 'v' ? 'h' : 'v', o[1]]], f = /^(la|l’)/.test(TAGLIO[id]) ? 'a' : 'o'; return { say: `In quale figura ${TAGLIO[id]} è divis${f} in due parti uguali?`, key: `la figura ${POS[at[i]]}`, fact: { t: 'half' }, opts: seat([c[1], 0], wrong, at[i]).map(([q, off]) => dOpt(off === 0 ? 'due metà' : `parti diverse ${q}${off}`, off === 0, (w, h) => SK.cutFood(id, q, off, Math.min(w, h, 138)))) }; }), { avail: 704 })] };
    }
    if (lv === 2) {
      const NOME = { cirkel: 'cerchio', kvadrat: 'quadrato', rektangel: 'rettangolo', oval: 'ovale' }, S = many(6, () => ['cirkel', 'kvadrat', 'rektangel', 'oval'][ri(0, 3)] + '|' + pick(['v', 'h']), (x) => x), nR = v === 1 ? 3 : 3 + (v % 2), out = [0, 1, 2, 3, 4, 5].filter((x) => x !== (v * 2) % 6 && (nR === 4 || x !== (v * 2 + 3) % 6)), pos = mix(out).slice(0, nR);
      const cells = S.map((s, i) => { const [id, c] = s.split('|'), ok = pos.includes(i); return `<div class="im-o" data-im-opt="${NOME[id]} ${i + 1}: ${ok ? 'due metà' : 'parti diverse'}" data-im-right="${ok ? 1 : 0}" style="height:330px;flex-direction:column">${SK.cutShape(id, c, ok ? 0 : pick([0.5, -0.5]), 178)}</div>`; });
      say('Quali forme sono divise in due parti uguali? Cerchiale e colora una metà.'); note(`Le forme giuste sono ${nR}: ` + pos.slice().sort().map((i) => `${i < 3 ? 'fila in alto' : 'fila in basso'}, ${POS[i % 3]}`).join('; '));
      return { html: [`<div data-im-item="q" data-im-need="${nR}" data-im-fact='{"t":"half"}' style="display:grid;grid-template-columns:repeat(3,212px);gap:19px;width:${W}px">${cells.join('')}</div>`] };
    }
    const Q = [[['fragola', 2], ['biscotto', 3], ['ciliegia', 4]], [['mela', 3], ['fragola', 5], ['carota', 2]], [['biscotto', 4], ['pera', 2], ['ciliegia', 5]], [['ciliegia', 3], ['biscotto', 5], ['banana', 2]], [['pomodoro', 4], ['mela', 2], ['fragola', 3]]][v - 1];
    return { html: [rows(Q.map(([k, n]) => ({ say: `Ci sono ${NUMS[n * 2]} ${piu(k)}. Due bambini l${fin(k, 2)} dividono in parti uguali. Quant${fin(k, 2)} ne riceve ciascuno?`, key: `${n} a ciascuno`, fact: { t: 'share' }, lead: () => K.colm(Array.from({ length: Math.ceil(n * 2 / 4) }, (_, r) => flex(Array.from({ length: Math.min(4, n * 2 - r * 4) }, () => pic(THING[k][0], 50)), 9)), 8).replace('<div', `<div data-im-n="${n * 2}"`), tail: () => flex([colm([A.plate(THING[k][0].replace(/^im:.*/, 'fruits/apple'), 0, 128), A.plate(THING[k][0].replace(/^im:.*/, 'fruits/apple'), 0, 128)], 10), box(String(n), { w: 68, h: 70 })], 22) })), { avail: 704, leadW: 270 })] };
  },
};

/* ------------------------------------------------------------------ K-821 */
const MODI = { alla: 'Ho contato tutto', vidare: 'Ho contato in avanti', bakat: 'Ho contato all’indietro', fingrar: 'Ho usato le dita', rita: 'Ho disegnato' };
/** story: [thing, text with # = the first number and thing, % = the second number word, plus?, question] */
const STORIE = {
  1: [['fiore', 'Nel vaso ci sono #. Leonardo ne aggiunge %.', 1, 'Quanti fiori ci sono adesso?'], ['mela', 'Aisha ha #. Ne mangia %.', 0, 'Quante mele le restano?'], ['macchina', 'Nel parcheggio ci sono #. Ne arrivano %.', 1, 'Quante macchine ci sono adesso?'], ['biscotto', 'Nel piatto ci sono #. I bambini ne mangiano %.', 0, 'Quanti biscotti restano?'], ['farfalla', 'Nel prato ci sono #. Ne arrivano %.', 1, 'Quante farfalle ci sono adesso?'], ['palloncino', 'Tommaso ha #. Ne volano via %.', 0, 'Quanti palloncini gli restano?'], ['libro', 'Sul tavolo ci sono #. Giulia ne porta @%.', 1, 'Quanti libri ci sono adesso?'], ['pesce', 'Nell’acquario ci sono #. Ne arrivano %.', 1, 'Quanti pesci ci sono adesso?'], ['ghianda', 'Chen ha #. Ne regala %.', 0, 'Quante ghiande gli restano?'], ['fragola', 'Nella ciotola ci sono #. Sofia ne mangia %.', 0, 'Quante fragole restano?']],
  2: [['palla', 'Lorenzo ha #. Emma gliene dà %.', 1, 'Quante palle ha adesso?'], ['pigna', 'Nel cesto ci sono #. Ne tolgo %.', 0, 'Quante pigne restano nel cesto?'], ['castagna', 'Ioana ha #. Ne trova altre %.', 1, 'Quante castagne ha adesso?'], ['macchina', 'Nel parcheggio ci sono #. Ne partono %.', 0, 'Quante macchine restano?'], ['foglia', 'Omar ha #. Ne raccoglie altre %.', 1, 'Quante foglie ha adesso?'], ['uccellino', 'Sul prato ci sono #. Ne volano via %.', 0, 'Quanti uccellini restano?'], ['conchiglia', 'Aurora ha #. Mattia gliene regala %.', 1, 'Quante conchiglie ha adesso?'], ['pastello', 'Nella scatola ci sono #. Amir ne prende %.', 0, 'Quanti pastelli restano nella scatola?'], ['fiore', 'Nel giardino ci sono #. Ne sbocciano altri %.', 1, 'Quanti fiori ci sono adesso?'], ['biscotto', 'Nella scatola ci sono #. I bambini ne mangiano %.', 0, 'Quanti biscotti restano?']],
  3: [['uccellino', 'Sul ramo ci sono #. Ne volano via %.', 0, 'Quanti uccellini restano sul ramo?'], ['fragola', 'Ho # nel piatto e altre % nella tazza.', 1, 'Quante fragole ho in tutto?'], ['palloncino', 'Alla festa ci sono #. Ne scoppiano %.', 0, 'Quanti palloncini restano?'], ['mela', 'Nella cesta ci sono # e altre % sono sul tavolo.', 1, 'Quante mele ci sono in tutto?'], ['foglia', 'Sul ramo ci sono #. Ne cadono %.', 0, 'Quante foglie restano sul ramo?'], ['pesce', 'Nella prima vasca ci sono # e nella seconda ce ne sono %.', 1, 'Quanti pesci ci sono in tutto?'], ['castagna', 'Blessing ha #. Ne regala % a Chen.', 0, 'Quante castagne le restano?'], ['fiore', 'Nel vaso ci sono # e altri % sono sul tavolo.', 1, 'Quanti fiori ci sono in tutto?'], ['libro', 'Sulla mensola ci sono #. I bambini ne prendono %.', 0, 'Quanti libri restano sulla mensola?'], ['conchiglia', 'Edoardo ha # e ne trova altre %.', 1, 'Quante conchiglie ha in tutto?']],
};
const CONTI = { 1: [[3, 2, 5, 2], [4, 1, 6, 3], [2, 3, 4, 1], [3, 1, 5, 4], [4, 2, 6, 2]], 2: [[4, 3, 6, 2], [5, 4, 8, 3], [3, 5, 9, 4], [6, 2, 7, 4], [7, 3, 8, 2]], 3: [[8, 3, 5, 4], [9, 5, 6, 2], [7, 4, 4, 6], [10, 4, 5, 3], [9, 2, 3, 7]] };
const modi = (ks) => `<div data-im-own="1" style="display:flex;gap:9px;width:${W}px">${ks.map((k) => `<div class="im-o" style="flex:1 1 0;height:112px;flex-direction:column;gap:3px;border-color:${T.tealSoft}">${signWay(k, 74)}<span style="font-weight:700;font-size:16px;line-height:20px;text-align:center">${MODI[k]}</span></div>`).join('')}</div>`;
PAGES['K-821'] = {
  mode: 'come-ho-fatto', title: 'Ti spiego come ho fatto',
  how: {
    1: 'Leggiamo la storia due volte. Il bambino conta sulle figure e cerchia il numero. Poi chiediamo: come hai fatto? In basso cerchia il suo modo. Tutti i modi vanno bene e non si scrive nessuna operazione.',
    2: 'Leggiamo la storia. Il bambino mette bottoni nelle caselle o disegna palline e scrive il numero, oppure altrettante stanghette. Alla fine fa vedere e racconta come ha fatto.',
    3: 'Leggiamo la storia. Il bambino disegna quello che succede e scrive il numero. Poi racconta a un amico: prima ho fatto così, poi ho fatto così. Mettiamo a confronto due modi diversi.',
  },
  need: { 1: 'Una matita. Bottoni o pigne per giocare la storia.', 2: 'Una matita e dieci bottoni.', 3: 'Una matita e, se serve, qualche bottone.' },
  talk: { 1: 'Raccontalo così: prima ho contato …, poi …', 2: 'Il tuo amico ha fatto nello stesso modo? Che cosa era diverso?', 3: 'Quale modo era più veloce? Di quale eri più sicuro?' },
  know: 'La domanda «Come hai fatto?» si fa anche quando il numero è giusto. Un modo lento ma chiaro vale quanto uno veloce.',
  fn(lv) {
    const v = V(), L = STORIE[lv].slice((v - 1) * 2, v * 2), C = CONTI[lv][v - 1], at = spots(2, 3), order = L.map((q, i) => [q, q[2] === L[0][2] && i ? null : null]);
    /* the numbers of the bank: first pair for the first story, second pair for the second; a story that takes away needs the bigger number first */
    const S = L.map((q, i) => { let [a, b] = [C[i * 2], C[i * 2 + 1]]; if (!q[2] && a <= b) [a, b] = [b + 1, a]; return [a, b, q[2] ? a + b : a - b]; }); void order;
    const r = rows(L.map((q, i) => { const [a, b, x] = S[i], p = THING[q[0]][0]; return {
      say: `${q[1].replace('#', `${a === 1 ? un(q[0]) : NUMS[a] + ' ' + piu(q[0])}`).replace('@', b === 1 ? '' : `altr${fin(q[0], 2)} `).replace('%', b === 1 ? (q[1].includes('@') ? `un${fin(q[0], 1) === 'a' ? '’altra' : ' altro'}` : fin(q[0], 1) === 'a' ? 'una' : 'uno') : NUMS[b])} ${q[3]}`.replace(/Ne (volano via|arrivano|partono|scoppiano|cadono) (una|uno)\b/, (m, w, z) => `Ne ${{ 'volano via': 'vola via', arrivano: 'arriva', partono: 'parte', scoppiano: 'scoppia', cadono: 'cade' }[w]} ${z}`), key: String(x), fact: { t: 'story', a, b, p: q[2] },
      ...(lv === 1 ? { lead: () => (q[2] ? flex([K.colm(two(p, a), 6), `<span style="width:3px;height:110px;background:${T.creamDeep}"></span>`, K.colm(two(p, b), 6)], 14) : K.colm(three(p, a), 6)), opts: numOpts(x, 3, at[i], 1, 8), leadW: 290 }
        : lv === 2 ? { lead: () => pic(p, 84), leadW: 96, tail: () => flex([`<div data-im-draw="1" style="display:grid;grid-template-columns:repeat(5,64px);border:2.4px solid ${INK}">${Array.from({ length: 10 }, () => `<span style="box-sizing:border-box;width:64px;height:64px;border:1.2px solid ${INK};background:#FFFFFF"></span>`).join('')}</div>`, box(String(x), { w: 72, h: 74 })], 20) }
          : { lead: () => pic(p, 84), leadW: 96, tail: (w, h) => flex([draw(360, h - 6), box(String(x), { w: 72, h: 74 })], 18) }) }; }), { avail: 530, optH: 130 });
    say('Come hai fatto? Cerchia il tuo modo.');
    return { html: [r, `<div style="display:flex;flex-direction:column;gap:8px"><div class="im-t">Ho fatto così</div>${modi(lv < 3 ? ['alla', 'vidare', 'fingrar', 'rita'] : ['bakat', 'alla', 'fingrar', 'rita'])}</div>`], key: 'Il modo: ogni scelta del bambino è giusta.' };
  },
};
const lay = (per) => (p, n) => Array.from({ length: Math.ceil(n / per) }, (_, r) => flex(Array.from({ length: Math.min(per, n - r * per) }, () => pic(p, 50)), 8)), two = lay(2), three = lay(3);

/* ------------------------------------------------------------------ K-180 */
const UN = { mano: ['mani', 'mano', 'Quante', 'una sola mano'], piede: ['piedi', 'piede', 'Quanti', 'un solo piede'] }, unit = (k) => (FURN[k][3] ? 'mano' : 'piede');
const ownM = () => `<div class="im-c" style="width:${W}px;padding:10px 14px;justify-content:space-between;gap:14px">${draw(230, 104)}<div data-im-own="1" style="display:flex;gap:16px;align-items:center;line-height:0">${D4.hand(66)}${D4.foot(66)}</div><div style="display:flex;gap:18px">${['Penso', 'Misuro'].map((x) => colm([`<span style="font-weight:800;font-size:17px;line-height:22px">${x}</span>`, box(null, { w: 86, h: 74 })], 5)).join('')}</div></div>`;
PAGES['K-180'] = {
  mode: 'mani-piedi', title: 'Quanti piedi è lungo il tappeto?',
  how: {
    1: 'Le mani stanno una accanto all’altra, i piedi uno davanti all’altro, attaccati. Il bambino li conta e cerchia il numero.',
    2: 'Nella figura c’è una sola mano o un solo piede. Il bambino indovina quanti ce ne stanno fino in fondo e cerchia il numero. Poi misuriamo due cose vere: prima «Penso», dopo «Misuro».',
    3: 'Il bambino sceglie due cose, scrive quanto pensa, misura con i suoi piedi o con le sue mani e scrive il numero. In basso guardiamo lo stesso tappeto misurato da un adulto e da un bambino.',
  },
  need: { 1: 'Una matita. Dopo misuriamo allo stesso modo un tavolo vero.', 2: 'Una matita e due cose da misurare, per esempio un tappeto e un tavolo.', 3: 'Una matita, un tavolo, un tappeto e spazio per camminare con il tallone contro la punta.' },
  talk: { 1: 'Perché tra le mani non ci devono essere buchi?', 2: 'Ci sei andato vicino? Che cosa ti ha aiutato?', 3: 'Perché l’adulto trova un numero più piccolo del bambino?' },
  know: 'Prima si indovina, poi si misura: un’idea lontana dal numero vero non è uno sbaglio. Chi non può misurare con i piedi usa le mani o una striscia di carta.',
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const S = [[['tappeto', 7], ['panca', 8], ['sgabello', 4], ['stuoia', 6]], [['tavolo', 6], ['asse', 5], ['mensola', 7], ['tappeto', 4]], [['stuoia', 5], ['banco', 4], ['asse', 8], ['panca', 7]], [['banco', 5], ['tappeto', 6], ['tavolo', 8], ['stuoia', 3]], [['asse', 7], ['mensola', 5], ['stuoia', 4], ['tavolo', 7]]][v - 1], at = spots(4, 3);
      return { html: [rows(S.map(([k, n], i) => ({ say: `${UN[unit(k)][2]} ${UN[unit(k)][0]} è ${FURN[k][4]} ${FURN[k][1]}?`, key: `${n} ${UN[unit(k)][0]}`, fact: { t: 'long' }, lead: () => measured(k, unit(k), n, n, Math.min(unit(k) === 'mano' ? 50 : 56, 306 / n)), opts: numOpts(n, 3, at[i], 2, 10) })), { avail: 704, leadW: 326 })] };
    }
    if (lv === 2) {
      const S = [[['tavolo', 6, [2, 13]], ['tappeto', 5, [2, 11]], ['banco', 4, [1, 9]]], [['asse', 7, [3, 14]], ['mensola', 5, [2, 10]], ['stuoia', 3, [7, 10]]], [['panca', 7, [2, 15]], ['stuoia', 4, [1, 9]], ['tavolo', 6, [12, 18]]], [['tappeto', 6, [2, 12]], ['banco', 5, [11, 15]], ['asse', 4, [1, 8]]], [['mensola', 4, [8, 12]], ['tappeto', 7, [3, 15]], ['panca', 6, [2, 12]]]][v - 1], at = spots(3, 3);
      const r = rows(S.map(([k, n, o], i) => ({ say: `Qui c’è ${UN[unit(k)][3]}. ${UN[unit(k)][2]} ${UN[unit(k)][0]} ci stanno fino in fondo? Indovina.`, key: `circa ${n}`, fact: { t: 'guess' }, lead: () => measured(k, unit(k), n, 1, Math.min(unit(k) === 'mano' ? 44 : 60, 306 / n)), opts: seat(nOpt(n, true), o.map((x) => nOpt(x, false)), at[i]) })), { avail: 430, leadW: 326 });
      say('Disegna due cose da misurare. Cerchia la mano o il piede. Scrivi quanto pensi, poi misura e scrivi il numero.'); note('In basso: i numeri del bambino');
      return { html: [r, ownM(), ownM()] };
    }
    const F = ['tappeto', 'asse', 'stuoia', 'tappeto', 'stuoia'][v - 1], [n, m] = [[6, 9], [5, 8], [4, 6], [5, 7], [6, 10]][v - 1], small = v % 2 === 1, at = [1, 0, 0, 1, 1][v - 1], big = measured(F, 'piede', n, n, 300 / n), sm = measured(F, 'piede', m, m, 300 / m);
    say('Scegli due cose e disegnale. Cerchia la mano o il piede. Scrivi quanto pensi, poi misura e scrivi il numero.'); note('In alto: i numeri del bambino');
    const r = rows([{ say: `Un adulto e un bambino hanno misurato ${FURN[F][1]} con i piedi. ${small ? 'In quale figura ha misurato il bambino, con i piedi piccoli?' : 'In quale figura ha misurato l’adulto, con i piedi grandi?'} Cerchiala.`, key: `la figura con ${small ? m : n} piedi`, fact: { t: 'whose', small }, opts: (at ? [1, 0] : [0, 1]).map((j) => dOpt(j ? 'piedi piccoli' : 'piedi grandi', (j === 1) === small, (w) => `<div style="width:${w}px;display:flex;justify-content:center;transform:scale(0.86)">${j ? sm : big}</div>`)) },
      { say: 'Guarda di nuovo le due figure. Quanti sono i piedi grandi? Quanti sono i piedi piccoli? Contali e scrivi i numeri. Quale numero è più grande?', key: `piedi grandi ${n}, piedi piccoli ${m}; il numero più grande è ${m}`, fact: { t: 'two', n, m }, tail: () => flex([D4.foot(92), box(String(n), { w: 76, h: 76 }), '<span style="width:40px"></span>', D4.foot(56), box(String(m), { w: 76, h: 76 })], 14) }], { avail: 400 });
    return { html: [ownM(), ownM(), r] };
  },
};

/* ------------------------------------------------------------------ K-956 */
const LG = { matita: ['la matita', 'a', 0], nastro: ['il nastro', 'o', 1], cucchiaio: ['il cucchiaio', 'o', 2], bastoncino: ['il bastoncino', 'o', 3], trenino: ['il trenino', 'o', 4] }, GUAI = { huller: 'con i buchi', start: 'non comincia dall’inizio', 'oven-paa': 'uno sopra l’altro', ok: 'misurato bene' };
PAGES['K-956'] = {
  mode: 'misuro-bene', title: 'Misuro bene: senza buchi, da un capo all’altro',
  how: {
    1: 'Si misura bene quando i mattoncini stanno uno dopo l’altro, senza buchi, dall’inizio alla fine. In ogni riga il bambino cerca la figura misurata bene e la cerchia.',
    2: 'Il bambino conta i mattoncini sotto la cosa e cerchia il numero. I mattoncini vanno dall’inizio alla fine, senza buchi.',
    3: 'Il bambino conta i mattoncini sotto le due cose e scrive i numeri. Poi cerchia la cosa più lunga. Bisogna proprio contare: le due cose non cominciano nello stesso punto.',
  },
  need: 'Mattoncini tutti uguali e cose da misurare: una matita, un cucchiaio, un bastoncino, un nastro.',
  talk: { 1: 'Che cosa non va nelle altre figure? Come si può mettere a posto?', 2: 'Come cambia il numero, se misuri con mattoncini più grandi?', 3: 'Come confronti due cose che non si possono mettere vicine?' },
  know: 'Tre frasi aiutano: comincio dall’inizio, senza buchi, uno dopo l’altro.',
  fn(lv) {
    const v = V(), ks = Object.keys(LG);
    if (lv === 1) {
      const L = deal(ks, 4, 'cose'), at = spots(4, 3), S = [[5, 4, 6, 5], [4, 6, 5, 4], [6, 5, 4, 6], [5, 6, 4, 5], [4, 5, 6, 6]][v - 1], P2 = [['huller', 'start'], ['start', 'oven-paa'], ['huller', 'oven-paa'], ['start', 'huller']];
      return { html: [rows(L.map((k, i) => ({ say: `In quale figura abbiamo misurato bene ${LG[k][0]}?`, key: `la figura ${POS[at[i]]}`, fact: { t: 'fair' }, opts: seat('ok', mix(P2[(i + v) % 4]), at[i]).map((h) => dOpt(GUAI[h], h === 'ok', () => measuredBy(LONGS[LG[k][2]], S[i], h, Math.floor(148 / (S[i] + 0.6))))) })), { avail: 704 })] };
    }
    if (lv === 2) {
      const L = v === 1 ? ['cucchiaio', 'nastro', 'matita', 'trenino'] : deal(ks, 4, 'cose'), N = [[4, 9, 6, 7], [5, 8, 7, 4], [6, 4, 9, 8], [7, 5, 8, 6], [9, 6, 5, 7]][v - 1], at = spots(4, 3);
      return { html: [rows(L.map((k, i) => ({ say: `Quanti mattoncini è lung${LG[k][1]} ${LG[k][0]}?`, key: `${N[i]} mattoncini`, fact: { t: 'measure' }, lead: () => measuredBy(LONGS[LG[k][2]], N[i], 'ok', Math.min(38, 318 / N[i])), opts: numOpts(N[i], 3, at[i], 3, 11) })), { avail: 704, leadW: 334 })] };
    }
    const U = 34, Q = [[['cucchiaio', 5, 'trenino', 7], ['matita', 6, 'bastoncino', 4], ['nastro', 9, 'matita', 8]], [['trenino', 8, 'nastro', 7], ['cucchiaio', 4, 'bastoncino', 5], ['matita', 6, 'nastro', 8]], [['bastoncino', 6, 'matita', 7], ['nastro', 8, 'cucchiaio', 6], ['trenino', 9, 'bastoncino', 7]], [['matita', 5, 'cucchiaio', 4], ['trenino', 7, 'nastro', 9], ['bastoncino', 8, 'trenino', 7]], [['nastro', 6, 'bastoncino', 8], ['cucchiaio', 5, 'matita', 6], ['trenino', 9, 'nastro', 8]]][v - 1];
    return { html: [rows(Q.map(([X, a, Y, b]) => { const sh = a > b ? [0, 9 - b] : [9 - a, 0], r = a > b ? X : Y;
      const line = (k, n, off, right) => `<div data-im-opt="${k}" data-im-right="${right ? 1 : 0}" style="display:flex;align-items:center;width:416px;height:78px;border:2px solid ${T.grid};border-radius:14px;background:#FFFFFF;box-sizing:border-box;padding-left:${10 + Math.min(off * U, 386 - n * U)}px">${measuredBy(LONGS[LG[k][2]], n, 'ok', U)}</div>`;
      return { say: `Che cosa è più lungo: ${LG[X][0]} o ${LG[Y][0]}? Conta i mattoncini e scrivi i numeri. Poi cerchia la cosa più lunga.`, key: `${LG[X][0]} ${a}, ${LG[Y][0]} ${b}; più lung${LG[r][1]} ${LG[r][0]}`, tail: () => `<div data-im-item="q" data-im-need="1" data-im-fact='{"t":"longer"}' style="display:grid;grid-template-columns:416px 70px;gap:12px;align-items:center">${line(X, a, sh[0], a > b)}${box(String(a), { w: 66, h: 64 })}${line(Y, b, sh[1], b > a)}${box(String(b), { w: 66, h: 64 })}</div>` }; }), { avail: 704 })] };
  },
};

/* ------------------------------------------------------------------ K-135: things with a weight in grams (about) */
const PESO = { palloncino: ['toys/balloon', 3, 'il palloncino', 'palloncini', 'o'], foglia: ['spring/leaf', 1, 'la foglia', 'foglie', 'a'], calzino: ['accessories/sock', 23, 'il calzino', 'calzini', 'o'], matita: ['classroom/pencil', 6, 'la matita', 'matite', 'a'], dado: ['toys/dice', 5, 'il dado', 'dadi', 'o'], carota: ['vegetables/carrot', 80, 'la carota', 'carote', 'a'], mela: ['fruits/apple', 160, 'la mela', 'mele', 'a'], arancia: ['fruits/orange', 200, 'l’arancia', 'arance', 'a'], libro: ['classroom/book', 450, 'il libro', 'libri', 'o'], zucca: ['vegetables/pumpkin', 2500, 'la zucca', 'zucche', 'a'], martello: ['tools/hammer', 600, 'il martello', 'martelli', 'o'], pigna: ['miscellaneous/pinecone', 22, 'la pigna', 'pigne', 'a'], tazza: ['kitchen tools/mug', 300, 'la tazza', 'tazze', 'a'], fragola: ['fruits/strawberry', 14, 'la fragola', 'fragole', 'a'] };
/** how many cubes weigh as much as the thing: one weight for one thing on all copies */
const CUBI = { dado: 2, matita: 2, fragola: 3, pigna: 4, calzino: 4, carota: 5, mela: 6, arancia: 7, tazza: 8 };
const nel = (s) => (s === 'L' ? 'nel piatto a sinistra' : 'nel piatto a destra');
PAGES['K-135'] = {
  mode: 'bilancia', title: 'La bilancia a due piatti: più pesante, più leggero',
  how: {
    1: 'Il piatto con la cosa più pesante scende. Il bambino guarda la bilancia e cerchia la cosa giusta. Attenzione: a volte la domanda è che cosa pesa di meno.',
    2: 'La bilancia è vuota. Il bambino pensa che cosa succede quando mettiamo le cose nei piatti e cerchia la bilancia giusta.',
    3: 'La bilancia è in equilibrio quando nei due piatti c’è lo stesso peso. Il bambino conta i cubetti, scrive il numero e scopre quale delle tre cose è la più pesante o la più leggera.',
  },
  need: 'Una bilancia a due piatti, oppure una gruccia con un sacchetto a ogni lato. Cose da pesare. Prima si sollevano con le mani.',
  talk: { 1: 'Le cose grandi pesano sempre più di quelle piccole? Proviamo con un palloncino e un sasso.', 2: 'Come facciamo a rimettere in equilibrio la bilancia?', 3: 'Che cosa fa la bilancia, se togli un cubetto?' },
  know: 'Più pesante, più leggero, pesano lo stesso: prima lo sentono le braccia, poi lo dice la bilancia.',
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const S = [[['carota', 'pigna', 1], ['martello', 'arancia', 1], ['zucca', 'calzino', 1], ['mela', 'palloncino', 0]], [['mela', 'foglia', 1], ['libro', 'matita', 1], ['zucca', 'fragola', 0], ['tazza', 'dado', 1]], [['arancia', 'calzino', 0], ['martello', 'pigna', 1], ['libro', 'palloncino', 1], ['carota', 'foglia', 0]], [['tazza', 'fragola', 1], ['zucca', 'mela', 0], ['arancia', 'pigna', 0], ['martello', 'matita', 1]], [['libro', 'carota', 0], ['mela', 'dado', 1], ['tazza', 'palloncino', 0], ['zucca', 'arancia', 1]]][v - 1], left = yesNo(4, 'lato');
      return { html: [rows(S.map(([h, l, q], i) => { const L = left[i] ? h : l, R = left[i] ? l : h, r = q ? h : l; return { say: `Che cosa è ${q ? 'più pesante' : 'più leggero'}: ${PESO[L][2]} o ${PESO[R][2]}? Cerchia.`, key: PESO[r][2], fact: { t: 'bal', q: q ? 'heavy' : 'light', l: L, r: R }, lead: (w, ih) => bal(PESO[L][0], PESO[R][0], left[i] ? -1 : 1, 270, ih), opts: (left[i] === (i % 2 === 0) ? [L, R] : [R, L]).map((k) => pOpt(PESO[k][0], k, k === r, 104)) }; }), { avail: 704, leadW: 276 })] };
    }
    if (lv === 2) {
      const S = [[['zucca', 'tazza', 'L'], ['martello', null, '='], ['mela', 'palloncino', 'R']], [['libro', 'foglia', 'R'], ['arancia', 'matita', 'L'], ['tazza', null, '=']], [['carota', null, '='], ['zucca', 'pigna', 'R'], ['martello', 'calzino', 'L']], [['mela', 'fragola', 'L'], ['libro', 'dado', 'R'], ['matita', null, '=']], [['tazza', 'foglia', 'R'], ['zucca', null, '='], ['arancia', 'palloncino', 'L']]][v - 1], at = spots(3, 3);
      return { html: [rows(S.map(([h, l0, k], i) => { const l = l0 || h, L = k === 'R' ? l : h, R = k === 'R' ? h : l, t = { L: -1, '=': 0, R: 1 }[k], a = PESO[h][4] === 'a'; return {
        say: k === '=' ? `Qui ci sono due ${PESO[h][3]} ugual${a ? 'i' : 'i'}. Ne mettiamo un${a ? 'a' : 'o'} in ogni piatto. Come sta la bilancia?` : `Mettiamo ${PESO[L][2]} nel piatto a sinistra e ${PESO[R][2]} nel piatto a destra. Come sta la bilancia?`, key: k === '=' ? 'la bilancia è in equilibrio: pesano lo stesso' : `scende ${nel(k)}, con ${PESO[h][2]}`, fact: { t: 'tilt', l: L, r: R },
        lead: () => flex([pic(PESO[L][0], 78), pic(PESO[R][0], 78)], 12), leadW: 172, opts: seat(t, [-1, 0, 1].filter((x) => x !== t), at[i]).map((x) => dOpt(['scende a sinistra', 'in equilibrio', 'scende a destra'][x + 1], x === t, (w) => bal(null, null, x, w - 2, 104))) }; }), { avail: 704, optH: 140 })] };
    }
    const CUB = Object.fromEntries([['dado', 'pigna', 'arancia'], ['carota', 'mela', 'arancia'], ['matita', 'fragola', 'calzino'], ['mela', 'arancia', 'tazza'], ['dado', 'fragola', 'pigna']][v - 1].map((k) => [k, CUBI[k]])), E = Object.keys(CUB), base = Object.values(CUB), O = [[1, 0, 2], [2, 0, 1], [0, 2, 1], [1, 2, 0], [2, 1, 0]][v - 1], heavy = v % 2 === 1;
    return { html: [rows([...O.map((j) => ({ say: `Quanti cubetti pesano come ${PESO[E[j]][2]}? Scrivi il numero.`, key: String(base[j]), fact: { t: 'cubes' }, lead: (w, ih) => bal(PESO[E[j]][0], { cubes: base[j] }, 0, 300, ih).replace('<svg', `<svg data-im-bal="${E[j]}|k${base[j]}|0"`), leadW: 320, tail: () => box(String(base[j]), { w: 84, h: 84 }) })),
      { say: `Quale delle tre cose è la più ${heavy ? 'pesante' : 'leggera'}? Cerchiala.`, key: PESO[E[heavy ? 2 : 0]][2], fact: { t: 'most', q: heavy ? 'heavy' : 'light', n: CUB }, opts: mix([0, 1, 2]).map((j) => pOpt(PESO[E[j]][0], E[j], j === (heavy ? 2 : 0), 112)) }], { avail: 704 })] };
  },
};

/* ------------------------------------------------------------------ K-885: what goes in (litres, about) and the size of the thing in cm */
const VOL = { ske: ['nel cucchiaio', 0.015, 15], kop: ['nella tazza', 0.2, 10], glas: ['nel bicchiere', 0.25, 13], skaal: ['nella ciotola', 1, 20], kande: ['nella brocca', 1.8, 25], gryde: ['nella pentola', 5, 30], spand: ['nel secchio', 10, 32], balje: ['nella bacinella', 20, 50] };
const vHtml = (ks, k, w, h) => { const mx = Math.max(...ks.filter((q) => q !== 'ske').map((q) => VOL[q][2])); return vessel(k, k === 'ske' ? 62 : Math.max(62, Math.round(Math.min(w, h, 150) * VOL[k][2] / mx))); }, vesOpt = (ks, k, r) => dOpt(VWORD[k], k === r, (w, h) => vHtml(ks, k, w, h));
PAGES['K-885'] = {
  mode: 'piu-acqua', title: 'Dove ci sta più acqua?',
  how: {
    1: 'Immaginiamo di riempire d’acqua tutti e due. Il bambino cerchia quello in cui ci sta più acqua. Dopo proviamo: riempiamo il piccolo e versiamo l’acqua nel grande. C’è ancora posto? Allora abbiamo la risposta.',
    2: 'Adesso le cose sono tre. Il bambino cerchia quella in cui ci sta più acqua, oppure quella in cui ce ne sta meno. Ascoltiamo bene la domanda.',
    3: 'Nelle prime due righe il bambino mette in ordine: scrive 1 dove ci sta meno acqua, 2 e 3 dove ce ne sta di più. Nella terza riga conta i bicchieri. Alla fine si prova davvero: quanti bicchieri riempiono la nostra brocca?',
  },
  need: { 1: 'Acqua, un bicchiere, una ciotola e un secchio. Un adulto resta sempre accanto e alla fine vuota tutto.', 2: 'Acqua e tre recipienti da riempire. Un adulto resta sempre accanto e alla fine vuota tutto.', 3: 'Acqua o riso, un bicchiere e una brocca. Un adulto resta sempre accanto e alla fine vuota tutto.' },
  talk: { 1: 'Come possiamo sapere se è vero?', 2: 'Con che cosa prenderesti l’acqua per riempire una bacinella? Perché?', 3: 'In una cosa bassa ci può stare più acqua che in una cosa alta? Come mai?' },
  know: 'Travasare è già imparare: diamo tempo, stracci e un grembiule. Chi guarda solo l’altezza si può sbagliare: decide l’acqua.',
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const S = [[['spand', 'glas'], ['kop', 'ske'], ['kande', 'kop'], ['gryde', 'glas']], [['spand', 'kop'], ['skaal', 'ske'], ['gryde', 'skaal'], ['kande', 'glas']], [['gryde', 'kop'], ['spand', 'kande'], ['glas', 'ske'], ['balje', 'gryde']], [['balje', 'kande'], ['skaal', 'glas'], ['spand', 'skaal'], ['kande', 'ske']], [['gryde', 'ske'], ['balje', 'glas'], ['skaal', 'kop'], ['spand', 'kande']]][v - 1], at = spots(4, 2);
      return { html: [rows(S.map(([a, b], i) => ({ say: `Dove ci sta più acqua: ${VOL[at[i] ? b : a][0]} o ${VOL[at[i] ? a : b][0]}?`, key: VOL[a][0], fact: { t: 'holds', q: 'max' }, opts: seat(a, [b], at[i]).map((k) => vesOpt([a, b], k, a)) })), { avail: 704 })] };
    }
    if (lv === 2) {
      const S = [[['kop', 'kande', 'spand', 1], ['ske', 'glas', 'gryde', 0], ['glas', 'skaal', 'spand', 1], ['kop', 'skaal', 'gryde', 0]], [['glas', 'kande', 'spand', 1], ['kop', 'gryde', 'balje', 0], ['ske', 'kop', 'skaal', 1], ['skaal', 'gryde', 'balje', 0]], [['ske', 'skaal', 'spand', 0], ['glas', 'gryde', 'balje', 1], ['kop', 'skaal', 'spand', 0], ['ske', 'glas', 'kande', 1]], [['kop', 'kande', 'balje', 1], ['skaal', 'gryde', 'balje', 0], ['ske', 'kop', 'spand', 0], ['glas', 'skaal', 'gryde', 1]], [['ske', 'kop', 'kande', 0], ['glas', 'kande', 'balje', 1], ['skaal', 'gryde', 'balje', 1], ['glas', 'skaal', 'spand', 0]]][v - 1], at = spots(4, 3);
      return { html: [rows(S.map(([a, b, c, most], i) => { const t = [a, b, c], r = most ? c : a; return { say: `Dove ci sta ${most ? 'più' : 'meno'} acqua?`, key: VOL[r][0], fact: { t: 'holds', q: most ? 'max' : 'min' }, opts: seat(r, mix(t.filter((x) => x !== r)), at[i]).map((k) => vesOpt(t, k, r)) }; }), { avail: 704 })] };
    }
    const S = [[['ske', 'glas', 'kande'], ['kop', 'gryde', 'balje']], [['kop', 'skaal', 'spand'], ['glas', 'kande', 'balje']], [['ske', 'skaal', 'gryde'], ['glas', 'kande', 'spand']], [['kop', 'kande', 'balje'], ['ske', 'glas', 'skaal']], [['glas', 'gryde', 'balje'], ['ske', 'kop', 'kande']]][v - 1], O = [[[1, 2, 0], [2, 0, 1]], [[2, 1, 0], [1, 0, 2]], [[0, 2, 1], [2, 1, 0]], [[1, 0, 2], [2, 0, 1]], [[2, 0, 1], [0, 2, 1]]][v - 1];
    const vis = (k, n) => A.water(k, 0.97, 21 * Math.cbrt(n / A.volume(k)), {}), [a, b, tall] = [[6, 4, 0], [7, 5, 1], [5, 3, 0], [8, 6, 1], [7, 4, 0]][v - 1], hi = ['hoog', 'smal', 'glas', 'smal', 'hoog'][v - 1], lo = ['breed', 'schaal', 'pot', 'breed', 'schaal'][v - 1], left = [1, 0, 0, 1, 1][v - 1], big = [tall ? hi : lo, a, true], sm = [tall ? lo : hi, b, false], o = left ? [big, sm] : [sm, big];
    return { html: [rows([...S.map((t, i) => ({ say: 'Scrivi 1 dove ci sta meno acqua, poi 2, e 3 dove ce ne sta di più.', key: t.map((k, j) => `${j + 1} ${VWORD[k]}`).join(', '), fact: { t: 'ordine', L: O[i][0] >= 0 ? O[i].map((j) => VWORD[t[j]]) : [] }, tail: () => flex(O[i].map((j) => colm([`<div class="im-o" style="width:172px;height:${i === 9 ? 0 : 96}px">${vHtml(t, t[j], 130, 88)}</div>`, box(String(j + 1), { w: 52, h: 42 })], 5)), 12) })),
      { say: 'Conta i bicchieri d’acqua e scrivi i numeri. Dove ci sta più acqua? Cerchia.', key: `${o.map((x) => x[1]).join(' e ')} bicchieri; più acqua dove i bicchieri sono ${a}`, fact: { t: 'cups', q: 'max' }, opts: o.map(([k, n, r]) => dOpt(`${n} bicchieri`, r, () => flex([vis(k, n), colm([cups(n), box(String(n), { w: 62, h: 50 })], 8)], 10))) },
      { say: 'Quanti bicchieri riempiono la nostra brocca? Prima pensa, poi prova.', key: 'i numeri del bambino', fact: { t: 'own' }, leadW: 190, lead: () => flex([vessel('glas', 62), vessel('kande', 104)], 14), tail: () => ['Penso', 'Provo'].map((x) => colm([`<span style="font-weight:800;font-size:17px;line-height:22px">${x}</span>`, box(null, { w: 110, h: 84 })], 5)).join('<span style="width:22px"></span>') }], { avail: 704 })] };
  },
};
module.exports = { PAGES, thingN, PESO, VOL };

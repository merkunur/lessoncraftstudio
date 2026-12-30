/** _it-mat-1-k-a.js: Italian matematica for the last year of the scuola dell'infanzia, part a (batch it-mat-1): K-157, K-088, K-129, K-161, K-822, K-153, K-154, K-958. The insegnante reads every task aloud; copy 1 of a level keeps to the numbers of the source line. */
'use strict';
const K = require('./_it-mat-1-kit.js'), G = require('./_it-mat-1-disegni.js');
const { T, W, A, SK, D, rows, look, num, nOpt, pic, pOpt, dOpt, spots, yesNo, near, numOpts, deal, ri, pick, mix, seat, many, until, THING, NUMS, piu, uno, quanti, fin, il, i: gli, pre, up, list, box, draw, flex, colm, svg, fact, kid, note, say, page } = K;
const { FA, seats, kidSet, outlines, emptyDie, dots, zero, plate, crossed, frame, arr, grid, solid, brick, B1, B2, fits, cnt, bpic, sameB, stick, DIR, gridPic, arrow, walkGrid, blocked, cushion, PRINT, vessel } = G;
const PAGES = {}, cap = (s) => `<div class="im-t" data-im-box style="text-align:left;width:${W}px;line-height:22px;font-size:17px">${s}</div>`, V = () => (page().v - 1) % 5 + 1;
const POS = ['a sinistra', 'in mezzo', 'a destra'];

/* ------------------------------------------------------------------ K-157 */
PAGES['K-157'] = {
  mode: 'quanti-siamo', title: 'Quanti siamo oggi? Facciamo l’appello',
  how: {
    1: 'Prima ci contiamo davvero: seduti in cerchio, ognuno dice un numero e mette un sasso nel cestino. Poi contiamo insieme i bambini delle prime due righe. In basso il bambino colora una figura per ogni bambino del suo tavolo; possono restare figure bianche.',
    2: 'Un cuscino vuoto vuol dire che un bambino manca. Contiamo i cuscini vuoti. Poi contiamo i bambini del nostro gruppo: il bambino colora una figura per ognuno e scrive il numero, oppure disegna altrettante stanghette.',
    3: 'Il bambino scrive quanti sono presenti e quanti sono assenti, oppure disegna altrettante stanghette. In basso facciamo l’appello del nostro gruppo: una figura colorata per ogni presente, una crocetta per ogni assente. Le altre figure restano bianche.',
  },
  need: 'Matite colorate, sassi e un cestino. Se siamo più delle figure, contiamo i bambini di un solo tavolo.',
  talk: { 1: 'Se ci scambiamo di posto, quanti siamo? Sempre lo stesso numero? Come possiamo saperlo?', 2: 'Quante sedie ci servono oggi? Come lo sai?', 3: 'Come scopriamo quanti mancano, se non ci ricordiamo tutti i nomi?' },
  know: { 1: 'Per i più piccoli bastano le prime due righe, contate insieme ad alta voce.', 2: 'Chi manca non è una sorpresa triste: diciamo il suo nome e gli mandiamo un saluto.', 3: 'Presenti e assenti insieme fanno sempre il numero dei cuscini.' },
  fn(lv) {
    const at = spots(2, 3), v = V(), P1 = [[3, 5], [2, 4], [5, 3], [4, 2], [3, 4]][v - 1], P2 = [[4, 1], [3, 2], [2, 3], [1, 4], [4, 1]], P2b = [[3, 2], [2, 3], [4, 1], [3, 2], [1, 4]], P3 = [[[6, 2], [5, 3]], [[7, 1], [4, 2]], [[5, 3], [6, 1]], [[4, 4], [7, 1]], [[5, 2], [6, 2]]][v - 1];
    const S = lv === 1 ? P1.map((n) => [n, 0]) : lv === 2 ? [P2[v - 1], P2b[v - 1]] : P3;
    const top = rows(S.map(([n, g], i) => ({
      say: lv === 1 ? 'Quanti bambini ci sono? Cerchia il numero.' : lv === 2 ? 'Quanti bambini mancano oggi? Cerchia il numero.' : 'Quanti bambini sono presenti? Quanti sono assenti? Scrivi i numeri.',
      key: lv === 1 ? `${n}` : lv === 2 ? `${g} ${g === 1 ? 'assente' : 'assenti'} (${n} ${n === 1 ? 'presente' : 'presenti'})` : `${n} presenti, ${g} ${g === 1 ? 'assente' : 'assenti'}`,
      fact: { t: ['kids', 'gone', 'both'][lv - 1] }, lead: () => seats(kidSet(n), g, lv === 1 ? 60 : n + g > 5 ? 52 : 56),
      ...(lv < 3 ? { opts: lv === 1 ? seat(n, near(n, 2, 1, 6), at[i]).map((x) => ({ w: String(x), right: x === n, html: () => A.card(x, 58, { dots: 1 }) })) : numOpts(g, 3, at[i], 0, 5) } : { tail: () => flex([kid(kidSet(1)[0], 44), box(String(n), { w: 52, h: 56 }), cushion(44), box(String(g), { w: 52, h: 56 })], 8) }),
    })), { avail: lv === 1 ? 220 : 252, leadW: lv === 1 ? 320 : 300 });
    const n = [10, 15, 20][lv - 1], left = lv === 1 ? 450 : lv === 2 ? 370 : 366, r = n / 5;
    say(lv === 1 ? 'Colora una figura per ogni bambino del tuo tavolo.' : lv === 2 ? 'Colora una figura per ogni bambino che oggi è qui. Quanti siamo? Scrivi il numero.' : 'Colora una figura per ogni bambino presente. Fai una crocetta su una figura per ogni bambino assente. Scrivi i numeri.'); note('In basso: i numeri del vostro gruppo.');
    return { html: [top, outlines(n, 5, Math.floor((left - (r - 1) * 6) / r)), lv === 1 ? '' : `<div style="display:flex;gap:14px;align-items:center;justify-content:center;width:${W}px">${K.text(lv === 2 ? 'Oggi siamo' : 'Presenti')}${box(null, { w: 70, h: 50 })}${lv === 3 ? K.text('Assenti') + box(null, { w: 70, h: 50 }) : ''}</div>`] };
  },
};

/* ------------------------------------------------------------------ K-088 */
const MOSSE = [['hoppa', 'Salta'], ['klappa', 'Batti le mani'], ['stampa', 'Batti i piedi'], ['boj', 'Piega le ginocchia'], ['strack', 'Alza le braccia'], ['kna', 'Alza un ginocchio']];
const FUORI = [['lov', 'Salta in un mucchio di foglie'], ['pol', 'Salta oltre una pozzanghera'], ['groda', 'Salta come una rana'], ['gren', 'Salta oltre un ramo'], ['kasta', 'Lancia in aria le foglie']];
const volte = (n) => `${n} ${n === 1 ? 'volta' : 'volte'}`;
PAGES['K-088'] = {
  mode: 'salto-conto', title: 'Salto, batto le mani e conto',
  how: {
    1: 'Guardiamo la figura e troviamo la mossa. Il bambino conta i puntini del dado e fa la mossa altrettante volte. Contiamo tutti ad alta voce: uno, due, tre … Alla fine colora altrettante caselle.',
    2: 'Usciamo con il foglio e un dado grande. Il bambino tira il dado, disegna i puntini sul dado vuoto e fa la mossa altrettante volte. Poi colora le caselle e scrive il numero.',
    3: 'I due dadi insieme dicono quante mosse si fanno. Il bambino parte dal primo dado e conta in avanti: se il primo mostra quattro, diciamo cinque, sei … Poi scrive quante mosse ha fatto in tutto.',
  },
  need: { 1: 'Una matita colorata e spazio per muoversi.', 2: 'Un dado grande, una matita e qualcosa di rigido su cui scrivere.', 3: 'Una matita e spazio per muoversi.' },
  talk: { 1: 'Quale mossa era più facile da contare? Perché?', 2: 'Quale mossa hai fatto più volte? Dove lo vedi sul foglio?', 3: 'Devi contare di nuovo i puntini del primo dado? Come sai già quanti sono?' },
  know: 'Una mossa, un numero: chi conta troppo in fretta rallenta insieme a noi. Una mossa difficile si cambia: chi è seduto alza le mani o batte sul tavolo.',
  fn(lv) {
    const v = V(), first = lv === 1 && v === 1, L = lv === 2 ? [...deal(FUORI, 2, 'fuori', false), ...deal(MOSSE.filter((x) => ['hoppa', 'stampa', 'kna', 'boj'].includes(x[0])), 2, 'dentro', false)] : first ? MOSSE.slice(0, 3) : deal(MOSSE, lv === 1 ? 3 : 4, 'mosse', false);
    const N = lv === 1 ? [[3, 5, 2], [2, 3, 1], [4, 6, 2], [5, 3, 6], [4, 2, 5]][v - 1] : [], two = lv === 3 ? [[[3, 2], [4, 1], [3, 3], [5, 2]], [[2, 2], [5, 1], [4, 3], [6, 2]], [[4, 2], [2, 3], [5, 3], [3, 1]], [[6, 1], [3, 3], [2, 1], [5, 4]], [[5, 2], [4, 4], [6, 3], [2, 4]]][v - 1] : [], px = lv === 1 ? 84 : 72, w0 = ri(0, 7);
    return { html: [rows(L.map(([id, w], i) => ({
      say: lv === 1 ? `${w} tante volte quanti sono i puntini. Poi colora altrettante caselle.` : lv === 2 ? `Tira il dado. ${w} tante volte quanti sono i puntini.` : `${w} tante volte quanti sono i puntini dei due dadi insieme.`,
      key: lv === 1 ? `${volte(N[i])}, ${N[i]} ${N[i] === 1 ? 'casella' : 'caselle'}` : lv === 2 ? '' : volte(two[i][0] + two[i][1]),
      fact: lv === 1 ? { t: 'die', n: [N[i]] } : lv === 3 ? { t: 'die', n: two[i] } : { t: 'own' },
      lead: (a, h) => FA.bevaeg(id, a, Math.min(h, 150), w0 + i),
      tail: () => (lv === 1 ? flex([D.die(N[i], px), dots(6, 40, N[i])], 26) : lv === 2 ? flex([emptyDie(px), dots(6, 38), box(null, { w: 54, h: 56 })], 18) : flex([D.die(two[i][0], px), D.die(two[i][1], px), box(String(two[i][0] + two[i][1]), { w: 66, h: 66 })], 22)),
    })), { avail: 704, leadW: 210 })], key: lv === 2 ? 'Decide il dado del bambino: puntini, mosse, caselle colorate e numero devono essere d’accordo.' : '' };
  },
};

/* ------------------------------------------------------------------ K-129 */
const CIBI = ['mela', 'biscotto', 'fragola', 'pera', 'carota', 'pomodoro', 'banana'], optZ = (n, at) => { const o = n === 0 ? mix([1, 2, 3]).slice(0, 2) : [0, n === 1 ? 2 : pick([n - 1, n + 1])]; return seat(nOpt(n, true), mix(o).map((x) => nOpt(x, false)), at); };
PAGES['K-129'] = {
  mode: 'zero', title: 'Lo zero: non c’è niente',
  how: {
    1: 'In ogni riga il bambino cerca il piatto vuoto. Diciamo insieme: qui non c’è niente, qui c’è zero. In basso segue lo zero con il dito dal punto rosso nella direzione della freccia; poi lo ripassa con la matita.',
    2: 'Il bambino conta che cosa c’è nel piatto e cerchia il numero. Se il piatto è vuoto, il numero è zero.',
    3: 'Il bambino ascolta la storia. Quello che ha la crocetta non c’è più: i bambini lo hanno mangiato. Quanti ne restano? Alla fine contiamo all’indietro finché il razzo parte: tre, due, uno, zero!',
  },
  need: 'Una matita. Prima del foglio: una ciotola con poche pigne; ne togliamo una alla volta, finché non ce n’è più nessuna.',
  talk: { 1: 'Di che cosa ce n’è zero nella nostra sezione? Ci sono elefanti?', 2: 'Che cosa è di più: zero biscotti o un biscotto?', 3: 'Che cosa succede quando contiamo all’indietro e arriviamo a zero?' },
  know: 'Lo zero è una scoperta: un numero per dire «niente» e «nessuno». Quando contiamo le cose una a una partiamo sempre da uno.',
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const F = v === 1 ? ['biscotto', 'mela', 'fragola'] : deal(CIBI, 3, 'cibi'), at = spots(3, 3), tr = `<div data-im-task="1" style="display:flex;justify-content:space-between;width:${W - 40}px;margin:0 20px">${[0, 1, 2, 3].map(() => zero(112)).join('')}</div>`;
      const r = rows(F.map((k, i) => { const o = many(2, () => ri(1, 5)); return { say: `In quale piatto non c’è ${K.un(k).replace(/^un’/, 'nessun’').replace(/^una /, 'nessuna ').replace(/^uno /, 'nessuno ').replace(/^un /, 'nessun ')}? Cerchialo.`, key: `il piatto ${POS[at[i]]}`, fact: { t: 'empty' }, opts: seat(0, o, at[i]).map((n) => dOpt(`${n}`, n === 0, () => plate(k, n, 158))) }; }), { avail: 545 });
      say('Ripassa gli zeri. Comincia dal punto rosso.'); return { html: [r, tr] };
    }
    if (lv === 2) {
      const F = v === 1 ? ['biscotto', 'fragola', 'mela', 'carota', 'pera'] : deal(CIBI, 5, 'cibi'), N = [[0, 2, 1, 0, 4], [3, 0, 5, 2, 0], [0, 4, 0, 1, 3], [2, 5, 0, 3, 0], [1, 0, 4, 0, 2]][v - 1], at = spots(5, 3);
      return { html: [rows(F.map((k, i) => ({ say: `${up(quanti(k))} ci sono nel piatto?`, key: N[i] ? String(N[i]) : '0, niente', fact: { t: 'plate' }, lead: () => plate(k, N[i], 164), opts: optZ(N[i], at[i]) })), { avail: 704, leadW: 214 })] };
    }
    const ST = [[['fragola', 3, 3], ['mela', 4, 1], ['biscotto', 5, 5], ['pera', 4, 3]], [['biscotto', 4, 4], ['fragola', 5, 2], ['carota', 3, 3], ['mela', 5, 1]], [['pomodoro', 5, 4], ['pera', 3, 3], ['fragola', 4, 2], ['biscotto', 5, 5]], [['mela', 3, 2], ['carota', 4, 4], ['pera', 2, 2], ['fragola', 5, 3]], [['fragola', 4, 4], ['biscotto', 5, 1], ['pomodoro', 3, 2], ['mela', 5, 5]]][v - 1], at = spots(4, 3);
    const from = [5, 6, 8, 9, 10][v - 1], seq = Array.from({ length: from + 1 }, (_, i) => from - i), open = v === 1 ? [3, 2] : [mix(seq.slice(1, -2))[0], ...[pick([0, 1, 2])]];
    const r = rows(ST.map(([k, a, out], i) => { const x = a - out, f = fin(k, 2); return { say: `Nel piatto c’erano ${NUMS[a]} ${piu(k)}. ${out === a ? `I bambini ${f === 'e' ? 'le' : 'li'} hanno mangiat${f} tutt${f}.` : out === 1 ? `I bambini ne hanno mangiat${fin(k, 1)} un${fin(k, 1)}.` : `I bambini ne hanno mangiat${f} ${NUMS[out]}.`} Quant${f} ne restano?`, key: x ? String(x) : '0, niente', fact: { t: 'left', a, out }, lead: () => crossed(THING[k][0], a, out), opts: optZ(x, at[i]) }; }), { avail: 560, leadW: 246 });
    say('Conta all’indietro fino a zero. Scrivi i numeri che mancano.'); note(seq.join(', '));
    const bw = Math.min(56, Math.floor((W - 130) / seq.length) - 6);
    return { html: [r, `<div data-im-task="1" data-im-countdown="${seq.join(',')}" style="display:flex;gap:6px;align-items:center;width:${W}px;justify-content:center">${seq.map((x) => (open.includes(x) ? box(String(x), { w: bw, h: 58 }) : `<span class="im-o" style="width:${bw}px;height:58px">${num(x, bw - 8, { k: x > 9 ? 0.6 : 0.72 })}</span>`)).join('')}${pic('vehicles/rocket', 100)}</div>`] };
  },
};

/* ------------------------------------------------------------------ K-161 */
const SEZ = ['pastello', 'trenino', 'dado', 'orsetto', 'palla', 'libro', 'tazza', 'macchinina'];
PAGES['K-161'] = {
  mode: 'che-cosa-cambia', title: 'Prima e dopo: che cosa è cambiato?',
  how: {
    1: 'A sinistra vediamo com’era prima, a destra com’è adesso. Il bambino scopre quanti ne sono arrivati e cerchia il numero.',
    2: 'In qualche riga ne sono arrivati, in qualche riga ne hanno tolti. Il bambino prima racconta che cosa è successo, poi cerchia quanti.',
    3: 'Sullo scaffale ci sono tre tipi di cose e solo un tipo è cambiato. Il bambino lo cerchia e scrive quanti ne sono arrivati o quanti ne hanno tolti.',
  },
  need: 'Una matita. Prima si gioca con cose vere: tre libri sul tavolo, tutti chiudono gli occhi e noi ne aggiungiamo uno o ne togliamo uno.',
  talk: { 1: 'Come vedi quali sono quelli nuovi?', 2: 'Come capisci se ne sono arrivati o se ne hanno tolti?', 3: 'Come fai a essere sicuro che le altre cose non sono cambiate?' },
  know: 'Si confronta a due a due: una cosa di prima, una cosa di adesso. Quello che resta senza compagno è il cambiamento.',
  fn(lv) {
    const v = V();
    if (lv < 3) {
      const n = lv === 1 ? 4 : 5, L = deal(SEZ, n, 'cose'), at = spots(n, 3);
      const S = lv === 1 ? [[[1, 3], [3, 6], [3, 4], [2, 6]], [[2, 4], [1, 4], [4, 5], [2, 5]], [[3, 5], [2, 3], [2, 6], [1, 4]], [[4, 6], [1, 5], [3, 4], [2, 5]], [[1, 2], [3, 6], [4, 6], [1, 5]]][v - 1] : [[[6, 5], [4, 1], [3, 6], [5, 7], [6, 2]], [[2, 5], [7, 5], [4, 3], [3, 7], [5, 6]], [[8, 5], [4, 6], [6, 2], [3, 4], [5, 3]], [[3, 7], [5, 4], [6, 8], [7, 4], [2, 3]], [[5, 1], [6, 7], [4, 7], [8, 6], [3, 5]]][v - 1];
      return { html: [rows(L.map((p, i) => { const [a, b] = S[i], d = Math.abs(b - a), plus = b > a, q = THING[p][0], f = fin(p, d), f2 = fin(p, 2); return {
        say: lv === 1 ? `${up(quanti(p))} sono arrivat${f2}?` : `Guarda ${gli(p)}: ne sono arrivat${f2} o ne hanno tolt${f2}? Quant${f2}? Cerchia il numero.`, key: `${d} ${plus ? (d === 1 ? 'arrivat' : 'arrivat') : 'tolt'}${f} (prima ${a}, adesso ${b})`, fact: { t: 'change', from: a, to: b },
        lead: (w0, h) => flex([frame(grid(Array(a).fill(q), lv === 1 ? 44 : 32, lv === 1 ? 3 : 4), 164, h), arr, frame(grid(Array(b).fill(q), lv === 1 ? 44 : 32, lv === 1 ? 3 : 4), 164, h)], 6),
        opts: numOpts(d, 3, at[i], 1, 6) }; }), { avail: 704, leadW: 380 })] };
    }
    const at = spots(3, 3), Q = [0, 1, 2].map((i) => { if (v === 1 && i === 0) return { T3: seat('macchinina', ['tazza', 'palla'], at[0]), n: seat(2, [1, 3], at[0]), d: 1, pl: false, j: at[0] }; const H8 = deal(SEZ, 8, 'scaffale'), T3 = [0, 1, 2].map((j) => H8[(i * 3 + j) % 8]), d = ri(1, 2), pl = yesNo(3, 'pm')[i], n = T3.map((_, j) => (j === at[i] && !pl ? ri(d, 3) : ri(1, 3))); return { T3, n, d, pl, j: at[i] }; });
    return { html: [rows(Q.map((q) => { const a = q.T3.flatMap((p, j) => Array(q.n[j]).fill(THING[p][0])), after = q.n.map((x, j) => (j === q.j ? x + (q.pl ? q.d : -q.d) : x)), b = q.T3.flatMap((p, j) => Array(after[j]).fill(THING[p][0])); return {
      say: 'Che cosa è cambiato? Cerchialo. Ne sono arrivati o ne hanno tolti? Quanti? Scrivi il numero.', key: `${uno(q.T3[q.j])}: ${q.d} ${q.pl ? 'arrivat' : 'tolt'}${fin(q.T3[q.j], q.d)}`, fact: { t: 'shelf', a: q.n, b: after, w: q.T3.map(uno) },
      lead: (w0, h) => flex([frame(grid(mix(a), 37, 3), 128, h), arr, frame(grid(mix(b), 37, 3), 128, h)], 6), opts: q.T3.map((p, j) => pOpt(THING[p][0], uno(p), j === q.j, 60)), tail: () => box(String(q.d), { w: 58, h: 62 }) }; }), { avail: 704, leadW: 306, optW: 64, optH: 120 })] };
  },
};

/* ------------------------------------------------------------------ K-822 */
const BASI = [['barattolo', 'il barattolo', 'cerchio', (px) => pic('At the Supermarket/can', px)], ['dado', 'il dado', 'quadrato', (px) => pic('toys/dice', px)], ['cono', 'il cono di legno', 'cerchio', (px) => solid('kegel', px)], ['tamburo', 'il tamburo', 'cerchio', (px) => pic('music/drum', px)], ['secchio', 'il secchio', 'cerchio', (px) => vessel('spand', px)],
  ['mattone', 'il mattone', 'rettangolo', (px) => brick(px)], ['piramide', 'la piramide di legno', 'quadrato', (px) => solid('pyramide', px)]], byW = (w) => BASI.find((x) => x[0] === w);
const S3 = { dado: 'wuerfel', palla: 'kugel', cilindro: 'zylinder', cono: 'kegel', scatola: 'quader', piramide: 'pyramide' };
const INDOV = [['Rotolo da tutte le parti. Non ho nessuna punta.', 'palla'], ['Ho una punta e una base rotonda.', 'cono'], ['Ho due cerchi, uno sotto e uno sopra. Se mi metti sul fianco, rotolo.', 'cilindro'], ['Ho sei facce, tutte uguali e tutte quadrate.', 'dado'], ['La mia base è un quadrato. Le altre facce sono triangoli e si incontrano in una punta.', 'piramide'], ['Il mio timbro è un rettangolo. Non ho cerchi e non ho triangoli.', 'scatola']];
PAGES['K-822'] = {
  mode: 'timbro', title: 'Il timbro delle cose: che forma lascia?',
  how: {
    1: 'Il bambino immagina di intingere la base della cosa nella tempera e di premerla sul foglio. Che forma lascia? La cerchia. Dopo proviamo davvero con la tempera.',
    2: 'Adesso vediamo prima il timbro. Il bambino cerca la cosa che ha la base con quella forma e la cerchia.',
    3: 'Leggiamo l’indovinello due volte. Il bambino guarda i solidi di legno e cerchia quello giusto. Intanto può tenere in mano i solidi veri.',
  },
  need: 'Cose vere: un barattolo, un dado grande, blocchi di legno. Tempera in un piatto e un foglio grande.',
  talk: { 1: 'Che forma viene se timbri con il fianco e non con la base?', 2: 'Quale cosa può lasciare un cerchio e anche un rettangolo? (Il barattolo: il cerchio quando lo appoggiamo, il rettangolo quando lo facciamo rotolare.)', 3: 'Perché è difficile fare un timbro con la palla?' },
  know: 'Diciamo «la base» e «la faccia» mentre le tocchiamo con la mano. Il quadrato è anche un rettangolo con i lati tutti uguali: chi lo dice ha ragione.',
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const L = [['barattolo', 'dado', 'mattone', 'tamburo'], ['dado', 'secchio', 'mattone', 'cono'], ['tamburo', 'mattone', 'piramide', 'barattolo'], ['mattone', 'cono', 'dado', 'secchio'], ['piramide', 'barattolo', 'mattone', 'tamburo']][v - 1].map(byW), at = spots(4, 3);
      return { html: [rows(L.map((x, i) => ({ say: `Guarda la base ${pre('di', x[1])}. Che forma lascia sul foglio?`, key: `${x[0]}: ${x[2]}`, fact: { t: 'base', w: x[0] }, lead: (w, h) => x[3](Math.min(118, h)), opts: seat(x[2], x[2] === 'cerchio' ? mix(['quadrato', 'triangolo', 'rettangolo']).slice(0, 2) : ['cerchio', 'triangolo'], at[i]).map((s) => dOpt(s, s === x[2], (w, h) => PRINT[s](Math.min(w, h, 96)))) })), { avail: 704, leadW: 170 })] };
    }
    if (lv === 2) {
      const Q = [[['rettangolo', 'mattone', ['dado', 'tamburo']], ['cerchio', 'barattolo', ['piramide', 'mattone']], ['quadrato', 'dado', ['cono', 'secchio']], ['cerchio', 'cono', ['dado', 'mattone']]], [['cerchio', 'secchio', ['dado', 'mattone']], ['quadrato', 'piramide', ['cono', 'barattolo']], ['rettangolo', 'mattone', ['tamburo', 'piramide']], ['quadrato', 'dado', ['secchio', 'tamburo']]], [['quadrato', 'dado', ['barattolo', 'cono']], ['cerchio', 'tamburo', ['mattone', 'piramide']], ['cerchio', 'barattolo', ['dado', 'mattone']], ['rettangolo', 'mattone', ['cono', 'dado']]], [['cerchio', 'cono', ['piramide', 'mattone']], ['rettangolo', 'mattone', ['secchio', 'dado']], ['quadrato', 'piramide', ['tamburo', 'cono']], ['cerchio', 'secchio', ['mattone', 'dado']]], [['rettangolo', 'mattone', ['piramide', 'barattolo']], ['quadrato', 'dado', ['tamburo', 'secchio']], ['cerchio', 'tamburo', ['dado', 'mattone']], ['quadrato', 'piramide', ['barattolo', 'cono']]]][v - 1], at = spots(4, 3);
      return { html: [rows(Q.map(([s, r, w], i) => ({ say: `Sul foglio c’è un ${s}. Quale cosa ha lasciato questo timbro? Cerchiala.`, key: `${s}: ${r}`, fact: { t: 'print', s }, lead: (w0, h) => PRINT[s](Math.min(110, h)), opts: seat(r, w, at[i]).map((x) => dOpt(x, x === r, (w1, h) => byW(x)[3](Math.min(w1, h, 110)))) })), { avail: 704, leadW: 160 })] };
    }
    const L = v === 1 ? INDOV.slice(0, 4) : deal(INDOV, 4, 'indovinelli'), at = spots(4, 3);
    return { html: [rows(L.map(([q, r], i) => ({ say: q + ' Chi sono?', key: r, fact: { t: 'riddle' }, opts: seat(r, mix(Object.keys(S3).filter((x) => x !== r && !(r === 'scatola' && x === 'dado') && !(r === 'dado' && x === 'scatola'))).slice(0, 2), at[i]).map((x) => dOpt(x, x === r, (w, h) => solid(S3[x], Math.min(w, h, 112)))) })), { avail: 704 })] };
  },
};

/* ------------------------------------------------------------------ K-153 */
const BN = { k: ['cubo rosso', 'cubi rossi', 'Quanti'], b: ['mattoncino blu', 'mattoncini blu', 'Quanti'], l: ['tavola verde', 'tavole verdi', 'Quante'], p: ['colonna gialla', 'colonne gialle', 'Quante'], d: ['tetto arancione', 'tetti arancioni', 'Quanti'] };
PAGES['K-153'] = {
  mode: 'costruisco', title: 'Costruisco come nella figura',
  how: {
    1: 'Il bambino costruisce con blocchi veri quello che vede in alto. Diciamo ad alta voce dove mettiamo i blocchi: sopra, sotto, accanto. Poi cerca la figura piccola uguale a quella grande e la cerchia. Se i colori non ci sono, basta la forma.',
    2: 'Il bambino guarda la figura e conta quanti blocchi di ogni tipo servono. Cerchia il numero, va a prendere i blocchi e costruisce.',
    3: 'Dove c’è la linea tratteggiata manca un blocco. Il bambino cerchia il blocco che ci sta proprio e poi costruisce tutto.',
  },
  need: 'Blocchi di legno: cubi, mattoncini, tavole, colonne e tetti.',
  talk: { 1: 'Quale blocco hai messo per primo? Si può cominciare da quello più in alto?', 2: 'Metti un blocco davanti e uno dietro alla tua costruzione. Quale vedi?', 3: 'Racconta a un amico come hai costruito: che cosa c’è sotto? E sopra? E accanto?' },
  know: 'I più piccoli costruiscono accanto a noi, un blocco alla volta: blu sotto, rosso sopra. Due bambini possono giocare con un paravento in mezzo: uno racconta, l’altro costruisce uguale.',
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const first = [['b', 0, 0], ['k', 0, 1], ['k', 2, 0]], M = v === 1 ? [first, [['b', 0, 0], ['k', 1, 1], ['k', 2, 0]], [['k', 0, 0], ['b', 0, 1], ['k', 2, 0]]] : (() => { const D4 = deal(B1, 4, 'casa'); return [D4[0], ...D4.slice(1).filter((b) => !sameB(b, D4[0])).slice(0, 2)]; })(), at = spots(1, 3)[0], m = M[0];
      const top = look(`<div data-im-model='${JSON.stringify(m)}'>${bpic(m, 420, 325)}</div>`, 355); say('Costruisci quello che vedi nella figura grande.');
      return { html: [top, rows([{ say: 'Quale figura piccola è uguale a quella grande? Cerchiala.', key: `la figura ${POS[at]}`, fact: { t: 'same' }, opts: seat(m, M.slice(1), at).map((b) => dOpt(JSON.stringify(b), b === m, (w, h) => bpic(b, w, h))) }], { avail: 180 }), flex(m.map((b) => A.los(b[0], 40)), 26, `width:${W}px;height:110px;background:#F7F1E3;border-radius:14px`)] };
    }
    if (lv === 2) {
      const m = v === 1 ? [['k', 0, 0], ['k', 2, 0], ['l', 0, 1], ['k', 1, 2], ['d', 0.5, 3]] : deal(B2, 1, 'casa')[0], kinds = v === 1 ? ['k', 'd'] : mix([...new Set(m.map((b) => b[0]))]).slice(0, 2), at = spots(2, 3);
      say('Costruisci quello che vedi nella figura.'); return { html: [look(`<div data-im-model='${JSON.stringify(m)}'>${bpic(m, 460, 350)}</div>`, 380), rows(kinds.map((k, i) => ({ say: `${BN[k][2]} ${BN[k][1]} ti servono?`, key: `${cnt(m, k)} ${BN[k][cnt(m, k) === 1 ? 0 : 1]}`, fact: { t: 'blocks', k }, lead: () => A.los(k, k === 'l' ? 40 : 46), opts: numOpts(cnt(m, k), 3, at[i], 1, 5) })), { avail: 290, leadW: 170 })] };
    }
    const L = deal(B2, 3, 'casa'), at = spots(3, 3), gaps = until(() => { const g = L.map((m) => ri(0, m.length - 1)); return new Set(L.map((m, i) => m[g[i]][0])).size === 3 ? g : null; });
    return { html: [rows(L.map((m, i) => { const g = gaps[i], r = m[g][0], w = mix(['k', 'b', 'l', 'p', 'd'].filter((k) => k !== r && !fits(k, r))).slice(0, 2); return { say: 'Quale blocco manca? Cerchialo e poi costruisci tutto.', key: BN[r][0], fact: { t: 'gap', r, h: A.KL[r] }, lead: (w0, h) => A.bouw(m, Math.floor(Math.min((w0 - 18) / Math.max(...m.map((b) => b[1] + A.KL[b[0]][0])), (h - 14) / Math.max(...m.map((b) => b[2] + A.KL[b[0]][1])))), { gap: g }), opts: seat(r, w, at[i]).map((k) => dOpt(BN[k][0], k === r, () => A.los(k, 32))) }; }), { avail: 704, leadW: 234 })] };
  },
};

/* ------------------------------------------------------------------ K-154 */
const NAT = { p: ['pigna', (px) => pic(THING.pigna[0], px)], f: ['foglia', (px) => pic(THING.foglia[0], px)], s: ['sasso', (px) => pic('im:sasso', px)], b: ['bastoncino', stick], g: ['ghianda', (px) => pic(THING.ghianda[0], px)], c: ['castagna', (px) => pic('im:castagna', px)] };
const RIT = { 1: [['pf', 'pc', 'sb'], ['fs', 'gf', 'cp'], ['pc', 'sf', 'gb'], ['bf', 'sc', 'pg'], ['cf', 'ps', 'bg']], 2: [['ssf', 'fgg', 'ppc'], ['cbb', 'ggs', 'fpp'], ['bbp', 'sff', 'gcc'], ['pss', 'ffc', 'bgg'], ['ccf', 'spp', 'ggb']], 3: [['fpc', 'sgsb', 'bbfp'], ['pfs', 'gcb', 'ffgs'], ['cbf', 'psgs', 'ccpf'], ['gsp', 'fbfc', 'ssgb'], ['bcg', 'pfpg', 'ggfs']] };
const strip = (seq, open, h) => { const n = seq.length, w = Math.floor((W - (n - 1) * 7) / n); return `<div data-im-task="1" data-im-pattern="${seq.join('')}" data-im-hidden="${open}" style="display:flex;gap:7px;width:${W}px">${seq.map((c, i) => (i >= n - open ? `<div class="im-draw" data-im-draw="1" style="width:${w}px;height:${h}px"></div>` : `<div class="im-o" style="width:${w}px;height:${h}px">${NAT[c][1](Math.min(w - 10, h - 10, 86))}</div>`)).join('')}</div>`; };
PAGES['K-154'] = {
  mode: 'ritmo-bosco', title: 'Pigna, foglia, pigna, foglia: il ritmo del bosco',
  how: {
    1: 'Il bambino mette le cose vere sopra le figure e le dice ad alta voce. Poi continua la fila nelle caselle vuote. Se le cose del bosco non ci sono, si può disegnare.',
    2: 'Diciamo la fila a voce alta e cerchiamo il punto in cui ricomincia da capo. Poi il bambino la continua nelle caselle vuote con le cose vere o con un disegno.',
    3: 'Il bambino trova il pezzo che ritorna sempre e continua la fila. In basso inventa un ritmo suo e un amico lo continua.',
  },
  need: 'Tesori raccolti al parco: pigne, foglie, sassi, bastoncini, ghiande e castagne. Le castagne raccolte servono solo per giocare: non si mangiano.',
  talk: { 1: 'Quali due cose si danno il cambio? Come sai che cosa viene adesso?', 2: 'Trasformiamo la fila in suoni: una cosa è un battito di mani, l’altra un colpo di piedi. Si sente quando ricomincia?', 3: 'Come diventa la fila, se cambi una cosa in tutti i posti?' },
  know: 'Con i più piccoli basta la prima fila, e un passo alla volta: una pigna io, una foglia tu.',
  fn(lv) {
    const open = lv === 1 ? 2 : 3, h = lv === 1 ? 134 : 130, U = RIT[lv][V() - 1], chiavi = [];
    const L = U.map((u) => { const s = Array.from({ length: (u.length === 2 ? 4 : u.length === 3 ? 6 : 6) + open }, (_, j) => u[j % u.length]), k = s.length - open; say(up(s.slice(0, k).map((c) => NAT[c][0]).join(', ')) + ' … Che cosa viene dopo?'); chiavi.push(s.slice(k).map((c) => NAT[c][0]).join(', ')); return strip(s, open, h); });
    note(chiavi.join('; '));
    say('Inventa un ritmo tuo nell’ultima fila.'); const own = lv === 1 ? 6 : 8, w = Math.floor((W - (own - 1) * 7) / own);
    return { html: [...L, cap('Il mio ritmo'), `<div style="display:flex;gap:7px;width:${W}px;margin-top:-6px">${Array.from({ length: own }, () => `<div class="im-draw" data-im-draw="1" style="width:${w}px;height:${lv === 1 ? 168 : 170}px;border-color:${T.teal}"></div>`).join('')}</div>`], key: 'Il ritmo inventato è giusto quando lo stesso pezzo torna almeno due volte.' };
  },
};

/* ------------------------------------------------------------------ K-958 */
const APE = 'insects and bugs/bee', META = [['flowers/tulip', 'tulipano', 'il tulipano'], ['vegetables/mushroom', 'fungo', 'il fungo'], ['spring/leaf', 'foglia', 'la foglia'], ['flowers/sunflower', 'girasole', 'il girasole'], ['fruits/apple', 'mela', 'la mela'], ['flowers/rose', 'rosa', 'la rosa'], ['fruits/strawberry', 'fragola', 'la fragola'], ['fruits/pear', 'pera', 'la pera'], ['vegetables/carrot', 'carota', 'la carota']];
PAGES['K-958'] = {
  mode: 'frecce-ape', title: 'Le frecce guidano l’ape',
  how: {
    1: 'Il bambino mette il dito sull’ape e si sposta di una casella per ogni freccia. Diciamo la direzione ad alta voce: su, giù, a destra, a sinistra. Poi cerchia quello che l’ape ha trovato.',
    2: 'Nella strada manca una freccia. Il bambino segue la strada con il dito, capisce dove deve andare l’ape e cerchia la freccia giusta.',
    3: 'Il bambino inventa una strada che gira intorno ai sassi e disegna le frecce nelle caselle. Un amico la prova con il dito seguendo solo le frecce. Se l’ape non arriva, correggono la strada insieme.',
  },
  need: { 1: 'Una matita. Prima si gioca sul pavimento: un bambino dice la direzione, l’altro cammina da una mattonella all’altra.', 2: 'Una matita e un gettone da spostare sulle caselle.', 3: 'Una matita, una gomma e un amico che prova la strada.' },
  talk: { 1: 'Che cosa succede se due frecce si scambiano di posto?', 2: 'Come hai scoperto quale freccia mancava?', 3: 'L’ape è arrivata al primo tentativo? Che cosa avete cambiato?' },
  know: 'Una freccia vuol dire una casella. Destra e sinistra sono quelle di chi guarda il foglio: un nastro sul polso destro aiuta.',
  fn(lv) {
    const n = 4, P4 = (R) => { const free = []; for (let c = 0; c < n; c++) for (let r = 0; r < n; r++) if (!R.seen.includes([c, r].join())) free.push([c, r]); return mix(free); };
    if (lv < 3) {
      const at = spots(3, 3), k = lv === 1 ? 3 : 4, want = deal(['R', 'U', 'L', 'D'], 3, 'manca', false);
      return { html: [rows([0, 1, 2].map((i) => {
        let gone = -1; const R = until(() => { const q = walkGrid(n, k); if (lv === 1 && V() === 1 && i === 0 && String(q.s) !== '0,3') return null; if (lv === 1) return q; const j = q.w.findIndex((d, x) => x && d === want[i]); if (j < 1) return null; gone = j; return q; });
        const Z = lv === 1 && V() === 1 && i === 0 ? META.slice(0, 3) : lv === 1 ? deal(META, 9, 'mete').slice(i * 3, i * 3 + 3) : deal(META, 3, 'mete' + i), free = P4(R);
        if (lv === 1) { const its = [[...R.s, APE], [...R.e, Z[0][0]], [...free[0], Z[1][0]], [...free[1], Z[2][0]]]; return { say: 'Segui le frecce partendo dall’ape. Che cosa trova?', key: Z[0][1], fact: { t: 'route', s: R.s, w: R.w, at: [[...R.e, Z[0][1]], [...free[0], Z[1][1]], [...free[1], Z[2][1]]] }, lead: () => colm([flex(R.w.map((d) => arrow(d, 34)), 5), gridPic(n, 40, its, { start: R.s })], 8), opts: seat(Z[0], [Z[1], Z[2]], at[i]).map((g) => pOpt(g[0], g[1], g === Z[0], 84)) }; }
        const right = R.w[gone], wr = mix(Object.keys(DIR).filter((d) => d !== right)).slice(0, 2);
        return { say: `L’ape vuole andare ${pre('da', Z[0][2])}. Quale freccia manca?`, key: DIR[right][2], fact: { t: 'missing', s: R.s, w: R.w.map((d, j) => (j === gone ? '?' : d)), e: R.e }, lead: () => colm([flex(R.w.map((d, j) => (j === gone ? '<span class="im-b" style="width:36px;height:36px;border-style:dashed"></span>' : arrow(d, 34))), 5), gridPic(n, 40, [[...R.s, APE], [...R.e, Z[0][0]]], { start: R.s })], 8), opts: seat(right, wr, at[i]).map((d) => dOpt(DIR[d][2], d === right, () => arrow(d, 62))) };
      }), { avail: 700, leadW: 220 })] };
    }
    const Z = V() === 1 ? [META[0], META[3]] : deal(META, 2, 'mete'), m = 5;
    return { html: [0, 1].map((i) => { const { R, stones } = blocked(until(() => { const q = walkGrid(m, i ? 6 : 5); return Math.abs(q.s[0] - q.e[0]) + Math.abs(q.s[1] - q.e[1]) >= 3 ? q : null; }), m, 3 + i);
      say(`${i ? 'Nella griglia in basso' : 'Nella griglia in alto'} l’ape vuole andare ${pre('da', Z[i][2])}. Gira intorno ai sassi. Disegna una freccia in ogni casella.`); note('per esempio ' + R.w.map((d) => DIR[d][2]).join(', '));
      return `<div class="im-row" data-im-task="1"${fact({ t: 'own', s: R.s, e: R.e, w: R.w, stones, m })} style="height:345px;align-items:center;gap:18px;padding:10px">${gridPic(m, 58, [[...R.s, APE], [...R.e, Z[i][0]], ...stones.map((x) => [...x, 'sten'])], { start: R.s })}<div style="flex:1 1 0;display:grid;grid-template-columns:repeat(4,64px);gap:12px;justify-content:center">${Array.from({ length: 12 }, () => '<span class="im-b" data-im-free="1" style="width:64px;height:64px"></span>').join('')}</div></div>`; }), key: 'Va bene ogni strada che gira intorno ai sassi e arriva: si controlla percorrendola. Possono restare caselle vuote.' };
  },
};
module.exports = { PAGES };

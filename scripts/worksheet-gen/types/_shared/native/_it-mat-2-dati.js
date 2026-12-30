/**
 * _it-mat-2-dati.js (batch it-mat-2, classe seconda): G2-940 reading a table and a bar chart, asking the question to an answer · G2-971 our own survey: what the chart says and what it does not say.
 */
'use strict';
const P2 = require('./_it-mat-2-parti.js');
const { K, INK, th, mid, voce, siNo, tavola } = P2;
const { T, W, part, lab, card, cols, col, row, text, read, box, choice, lines, svg, tx, note, page, eq } = K;
const PAGES = {}, IMx = new Proxy({}, { get: (_, k) => require('./_it-mat-1-disegni.js')[k] });
const COL = ['#6C9BD2', '#F2C14E', '#7DB878', '#E2857B', '#B493D3'];
/** a bar chart: values, names under the columns, one line for every step; empty = the child colours it */
function grafico(values, names, o = {}) {
  const step = o.step || 1, top = o.top || Math.ceil(Math.max(...values) / step) + 1, rh = o.rh || 18, bw = o.bw || 96, x0 = 40, y0 = 10, w = x0 + names.length * bw + 10, ph = top * rh, h = y0 + ph + 30, y = (v) => y0 + ph - v / step * rh; let b = '';
  for (let k = 0; k <= top; k++) b += `<line x1="${x0}" y1="${y0 + ph - k * rh}" x2="${x0 + names.length * bw}" y2="${y0 + ph - k * rh}" stroke="#CFC6B6" stroke-width="1.2"/>` + tx(x0 - 8, y0 + ph - k * rh + 5, String(k * step), 14, { a: 'end' });
  names.forEach((nm, i) => { const X = x0 + i * bw + bw * 0.22, bb = bw * 0.56; b += o.empty ? `<path d="M${X} ${y0} V${y0 + ph} M${X + bb} ${y0} V${y0 + ph}" stroke="#A9A196" stroke-width="1.3" stroke-dasharray="4 4" fill="none"/>` : `<rect x="${X}" y="${y(values[i])}" width="${bb}" height="${y0 + ph - y(values[i])}" fill="${COL[i % 5]}" stroke="${INK}" stroke-width="1.8"/>`; if (nm) b += tx(X + bb / 2, y0 + ph + 21, nm, o.fs || 15); else b += `<line x1="${X - 10}" y1="${y0 + ph + 24}" x2="${X + bb + 10}" y2="${y0 + ph + 24}" stroke="${T.inkSoft}" stroke-width="1.8"/>`; });
  b += `<path d="M${x0} ${y0 - 4} V${y0 + ph} H${x0 + names.length * bw + 6}" stroke="${INK}" stroke-width="2.4" fill="none"/>`;
  return svg(w, h, b, { attr: ` data-im-graf="${o.empty ? 'vuoto' : values.join(',')}"`, fact: { t: 'grafico', values: o.empty ? null : values, names } });
}
const domanda = (i, q, inner, h = 54) => voce(i, () => `<div style="flex:1 1 auto">${text(q, { w: 452 })}</div>` + inner(), { h });
const num = (k) => () => { note(String(k)); return box(String(k), { w: 62, h: 38, fact: { t: 'leggi' } }); };

/* ------------------------------------------------------------------ G2-940 */
// [title, columns, [[row, values]], which row and column to colour, questions [text, answer]]
const TB = [
  ['La merenda della gita', ['2A', '2B', '2C'], [['mele', 14, 5, 13], ['banane', 3, 4, 10], ['pere', 6, 8, 2]], ['mele', '2B'], [['Quante pere ci sono in 2C?', 2], ['Quante banane ci sono in 2C?', 10], ['Quante mele ci sono in 2A?', 14], ['Quanti frutti ci sono in tutto in 2B?', 17]]],
  ['Uccelli visti al parco', ['lunedì', 'martedì', 'mercoledì'], [['passeri', 12, 7, 15], ['merli', 4, 6, 3], ['piccioni', 9, 11, 8]], ['merli', 'lunedì'], [['Quanti merli hanno visto martedì?', 6], ['Quanti piccioni hanno visto lunedì?', 9], ['Quanti passeri hanno visto mercoledì?', 15], ['Quanti merli hanno visto in tutto?', 13]]],
  ['I libri della biblioteca di classe', ['scaffale A', 'scaffale B', 'scaffale C'], [['fiabe', 10, 4, 16], ['fumetti', 7, 12, 5], ['libri di animali', 3, 14, 9]], ['fiabe', 'scaffale C'], [['Quanti fumetti ci sono nello scaffale B?', 12], ['Quante fiabe ci sono nello scaffale A?', 10], ['Quanti libri di animali ci sono nello scaffale C?', 9], ['Quanti libri ci sono in tutto nello scaffale A?', 20]]],
  ['Le verdure raccolte nell’orto', ['maggio', 'giugno', 'luglio'], [['zucchine', 2, 8, 16], ['carote', 10, 12, 6], ['pomodori', 0, 5, 20]], ['carote', 'giugno'], [['Quante zucchine hanno raccolto a luglio?', 16], ['Quanti pomodori hanno raccolto a maggio?', 0], ['Quante carote hanno raccolto a maggio?', 10], ['Quante verdure hanno raccolto in tutto a giugno?', 25]]],
  ['A che cosa giochiamo in cortile?', ['1A', '1B', '1C'], [['palla', 9, 12, 8], ['corda', 5, 3, 10], ['campana', 6, 7, 2]], ['corda', '1A'], [['Quanti bambini di 1B giocano a palla?', 12], ['Quanti bambini di 1C giocano a campana?', 2], ['Quanti bambini di 1A giocano a corda?', 5], ['Quanti bambini giocano a corda in tutto?', 18]]],
];
// [title, names, values, [the most, answer], [difference, answer], [all, answer], an example of the child's own question]
const GR = [
  ['Libri letti dalla classe', ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì'], [5, 2, 7, 8, 4], ['In quale giorno hanno letto più libri?', 'giovedì'], ['Quanti libri in più hanno letto lunedì rispetto a martedì?', 3], ['Quanti libri hanno letto in tutta la settimana?', 26], 'Quanti libri hanno letto venerdì? 4'],
  ['Giorni di pioggia', ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio'], [6, 5, 7, 9, 4], ['In quale mese ci sono stati più giorni di pioggia?', 'aprile'], ['Quanti giorni di pioggia in più ci sono stati a marzo rispetto a maggio?', 3], ['Quanti giorni di pioggia ci sono stati in tutto?', 31], 'Quanti giorni di pioggia ci sono stati a febbraio? 5'],
  ['Barche che entrano in porto', ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì'], [3, 6, 4, 2, 9], ['In quale giorno sono arrivate più barche?', 'venerdì'], ['Quante barche in più sono arrivate martedì rispetto a giovedì?', 4], ['Quante barche sono arrivate in tutto?', 24], 'Quante barche sono arrivate mercoledì? 4'],
  ['Piantine nate nei vasi', ['fagioli', 'ceci', 'piselli', 'girasoli', 'zucche'], [8, 3, 5, 6, 2], ['Di quali piantine ne sono nate di più?', 'fagioli'], ['Quanti girasoli in più sono nati rispetto ai ceci?', 3], ['Quante piantine sono nate in tutto?', 24], 'Quanti piselli sono nati? 5'],
  ['Disegni appesi al muro', ['1A', '1B', '2A', '2B', '3A'], [4, 7, 9, 5, 3], ['Quale classe ha appeso più disegni?', '2A'], ['Quanti disegni in più ha la 1B rispetto alla 3A?', 4], ['Quanti disegni sono appesi in tutto?', 28], 'Quanti disegni ha appeso la 2B? 5'],
];
// [title, columns, rows, [answer → question] x 2, difference question [text, a, b, d]]
const DR = [
  ['Mercatino della scuola', ['venerdì', 'sabato'], [['torte', 13, 12], ['biscotti', 14, 6], ['panini', 18, 11]], [['25 torte', 'Quante torte ci sono in tutto nei due giorni?'], ['11 panini', 'Quanti panini ci sono sabato?']], 'Quante cose ci sono in più venerdì rispetto a sabato?'],
  ['Biglietti del teatro', ['sabato', 'domenica'], [['bambini', 20, 25], ['ragazzi', 18, 5], ['adulti', 10, 12]], [['45 bambini', 'Quanti bambini ci sono in tutto nei due giorni?'], ['12 adulti', 'Quanti adulti ci sono domenica?']], 'Quante persone ci sono in più sabato rispetto a domenica?'],
  ['Gli animali arrivati al rifugio', ['maggio', 'giugno'], [['cani', 16, 14], ['gatti', 21, 10], ['conigli', 7, 8]], [['30 cani', 'Quanti cani sono arrivati in tutto nei due mesi?'], ['21 gatti', 'Quanti gatti sono arrivati a maggio?']], 'Quanti animali in più sono arrivati a maggio rispetto a giugno?'],
  ['I vasetti del laboratorio', ['2A', '2B'], [['marmellata', 12, 9], ['miele', 8, 15], ['pesto', 5, 13]], [['23 vasetti di miele', 'Quanti vasetti di miele ci sono in tutto nelle due classi?'], ['5 vasetti di pesto', 'Quanti vasetti di pesto ha la 2A?']], 'Quanti vasetti ha in più la 2B rispetto alla 2A?'],
  ['Le foglie della passeggiata', ['bosco', 'parco'], [['quercia', 17, 13], ['acero', 9, 11], ['pioppo', 14, 4]], [['30 foglie di quercia', 'Quante foglie di quercia ci sono in tutto?'], ['14 foglie di pioppo', 'Quante foglie di pioppo vengono dal bosco?']], 'Quante foglie in più abbiamo raccolto nel bosco rispetto al parco?'],
];
const somma = (R, j) => R.reduce((a, r) => a + r[j + 1], 0);
PAGES['G2-940'] = {
  mode: 'tabella-domanda', title: 'Leggo una tabella: riga, colonna e la mia domanda',
  how: {
    1: 'Un dito scorre lungo la riga, un dito scende lungo la colonna: dove si incontrano c’è il numero che cerchiamo. Il bambino colora prima una riga e una colonna, poi risponde.',
    2: 'Leggiamo insieme il titolo e i nomi sotto le colonne. Una colonna più alta vuol dire un numero più grande. Alla fine il bambino scrive una domanda per un compagno.',
    3: 'Qui si lavora al contrario: c’è la risposta e il bambino cerca la domanda. Prima completa la riga dei totali.',
  },
  need: { 1: 'Due matite colorate.' },
  know: { 1: 'La riga va da sinistra a destra, la colonna va dall’alto in basso.', 2: 'Per confrontare due colonne si può fare una sottrazione, oppure contare le righe tra una colonna e l’altra.', 3: 'Una domanda va bene se la tabella sa rispondere. Le parole possono essere diverse da quelle della soluzione.' },
  talk: { 1: 'Che cosa ci dice il titolo della tabella?', 2: 'A quale domanda questo grafico non sa rispondere?', 3: 'Quali parole vi hanno aiutato a trovare la domanda?' },
  fn(lv) {
    if (lv === 1) { const [t, C, R, [r, c], Q] = th(TB); return { html: [
      part(`Colora la riga «${r}» di giallo e la colonna «${c}» di azzurro.`, () => { note(`gialla: tutta la riga «${r}»; azzurra: tutta la colonna «${c}»; la casella dove si incontrano può avere tutti e due i colori`); return [read(t, { st: 'text-align:center;font-weight:800' }), `<div data-im-own="1" data-im-write="1" style="display:flex;justify-content:center">${tavola([['', ...C], ...R.map((x) => x.map(String))], { w: [168, 150, 150, 150], h: 58, fs: 22, hfs: 19, fact: { t: 'tabella', C, R } })}</div>`]; }),
      part('Leggi la tabella e rispondi.', () => col(Q.map(([q, k], i) => domanda(i, q, num(k), 62)), 9))] }; }
    if (lv === 2) { const [t, N, V2, [q1, a1], [q2, a2], [q3, a3], es] = th(GR); return { html: [
      part('Leggi il grafico e rispondi.', () => [read(t, { st: 'text-align:center;font-weight:800;padding:6px 14px' }), mid(grafico(V2, N, { rh: 19, bw: 112 })),
        card(`<div style="display:flex;flex-direction:column;gap:8px;width:100%">${row([lab(0), text(q1)], 8)}<div style="padding-left:32px">${choice(N, a1, { gap: 8, nw: 1, fs: 17, fact: { t: 'leggi' } })}</div></div>`, { h: 92 }), domanda(1, q2, num(a2)), domanda(2, q3, num(a3))]),
      part('Scrivi una domanda sul grafico. Un compagno risponde.', () => { note('una domanda a cui il grafico sa rispondere, per esempio: ' + es.replace(/^(.*[?]) (.*)$/, '«$1» $2')); return lines(1, '', '', W, 38) + row([text('Risposta:'), box(null, { w: 200, h: 38 })], 10); })] }; }
    const [t, C, R, RD, q] = th(DR), a = somma(R, 0), b = somma(R, 1), hi = Math.max(a, b), lo = Math.min(a, b);
    return { html: [
      part('Completa la riga «in tutto».', () => { note(`${C[0]} ${a}, ${C[1]} ${b}`); return [read(t, { st: 'text-align:center;font-weight:800;padding:6px 14px' }), mid(tavola([['', ...C], ...R.map((x) => x.map(String)), ['in tutto', `[${a}]`, `[${b}]`]], { w: [190, 150, 150], h: 42, fs: 20, hfs: 18, fact: { t: 'tabella', C, R, tot: 1 } }))]; }),
      part('Ecco la risposta. Qual è la domanda?', () => col(RD.map(([r, d], i) => voce(i, () => col([text('Risposta: ' + r + '.'), lines(1, '', d, 590, 36)], 4), { h: 88 })), 9)),
      part(q, () => row([eq(`[${hi}] [−] [${lo}] = [${hi - lo}]`, { fact: { t: 'piu', a, b } })], 10, 'padding-left:36px')),
      part('Scrivi una domanda a cui la tabella non sa rispondere.', () => lines(1, '', 'libera: qualcosa che nella tabella non c’è, per esempio il prezzo, l’ora o il perché', W, 36))] };
  },
};

/* ------------------------------------------------------------------ G2-971 */
const T1 = [
  ['Come vieni a scuola?', ['a piedi', 'in bicicletta', 'in autobus', 'in auto'], [7, 4, 5, 9]],
  ['A che cosa giochi in cortile?', ['palla', 'corda', 'nascondino', 'campana'], [8, 3, 10, 2]],
  ['Quale stagione preferisci?', ['primavera', 'estate', 'autunno', 'inverno'], [6, 9, 3, 4]],
  ['Quale animale ti piace di più?', ['cane', 'gatto', 'cavallo', 'delfino'], [6, 8, 4, 7]],
  ['Quale colore preferisci?', ['rosso', 'blu', 'verde', 'giallo'], [5, 10, 6, 3]],
];
// [question, names, values, statements [text, does the chart say it?, note]]
const T2 = [
  ['Qual è il tuo frutto preferito?', ['mela', 'banana', 'pera', 'arancia'], [8, 4, 2, 7], [['La mela ha più voti di tutti.', 1], ['Si legge quanto costa la frutta.', 0, 'il prezzo non c’è'], ['La mela ha 2 voti in più dell’arancia.', 0, '8 − 7 = 1'], ['Hanno risposto 21 bambini.', 1], ['La pera ha meno voti di tutti.', 1]]],
  ['Quale sport vuoi provare?', ['nuoto', 'basket', 'ciclismo', 'judo'], [9, 5, 3, 6], [['Hanno risposto 25 bambini.', 0, '9 + 5 + 3 + 6 = 23'], ['Il nuoto ha il triplo dei voti del ciclismo.', 1], ['Il judo ha un voto in più del basket.', 1], ['Si legge chi nuota più veloce.', 0, 'la velocità non c’è'], ['Il ciclismo ha meno voti di tutti.', 1]]],
  ['Quale gusto di gelato scegli?', ['fragola', 'limone', 'cioccolato', 'pistacchio'], [6, 4, 10, 3], [['La fragola ha 2 voti in più del limone.', 1], ['Si legge quale gelato costa di più.', 0, 'il prezzo non c’è'], ['Il cioccolato ha più voti di tutti.', 1], ['Il limone ha meno voti di tutti.', 0, 'il pistacchio ne ha 3'], ['Hanno risposto 23 bambini.', 1]]],
  ['Quale verdura mangi più volentieri?', ['carote', 'piselli', 'zucchine', 'patate'], [7, 3, 2, 11], [['Hanno risposto 23 bambini.', 1], ['Le carote hanno 3 voti in più dei piselli.', 0, '7 − 3 = 4'], ['Le patate hanno più voti di tutte.', 1], ['Le zucchine hanno un voto in meno dei piselli.', 1], ['Si legge dove crescono le patate.', 0, 'il posto non c’è']]],
  ['Quale libro leggiamo insieme?', ['fiabe', 'animali', 'avventure', 'spazio'], [4, 7, 9, 5], [['Hanno risposto 24 bambini.', 0, '4 + 7 + 9 + 5 = 25'], ['Le avventure hanno più voti di tutti.', 1], ['Si legge quante pagine ha il libro.', 0, 'le pagine non ci sono'], ['Gli animali hanno 2 voti in più dello spazio.', 1], ['Le fiabe hanno meno voti di tutti.', 1]]],
];
const T3 = [['il gioco preferito', 'l’animale preferito'], ['la verdura preferita', 'lo strumento preferito'], ['il libro preferito', 'il mestiere che vuoi provare'], ['il colore preferito', 'il giorno preferito'], ['la materia preferita', 'il mezzo di trasporto preferito']];
PAGES['G2-971'] = {
  mode: 'indagine', title: 'Un’indagine in classe: che cosa dice il grafico?',
  how: {
    1: 'Ogni stanghetta è un bambino che ha risposto. Cinque stanghette stanno insieme: quattro in piedi e una di traverso. Il bambino conta, scrive il numero e colora una casella del grafico per ogni voto.',
    2: 'Leggiamo una frase alla volta. Il grafico lo dice? Il dito cerca la prova. Alcune cose possono anche essere vere, ma il grafico non le dice.',
    3: 'Il bambino sceglie una domanda, scrive quattro risposte possibili e chiede ad almeno 10 compagni. Una stanghetta per ogni risposta, poi i numeri, poi il grafico.',
  },
  need: { 1: 'Matite colorate.', 3: 'Matite colorate e almeno 10 compagni che rispondono.' },
  know: { 1: 'Ogni bambino dà un voto solo: per questo la somma dei voti dice quanti bambini hanno risposto.', 2: 'Il grafico parla di quello che è stato chiesto, e di niente altro.', 3: 'Prima di cominciare chiediamo: quali risposte sono possibili? Chi non trova la sua può dire «altro».' },
  talk: { 1: 'Come abbiamo controllato di non avere dimenticato nessuno?', 2: 'Che cosa bisogna chiedere per sapere quello che il grafico non dice?', 3: 'Il risultato ti ha sorpreso? Perché?' },
  fn(lv) {
    if (lv === 1) { const [q, N, V2] = th(T1), s = V2.reduce((a, b) => a + b, 0); return { html: [
      part('Conta le stanghette e scrivi i numeri.', () => { note(N.map((x, i) => `${x} ${V2[i]}`).join(', ')); return [read(`${q} Ogni bambino dà un voto.`, { st: 'text-align:center;padding:6px 14px' }), mid(tavola([['', 'voti', 'numero'], ...N.map((x, i) => [x, { html: IMx.tally(V2[i], 26) }, `[${V2[i]}]`])], { w: [190, 220, 100], h: 40, h0: 30, fs: 19, hfs: 17, fact: { t: 'stanghette', V: V2, N } }))]; }),
      part('Colora il grafico.', () => { note(N.map((x, i) => `${x}: ${V2[i]} caselle`).join(', ')); return `<div data-im-own="1" data-im-write="1" style="display:flex;justify-content:center">${grafico(V2, N, { empty: 1, top: 10, rh: 16, bw: 136 })}</div>`; }),
      part('Rispondi.', () => [voce(0, () => text('Qual è la risposta con più voti?', { w: 250, fs: 17 }) + choice(N, N[V2.indexOf(Math.max(...V2))], { fs: 15, gap: 5, nw: 1, fact: { t: 'max', V: V2, N } }).replace(/style="font-size:15px/g, 'style="padding:4px 8px;font-size:15px'), { h: 52 }), domanda(1, 'Quanti bambini hanno risposto?', num(s), 52)])] }; }
    if (lv === 2) { const [q, N, V2, S] = th(T2); return { html: [
      part('Leggi il grafico.', () => [read(`${q} Ogni bambino ha dato un voto.`, { st: 'text-align:center;padding:6px 14px' }), mid(grafico(V2, N, { rh: 19, bw: 136, top: Math.max(...V2) + 1 }))]),
      part('Il grafico lo dice? Cerchia sì o no.', () => col(S.map(([s, y, w], i) => voce(i, () => `<div style="flex:1 1 auto">${text(s, { w: 440 })}</div>` + siNo(y, { fact: { t: 'dice' }, key: `${y ? 'sì' : 'no'}${w ? ` (${w})` : ''}` }), { h: 50 })), 8))] }; }
    const [e1, e2] = th(T3);
    return { html: [
      part('Che cosa vuoi sapere? Scrivi la tua domanda.', () => [text(`Per esempio: ${e1}, ${e2}.`, { fs: 17 }), lines(1, '', 'una domanda tua, con quattro risposte possibili', W, 38)]),
      part('Chiedi ad almeno 10 compagni. Fai una stanghetta per ogni risposta.', () => { note('le stanghette e i numeri vanno d’accordo'); return mid(tavola([['risposta', 'voti', 'numero'], ...Array.from({ length: 4 }, () => ['[?]', '[?]', '[?]'])], { w: [220, 300, 100], h: 38, h0: 30, fs: 17, nohead: 1 })); }),
      part('Scrivi i nomi e colora il grafico.', () => { note('una casella per ogni voto'); return `<div data-im-own="1" data-im-write="1" style="display:flex;justify-content:center">${grafico([0, 0, 0, 0], ['', '', '', ''], { empty: 1, top: 12, rh: 14, bw: 140 })}</div>`; }),
      part('Che cosa dice il tuo grafico? E che cosa non dice?', () => [lines(1, 'Il grafico dice che', 'per esempio: Il grafico dice che la prima risposta ha più voti.', W, 34), lines(1, 'Il grafico non dice', 'per esempio: Il grafico non dice perché abbiamo scelto così.', W, 34)])] };
  },
};
module.exports = { PAGES, grafico, COL };
void cols; void page;

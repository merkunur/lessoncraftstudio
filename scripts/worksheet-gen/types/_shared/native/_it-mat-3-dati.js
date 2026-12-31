/**
 * _it-mat-3-dati.js (batch it-mat-3, classe terza): G3-183 two-way table · G3-632 own survey: question, table, column chart, moda · G3-288 certo,
 * possibile, impossibile, più probabile · G3-646 combinations: table and tree diagram.
 */
'use strict';
const P3 = require('./_it-mat-3-parti.js'), X = require('./_it-mat-3-disegni.js');
const { K, V, th, mid, voce, griglia, conti, fra, nome, segna, prob, quanto, siNo, giro, scelta, tavola, dice } = P3;
const { T, W, part, cols, col, row, text, read, box, eq, choice, lines, draw, note, card, svg } = K;
const PAGES = {}, INK = T.ink, som = (L) => L.reduce((a, b) => a + b, 0);
/** tally marks: five = four strokes and one across */
const stanghette = (n, h = 34) => { let x = 5, b = ''; const l = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`; for (let i = 0; i < n; i++) { if (i % 5 === 4) { b += l(x - 38, h - 8, x - 3, 8); x += 12; } else { b += l(x, 5, x, h - 5); x += 9; } } return svg(x + 4, h, b, { fact: { t: 'stanghette', n } }); };

/* ------------------------------------------------------------------ G3-183 */
const TAB1 = [ // rows, columns, values, question «where most», question «where least»
  [['calcio', 'nuoto', 'danza'], ['3A', '3B', '3C'], [[8, 6, 9], [5, 9, 4], [7, 4, 8]], 'Lo sport dei bambini'], [['mela', 'yogurt', 'cracker'], ['3A', '3B', '3C'], [[6, 9, 7], [8, 3, 5], [4, 7, 9]], 'La merenda di oggi'],
  [['gatto', 'cane', 'pesce'], ['3A', '3B', '3C'], [[9, 5, 6], [4, 8, 9], [6, 7, 2]], 'L’animale preferito'], [['a piedi', 'in bici', 'in auto'], ['3A', '3B', '3C'], [[7, 9, 5], [3, 6, 8], [9, 4, 8]], 'Come vengono a scuola'], [['corda', 'palla', 'carte'], ['3A', '3B', '3C'], [[5, 7, 8], [9, 6, 4], [3, 8, 7]], 'Il gioco nell’intervallo']];
const DOM1 = { 'Lo sport dei bambini': ['Quale sport fanno più bambini', 'Quanti bambini fanno'], 'La merenda di oggi': ['Quale merenda mangiano più bambini', 'Quanti bambini mangiano'], 'L’animale preferito': ['Quale animale preferiscono più bambini', 'Quanti bambini preferiscono'], 'Come vengono a scuola': ['Come vengono a scuola più bambini', 'Quanti bambini vengono'], 'Il gioco nell’intervallo': ['Quale gioco fanno più bambini', 'Quanti bambini giocano'] };
const ART1 = { mela: 'la mela', yogurt: 'lo yogurt', cracker: 'i cracker', gatto: 'il gatto', cane: 'il cane', pesce: 'il pesce', corda: 'con la corda', palla: 'con la palla', carte: 'con le carte' };
const COL1 = [1, 0, 2, 0, 1];
const buchi = (R, C, N, gaps, w) => { const nc = C.length, rowsT = N.map((r) => [...r, som(r)]), all = [...rowsT, Array.from({ length: nc + 1 }, (_, j) => som(rowsT.map((r) => r[j])))]; return tavola([['', ...C, 'in tutto'], ...all.map((r, i) => [R[i] || 'in tutto', ...r.map((x, j) => (gaps.includes(`${i}:${j}`) ? `[${x}]` : x))])], { w: w || [120, 86, 86, 110], h: 40, fs: 20, hfs: 17, fact: { t: 'tabella', N: all } }); };
PAGES['G3-183'] = {
  mode: 'tabella', title: 'La tabella a doppia entrata, classe terza',
  how: { 1: 'Un dito scorre sulla riga, l’altro scende nella colonna: dove si incontrano sta il numero.', 2: 'Il bambino comincia dalla riga o dalla colonna in cui manca un numero solo.', 3: 'Prima il bambino scrive i numeri del testo al loro posto, poi calcola quelli che mancano.' },
  know: 'Il totale generale si controlla in due modi: sommando i totali delle righe e sommando i totali delle colonne.', talk: { 1: 'Che cosa dice il numero nell’angolo in basso a destra?', 2: 'Da quale numero hai cominciato? Perché?', 3: 'È più facile leggere le frasi o la tabella?' },
  fn(lv) {
    if (lv === 1) {
      const [R, C, N, t] = th(TAB1), j = COL1[V() - 1], cc = N.map((r) => r[j]), best = R[cc.indexOf(Math.max(...cc))], Dm = DOM1[t], tr = N.map(som), tc = C.map((_, k) => som(N.map((r) => r[k])));
      return { html: [
        part(`${t}: calcola i totali delle righe e delle colonne.`, () => { note(`righe ${tr.join(', ')}; colonne ${tc.join(', ')}; in tutto ${som(tr)}`); return mid(tavola([['', ...C, 'in tutto'], ...R.map((r, i) => [r, ...N[i], `[${tr[i]}]`]), ['in tutto', ...tc.map((x) => `[${x}]`), `[${som(tr)}]`]], { w: [140, 104, 104, 104, 120], h: 46, fs: 22, hfs: 18, fact: { t: 'tabella', N: [...N.map((r, i) => [...r, tr[i]]), [...tc, som(tr)]] } })); }),
        part('Leggi la tabella e rispondi.', () => [voce(0, () => { note(best); return `<div style="flex:1 1 auto">${text(`${Dm[0]} in ${C[j]}?`, { w: 300 })}</div>` + choice(R, best, { nokey: 1, nw: 1, gap: 8 }); }, { h: 58 }), voce(1, () => { const i = (V() + 1) % 3, k = (j + 1) % 3; note(String(N[i][k])); return `<div style="flex:1 1 auto">${text(`${Dm[1]} ${ART1[R[i]] || R[i]} in ${C[k]}?`)}</div>` + box(String(N[i][k]), { w: 56, dato: 1 }); }, { h: 58 }), voce(2, () => { const o = tc.map((x, i) => [x, i]).sort((a, b) => b[0] - a[0]); note(C[o[0][1]]); return `<div style="flex:1 1 auto">${text('Quale classe ha più bambini?')}</div>` + choice(C, C[o[0][1]], { nokey: 1, nw: 1, gap: 8 }); }, { h: 58 })]),
        part('Controlla: somma i tre totali delle righe, poi i tre totali delle colonne.', () => { note(`${tr.join(' + ')} = ${som(tr)}; ${tc.join(' + ')} = ${som(tr)}: i due risultati sono uguali`); return [lines(1), row([text('I due risultati sono'), choice(V() % 2 ? ['uguali', 'diversi'] : ['diversi', 'uguali'], 'uguali', { nokey: 1, nw: 1 })], 14)]; })] };
    }
    if (lv === 2) {
      const [A, B] = th([
        [[['mela', 'banana'], ['3A', '3B'], [[6, 5], [4, 7]], ['0:1', '1:0']], [['libri', 'fumetti', 'riviste'], ['prestati', 'in biblioteca'], [[12, 30], [25, 18], [6, 14]], ['0:1', '1:0', '2:2', '3:1']]],
        [[['tulipani', 'rose'], ['rossi', 'gialli'], [[9, 4], [3, 8]], ['0:0', '1:1']], [['panini', 'pizzette', 'focacce'], ['venduti', 'rimasti'], [[26, 11], [32, 8], [15, 23]], ['0:0', '1:2', '2:1', '3:0']]],
        [[['matite', 'penne'], ['blu', 'verdi'], [[7, 6], [5, 9]], ['0:1', '1:1']], [['adulti', 'ragazzi', 'bambini'], ['mattina', 'pomeriggio'], [[16, 25], [13, 40], [31, 24]], ['0:0', '1:1', '2:2', '3:0']]],
        [[['gatti', 'cani'], ['grandi', 'piccoli'], [[3, 8], [9, 5]], ['0:0', '1:0']], [['mele', 'pere', 'arance'], ['cassetta A', 'cassetta B'], [[18, 26], [20, 9], [17, 35]], ['0:2', '1:0', '2:1', '3:0']]],
        [[['quaderni', 'album'], ['nuovi', 'usati'], [[5, 9], [8, 6]], ['0:1', '1:0']], [['auto', 'bici', 'moto'], ['via Roma', 'via Verdi'], [[27, 14], [12, 26], [9, 7]], ['0:0', '1:1', '2:2', '3:1']]]]);
      const k = (R, C, N, gaps) => { const all = N.map((r) => [...r, som(r)]); all.push([0, 1, 2].map((j) => som(all.map((r) => r[j])))); return gaps.map((g) => { const [i, j] = g.split(':'); return `${R[i] || 'in tutto'}, ${C[j] || 'in tutto'}: ${all[i][j]}`; }).join('; '); };
      return { html: [
        part('Trova i numeri che mancano.', () => { note(k(...A)); return mid(buchi(...A)); }),
        part('Qui i numeri che mancano sono di più. Quale trovi per primo?', () => { note(k(...B)); return mid(buchi(...B, [130, 122, 122, 110])); }),
        part('Come hai trovato il primo numero? Scrivi l’operazione.', () => { note('per esempio: totale della riga meno il numero che c’è'); return lines(1); }),
        part('Scrivi una domanda a cui la seconda tabella risponde.', () => { note('risposta libera'); return lines(2); })] };
    }
    const [S, q] = th([
      [[['3A', '3B'], ['a piedi', 'in auto'], [[12, 10], [9, 14]], 'In 3A ci sono 22 bambini: 12 vengono a piedi, gli altri in auto. In 3B 9 bambini vengono a piedi e 14 in auto.', ['0:0', '0:2', '1:0', '1:1']], 'Quanti bambini vengono a piedi?', ],
      [[['sabato', 'domenica'], ['adulti', 'bambini'], [[35, 16], [29, 23]], 'Sabato visitano il museo 51 persone: 35 sono adulti, le altre sono bambini. Domenica arrivano 29 adulti e 23 bambini.', ['0:0', '0:2', '1:0', '1:1']]],
      [[['scaffale A', 'scaffale B'], ['favole', 'fumetti'], [[17, 23], [26, 8]], 'Sullo scaffale A ci sono 40 libri: 17 sono di favole, gli altri sono fumetti. Sullo scaffale B ci sono 26 libri di favole e 8 fumetti.', ['0:0', '0:2', '1:0', '1:1']]],
      [[['lunedì', 'martedì'], ['pasta', 'riso'], [[45, 19], [38, 28]], 'Lunedì la mensa serve 64 piatti: 45 sono di pasta, gli altri di riso. Martedì serve 38 piatti di pasta e 28 di riso.', ['0:0', '0:2', '1:0', '1:1']]],
      [[['Borgo Pino', 'Ponte Alto'], ['ragazzi', 'ragazze'], [[13, 18], [16, 11]], 'Nella squadra di Borgo Pino giocano 31 persone: 13 sono ragazzi, le altre sono ragazze. Nella squadra di Ponte Alto ci sono 16 ragazzi e 11 ragazze.', ['0:0', '0:2', '1:0', '1:1']]]]);
    void q; const [R, C, N, testo, given] = S, rr = N.map((r) => [...r, som(r)]), tt = [0, 1, 2].map((j) => som(rr.map((r) => r[j]))), all = [...rr, tt];
    const Q = th([['Dove ci sono più bambini?', 0], ['Quando arrivano più adulti?', 0], ['Dove ci sono più libri di favole?', 0], ['Quando la mensa serve più riso?', 1], ['Dove giocano più ragazze?', 1]]);
    const val = N.map((r) => (V() === 1 ? som(r) : r[Q[1]])), win = R[val[0] > val[1] ? 0 : 1];
    return { html: [
      part('Leggi e completa la tabella.', () => { note(all.map((r, i) => `${R[i] || 'in tutto'}: ${r.join(', ')}`).join('; ')); return [read(testo), mid(tavola([['', ...C, 'in tutto'], ...all.map((r, i) => [R[i] || 'in tutto', ...r.map((x, j) => (given.includes(`${i}:${j}`) ? `[!${x}]` : `[${x}]`))])], { w: [140, 124, 124, 124], h: 44, fs: 20, hfs: 18, fact: { t: 'tabella', N: all } }))]; }),
      part('Rispondi con la tabella.', () => [voce(0, () => { note(win); return `<div style="flex:1 1 auto">${text(V() === 1 ? 'Quale classe ha più bambini?' : Q[0])}</div>` + choice(R, win, { nokey: 1, nw: 1 }); }, { h: 54 }), voce(1, () => { const [b, a] = [Math.max(...tt.slice(0, 2)), Math.min(...tt.slice(0, 2))], i = tt[0] === b ? 0 : 1; note(String(b - a)); return `<div style="flex:1 1 auto">${text(`Guarda i totali: qual è la differenza tra «${C[i]}» e «${C[1 - i]}»?`, { w: 470 })}</div>` + box(String(b - a), { w: 58, fact: { t: 'differenza', a, b } }); }, { h: 60 })]),
      part('Scrivi una domanda con un calcolo e la sua risposta.', () => { note('risposta libera: la risposta si calcola con i numeri della tabella'); return lines(3); })] };
  },
};

/* ------------------------------------------------------------------ G3-632 */
const IND1 = [
  [['biciclette', 'auto', 'autobus', 'moto'], [14, 17, 10, 8], [0, 3], 'Che cosa passa davanti alla scuola?', ['Dove va l’autobus che passa alle otto?', 'Quanto va veloce l’auto?']],
  [['mele', 'pere', 'arance', 'uva'], [15, 8, 12, 4], [1, 2], 'Quale frutta scegli a mensa?', ['Quanto pesa una cassetta di mele?', 'Chi ha comprato l’uva?']],
  [['gatto', 'cane', 'pesce', 'coniglio'], [12, 19, 6, 10], [0, 2], 'Quale animale ti piace di più?', ['Che cosa mangia il gatto di sera?', 'Quanti anni ha il cane?']],
  [['sole', 'nuvole', 'pioggia', 'neve'], [13, 10, 6, 2], [1, 2], 'Che tempo c’è a mezzogiorno?', ['Quando comincia l’inverno?', 'Dove nasce la pioggia?']],
  [['palla', 'corda', 'carte', 'biglie'], [16, 12, 9, 5], [1, 3], 'Con che cosa giochi nell’intervallo?', ['Quanto costa una palla?', 'Dove sono le carte?']]];
const ART2 = { biciclette: 'le biciclette', auto: 'le auto', mele: 'le mele', uva: 'l’uva', cane: 'il cane', pesce: 'il pesce', sole: 'il sole', neve: 'la neve', palla: 'la palla', biglie: 'le biglie', moto: 'le moto' };
PAGES['G3-632'] = {
  mode: 'indagine', title: 'La mia indagine: dalla domanda al grafico, classe terza',
  how: { 1: 'Sull’asse ci sono solo i numeri pari: la colonna di un numero dispari finisce a metà tra due tacche.', 2: 'L’asse ha 10 tacche: il numero più grande deve starci. Se una tacca vale 1 oppure 2 e il grafico non basta, il bambino prova con 5.', 3: 'La classe sceglie una domanda semplice. Ogni compagno risponde una volta sola.' },
  know: 'La moda è il dato che compare più volte.', need: { 1: 'Pastelli.', 2: 'Righello e pastelli.', 3: 'Un foglio per raccogliere le risposte, righello e pastelli.' },
  talk: { 1: 'Quale altra domanda si può fare con questi dati?', 2: 'Che cosa succede al grafico se una tacca vale 1?', 3: 'Il risultato era come la previsione? Che cosa vi ha sorpreso?' },
  fn(lv) {
    if (lv === 1) {
      const [N, D, gap, q, bad] = th(IND1), mx = N[D.indexOf(Math.max(...D))], mn = N[D.indexOf(Math.min(...D))], dif = Math.max(...D) - Math.min(...D);
      return { html: [
        part('Quale domanda va bene per questi dati? Cerchia.', () => [mid(tavola([N, D], { w: [150], h: 36, fs: 19, hfs: 18, nohead: 1, fact: { t: 'dati', N, D } })), scelta(q, bad, 1, { stack: 1 })]),
        part('Disegna nel grafico le due colonne che mancano.', () => { note(gap.map((i) => `${N[i]}: ${D[i]}`).join('; ')); return mid(X.grafico(D, N, { step: 2, top: 20, u: 19, cw: 116, vuote: gap })); }),
        part('Guarda i dati e rispondi.', () => cols([voce(0, () => { note(mx); return text('La moda è', { fs: 18 }) + segna(170); }, { h: 56 }), voce(1, () => { note(String(dif)); return `<div style="flex:1 1 auto">${text(`Differenza tra «${mx}» e «${mn}»:`, { w: 200, fs: 17 })}</div>` + box(String(dif), { w: 56, fact: { t: 'differenza', a: Math.min(...D), b: Math.max(...D) } }); }, { h: 56 })], 2))] };
    }
    if (lv === 2) {
      const [q, N, D] = th([['Quale sport fai?', ['nuoto', 'calcio', 'danza', 'basket'], [30, 40, 20, 15]], ['Come vieni a scuola?', ['a piedi', 'in bici', 'in auto', 'in autobus'], [18, 6, 20, 14]], ['Quale stagione ti piace di più?', ['primavera', 'estate', 'autunno', 'inverno'], [25, 45, 10, 35]], ['Quale libro scegli?', ['fumetto', 'favola', 'avventura', 'animali'], [16, 8, 14, 10]], ['Quale frutta ti piace di più?', ['mela', 'banana', 'pesca', 'ciliegia'], [20, 15, 30, 50]]]), st = Math.max(...D) > 20 ? 5 : 2, mx = N[D.indexOf(Math.max(...D))];
      return { html: [
        part(`«${q}» Ecco le risposte. Quanto vale una tacca dell’asse?`, () => [mid(tavola([N, D], { w: [140], h: 36, fs: 19, hfs: 18, nohead: 1, fact: { t: 'dati', N, D } })), text('L’asse ha 10 tacche. Scegli il valore più piccolo che basta.'), row([text('Una tacca vale'), choice(th([['1', '2', '5'], ['2', '1', '5'], ['5', '1', '2'], ['1', '2', '5'], ['1', '5', '2']]), String(st), { fact: { t: 'scala', D, n: 10 } })], 14)]),
        part('Scrivi i numeri sull’asse e disegna le colonne.', () => { note(`una tacca vale ${st}; ` + N.map((n, i) => `${n}: ${D[i] / st} tacche`).join(', ')); return mid(X.grafico(D, N, { step: st, top: st * 10, u: 19, cw: 120, vuote: [0, 1, 2, 3], noasse: 1 })); }),
        part('Completa.', () => cols([voce(0, () => { note(mx); return text('La moda è', { fs: 18 }) + segna(170); }, { h: 58 }), voce(1, () => { note(String(som(D))); return `<div style="flex:1 1 auto">${text('Quante risposte sono in tutto?', { w: 180, fs: 17 })}</div>` + box(String(som(D)), { w: 66, fact: { t: 'sommad', D } }); }, { h: 58 })], 2)),
        part('Scrivi una domanda a cui il grafico risponde.', () => { note(`per esempio: Quale risposta è la meno scelta? ${N[D.indexOf(Math.min(...D))]}`); return lines(1); })] };
    }
    const idea = th(['la frutta preferita', 'il gioco dell’intervallo', 'l’animale preferito', 'la stagione preferita', 'la materia preferita']);
    return { html: [
      part('Scrivi la domanda e la tua previsione.', () => { note('risposta libera'); return [text(`Un’idea: ${idea}. Puoi scegliere un’altra domanda.`, { fs: 17 }), row([nome('Domanda', 90), segna(560, 32)], 10), row([nome('Previsione', 90), text('La risposta più scelta sarà', { fs: 17 }), segna(320, 32)], 10)]; }, { gap: 6 }),
      part('Fai la domanda ai compagni. Segna una stanghetta per ogni risposta.', () => { note('dati della classe'); return mid(tavola([['risposta', 'stanghette', 'quanti'], ...Array.from({ length: 4 }, () => ['[?]', '[?]', '[?]'])], { w: [190, 350, 100], h: 31, h0: 30, fs: 17, nohead: 1 })); }),
      part('Disegna il grafico. Scrivi i numeri sull’asse e i nomi.', () => { note('dati della classe'); return mid(X.grafico([0, 0, 0, 0], ['', '', '', ''], { step: 1, top: 10, u: 19, cw: 130, vuote: [0, 1, 2, 3], noasse: 1 })); }),
      part('Confronta con la previsione.', () => { note('risposta libera: La mia previsione era giusta, oppure: era sbagliata'); return [row([text('La moda è'), segna(220, 32)], 10), lines(1, 'La mia previsione era ')]; }, { gap: 4 })] };
  },
};

/* ------------------------------------------------------------------ G3-288 */
const NC = { rosso: ['rossa', 'rosso'], blu: ['blu', 'blu'], giallo: ['gialla', 'giallo'], verde: ['verde', 'verde'] };
const cpi = (testo, r, i) => voce(i, () => { note(r); return `<div style="flex:1 1 auto">${text(testo)}</div>` + choice(['certo', 'possibile', 'impossibile'], r, { nokey: 1, nw: 1, gap: 8, fs: 17 }); }, { h: 50 });
PAGES['G3-288'] = {
  mode: 'probabile', title: 'Probabilità classe terza: certo, possibile, impossibile',
  how: { 1: 'Le biglie si possono distinguere solo dal colore e si pesca senza guardare.', 2: 'Dopo ogni estrazione la biglia torna nel sacchetto e si mescola. I risultati veri possono essere diversi dalla previsione: è giusto così.', 3: 'Il bambino guarda quante biglie rosse ci sono e quante sono tutte le biglie.' },
  know: 'Il sacchetto non ricorda le estrazioni di prima: se le biglie sono le stesse, ogni estrazione ricomincia da capo.', need: { 1: 'Pastelli.', 2: 'Per ogni coppia: un sacchetto non trasparente, 3 biglie rosse e 1 blu (o gettoni uguali di due colori).', 3: 'Pastelli rossi e blu.' },
  talk: { 1: 'Che cosa è certo oggi? Che cosa è impossibile?', 2: 'Avete avuto tutti gli stessi numeri? Perché no?', 3: 'Da quale sacchetto vuoi pescare, se vince il rosso?' },
  fn(lv) {
    if (lv === 1) {
      const [B, F, [n1, n2], no] = th([[{ rosso: 3, blu: 1 }, 'Leonardo', [8, 4], 'verde'], [{ giallo: 1, verde: 4 }, 'Aisha', [3, 12], 'blu'], [{ blu: 5, rosso: 2 }, 'Chen', [3, 1], 'giallo'], [{ verde: 1, rosso: 5 }, 'Aurora', [2, 13], 'blu'], [{ giallo: 4, blu: 2 }, 'Andrei', [1, 3], 'rosso']]), [a, b] = Object.keys(B), win = B[a] > B[b] ? a : b, tot = n1 + n2;
      const C3 = [[`Esce una biglia ${NC[win === a ? b : a][0]}.`, 'possibile'], [`Esce una biglia ${NC[no][0]}.`, 'impossibile'], [`Esce una biglia ${NC[a][0]} o ${NC[b][0]}.`, 'certo'], [`Esce una biglia ${NC[win][0]}.`, 'possibile']], O = th([[0, 1, 2, 3], [2, 3, 1, 0], [3, 0, 2, 1], [1, 2, 0, 3], [0, 2, 3, 1]]);
      return { html: [
        part('Peschi una biglia senza guardare. Quale colore è più probabile?', () => { note(`${win}: ci sono più biglie di questo colore`); return card(row([X.sacchetto(B, { px: 118 }), choice(th([1, 1, 0, 0, 0]) ? [a, b] : [b, a], win, { nokey: 1, fs: 20, gap: 24, fact: { t: 'piuprob', B } })], 60, 'width:100%;justify-content:center'), { h: 134 }); }),
        part('È certo, possibile o impossibile? Cerchia.', () => O.map((i, k) => cpi(C3[i][0], C3[i][1], k))),
        part(`${F} pesca ${tot > 9 ? 'tante' : 'poche'} volte. Ogni volta rimette la biglia nel sacchetto.`, () => { note(`${a} ${n1}, ${b} ${n2}, in tutto ${tot}`); return row([tavola([['colore', 'stanghette', 'quante'], [a, { html: stanghette(n1) }, `[${n1}]`], [b, { html: stanghette(n2) }, `[${n2}]`]], { w: [90, 230, 84], h: 42, h0: 32, fs: 18, nohead: 1 }), col([text('Quante estrazioni in tutto?', { w: 190 }), box(String(tot), { w: 62, fact: { t: 'sommad', D: [n1, n2] } })], 8)], 24); }),
        part('È uscito più spesso il colore più probabile?', () => (n1 > n2) === (win === a) ? siNo(true) : (note('no: con poche estrazioni può succedere'), siNo(false, { nokey: 1 })))] };
    }
    if (lv === 2) {
      const [A, B, d] = th([[{ rosso: 2, blu: 2 }, { rosso: 3, blu: 1 }, 'rosso'], [{ rosso: 5, blu: 1 }, { rosso: 3, blu: 3 }, 'rosso'], [{ rosso: 4, blu: 2 }, { rosso: 2, blu: 4 }, 'blu'], [{ rosso: 1, blu: 3 }, { rosso: 3, blu: 1 }, 'blu'], [{ rosso: 2, blu: 3 }, { rosso: 4, blu: 1 }, 'rosso']]), sa = A[d], sb = B[d], M = th([[3, 1], [3, 1], [3, 1], [3, 1], [3, 1]]);
      return { html: [
        part('Metti nel sacchetto 3 biglie rosse e 1 blu. Scrivi la previsione.', () => { note('risposta libera; più probabile: rosso'); return card(row([X.sacchetto({ rosso: M[0], blu: M[1] }, { px: 112 }), col([text('Farai 20 estrazioni. Ogni volta rimetti la biglia nel sacchetto.', { w: 520, fs: 17 }), row([text('Secondo me, il rosso esce', { st: 'white-space:nowrap', fs: 17 }), box(null, { w: 56 }), text('volte e il blu', { st: 'white-space:nowrap', fs: 17 }), box(null, { w: 56 }), text('volte.', { fs: 17 })], 7)], 12)], 24), { h: 130 }); }),
        part('Prova e segna una stanghetta per ogni estrazione.', () => { note('dati della prova; in tutto 20'); return mid(tavola([['', 'stanghette', 'quante'], ['rosso', '[?]', '[?]'], ['blu', '[?]', '[?]']], { w: [100, 420, 100], h: 44, h0: 32, fs: 18 })); }),
        part('Confronta con la previsione e con il risultato di un’altra coppia.', () => { note('risposta libera'); return lines(2); }),
        part(`Da quale sacchetto è più probabile pescare una biglia ${NC[d][0]}?`, () => { const r = sa > sb ? 'A' : 'B'; return cols([['A', A], ['B', B]].map(([w, S]) => `<div class="im-o" style="height:124px;flex-direction:row;gap:26px" data-im-box>${text(w, { fs: 24 })}${X.sacchetto(S, { px: 104 })}</div>`), 2) + row([choice(['A', 'B'], r, { fs: 20, minW: 60, gap: 24, fact: { t: 'dove', A, B, d } })], 0, 'justify-content:center'); })] };
    }
    const [A, B, kA] = th([[{ rosso: 2, blu: 2 }, { rosso: 3, blu: 5 }, 'metà delle biglie è rossa; in B meno della metà'], [{ rosso: 3, blu: 3 }, { rosso: 3, blu: 7 }, 'metà delle biglie è rossa; in B meno della metà'], [{ rosso: 4, blu: 6 }, { rosso: 3, blu: 2 }, 'più della metà delle biglie è rossa; in A meno della metà'], [{ rosso: 4, blu: 4 }, { rosso: 3, blu: 1 }, 'più della metà delle biglie è rossa; in A la metà'], [{ rosso: 3, blu: 2 }, { rosso: 4, blu: 4 }, 'più della metà delle biglie è rossa; in B la metà']]), r = A.rosso * (B.rosso + B.blu) > B.rosso * (A.rosso + A.blu) ? 'A' : 'B', kid = th([1, 5, 6, 0, 3]), dr = th([['tre', 'blu', 'rosso'], ['quattro', 'rosso', 'blu'], ['due', 'blu', 'rosso'], ['cinque', 'blu', 'rosso'], ['tre', 'rosso', 'blu']]);
    const nb = th([6, 8, 4, 10, 6]), [c1, c2] = V() % 2 ? ['rosso', 'blu'] : ['blu', 'rosso'], PL = { rosso: 'rosse', blu: 'blu' }, E = [[`è impossibile pescare il ${c2}`, `tutte ${PL[c1]}`], [`è certo pescare il ${c2}`, `tutte ${PL[c2]}`], ['rosso e blu sono ugualmente probabili', `${nb / 2} rosse e ${nb / 2} blu`]], O = th([[0, 1, 2], [2, 0, 1], [1, 2, 0], [2, 1, 0], [0, 2, 1]]);
    return { html: [
      part('Vince chi pesca una biglia rossa. Quale sacchetto scegli? Spiega.', () => { note(`${r}: ${kA}`); return [cols([['A', A], ['B', B]].map(([w, S]) => `<div class="im-o" style="height:126px;flex-direction:row;gap:26px" data-im-box>${text(w, { fs: 24 })}${X.sacchetto(S, { px: 106 })}</div>`), 2), row([choice(['A', 'B'], r, { nokey: 1, fs: 20, minW: 56, gap: 16, fact: { t: 'frazione', A, B } }), segna(480)], 24)]; }),
      part(`Colora le ${nb} biglie di rosso o di blu.`, () => cols(O.map((i, k) => voce(k, () => { note(E[i][1]); return K.colm([X.sacchetto({ vuota: nb }, { px: 112, attr: ' data-im-write="1"' }), text(E[i][0], { w: 160, fs: 17, st: 'text-align:center' })], 6); }, { h: 186, top: 1, st: 'padding:9px 8px;gap:2px' })), 3)),
      part(`${K.KIDS[kid]} ha pescato ${dr[2]} ${dr[0]} volte e ogni volta ha rimesso la biglia.`, () => { const g = V() === 2 || V() === 5; note(`${g ? 'sì' : 'no'}: anche la prossima volta sono possibili tutti e due i colori`); return [dice(kid, text(g ? `«La prossima volta può uscire ancora ${dr[2]}.»` : `«La prossima volta esce ${dr[1]} di sicuro.»`) + siNo(g, { nokey: 1 })), row([text('Perché?'), segna(560)], 10)]; }, { gap: 10 })] };
  },
};

/* ------------------------------------------------------------------ G3-646 */
const TINTA = { grigi: '#A9AFB5', verdi: '#7FB77E', blu: '#5C8FC9', neri: '#4A4A4A', marroni: '#A67449', gialli: '#F2D27A', arancione: '#F2A25C', rossa: '#D9544D', gialla: '#F2D27A', bianca: '#FFFFFF', viola: '#B79AD6', verde: '#7FB77E', azzurra: '#8FC4E8', rosa: '#F2B8CC' };
const maglietta = (c, px = 44) => svg(100, 92, `<path d="M32 6 L6 22 L16 44 L27 38 V86 H73 V38 L84 44 L94 22 L68 6 Q50 20 32 6 Z" fill="${TINTA[c]}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`, { px });
const calzoni = (c, px = 40) => svg(84, 100, `<path d="M16 6 H68 L76 94 H50 L42 36 L34 94 H8 Z" fill="${TINTA[c]}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M15 16 H69" stroke="${INK}" stroke-width="3"/>`, { px });
PAGES['G3-646'] = {
  mode: 'combina', title: 'Combinazioni possibili: tabella e diagramma ad albero',
  how: { 1: 'Ogni casella della tabella è una combinazione: una riga e una colonna.', 2: 'Il bambino segue ogni ramo dall’inizio alla fine: ogni fine è una combinazione.', 3: 'Per non dimenticare niente, il bambino tiene ferma la prima scelta e cambia le altre.' },
  know: 'Una tabella o un diagramma ad albero aiuta a non dimenticare e a non contare due volte.', talk: { 1: 'Quale combinazione preferisci?', 2: 'Quante combinazioni diventano, se si aggiunge un colore?', 3: 'Come sai che le hai trovate tutte?' },
  fn(lv) {
    if (lv === 1) {
      const [P2, M, G2, kid] = th([[['grigi', 'verdi'], ['arancione', 'rossa', 'gialla'], ['panino', 'piadina', 'mela', 'pera', 'banana'], 2], [['blu', 'marroni'], ['bianca', 'verde', 'rosa'], ['pasta', 'riso', 'pollo', 'pesce', 'uova'], 0], [['neri', 'gialli'], ['azzurra', 'rossa', 'viola'], ['pane', 'cracker', 'uva', 'mela', 'yogurt'], 7], [['verdi', 'blu'], ['gialla', 'rosa', 'arancione'], ['gelato', 'torta', 'latte', 'succo', 'acqua'], 6], [['marroni', 'grigi'], ['verde', 'bianca', 'azzurra'], ['minestra', 'pasta', 'carote', 'piselli', 'insalata'], 5]]), at = V() % 3, nm = [5, 7, 4, 8, 6][V() - 1];
      return { html: [
        part(`${K.KIDS[kid]} ha 2 paia di pantaloni e 3 magliette. Scrivi nella tabella ogni combinazione.`, () => { note(P2.map((p) => M.map((m) => `${p} e ${m}`).join(', ')).join('; ')); return mid(tavola([['', ...M.map((m) => ({ html: K.colm([maglietta(m), text(m, { fs: 16 })], 2) }))], ...P2.map((p, i) => [{ html: row([calzoni(p, 34), text(p, { fs: 16 })], 8) }, ...M.map((m, j) => (i === 0 && j === at % 3 ? `${p} e ${m}` : '[?]'))])], { w: [150, 170, 170, 170], h: 64, h0: 72, fs: 16, fact: { t: 'combi', A: P2, B: M } })); }),
        part('Quante combinazioni sono? Scrivi la moltiplicazione.', () => card(row([eq('[2] × [3] = [6]', { fs: 22, fact: { t: 'nxm', a: 2, b: 3 } }), text('combinazioni')], 12), { h: 60, st: 'justify-content:center' })),
        part(`Se le magliette sono ${nm}, quante combinazioni diventano?`, () => { note(`2 × ${nm} = ${2 * nm}`); return row([box(String(2 * nm), { w: 54, fact: { t: 'nxm', a: 2, b: nm } }), text('combinazioni')], 10, 'padding-left:36px'); }),
        part(`Per la merenda si sceglie 1 cosa da ogni riga. Scrivi le combinazioni.`.replace('la merenda', V() === 2 || V() === 5 ? 'il pranzo' : 'la merenda'), () => { const A = G2.slice(0, 2), B = G2.slice(2); note(A.flatMap((a) => B.map((b) => `${a} e ${b}`)).join(', ')); return [row([col([A, B].map((L) => row(L.map((x) => `<span class="im-p" data-im-box style="background:${T.cream}">${(text(x, { fs: 18 }))}</span>`), 10)), 8)], 0, 'justify-content:center'), cols(Array.from({ length: 6 }, (_, i) => row([text(`${i + 1}.`, { w: 20, fs: 16 }), segna(186, 32)], 4)), 3)]; })] };
    }
    if (lv === 2) {
      const [A, B, nA, nB, Q] = th([
        [['blu', 'neri', 'verdi'], ['rossa', 'gialla', 'bianca'], 'paia di pantaloni', 'magliette', ['cono', 'coppetta', 'limone', 'fragola', 'cioccolato', 'nocciola', 'Il gelato: cono o coppetta, un solo gusto tra', 2, 4]],
        [['pane', 'riso', 'pasta'], ['pesce', 'uova', 'pollo'], 'primi', 'secondi', ['', '', 'mela', 'pera', 'uva', 'kiwi', 'La merenda: 1 bevanda tra acqua, latte e succo, e 1 frutto tra', 3, 4]],
        [['rosso', 'blu', 'giallo'], ['stella', 'luna', 'fiore'], 'colori', 'forme', ['', '', 'treno', 'autobus', 'bici', 'auto', 'Da Borgo Pino a Ponte Alto: andata e ritorno, ogni volta un mezzo tra treno, autobus, bici e auto.', 4, 4]],
        [['sabato', 'domenica', 'lunedì'], ['mattina', 'pomeriggio', 'sera'], 'giorni', 'parti del giorno', ['', '', '', '', '', '', 'La bandierina ha una striscia sopra (rossa, blu o verde) e una sotto (bianca o gialla).', 3, 2]],
        [['zaino', 'borsa', 'sacca'], ['nera', 'verde', 'viola'], 'tipi', 'colori', ['', '', '', '', '', '', 'La pizza: rossa o bianca, con 1 ingrediente tra funghi, olive, mais, patate e zucchine.', 2, 5]]]);
      const q = V() === 1 ? 'Il gelato: cono o coppetta, con 1 gusto tra limone, fragola, cioccolato e nocciola.' : V() === 2 ? 'La merenda: 1 bevanda tra acqua, latte e succo e 1 frutto tra mela, pera, uva e kiwi.' : Q[6];
      const B2 = V() === 5 ? ['verde', 'blu', 'viola'] : B, A2 = V() === 2 ? ['pasta', 'riso', 'zuppa'] : A;
      return { html: [
        part(`${A2.length} ${nA} e ${B2.length} ${nB}: completa il diagramma ad albero.`, () => { note(A2.map((a) => `${a}: ${B2.join(', ')}`).join('; ')); return card(mid(X.albero(A2, B2, { vuoto: 1, w: 420, h: 272 }), 'width:100%'), { h: 290 }); }),
        part('Conta le combinazioni e scrivi la moltiplicazione.', () => card(row([eq(`[${A2.length}] × [${B2.length}] = [${A2.length * B2.length}]`, { fs: 22, fact: { t: 'nxm', a: A2.length, b: B2.length } }), text('combinazioni')], 12), { h: 60, st: 'justify-content:center' })),
        part('Quante combinazioni sono? Disegna una tabella o un diagramma ad albero.', () => { const [x, y] = [Q[7], Q[8]]; note(`${x} × ${y} = ${x * y}`); return [card(row([`<div style="flex:1 1 auto">${text(q, { w: 520 })}</div>`, box(String(x * y), { w: 58, fact: { t: 'nxm', a: x, b: y } })], 10, 'width:100%'), { h: 60 }), draw(W, 120)]; })] };
    }
    const [q, [a, b, c], D] = th([['2 cappelli, 3 magliette, 2 paia di pantaloni', [2, 3, 2], [1, 2, 3]], ['2 primi, 2 secondi, 4 frutti', [2, 2, 4], [2, 5, 7]], ['3 colori, 2 forme, 3 grandezze', [3, 2, 3], [4, 6, 9]], ['3 panini, 2 formaggi, 2 verdure', [3, 2, 2], [3, 5, 8]], ['2 zaini, 4 astucci, 3 quaderni', [2, 4, 3], [1, 4, 6]]]), nn = D.flatMap((x) => D.filter((y) => y !== x).map((y) => 10 * x + y)).sort((x, y) => x - y);
    return { html: [
      part(`Scegli ogni volta 1 cosa di ogni tipo: ${q}. Quante combinazioni sono?`, () => { note(`${a} × ${b} × ${c} = ${a * b * c}`); return [draw(W, 136), row([text('In tutto:'), box(String(a * b * c), { w: 62, fact: { t: 'nxmxk', a, b, c } }), text('combinazioni')], 10)]; }),
      part('Con questi cartellini forma tutti i numeri di due cifre. Ogni cartellino si usa una volta sola.', () => { note(nn.join(', ')); return [row(D.map((x) => K.num(x, 56)), 14, 'justify-content:center'), row(nn.map((x) => box(String(x), { w: 66, h: 42 })), 12, 'justify-content:center')]; }),
      part('Ora ogni cartellino si può usare due volte. Quali numeri si aggiungono?', () => { note(`si aggiungono ${D.map((x) => 11 * x).join(', ')}; in tutto 9 numeri`); return card(row([text('Si aggiungono:'), ...D.map((x) => box(String(11 * x), { w: 60 })), `<div style="width:50px"></div>`, text('In tutto:'), box('9', { w: 52, fact: { t: 'numdue', D } }), text('numeri')], 10), { h: 58 }); }),
      part('Perché con i cartellini 1, 1 e 2 i numeri di due cifre sono di meno?'.replace('1, 1 e 2', `${D[0]}, ${D[0]} e ${D[1]}`), () => { note(`due cartellini sono uguali: si formano solo ${[11 * D[0], 10 * D[0] + D[1], 10 * D[1] + D[0]].sort((x, y) => x - y).join(', ')}`); return lines(2); })] };
  },
};
void eq; void conti; void griglia; void fra; void prob; void quanto; void giro;
module.exports = { PAGES, stanghette, ART2 };

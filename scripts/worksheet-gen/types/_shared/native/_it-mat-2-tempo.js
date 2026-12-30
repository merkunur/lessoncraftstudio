/**
 * _it-mat-2-tempo.js (batch it-mat-2, classe seconda): G2-633 how long does it take · G2-162 the purse: euro and centesimi · G2-163 the price with a comma ·
 * G2-631 paying with a note and checking the change · G2-970 100 centesimi and 60 minuti. One thing has one price in the whole batch.
 */
'use strict';
const P2 = require('./_it-mat-2-parti.js');
const { K, INK, th, mid, voce, prob, conta } = P2;
const { T, W, NB, D, part, lab, card, cols, col, row, text, read, fact, box, eq, choice, lines, svg, tx, note, page, pic, soldo, tag, eur, seat } = K;
const PAGES = {}, V0 = () => page().v - 1;
const seat3 = (right, wrong, i = 0) => seat(right, wrong, [1, 0, 2, 0, 1, 2, 2, 0][(V0() + i * 3) % 8]);
const ora = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`, min = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const u1 = (n, a, b) => (n === 1 ? a : b);

/* ------------------------------------------------------------------ G2-633 */
const DU1 = [
  [['Viaggio in autobus', '9:20', '9:45'], ['Pranzo', '12:30', '13:00'], ['Preparare i biscotti', '10:05', '10:55'], ['Lezione di musica', '15:05', '15:50']], [['Passeggiata', '16:10', '16:40'], ['Compiti', '15:20', '15:55'], ['Colazione', '7:15', '7:30'], ['Nuoto', '17:00', '17:50']],
  [['Doccia', '19:05', '19:15'], ['Spettacolo dei burattini', '10:10', '11:00'], ['Merenda', '16:30', '16:45'], ['Disegno', '14:05', '14:40']], [['Viaggio in treno', '8:15', '8:55'], ['Intervallo', '10:30', '10:45'], ['Lezione di danza', '17:05', '17:50'], ['Piantare i fiori', '11:20', '11:45']],
  [['Lettura', '20:30', '20:50'], ['Gioco in cortile', '15:10', '15:45'], ['Cena', '19:30', '20:00'], ['Viaggio in auto', '8:05', '9:00']],
];
const SMO = [[['Una partita di calcio dura 90', 'minuti'], ['Uno sbadiglio dura 5', 'secondi'], ['Una notte di sonno dura 9', 'ore']], [['Uno starnuto dura 2', 'secondi'], ['Per lavarsi i denti ci vogliono 3', 'minuti'], ['Una mattina a scuola dura 4', 'ore']], [['Un giorno intero dura 24', 'ore'], ['Per allacciare un bottone ci vogliono 5', 'secondi'], ['Una lezione di nuoto dura 45', 'minuti']], [['Per cuocere la pasta ci vogliono 10', 'minuti'], ['Un viaggio in treno da Milano a Napoli dura 5', 'ore'], ['Un tuono dura 4', 'secondi']], [['Per aprire una porta ci vogliono 3', 'secondi'], ['Un volo da Roma a New York dura 9', 'ore'], ['Una canzone dura 3', 'minuti']]];
const DU2 = [[['8:50', '9:10'], ['12:45', '13:15'], ['9:40', '10:25'], ['14:20', '15:15']], [['7:50', '8:15'], ['10:45', '11:20'], ['15:40', '16:10'], ['17:35', '18:25']], [['11:55', '12:10'], ['9:45', '10:30'], ['16:50', '17:20'], ['13:40', '14:35']], [['8:45', '9:05'], ['14:50', '15:25'], ['18:20', '19:10'], ['10:35', '11:15']], [['12:50', '13:05'], ['9:55', '10:25'], ['15:25', '16:20'], ['17:40', '18:25']]];
const DP = [
  [['L’autobus parte alle 10:55. Il viaggio dura 40 minuti. A che ora arriva?', '10:55', 40], ['Omar comincia i compiti alle 15:45 e finisce alle 16:20. Quanti minuti lavora?', '15:45', '16:20']],
  [['Il cartone animato comincia alle 15:50 e dura 40 minuti. A che ora finisce?', '15:50', 40], ['Emma entra in piscina alle 16:40 ed esce alle 17:25. Quanti minuti nuota?', '16:40', '17:25']],
  [['La torta va in forno alle 16:35 e cuoce per 40 minuti. A che ora è pronta?', '16:35', 40], ['Il mercato apre alle 7:30. Il papà arriva alle 8:15. Da quanti minuti è aperto?', '7:30', '8:15']],
  [['La lezione di judo comincia alle 17:45 e dura 45 minuti. A che ora finisce?', '17:45', 45], ['Chen esce di casa alle 7:40 e arriva a scuola alle 8:05. Quanti minuti ci mette?', '7:40', '8:05']],
  [['Il treno parte alle 8:50 e arriva dopo 25 minuti. A che ora arriva?', '8:50', 25], ['La biblioteca chiude alle 18:10. Adesso sono le 17:35. Quanti minuti mancano?', '17:35', '18:10']],
];
const DI = [[['11:45', 55], ['12:20', 25], ['14:10', 105]], [['10:20', 30], ['16:10', 45], ['13:15', 90]], [['9:30', 40], ['18:15', 35], ['17:20', 100]], [['12:05', 20], ['15:10', 50], ['19:00', 75]], [['8:25', 35], ['11:10', 40], ['16:30', 110]]];
const DL = [['Amir', '15:45', 25, 'nuota', 45, 20], ['Sofia', '14:30', 20, 'visita la mostra', 50, 25], ['Tommaso', '16:10', 15, 'resta in biblioteca', 55, 15], ['Giulia', '9:35', 30, 'pattina', 40, 30], ['Leonardo', '17:05', 10, 'suona il tamburo', 50, 15]];
const hm = (m) => (m < 60 ? `${m} minuti` : `1 ora e ${m - 60} minuti`);
const orologi = (a, b, px = 96) => { const f = (s) => { const m = min(s); return D.clock(Math.floor(m / 60) % 12 || 12, m % 60, px); }; return `<div${fact({ t: 'orologi', a, b })} style="display:flex;align-items:center;gap:12px;line-height:0">${f(a)}<svg width="30" height="18" viewBox="0 0 30 18" style="display:block"><path d="M2 9 H26 M18 2 L27 9 L18 16" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>${f(b)}</div>`; };
const oraBox = (s, f = 'testo') => { const [h, m] = s.split(':'); note('alle ' + s); return row([box(h, { w: 52, fact: { t: f } }), text(':', { fs: 22 }), box(m, { w: 52, fact: { t: f } })], 5); };
PAGES['G2-633'] = {
  mode: 'durata', title: 'Quanto dura? Problemi con l’orologio, classe seconda',
  how: {
    1: 'Il primo orologio dice quando comincia, il secondo quando finisce. Il bambino segue la lancetta lunga: da un numero all’altro passano 5 minuti. Conta di 5 in 5.',
    2: 'Quando si passa a un’altra ora, ci fermiamo all’ora intera: dalle 8:50 alle 9:00 sono 10 minuti, dalle 9:00 alle 9:10 sono altri 10 minuti. In tutto 20 minuti.',
    3: 'Conosciamo la fine e la durata: il bambino torna indietro. Prima arriva all’ora intera, poi toglie gli altri minuti. Nel problema somma i tre tempi.',
  },
  need: 'Un orologio con le lancette da muovere, se c’è.',
  know: { 1: 'In un’ora ci sono 60 minuti, in un minuto 60 secondi.', 2: 'Dopo il minuto 59 comincia un’altra ora: non si arriva mai a 8:60.', 3: '90 minuti sono 1 ora e 30 minuti: si toglie un’ora intera, cioè 60 minuti.' },
  talk: { 1: 'Che cosa riusciamo a fare in un minuto? Proviamo.', 2: 'Perché conviene fermarsi all’ora intera?', 3: 'A che ora devi uscire di casa per arrivare a scuola in tempo?' },
  fn(lv) {
    if (lv === 1) return { html: [
      part('Guarda quando comincia e quando finisce. Quanti minuti dura?', () => cols(th(DU1).map(([n, a, b], i) => { const l = lab(i), k = min(b) - min(a); note(`${k} minuti (dalle ${a} alle ${b})`); return card(`<div style="display:flex;flex-direction:column;gap:9px;width:100%">${row([l, text(n)], 8)}<div style="display:flex;justify-content:center">${orologi(a, b, 104)}</div>${row([box(String(k), { w: 58, fact: { t: 'durata', a, b } }), text('minuti')], 8, 'justify-content:center')}</div>`, { h: 212 }); }), 2)),
      part('Secondi, minuti oppure ore? Cerchia.', () => col(th(SMO).map(([s, u], i) => voce(i, () => `<div style="flex:1 1 auto">${text(s, { w: 330, fs: 17 })}</div>` + choice(['secondi', 'minuti', 'ore'], u, { nw: 1, gap: 7, fs: 17, fact: { t: 'tempo', s } }), { h: 50, st: 'padding:5px 10px' })), 8))] };
    if (lv === 2) { const [[p1, a1, d1], [p2, a2, b2]] = th(DP), e = ora(min(a1) + d1), k2 = min(b2) - min(a2); return { html: [
      part('Quanti minuti passano? Fermati all’ora intera.', () => [read('Dalle 7:55 alle 8:00 sono 5 minuti. Dalle 8:00 alle 8:05 sono altri 5 minuti. In tutto 10 minuti.', { st: 'font-size:16px;line-height:23px' }), cols(th(DU2).map(([a, b], i) => voce(i, () => { const k = min(b) - min(a); note(`${k} minuti`); return row([text(`dalle ${a} alle ${b}`, { fs: 17, st: 'white-space:nowrap' }), box(String(k), { w: 52, fact: { t: 'durata', a, b } }), text('min')], 8); }, { h: 72 })), 2)]),
      part('Leggi e rispondi.', () => [prob(0, p1, () => [oraBox(e)], { h: 152, gap: 16 }), prob(1, p2, () => [conta(k2, 'minuti', { fact: { t: 'testo' } })], { h: 152, gap: 16 })])] }; }
    const [n, s, a, act, b, c] = th(DL), tot = a + b + c, arr = ora(min(s) + tot);
    return { html: [
      part('A che ora comincia? Torna indietro.', () => col(th(DI).map(([e, d], i) => voce(i, () => `<div style="flex:1 1 auto">${text(`Finisce alle ${e}. Dura ${hm(d)}.`, { fs: 17, st: 'white-space:nowrap' })}</div>` + row([text('Comincia alle', { st: 'white-space:nowrap' }), oraBox(ora(min(e) - d), 'inizio')], 8), { h: 66 })), 10)),
      part('Leggi il problema e rispondi.', () => prob(null, `${n} esce di casa alle ${s}. Il viaggio dura ${a} minuti, ${act} per ${b} minuti, il ritorno dura ${c} minuti.`, () => { note(`${a} + ${b} + ${c} = ${tot} minuti = 1 ora e ${tot - 60} minuti`); return [row([text('Quanto tempo sta fuori?', { w: 230 }), box('1', { w: 48, fact: { t: 'testo' } }), text('ora e'), box(String(tot - 60), { w: 54, fact: { t: 'testo' } }), text('minuti')], 8), row([text('A che ora torna a casa?', { w: 230 }), oraBox(arr)], 8)]; }, { h: 186, gap: 18 })),
      part('Che cosa fai tu il pomeriggio? Scrivi l’inizio, la fine e la durata.', () => { note('libera: la durata va d’accordo con le due ore'); return [lines(1, '', '', W, 36), row([text('dalle'), box(null, { w: 84 }), text('alle'), box(null, { w: 84 }), text('Dura'), box(null, { w: 66 }), text('minuti')], 10)]; })] };
  },
};

/* ------------------------------------------------------------------ money */
/** a purse with coins and notes: L in cents */
const borsa = (L, w, h, s = 0.8) => `<div data-im-box data-im-borsa="${L.join(',')}"${fact({ t: 'borsa', L })} style="box-sizing:border-box;width:${w}px;height:${h}px;background:#F6E3C8;border:2.4px solid #A8763E;border-radius:10px 10px 30px 30px;display:flex;flex-wrap:wrap;align-items:center;align-content:center;justify-content:center;gap:5px;padding:5px 10px;line-height:0;flex-shrink:0">${L.map((c) => soldo(c, s)).join('')}</div>`;
const tot = (L) => L.reduce((a, b) => a + b, 0), dire = (c) => { const e = Math.floor(c / 100), q = c % 100; return `${e} €${q ? ` e ${q} centesimi` : ''}`; };
const due = (c, f) => row([box(String(Math.floor(c / 100)), { w: 48, fact: f }), text('€ e'), box(String(c % 100), { w: 54, fact: f }), text('centesimi')], 6);
const B1 = [[[200, 100, 50, 20], [500, 20, 20, 5], [100, 10, 5], [200, 200, 20, 10]], [[200, 50, 10, 5], [500, 100, 50, 10], [100, 100, 20, 20], [1000, 50, 20]], [[500, 200, 20], [100, 50, 20, 5], [200, 200, 10, 10], [100, 20, 20, 20]], [[200, 200, 50, 5], [500, 10, 10, 5], [1000, 200, 20], [100, 50, 10, 10]], [[100, 100, 50, 10], [500, 200, 5], [200, 20, 20, 5], [1000, 100, 50, 5]]];
const B1b = [[['2 monete da 50 centesimi', 1], ['10 monete da 20 centesimi', 2]], [['5 monete da 20 centesimi', 1], ['4 monete da 50 centesimi', 2]], [['10 monete da 10 centesimi', 1], ['6 monete da 50 centesimi', 3]], [['4 monete da 50 centesimi', 2], ['10 monete da 10 centesimi', 1]], [['10 monete da 20 centesimi', 2], ['2 monete da 50 centesimi', 1]]];
// two purses each: which holds more
const B2 = [
  [[[200, 50], [200, 50, 5]], [[500], [200, 200, 50, 20, 20]], [Array(10).fill(10), [100, 20]]], [[[200, 100, 5], [200, 50, 50]], [[50, 50, 20], [100, 20, 10, 10]], [[500, 200], [200, 200, 200, 50]]], [[[100, 100, 50], [200, 20, 20]], [[200, 200, 5], [200, 100, 50, 50, 10]], [[500, 50], [200, 200, 100, 20, 20]]],
  [[[50, 50, 50], [100, 20, 20]], [[500, 200, 200, 50], [1000]], [[200, 20, 5], [200, 10, 10]]], [[[500, 20, 20], [500, 50]], [[100, 100, 20], [200, 10, 5]], [[50, 50, 50, 50], [100, 50, 20, 20]]],
];
const B3 = [[1925, 805, 380], [1250, 620, 175], [2115, 540, 265], [1730, 905, 450], [2660, 715, 390]];
const B4 = [[['2 €', 4, 50, 'centesimi'], ['1 €', 5, 20, 'centesimi']], [['50 centesimi', 5, 10, 'centesimi'], ['4 €', 2, 200, '€']], [['1 €', 2, 50, 'centesimi'], ['2 €', 10, 20, 'centesimi']], [['20 centesimi', 4, 5, 'centesimi'], ['3 €', 3, 100, '€']], [['1 €', 10, 10, 'centesimi'], ['6 €', 3, 200, '€']]];
/** the fewest coins and notes */
const minimo = (c) => { const out = []; for (const v of [2000, 1000, 500, 200, 100, 50, 20, 10, 5]) while (c >= v) { out.push(v); c -= v; } return out; };
PAGES['G2-162'] = {
  mode: 'borsellino', title: 'Euro e centesimi: conto i soldi nel borsellino',
  how: {
    1: 'Il bambino conta prima gli euro, poi i centesimi, e comincia dalla moneta che vale di più. 100 centesimi fanno 1 euro.',
    2: 'Quanti soldi ci sono in A? E in B? Tante monete non vogliono dire tanti soldi: conta il valore. Il bambino scrive i due numeri e cerchia il borsellino con più soldi.',
    3: 'Il bambino prepara i soldi giusti: disegna cerchi per le monete e rettangoli per le banconote e scrive il valore dentro.',
  },
  need: { 1: 'Monete e banconote per giocare, se ci sono.', 2: 'Monete e banconote per giocare, se ci sono.', 3: 'Monete e banconote per giocare, se ci sono.' },
  know: { 1: 'Le monete da 1 e da 2 centesimi valgono ancora, ma in Italia non si fanno più.', 2: 'La moneta da 10 centesimi è più piccola di quella da 5: la grandezza non dice il valore.', 3: 'Ci sono molti modi giusti. Nella soluzione c’è il modo con meno monete e banconote.' },
  talk: { 1: 'Da quale moneta conviene cominciare a contare?', 2: 'Il borsellino con più monete è sempre quello con più soldi?', 3: 'Chi ha trovato un altro modo giusto?' },
  fn(lv) {
    if (lv === 1) return { html: [
      part('Quanti soldi ci sono? Conta prima gli euro, poi i centesimi.', () => cols(th(B1).map((L, i) => { const l = lab(i), c = tot(L); note(dire(c)); return card(`<div style="display:flex;flex-direction:column;gap:12px;width:100%"><div style="display:flex;gap:6px">${l}${borsa(L, 262, 140, 0.9)}</div><div style="display:flex;justify-content:center">${due(c, { t: 'somma', L })}</div></div>`, { h: 226 }); }), 2)),
      part('Quanti euro sono?', () => cols(th(B1b).map(([s, e], i) => voce(i, () => `<div style="flex:1 1 auto">${text(s, { fs: 16, st: 'white-space:nowrap' })}</div>` + conta(e, '€', { w: 46, fact: { t: 'euro', s } }), { h: 76, st: 'padding:8px 8px;gap:4px' })), 2))] };
    if (lv === 2) return { html: [part('Conta i soldi nei due borsellini. In quale ci sono più soldi? Cerchia A o B.', () => col(th(B2).map((R, i) => { const l = lab(i), [a, b] = R.map(tot), r = a > b ? 'A' : 'B'; note(`A ${dire(a)}, B ${dire(b)}`); return card(`<div style="display:flex;align-items:center;gap:10px;width:100%">${l}` + R.map((L, j) => `<div style="display:flex;flex-direction:column;gap:8px;align-items:center">${row([text('AB'[j], { fs: 20, st: 'font-weight:800' }), borsa(L, 226, 116, L.length > 6 ? 0.62 : 0.72)], 6)}${due(tot(L), { t: 'somma', L })}</div>`).join('') + choice(['A', 'B'], r, { stack: 1, minW: 50, fact: { t: 'piusoldi', a: R[0], b: R[1] } }) + '</div>', { h: 200, st: 'padding:8px 10px' }); }), 11))] };
    return { html: [
      part('Prepara i soldi giusti: disegna monete e banconote con il loro numero.', () => col(th(B3).map((c, i) => { const l = lab(i); note(`${dire(c)}: ${minimo(c).map((x) => eur(x)).join(' + ')}, oppure un altro modo giusto`); return card(row([l, text(dire(c), { w: 142 }), K.draw(438, 130)], 10), { h: 150, attr: `data-im-prepara="${c}"` }); }), 10)),
      part('Quale moneta? Le monete sono tutte uguali.', () => cols(th(B4).map(([a, n, c, u], i) => voce(i, () => { const k = u === '€' ? c / 100 : c; note(`${n} monete da ${k} ${u}`); return row([text(`${a} con ${n} monete da`, { fs: 16 }), box(String(k), { w: 46, fact: { t: 'uguali', a, n } }), text(u, { fs: 16 })], 5); }, { h: 72, st: 'padding:6px 8px;gap:5px' })), 2))] };
  },
};

/* ------------------------------------------------------------------ G2-163 */
const PV = (c) => `${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')}`;
const R1a = [[345, 180, 205, 60], [270, 415, 105, 90], [635, 95, 550, 305], [120, 805, 240, 75], [510, 365, 45, 705]];
const R1b = [[405, [200, 200, 5], [450, 45]], [130, [100, 20, 10], [103, 13]], [350, [200, 100, 50], [305, 35]], [105, [100, 5], [150, 15]], [420, [200, 200, 20], [402, 42]]], R1c = [[250, [200, 50], [205, 25]], [310, [200, 100, 10], [301, 31]], [405, [200, 200, 5], [450, 45]], [170, [100, 50, 20], [107, 17]], [305, [200, 100, 5], [350, 35]]];
const R2a = [[1110, 1305, 950, 15, 765, 405], [1205, 840, 35, 1550, 610, 705], [905, 1420, 80, 1005, 375, 1160], [1615, 705, 25, 1270, 540, 405], [1035, 860, 50, 1305, 495, 1810]];
const NU = ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci'], CE = { 5: 'cinque', 50: 'cinquanta', 20: 'venti', 10: 'dieci', 15: 'quindici', 40: 'quaranta', 30: 'trenta', 60: 'sessanta' };
const R2b = [[[205, 50, 20], [230, 10, 15]], [[350, 5, 15], [605, 50, 60]], [[805, 50, 15], [715, 5, 50]], [[850, 5, 15], [305, 30, 50]], [[605, 50, 60], [250, 5, 20]]];
const R3 = [[[320, 305, 435, 310], 'Ginevra', 805, '8,5'], [[260, 205, 250, 520], 'Omar', 305, '3,5'], [[405, 140, 460, 415], 'Ioana', 105, '1,5'], [[730, 705, 170, 715], 'Edoardo', 405, '4,5'], [[190, 910, 905, 950], 'Blessing', 605, '6,5']];
const R3b = [['Un gelato costa 2,50 €. Una bottiglia d’acqua costa 1 €. Quanto costano insieme?', 350], ['Un biglietto costa 3 €. Un gelato costa 2,50 €. Quanto costano insieme?', 550], ['Un quaderno costa 2 €. Un gelato costa 2,50 €. Quanto costano insieme?', 450], ['Un gelato costa 2,50 €. Quanto costano due gelati?', 500], ['Un album costa 5 €. Un gelato costa 2,50 €. Quanto costano insieme?', 750]];
const sommaV = [`2,50 € + 1 € = 3,50 €`, `3 € + 2,50 € = 5,50 €`, `2 € + 2,50 € = 4,50 €`, `2,50 € + 2,50 € = 5,00 €, cioè 5 €`, `5 € + 2,50 € = 7,50 €`];
// exercise 4: between which euros; no price of the page lies there
const R4 = [6, 3, 7, 5, 6];
const legge = (c) => { const e = Math.floor(c / 100); return `${NU[e]} euro e ${CE[c % 100]}`; };
const prezzo = (c, w = 112) => tag(PV(c) + NB + '€', w).replace(/data-im-price="[^"]*"/, `data-im-price="${c}"`);
PAGES['G2-163'] = {
  mode: 'virgola', title: 'I prezzi con la virgola: leggo e scrivo 2,05 €',
  how: {
    1: 'Prima della virgola leggiamo gli euro, dopo la virgola i centesimi. 2,05 € si legge «due euro e cinque», 2,50 € si legge «due euro e cinquanta».',
    2: 'Dopo la virgola ci sono sempre due cifre. Se i centesimi sono meno di 10, davanti si scrive uno zero.',
    3: 'Per mettere in ordine i prezzi guardiamo prima gli euro. Se sono uguali, guardiamo i centesimi.',
  },
  need: 'Un volantino del supermercato con i prezzi, se c’è.',
  know: { 1: '0,60 € vuol dire zero euro e 60 centesimi.', 2: 'Se manca lo zero, 13 € e 5 centesimi diventano 13,5 €: sembra 13 € e 50.', 3: '3,10 € è più di 3,05 €: 10 centesimi sono più di 5 centesimi.' },
  talk: { 1: 'Dove avete visto un prezzo con la virgola?', 2: 'A che cosa serve lo zero in 2,05 €?', 3: 'Con 5 € che cosa potete comprare al bar?' },
  fn(lv) {
    if (lv === 1) return { html: [
      part('Leggi il prezzo. Quanti euro? Quanti centesimi?', () => cols(th(R1a).map((c, i) => { const l = lab(i); note(dire(c)); return card(`<div style="display:flex;flex-direction:column;gap:18px;width:100%"><div style="display:flex">${l}${mid(prezzo(c, 150), 'flex:1;margin-left:-20px')}</div><div style="display:flex;justify-content:center">${due(c, { t: 'prezzo', c })}</div></div>`, { h: 176 }); }), 2)),
      part('Conta le monete. Qual è il prezzo giusto? Cerchia.', () => cols([th(R1b), th(R1c)].map(([c, L, w], i) => voce(i, () => `<div style="display:flex;flex-direction:column;align-items:center;gap:12px;flex:1;margin-left:-20px"><div${fact({ t: 'borsa', L })} style="display:flex;gap:8px;line-height:0;height:62px;align-items:center">${L.map((x) => soldo(x, 1.05)).join('')}</div>${choice([[0, 1, 2], [1, 0, 2], [2, 1, 0], [1, 2, 0], [0, 2, 1]][(V0() + i * 2) % 5].map((j) => PV([c, ...w][j]) + ' €'), PV(c) + ' €', { nw: 1, gap: 8, fs: 18, fact: { t: 'quale', L } })}</div>`, { h: 172, top: 1 })), 2))] };
    if (lv === 2) return { html: [
      part('Scrivi il prezzo con la virgola.', () => col(th(R2a).map((c, i) => voce(i, () => { note(PV(c) + ' €'); const e = Math.floor(c / 100); return `<div style="flex:1 1 auto">${text(e ? `${e} € e ${c % 100} centesimi` : `${c % 100} centesimi`, { w: 300 })}</div>` + row([box(PV(c), { w: 104, h: 40, fact: { t: 'virgola', e, q: c % 100 } }), text('€')], 8, 'width:200px'); }, { h: 60 })), 9)),
      part('Come si legge? Cerchia.', () => col(th(R2b).map(([c, a, b], i) => voce(i, () => { const e = Math.floor(c / 100), O = [c, e * 100 + a, e * 100 + b].map(legge); return mid(prezzo(c, 104), 'margin-right:8px') + choice(seat3(O[0], O.slice(1), i), O[0], { nw: 1, gap: 6, fs: 15, fact: { t: 'legge', c } }).replace(/style="font-size:15px/g, 'style="padding:5px 7px;font-size:15px'); }, { h: 76 })), 9))] };
    const [L, who, c, w] = th(R3), O = L.slice().sort((a, b) => a - b), [q, s] = th(R3b);
    return { html: [
      part('Metti in ordine i prezzi, dal più basso al più alto.', () => { note(O.map((x) => PV(x) + ' €').join(' < ')); return [row(L.map((x) => prezzo(x, 136)), 20, 'justify-content:center'), card(row(O.map((x, i) => (i ? text('<', { fs: 22 }) : '') + box(PV(x), { w: 92, h: 42, fact: { t: 'ordine', L, i } }) + text('€')), 8, 'justify-content:center;width:100%'), { h: 96 })]; }),
      part(`${who} scrive ${dire(c)} così: ${w} €. Che cosa ha dimenticato?`, () => [row([choice(seat3('lo zero', ['la virgola', 'gli euro']), 'lo zero', { nw: 1, gap: 14, fact: { t: 'zero', c, w } }), row([text('Giusto:'), (note(PV(c) + ' €'), box(PV(c), { w: 92, h: 40, fact: { t: 'virgola', e: Math.floor(c / 100), q: c % 100 } })), text('€')], 8)], 40, 'padding-left:36px')]),
      part('Leggi e calcola. Scrivi il prezzo con la virgola.', () => prob(null, q, () => { note(sommaV[V0() % 5]); return [row([box(PV(s), { w: 104, h: 40, fact: { t: 'testo' } }), text('€')], 8)]; }, { h: 172, gap: 24 })),
      part(`Scrivi tre prezzi tra ${th(R4)} € e ${th(R4) + 1} €. Usa la virgola.`, () => { note(`liberi, da ${th(R4)},01 € a ${th(R4)},99 €, sempre con due cifre dopo la virgola`); return card(row([0, 1, 2].map(() => row([box(null, { w: 104, h: 42 }), text('€')], 6)), 40, 'justify-content:center;width:100%'), { h: 88 }); })] };
  },
};

/* ------------------------------------------------------------------ G2-631: notes to 100 euro */
const NT = { 5: ['#CFCCC4', '#6F6B63', 120], 10: ['#EDB4AE', '#A8463C', 127], 20: ['#AFCAED', '#3B67A3', 133], 50: ['#F5CC9C', '#B4752A', 140], 100: ['#A9D3A4', '#43803F', 147] };
/** a note as a coloured slip with its number, never like a copy; the lengths keep the true order */
const banc = (e, h = 40) => { const [f, c, mm] = NT[e], w = mm / 70 * 100; return svg(Math.round(w), 100, `<rect x="2" y="2" width="${(w - 4).toFixed(1)}" height="96" rx="5" fill="${f}" stroke="${c}" stroke-width="3"/><rect x="10" y="10" width="${(w - 20).toFixed(1)}" height="80" rx="3" fill="none" stroke="${c}" stroke-width="1.6"/>` + tx((w / 2).toFixed(1), 65, `${e}${NB}€`, 44, { f: 'Baloo 2' }), { px: h * w / 100, attr: ` data-im-money="${e * 100}"` }); };
const CO = { libro: ['un libro', 12, 'classroom/book'], maglietta: ['una maglietta', 8, 'summer/t-shirt'], casco: ['un casco', 35, 'casco'], bicicletta: ['una bicicletta', 95, 'vehicles/bicycle'], palla: ['una palla', 9, 'toys/ball'], quaderno: ['un quaderno', 2, 'classroom/notebook'], ombrello: ['un ombrello', 15, 'accessories/umbrella'], tenda: ['una tenda', 78, 'camping/tent'], chitarra: ['una chitarra', 90, 'music/guitar'], sciarpa: ['una sciarpa', 16, 'winter/scarf'], guanti: ['un paio di guanti', 7, 'clothing/glove'], zaino: ['uno zaino', 42, 'classroom/backpack'], lampada: ['una lampada', 28, 'around the house/lamp'], berretto: ['un berretto', 11, 'winter/hat'], sedia: ['una sedia', 32, 'classroom/chair'], tamburo: ['un tamburo', 26, 'music/drum'], orsetto: ['un orsetto', 14, 'toys/teddy_bear'], aquilone: ['un aquilone', 13, 'toys/kite'], robot: ['un robot', 24, 'toys/robot'] };
const PA1 = [['libro', 'maglietta', 'casco', 'bicicletta'], ['ombrello', 'tenda', 'palla', 'quaderno'], ['chitarra', 'guanti', 'zaino', 'sciarpa'], ['berretto', 'lampada', 'quaderno', 'tenda'], ['sedia', 'bicicletta', 'orsetto', 'guanti']];
const PA1b = [[[10, 50], [5, 20]], [[20, 100], [5, 15]], [[10, 40], [50, 100]], [[5, 25], [20, 60]], [[10, 30], [5, 10]]];
const PA2 = [[['libro', 20], ['casco', 50], ['guanti', 10], ['bicicletta', 100]], [['ombrello', 20], ['palla', 10], ['tenda', 100], ['sedia', 50]], [['lampada', 50], ['sciarpa', 20], ['bicicletta', 100], ['guanti', 10]], [['tamburo', 50], ['quaderno', 5], ['berretto', 20], ['tenda', 100]], [['aquilone', 20], ['sedia', 50], ['bicicletta', 100], ['robot', 50]]];
const PA2b = [[55, [50, 5]], [25, [20, 5]], [30, [20, 10]], [60, [50, 10]], [70, [50, 20]]];
const PA3 = [[['maglietta', 'libro', 50], ['casco', 'palla', 50]], [['palla', 'aquilone', 50], ['tenda', 'guanti', 100]], [['sciarpa', 'guanti', 50], ['zaino', 'lampada', 100]], [['berretto', 'palla', 50], ['robot', 'sedia', 100]], [['orsetto', 'libro', 50], ['sedia', 'sciarpa', 50]]];
const PA4 = [[50, 12], [20, 6], [100, 35], [50, 27], [100, 45]];
/** a helmet for the bicycle */
const elmetto = (px) => svg(100, 84, `<path d="M8 58 C6 24 30 8 54 8 C80 8 95 28 94 54 C94 60 90 62 84 61 L16 65 C11 65 8 63 8 58 Z" fill="#4A7BD0" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M24 48 C26 34 34 24 44 19 M46 49 C46 36 50 26 58 18 M69 48 C70 38 71 28 72 21" fill="none" stroke="#1F3E70" stroke-width="6" stroke-linecap="round"/><path d="M22 65 C26 76 38 81 48 79 C62 78 72 71 76 62" fill="none" stroke="${INK}" stroke-width="3.4"/>`, { px });
/** gloves are always a pair: the glove with five fingers of the library, twice, one turned over */
const cosa = (k, px) => (CO[k][2] === 'casco' ? elmetto(px) : k === 'guanti' ? `<div data-im-paio="1" style="display:flex;gap:4px;line-height:0">${pic(CO[k][2], px * 0.7)}${pic(CO[k][2], px * 0.7, 'transform:scaleX(-1)')}</div>` : pic(CO[k][2], px)), senza = (s) => K.up(s.replace(/^(un paio di|una?o?|i) /, ''));
PAGES['G2-631'] = {
  mode: 'banconote', title: 'Pago con le banconote e controllo il resto',
  how: {
    1: 'La cosa costa 12 €: la banconota da 10 € non basta, quella da 20 € sì. Il bambino cerchia la banconota più piccola che basta.',
    2: 'Paghiamo con una banconota sola. Il bambino conta dal prezzo fino alla banconota: da 35 a 50 mancano 15. Questo è il resto.',
    3: 'Prima il bambino somma i due prezzi, poi toglie la spesa dalla banconota. Nell’ultimo problema si parte dal resto.',
  },
  need: 'Banconote per giocare, se ci sono.',
  know: { 1: 'Esiste anche la banconota da 200 €. Quella da 500 € vale ancora, ma non si stampa più.', 2: 'Per controllare: prezzo e resto insieme fanno la banconota.', 3: 'Spesa = soldi dati meno resto.' },
  talk: { 1: 'Che cosa succede se do una banconota più grande?', 2: 'Perché è importante controllare il resto?', 3: 'Come controlla il resto chi sta alla cassa?' },
  fn(lv) {
    if (lv === 1) return { html: [
      part('Paghi con una banconota sola. Quale basta? Cerchia la più piccola.', () => col(th(PA1).map((k, i) => { const l = lab(i), [n, p] = CO[k], r = [5, 10, 20, 50, 100].find((x) => x >= p); void n; return card(`<div style="display:flex;align-items:center;gap:8px;width:100%"><div style="align-self:flex-start">${l}</div><div style="width:92px;display:flex;flex-direction:column;align-items:center;gap:3px">${CO[k][2] ? cosa(k, 62) : ''}${text(senza(CO[k][0]), { fs: 15 })}</div>${tag(p * 100, 86)}<div style="flex:1">${K.pics([5, 10, 20, 50, 100].map((e) => ({ w: `${e} €`, right: e === r, html: banc(e, 34) })), { h: 62, gap: 5, w: 78, fact: { t: 'basta', p } })}</div></div>`, { h: 116, st: 'padding:6px 10px' }); }), 9)),
      part('Quante banconote uguali servono?', () => cols(th(PA1b).map(([a, b], i) => voce(i, () => `<div style="flex:1 1 auto">${text(`${b} € con banconote da ${a} €:`, { fs: 17 })}</div>` + conta(b / a, '', { fact: { t: 'quante', a, b } }), { h: 74 })), 2))] };
    if (lv === 2) { const [r, two] = th(PA2b); return { html: [
      part('Paghi con questa banconota. Quanto resto ricevi?', () => col(th(PA2).map(([k, e], i) => { const l = lab(i), p = CO[k][1]; note(`${e} − ${p} = ${e - p} €`); return card(`<div style="display:flex;align-items:center;gap:10px;width:100%">${l}<div style="width:92px;display:flex;flex-direction:column;align-items:center;gap:3px">${CO[k][2] ? cosa(k, 62) : ''}${text(senza(CO[k][0]), { fs: 15 })}</div>${tag(p * 100, 92)}${text('Pago con', { fs: 17 })}${banc(e, 54)}<div style="margin-left:auto">${row([text('Resto:', { fs: 17 }), box(String(e - p), { w: 54, h: 40, fact: { t: 'resto', p, e } }), text('€')], 6)}</div></div>`, { h: 112, st: 'padding:6px 10px' }); }), 9)),
      part(`Il resto è ${r} €. Ricevi due banconote. Disegnale.`, () => { note(`${two[0]} € e ${two[1]} €`); return `<div data-im-resto="${r}"${fact({ t: 'dueban', r, two })}>${K.draw(W, 112)}</div>`; })] }; }
    const [e, r] = th(PA4);
    return { html: [
      part('Compri due cose. Quanto spendi? Quanto resto ricevi?', () => col(th(PA3).map(([a, b, n], i) => { const s = CO[a][1] + CO[b][1]; return prob(i, `Compri ${CO[a][0]} da ${CO[a][1]} € e ${CO[b][0]} da ${CO[b][1]} €. Paghi con ${n} €.`, () => { note(`spesa ${s} €, resto ${n - s} €`); return [row([text('Spesa:'), box(String(s), { w: 56, fact: { t: 'testo' } }), text('€', { st: 'margin-right:34px' }), text('Resto:'), box(String(n - s), { w: 56, fact: { t: 'testo' } }), text('€')], 8)]; }, { h: 138, gap: 18 }); }), 10)),
      part('Leggi e calcola.', () => prob(null, `Hai pagato con ${e} € e hai ricevuto ${r} € di resto. Quanto hai speso?`, () => [row([eq(`[${e}] [−] [${r}] = [${e - r}]`), conta(e - r, '€', { pre: 'Risposta:', fact: { t: 'testo' } })], 40)], { h: 130, gap: 18 })),
      part('Scrivi un problema con una spesa e un resto. Un compagno lo risolve.', () => lines(2, '', 'libero: il problema dice i prezzi e la banconota', W, 38))] };
  },
};

/* ------------------------------------------------------------------ G2-970 */
const C1 = [[[5, 5], [20, 5, 5], [20, 10, 5, 5]], [[10, 5], [20, 20], [50, 10, 5]], [[10, 10], [20, 10, 5], [50, 20, 5]], [[5, 5, 5], [20, 20, 10], [50, 10, 10]], [[20, 5], [10, 10, 5], [50, 20, 10]]];
const C1b = [[60, 70, 90], [80, 50, 30], [40, 90, 20], [70, 95, 60], [50, 85, 10]];
const C1c = [[['mezz’ora', 30], ['un quarto d’ora', 15], ['tre quarti d’ora', 45], ['due ore', 120]], [['un quarto d’ora', 15], ['tre quarti d’ora', 45], ['mezz’ora', 30], ['un’ora e mezza', 90]], [['un quarto d’ora', 15], ['due ore', 120], ['mezz’ora', 30], ['tre quarti d’ora', 45]], [['un’ora e mezza', 90], ['due ore', 120], ['un quarto d’ora', 15], ['mezz’ora', 30]], [['mezz’ora', 30], ['un quarto d’ora', 15], ['due ore', 120], ['un’ora e un quarto', 75]]];
const C2 = [[410, 230, 465], [320, 505, 175], [150, 640, 385], [705, 260, 490], [530, 115, 345]], C2t = [[110, 140, 75], [80, 125, 100], [105, 150, 90], [70, 135, 115], [95, 160, 85]];
const C2c = [['190 centesimi [<] 2 €', '100 minuti [>] 1 ora e 30 minuti'], ['3 € [=] 300 centesimi', '1 ora e 10 minuti [<] 110 minuti'], ['160 centesimi [>] 1 €', '70 minuti [=] 1 ora e 10 minuti'], ['405 centesimi [>] 4 €', '2 ore [<] 200 minuti'], ['500 centesimi [=] 5 €', '1 ora e 5 minuti [<] 105 minuti']];
// [three amounts written in two ways], [three times], show [start, minutes], the claim [who, minutes, and after a true claim the minutes that are asked]
const C3 = [
  [[325, 370, 165], [105, 70, 135], ['Lo spettacolo comincia alle 16:00 e dura 80 minuti.', '16:00', 80], ['Aisha', 85]],
  [[250, 205, 310], [90, 130, 65], ['La gita in barca comincia alle 10:00 e dura 95 minuti.', '10:00', 95], ['Omar', 75, 80]],
  [[480, 415, 440], [140, 85, 100], ['Il film comincia alle 17:00 e dura 110 minuti.', '17:00', 110], ['Ioana', 80]],
  [[130, 190, 105], [75, 115, 150], ['Il concerto comincia alle 18:00 e dura 85 minuti.', '18:00', 85], ['Chen', 70, 95]],
  [[560, 505, 550], [125, 95, 80], ['La partita comincia alle 15:00 e dura 100 minuti.', '15:00', 100], ['Emma', 70]],
];
const MZ = [[['mezzo euro', 50, 'centesimi'], ['mezz’ora', 30, 'minuti']], [['2 euro', 200, 'centesimi'], ['2 ore', 120, 'minuti']], [['1 euro e mezzo', 150, 'centesimi'], ['1 ora e mezza', 90, 'minuti']], [['3 euro', 300, 'centesimi'], ['3 ore', 180, 'minuti']], [['2 euro e mezzo', 250, 'centesimi'], ['2 ore e mezza', 150, 'minuti']]];
const hAnd = (m) => { const h = Math.floor(m / 60), r = m % 60; return `${h} ${u1(h, 'ora', 'ore')}${r ? ` e ${r} minuti` : ''}`; };
PAGES['G2-970'] = {
  mode: 'cambi', title: '100 centesimi e 60 minuti: due cambi diversi',
  how: {
    1: 'Con i soldi si cambia a 100: 100 centesimi fanno 1 euro. Con il tempo si cambia a 60: 60 minuti fanno 1 ora. Diciamo la regola ad alta voce prima di cominciare.',
    2: 'Euro: ogni euro vale 100 centesimi. Ore: ogni ora vale 60 minuti. Il bambino chiede ogni volta: soldi o tempo?',
    3: 'Per mettere in ordine conviene scrivere tutto nello stesso modo: tutto in centesimi, oppure tutto in minuti.',
  },
  need: { 1: 'Un orologio e qualche moneta per giocare, se ci sono.' },
  know: { 1: 'Mezzo euro sono 50 centesimi, mezz’ora sono 30 minuti: la metà cambia perché cambia l’intero.', 2: '1 ora e 50 minuti sono 110 minuti, non 150.', 3: 'L’errore più comune è contare l’ora come 100 minuti.' },
  talk: { 1: 'Perché mezz’ora non è 50 minuti?', 2: 'Quali altre cose si cambiano a gruppi?', 3: 'Come spiegheresti a un compagno che un’ora e mezza non sono 150 minuti?' },
  fn(lv) {
    if (lv === 1) return { html: [
      part('Quanti centesimi?', () => cols(th(C1).map((L, i) => { const l = lab(i), c = tot(L); note(`${c} centesimi`); return card(`<div style="display:flex;flex-direction:column;gap:10px;width:100%"><div style="display:flex;height:84px">${l}<div${fact({ t: 'borsa', L })} style="flex:1;display:flex;gap:5px;justify-content:center;align-items:center;line-height:0">${L.map((x) => soldo(x, L.length > 3 ? 0.76 : 1)).join('')}</div></div>${row([box(String(c), { w: 54, fact: { t: 'cent', L } }), text('centesimi', { fs: 17 })], 6, 'justify-content:center')}</div>`, { h: 194, st: 'padding:8px 9px' }); }), 3)),
      part('Quanto manca per arrivare a 1 €? 1 € = 100 centesimi.', () => cols(th(C1b).map((a, i) => voce(i, () => mid(eq(`${a} + [${100 - a}] = 100`, { fs: 20 }), 'flex:1'), { h: 98, st: 'padding:8px 6px;gap:0' })), 3)),
      part('Quanti minuti? 1 ora = 60 minuti.', () => cols(th(C1c).map(([s, m], i) => voce(i, () => `<div style="flex:1 1 auto">${text(s)}</div>` + conta(m, 'minuti', { fact: { t: 'ore', s } }), { h: 98 })), 2))] };
    if (lv === 2) return { html: [
      part('Cambia i soldi. 1 € = 100 centesimi.', () => col(th(C2).map((c, i) => voce(i, () => { const e = Math.floor(c / 100), q = c % 100; note(`${e} € e ${q} centesimi = ${c} centesimi`); return i < 2 ? row([text(`${e} € e ${q} centesimi =`), box(String(c), { w: 70, fact: { t: 'testocambio', c } }), text('centesimi')], 8) : row([text(`${c} centesimi =`), box(String(e), { w: 50, fact: { t: 'testocambio', c } }), text('€ e'), box(String(q), { w: 54, fact: { t: 'testocambio', c } }), text('centesimi')], 8); }, { h: 64 })), 9)),
      part('Cambia il tempo. 1 ora = 60 minuti.', () => col(th(C2t).map((m, i) => voce(i, () => { const h = Math.floor(m / 60), r = m % 60; note(`${hAnd(m)} = ${m} minuti`); return i < 2 ? row([text(`${hAnd(m)} =`), box(String(m), { w: 70, fact: { t: 'testocambio', m } }), text('minuti')], 8) : row([text(`${m} minuti =`), box(String(h), { w: 50, fact: { t: 'testocambio', m } }), text('ora e'), box(String(r), { w: 54, fact: { t: 'testocambio', m } }), text('minuti')], 8); }, { h: 64 })), 9)),
      part('Confronta. Scrivi <, > oppure =.', () => cols(th(C2c).map((s, i) => voce(i, () => mid(eq(s, { fs: 17, plain: 1, w: 40, fact: { t: 'confronto2' } }), 'flex:1'), { h: 64, st: 'padding:6px 5px;gap:0' })), 2))] };
    const [E, M, [t, s, d], [who, x, giusto]] = th(C3), Es = E.slice().sort((a, b) => a - b), Ms = M.slice().sort((a, b) => a - b), wr = giusto ? x : 100 + x - 60, y = giusto || x, i1 = V0() % 3;
    const eS = (c, i) => (i === (i1 + 1) % 3 ? `${c} centesimi` : `${Math.floor(c / 100)} € e ${c % 100} centesimi`), mS = (m, i) => (i === (i1 + 2) % 3 ? hAnd(m) : `${m} minuti`);
    const ordina = (i, L, S, f, u) => { const l = lab(i); note(`${S.map((y) => f(y, L.indexOf(y))).join(', ')} (in ${u}: ${S.join(' < ')})`); return card(`<div style="display:flex;flex-direction:column;gap:12px;width:100%">${row([l, ...L.map((y, j) => row([box(String(S.indexOf(y) + 1), { w: 42, h: 40, fact: { t: 'posto', L, y } }), text(f(y, j), { fs: 17 })], 7))], 20)}</div>`, { h: 76, st: 'padding:8px 10px' }); };
    return { html: [
      part('Metti in ordine: scrivi 1, 2, 3. 1 è il più piccolo.', () => col([ordina(0, E, Es, eS, 'centesimi'), ordina(1, M, Ms, mS, 'minuti')], 9)),
      part('Leggi e rispondi.', () => prob(null, t, () => { const e = min(s) + d; note(`${d} minuti = 1 ora e ${d - 60} minuti`); return [row([text('Quante ore e quanti minuti sono?', { w: 292 }), box('1', { w: 48, fact: { t: 'testo' } }), text('ora e'), box(String(d - 60), { w: 54, fact: { t: 'testo' } }), text('minuti')], 8), row([text('A che ora finisce?', { w: 292 }), oraBox(ora(e))], 8)]; }, { h: 172, gap: 18 })),
      part(`${who} dice: «${hAnd(x)} sono ${wr} minuti.» Ha ragione?`, () => [row([choice(['sì', 'no'], giusto ? 'sì' : 'no', { nokey: 1, minW: 52, gap: 9, nw: 1, fact: { t: 'ragione', x, wr } }), row([text(`${hAnd(y)} =`), (note(giusto ? `sì, perché un’ora ha 60 minuti e 60 + ${x - 60} = ${x}; ${hAnd(y)} = ${y} minuti` : `no: sono ${x} minuti, perché un’ora ha 60 minuti`), box(String(y), { w: 64, fact: { t: 'testocambio', m: y } })), text('minuti')], 8)], 34, 'padding-left:36px'), lines(1, 'Perché', '', W, 40)]),
      part('Scrivi quanti sono. Attenzione: soldi o tempo?', () => cols(th(MZ).map(([a, k, u], i) => voce(i, () => `<div style="flex:1 1 auto">${text(a)}</div>` + conta(k, u, { fact: { t: 'mezzo', a } }), { h: 68 })), 2))] };
  },
};
module.exports = { PAGES, banc, CO, minimo, tot, min, ora };

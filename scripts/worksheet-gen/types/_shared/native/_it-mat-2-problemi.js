/**
 * _it-mat-2-problemi.js (batch it-mat-2, classe seconda): G2-489 problems with two operations · G2-961 I make up the question · G2-146 which operation.
 */
'use strict';
const P2 = require('./_it-mat-2-parti.js');
const { K, th, mid, voce, nome, riga, prob, conta, siNo } = P2;
const { T, W, part, lab, card, cols, col, row, text, read, box, eq, choice, lines, seat, spots, note, page } = K;
const PAGES = {}, up = K.up;
/** '17 − 13 = 4' → '[17] [−] [13] = [4]' */
const vuota = (s) => s.replace(/^(\d+) (.) (\d+) = (\d+)$/, '[$1] [$2] [$3] = [$4]');
const DATI = (s) => (note('dati: ' + s), `<div style="width:470px;border-bottom:2px solid ${T.inkSoft};height:34px"></div>`);

/* ------------------------------------------------------------------ G2-489 */
const D1 = [
  [['Nella biblioteca di classe ci sono 35 libri. Ne arrivano 12 nuovi. Poi i bambini ne prendono in prestito 9. Quanti libri restano in classe?', '35 + 12 = 47', '47 − 9 = 38', 'libri'], ['Un autobus parte con 28 persone. Alla prima fermata ne scendono 10. Alla seconda ne salgono 6. Quante persone ci sono adesso?', '28 − 10 = 18', '18 + 6 = 24', 'persone']],
  [['Emma ha 40 figurine. Ne regala 15 a suo fratello. Poi ne trova 8 in una bustina. Quante figurine ha adesso?', '40 − 15 = 25', '25 + 8 = 33', 'figurine'], ['In cortile giocano 26 bambini. Ne arrivano 14. Poi 5 tornano in classe. Quanti bambini restano in cortile?', '26 + 14 = 40', '40 − 5 = 35', 'bambini']],
  [['Il fornaio prepara 50 panini. Al mattino ne vende 32. Poi ne prepara altri 20. Quanti panini ci sono adesso?', '50 − 32 = 18', '18 + 20 = 38', 'panini'], ['Chen ha 17 biglie e ne vince 13. Poi ne perde 6. Quante biglie ha adesso?', '17 + 13 = 30', '30 − 6 = 24', 'biglie']],
  [['Sul treno ci sono 45 persone. Alla prima stazione ne salgono 20. Alla seconda ne scendono 30. Quante persone restano sul treno?', '45 + 20 = 65', '65 − 30 = 35', 'persone'], ['Ginevra ha un nastro di 60 cm. Ne usa 24 cm per un pacco e 16 cm per un altro. Quanti centimetri di nastro restano?', '60 − 24 = 36', '36 − 16 = 20', 'cm']],
  [['Nel vivaio ci sono 38 piantine. Se ne vendono 18. Poi ne arrivano 25. Quante piantine ci sono adesso?', '38 − 18 = 20', '20 + 25 = 45', 'piantine'], ['Omar raccoglie 23 castagne e la nonna ne raccoglie 19. Omar ne porta 10 a scuola. Quante castagne restano a casa?', '23 + 19 = 42', '42 − 10 = 32', 'castagne']],
];
const D2 = [
  [['La nonna ha 3 scatole da 6 uova. Ne usa 4 per una frittata. Quante uova restano?', '3 scatole, 6 uova in ogni scatola, 4 uova usate', '3 × 6 = 18', '18 − 4 = 14', 'uova'], ['Lorenzo ha 45 €. Compra un libro da 12 € e un gioco da 20 €. Quanti euro gli restano?', '45 €, 12 € il libro, 20 € il gioco', '45 − 12 = 33', '33 − 20 = 13', '€', '12 + 20 = 32 e 45 − 32 = 13']],
  [['Aisha compra 4 bustine da 5 figurine. A casa ne ha già 30. Quante figurine ha adesso?', '4 bustine, 5 figurine in ogni bustina, 30 figurine a casa', '4 × 5 = 20', '20 + 30 = 50', 'figurine'], ['Una scuola compra 60 sedie. 24 vanno in classe prima e 20 in classe seconda. Quante sedie restano?', '60 sedie, 24 in prima, 20 in seconda', '60 − 24 = 36', '36 − 20 = 16', 'sedie', '24 + 20 = 44 e 60 − 44 = 16']],
  [['Il papà di Mattia compra 5 confezioni da 4 yogurt. La famiglia ne mangia 3. Quanti yogurt restano?', '5 confezioni, 4 yogurt in ogni confezione, 3 yogurt mangiati', '5 × 4 = 20', '20 − 3 = 17', 'yogurt'], ['Un libro ha 90 pagine. Ioana ne legge 35 lunedì e 25 martedì. Quante pagine le restano da leggere?', '90 pagine, 35 lunedì, 25 martedì', '90 − 35 = 55', '55 − 25 = 30', 'pagine', '35 + 25 = 60 e 90 − 60 = 30']],
  [['Edoardo pianta 2 file di 10 tulipani e poi altri 7 tulipani vicino al cancello. Quanti tulipani pianta in tutto?', '2 file, 10 tulipani in ogni fila, 7 tulipani vicino al cancello', '2 × 10 = 20', '20 + 7 = 27', 'tulipani'], ['Al mercatino della scuola ci sono 75 biscotti. Se ne vendono 40 al mattino e 28 al pomeriggio. Quanti biscotti restano?', '75 biscotti, 40 al mattino, 28 al pomeriggio', '75 − 40 = 35', '35 − 28 = 7', 'biscotti', '40 + 28 = 68 e 75 − 68 = 7']],
  [['Blessing ha 6 monete da 2 €. Compra un album da 5 €. Quanti euro le restano?', '6 monete, 2 € ogni moneta, 5 € l’album', '6 × 2 = 12', '12 − 5 = 7', '€'], ['A teatro ci sono 80 posti. Arrivano 36 adulti e 27 bambini. Quanti posti restano liberi?', '80 posti, 36 adulti, 27 bambini', '80 − 36 = 44', '44 − 27 = 17', 'posti', '36 + 27 = 63 e 80 − 63 = 17']],
];
// [problem, the hidden question, two others, op, op, unit] · [problem, the two lines a child wrote, which is wrong, right op, right op, unit]
const D3 = [
  [['Una maglietta costa 8 € e un libro costa 12 €. Sofia compra tutti e due e paga con 50 €. Quanto resto riceve?', 'Quanto costano insieme?', ['Quanto costa di più il libro?', 'Quante cose compra?'], '8 + 12 = 20', '50 − 20 = 30', '€'],
    ['Amir ha 30 biglie. Ne perde 12 e poi ne vince 7. Quante biglie ha adesso?', ['30 + 12 = 42', '42 + 7 = 49'], 'la prima', '30 − 12 = 18', '18 + 7 = 25', 'biglie']],
  [['In mensa ci sono 3 tavoli con 4 bambini ciascuno e un tavolo con 5 bambini. Quanti bambini ci sono?', 'Quanti bambini ci sono ai primi 3 tavoli?', ['Quanti tavoli ci sono?', 'Quanti bambini ci sono al tavolo più grande?'], '3 × 4 = 12', '12 + 5 = 17', 'bambini'],
    ['Un libro ha 60 pagine. Ginevra ne legge 20 sabato e 15 domenica. Quante pagine le restano?', ['20 + 15 = 35'], 'manca la seconda', '20 + 15 = 35', '60 − 35 = 25', 'pagine']],
  [['Leonardo ha 36 conchiglie. Giulia ne ha 8 in meno. Quante conchiglie hanno insieme?', 'Quante conchiglie ha Giulia?', ['Chi ha più conchiglie?', 'Quante conchiglie ha Leonardo?'], '36 − 8 = 28', '36 + 28 = 64', 'conchiglie'],
    ['Su un albero ci sono 14 passeri. Ne arrivano 9 e poi 5 volano via. Quanti passeri restano?', ['14 + 9 = 23', '23 + 5 = 28'], 'la seconda', '14 + 9 = 23', '23 − 5 = 18', 'passeri']],
  [['Un foglio di carta è lungo 70 cm. Taglio 4 strisce da 10 cm. Quanti centimetri restano?', 'Quanti centimetri taglio in tutto?', ['Quanto è lunga una striscia?', 'Quante strisce faccio?'], '4 × 10 = 40', '70 − 40 = 30', 'cm'],
    ['Il signor Bruni ha 5 sacchetti con 4 mele ciascuno. 3 mele sono marce. Quante mele sono buone?', ['5 + 4 = 9', '9 − 3 = 6'], 'la prima', '5 × 4 = 20', '20 − 3 = 17', 'mele']],
  [['Nella prima fila del cinema ci sono 18 bambini, nella seconda ce ne sono 5 in più. Quanti bambini ci sono nelle due file?', 'Quanti bambini ci sono nella seconda fila?', ['Quante file ci sono?', 'Quanti bambini ci sono nella prima fila?'], '18 + 5 = 23', '18 + 23 = 41', 'bambini'],
    ['Il nonno raccoglie 45 pomodori. Ne regala 20 alla vicina e 10 allo zio. Quanti pomodori restano?', ['45 − 20 = 25', '25 + 10 = 35'], 'la seconda', '45 − 20 = 25', '25 − 10 = 15', 'pomodori']],
];
const SB = ['la prima operazione è sbagliata', 'la seconda operazione è sbagliata', 'manca la seconda operazione'];
PAGES['G2-489'] = {
  mode: 'due-operazioni', title: 'Problemi con due operazioni',
  how: {
    1: 'Leggiamo il problema due volte. Che cosa succede prima? Che cosa succede dopo? Il bambino completa la prima operazione e usa il suo risultato per cominciare la seconda.',
    2: 'Il bambino scrive i dati, poi le due operazioni e la risposta. Se gli serve, prima disegna la storia su un foglio.',
    3: 'Per rispondere alla domanda del problema bisogna prima rispondere a un’altra domanda, che non è scritta: la domanda nascosta. Nell’esercizio 2 il bambino controlla la soluzione di un compagno e la corregge.',
  },
  need: 'Un foglio per disegnare la storia, se serve.',
  know: { 1: 'Il risultato della prima operazione è il primo numero della seconda.', 2: 'Molti problemi si risolvono in più modi: per esempio, si possono sommare prima le due spese e poi toglierle insieme.', 3: 'Chi si ferma dopo la prima operazione risponde alla domanda nascosta, non a quella del problema.' },
  talk: { 1: 'Che cosa ci dice il risultato della prima operazione?', 2: 'Avete trovato due modi diversi per risolvere lo stesso problema?', 3: 'Come si controlla se la risposta va d’accordo con la domanda?' },
  fn(lv) {
    if (lv === 1) return { html: [part('Leggi il problema. Completa le due operazioni e la risposta.', () => col(th(D1).map(([t, a, b, u], i) => prob(i, t, () => [riga('PRIMA OPERAZIONE', eq(a.replace(/= (\d+)$/, '= [$1]'))), riga('SECONDA OPERAZIONE', eq(b.replace(/^(\d+)/, '[$1]').replace(/= (\d+)$/, '= [$1]'))), riga('RISPOSTA', conta(b.split(' = ')[1], u, { fact: { t: 'testo', n: 2 } }))], { h: 330, gap: 18 })), 13))] };
    if (lv === 2) return { html: [part('Leggi il problema. Scrivi i dati, le due operazioni e la risposta.', () => col(th(D2).map(([t, d, a, b, u, o], i) => prob(i, t, () => { const L = [riga('DATI', DATI(d)), riga('PRIMA OPERAZIONE', eq(vuota(a))), riga('SECONDA OPERAZIONE', eq(vuota(b))), riga('RISPOSTA', conta(b.split(' = ')[1], u, { fact: { t: 'testo', n: 2 } }))]; if (o) note('oppure ' + o); return L; }, { h: 332, gap: 13 })), 13))] };
    const [[t, q, bad, a, b, u], [t2, w, which, a2, b2, u2]] = th(D3), at = [0, 2, 1, 0, 2][(page().v - 1) % 5];
    return { html: [part('Quale domanda devi risolvere per prima? Cerchiala. Poi risolvi.', () => prob(null, t, () => [choice(seat(q, bad, at), q, { stack: 1, fs: 17, fact: { t: 'nascosta', t0: t } }), row([eq(vuota(a)), eq(vuota(b))], 34), conta(b.split(' = ')[1], u, { pre: 'Risposta:', fact: { t: 'testo', n: 2 } })], { h: 300, gap: 13 })),
      part('Un bambino ha risolto così. Che cosa non va? Cerchia e correggi.', () => prob(null, t2, () => [row([read(w.join('\n'), { w: 176, st: 'line-height:29px' }), choice(SB, SB.find((x) => x.startsWith(which)), { fs: 17, stack: 1, fact: { t: 'sbaglio', w } })], 24), row([eq(vuota(a2)), eq(vuota(b2))], 34), conta(b2.split(' = ')[1], u2, { pre: 'Risposta:', fact: { t: 'testo', n: 2 } })], { h: 290, gap: 13 }))] };
  },
};

/* ------------------------------------------------------------------ G2-961 */
const I1 = [
  [['Nella ciotola ci sono 24 fragole e 20 mirtilli.', [['Quanti frutti ci sono in tutto?', 44], ['Quanto pesano i frutti?', null], ['Quante fragole ci sono in più rispetto ai mirtilli?', 4], ['Chi ha raccolto i frutti?', null]]], ['Aisha cammina per 7 km sabato e per 2 km domenica.', [['A che ora parte?', null], ['Quanti chilometri fa nei due giorni?', 9], ['Quanti chilometri fa in più sabato?', 5]]]],
  [['Nel parcheggio ci sono 32 automobili e 11 moto.', [['Di che colore sono?', null], ['Quanti veicoli ci sono in tutto?', 43], ['Quanti veicoli partono stasera?', null], ['Quante automobili ci sono in più rispetto alle moto?', 21]]], ['Omar ha 9 anni e sua sorella ne ha 6.', [['Quanti anni hanno insieme?', 15], ['Come si chiama la sorella?', null], ['Quanti anni ha Omar in più?', 3]]]],
  [['Un pastore ha 30 pecore e 12 capre.', [['Quanti animali ha in tutto?', 42], ['Quanti anni ha il pastore?', null], ['Quanto latte danno le capre?', null], ['Quante pecore ha in più rispetto alle capre?', 18]]], ['Un quaderno costa 2 € e una penna costa 1 €.', [['Quanti fogli ha il quaderno?', null], ['Quanti euro costano insieme?', 3], ['Quanti euro costa in più il quaderno?', 1]]]],
  [['In biblioteca ci sono 25 libri di animali e 15 di avventura.', [['Quante pagine hanno i libri?', null], ['Quanti libri di animali ci sono in più?', 10], ['Quanti libri ci sono in tutto?', 40], ['Qual è il libro più bello?', null]]], ['Un treno parte con 40 persone. Alla fermata ne scendono 13.', [['Quante persone restano sul treno?', 27], ['Dove va il treno?', null], ['Chi guida il treno?', null]]]],
  [['In cucina ci sono 18 bicchieri e 12 tazze.', [['Quanti bicchieri ci sono in più rispetto alle tazze?', 6], ['Di che colore sono le tazze?', null], ['Quanti bicchieri e tazze ci sono in tutto?', 30], ['Quanti bicchieri si rompono?', null]]], ['Lorenzo ha 50 cm di spago. Ne taglia 20 cm.', [['Quanto costa lo spago?', null], ['A che cosa serve lo spago?', null], ['Quanti centimetri restano?', 30]]]],
];
const I2 = [
  [['Un libro ha 50 pagine. Edoardo ne ha lette 29.', 'Quante pagine deve ancora leggere?', '50 − 29 = 21', 'pagine'], ['Sull’autobus ci sono 20 persone. Alla fermata ne salgono 16.', 'Quante persone ci sono adesso?', '20 + 16 = 36', 'persone'], ['Emma ha 27 figurine e Chen ne ha 21.', 'Quante figurine hanno insieme?', '27 + 21 = 48', 'figurine', 'Quante figurine ha Emma in più? 27 − 21 = 6']],
  [['In un cesto ci sono 34 mele. 9 sono verdi, le altre sono rosse.', 'Quante mele sono rosse?', '34 − 9 = 25', 'mele'], ['Ioana ha 5 scatole con 4 pastelli in ogni scatola.', 'Quanti pastelli ha?', '5 × 4 = 20', 'pastelli'], ['Un film dura 90 minuti. Sono passati 40 minuti.', 'Quanti minuti mancano alla fine?', '90 − 40 = 50', 'minuti']],
  [['Una classe ha 23 alunni. Oggi 4 sono assenti.', 'Quanti alunni sono presenti?', '23 − 4 = 19', 'alunni'], ['Blessing prepara 3 fiori di carta. Ogni fiore ha 10 petali.', 'Quanti petali le servono?', '3 × 10 = 30', 'petali'], ['In un recinto ci sono 15 galline. Nell’altro ce ne sono 22.', 'Quante galline ci sono in tutto?', '15 + 22 = 37', 'galline', 'Quante galline ci sono in più nel secondo recinto? 22 − 15 = 7']],
  [['Il papà prepara 46 ravioli. Ne cuoce 20.', 'Quanti ravioli restano?', '46 − 20 = 26', 'ravioli'], ['Al parco ci sono 8 biciclette. Ogni bicicletta ha 2 ruote.', 'Quante ruote ci sono?', '8 × 2 = 16', 'ruote'], ['Ginevra ha 45 €. La zia le regala 20 €.', 'Quanti euro ha adesso?', '45 + 20 = 65', '€']],
  [['La torre di Omar ha 35 mattoncini. Ne cadono 12.', 'Quanti mattoncini restano?', '35 − 12 = 23', 'mattoncini'], ['Lorenzo compra 3 pacchi di succhi. In ogni pacco ce ne sono 6.', 'Quanti succhi compra?', '3 × 6 = 18', 'succhi'], ['Nell’acquario ci sono 28 pesci rossi e 13 pesci blu.', 'Quanti pesci ci sono in tutto?', '28 + 13 = 41', 'pesci', 'Quanti pesci rossi ci sono in più? 28 − 13 = 15']],
];
const I3 = [
  [['Lorenzo ha 20 €. Compra un cappello. Quanti euro gli restano?', 'il prezzo del cappello'], ['Sull’autobus ci sono 25 persone. Alcune scendono. Quante persone restano?', 'il numero di persone che scendono'], '35 + 18 = 53', '40 − 12 = 28'],
  [['Emma legge 10 pagine al giorno. Quante pagine legge in tutto?', 'il numero di giorni'], ['Nella prima scatola ci sono 12 pastelli. Quanti pastelli ci sono nelle due scatole?', 'il numero di pastelli nella seconda scatola'], '26 + 14 = 40', '50 − 25 = 25'],
  [['Il film comincia alle 17:00. A che ora finisce?', 'la durata del film'], ['Omar ha 30 figurine in più rispetto a Chen. Quante figurine ha Omar?', 'il numero di figurine di Chen'], '42 + 17 = 59', '60 − 15 = 45'],
  [['Compro 4 biglietti uguali. Quanto spendo?', 'il prezzo di un biglietto'], ['Taglio una corda in pezzi da 5 cm. Quanti pezzi faccio?', 'la lunghezza della corda'], '33 + 28 = 61', '70 − 30 = 40'],
  [['Divido 40 castagne in parti uguali tra i bambini. Quante castagne riceve ogni bambino?', 'il numero di bambini'], ['Oggi il nonno raccoglie 12 kg di olive in più di ieri. Quanti chili raccoglie oggi?', 'il numero di chili raccolti ieri'], '19 + 24 = 43', '80 − 35 = 45'],
];
const VUOTA = `<span class="im-b" data-im-box data-im-key="" data-im-vuota="1" style="width:58px;height:36px"></span>`;
PAGES['G2-961'] = {
  mode: 'domanda', title: 'Problemi per la classe seconda: invento la domanda',
  how: {
    1: 'Il bambino legge i dati e poi una domanda alla volta. C’è quello che serve per rispondere? Se cerchia sì, calcola e scrive il numero. Se cerchia no, la casella resta vuota.',
    2: 'Ci sono i dati, ma manca la domanda. Il bambino pensa: che cosa posso calcolare? Scrive la domanda, l’operazione e la risposta. Vanno bene domande diverse.',
    3: 'Il bambino scopre quale dato manca. Poi parte dall’operazione e inventa una storia che le va bene: ci devono essere i due numeri e una domanda.',
  },
  need: 'Nessun materiale.',
  know: { 1: 'Una domanda può essere interessante e non avere risposta nei dati. Quanti anni ha il pastore? Non si può sapere contando le pecore.', 2: 'Con gli stessi due numeri si possono fare più domande: quanti in tutto, quanti in più, quanti ne restano.', 3: 'Un problema è completo quando ci sono tutti i dati che servono e una domanda.' },
  talk: { 1: 'Quale altra domanda si può fare con questi dati?', 2: 'Chi ha scritto una domanda diversa? Cambia anche l’operazione?', 3: 'Leggete il vostro problema a un compagno: riesce a risolverlo?' },
  fn(lv) {
    if (lv === 1) return { html: th(I1).map(([s, L], p) => part(p ? 'Fai lo stesso con questa storia.' : 'Puoi rispondere? Cerchia sì o no. Se puoi, scrivi il numero.', () => col([read(s), ...L.map(([q, a], i) => voce(i, () => { note(a === null ? 'no' : `sì, ${a}`); return `<div style="width:378px">${text(q)}</div>` + siNo(a !== null, { nokey: 1, fact: { t: 'sipuo', s, q } }) + (a === null ? VUOTA : box(String(a), { w: 58, h: 36, fact: { t: 'testo', n: 1, s, q } })); }, { h: 58, st: 'gap:18px;padding:6px 12px' }))], 7))) };
    if (lv === 2) return { html: [part('Che cosa puoi calcolare? Scrivi la domanda, l’operazione e la risposta.', () => col(th(I2).map(([s, q, o, u, alt], i) => prob(i, s, () => { note(`${q} ${o}, ${o.split(' = ')[1]} ${u}`); if (alt) note('oppure ' + alt); return [row([nome('DOMANDA', 100), lines(1, '', '', 500, 36)], 8), row([nome('OPERAZIONE', 100), lines(1, '', '', 196, 36), nome('RISPOSTA', 86), lines(1, '', '', 202, 36)], 8)]; }, { h: 212, gap: 18 })), 12))], key: 'Sono esempi: vanno bene tutte le domande a cui si può rispondere con i dati.' };
    const [a, b, o1, o2] = th(I3);
    return { html: [part('Non puoi rispondere: quale dato manca? Scrivilo.', () => col([a, b].map(([t, d], i) => prob(i, t, () => [row([text('Manca'), lines(1, '', d, 480, 32)], 10)], { h: 104, gap: 4 })), 9)),
      part('Inventa un problema per ogni operazione: storia, domanda e risposta.', () => col([o1, o2].map((o, i) => { const h = lab(i); return card(col([row([h, eq(o.replace(/= (\d+)$/, '= [$1]'), { fs: 22 })], 8), lines(3, '', '', W - 28, 33), row([text('Risposta:'), lines(1, '', '', 330, 30)], 10)], 4), { h: 196 }); }), 10))], key: 'Nell’esercizio 2 la storia è libera: deve usare i due numeri e avere una domanda che va bene per il segno.' };
  },
};

/* ------------------------------------------------------------------ G2-146 */
const G1 = [
  [['Nell’armadio ci sono 7 giochi e sullo scaffale ce ne sono 6. Quanti giochi ci sono in tutto?', '7 + 6 = 13', 'giochi'], ['Sulla teglia ci sono 5 file di 5 biscotti. Quanti biscotti ci sono?', '5 × 5 = 25', 'biscotti'], ['Ho 14 ciliegie e ne mangio 5. Quante ciliegie restano?', '14 − 5 = 9', 'ciliegie'], ['In cortile ci sono 4 panchine. Su ogni panchina siedono 3 persone. Quante persone sono sedute?', '4 × 3 = 12', 'persone'], ['Sofia ha 8 conchiglie. Il papà gliene dà 9. Quante conchiglie ha adesso?', '8 + 9 = 17', 'conchiglie']],
  [['Sul ramo ci sono 15 uccellini. 7 volano via. Quanti uccellini restano?', '15 − 7 = 8', 'uccellini'], ['Ci sono 8 bambini. Ogni bambino porta 2 libri. Quanti libri ci sono?', '8 × 2 = 16', 'libri'], ['Aurora fa 12 disegni e Mattia ne fa 5. Quanti disegni fanno insieme?', '12 + 5 = 17', 'disegni'], ['Un nastro è lungo 20 cm. Ne taglio 6 cm. Quanti centimetri restano?', '20 − 6 = 14', 'cm'], ['Nel garage ci sono 3 automobili. Ogni automobile ha 4 ruote. Quante ruote ci sono?', '3 × 4 = 12', 'ruote']],
  [['La maestra prepara 5 bustine con 3 adesivi in ogni bustina. Quanti adesivi usa?', '5 × 3 = 15', 'adesivi'], ['Nell’acquario ci sono 9 pesci. Ne arrivano 7. Quanti pesci ci sono adesso?', '9 + 7 = 16', 'pesci'], ['Nella scatola ci sono 18 pastelli. 4 sono rotti. Quanti pastelli sono interi?', '18 − 4 = 14', 'pastelli'], ['Omar ha 13 anni e Ioana ne ha 8. Quanti anni ha Omar in più?', '13 − 8 = 5', 'anni'], ['Ci sono 4 vasi. In ogni vaso ci sono 5 fiori. Quanti fiori ci sono?', '4 × 5 = 20', 'fiori']],
  [['Leonardo ha 6 €. La nonna gli dà 10 €. Quanti euro ha adesso?', '6 + 10 = 16', '€'], ['Nella scatola ci sono 3 file di 6 cioccolatini. Quanti cioccolatini ci sono?', '3 × 6 = 18', 'cioccolatini'], ['Nel cortile ci sono 17 biciclette. 9 vanno via. Quante biciclette restano?', '17 − 9 = 8', 'biciclette'], ['Alla prima corsa partono 8 bambini, alla seconda 11. Quanti bambini corrono in tutto?', '8 + 11 = 19', 'bambini'], ['Blessing fa 10 salti al giorno. Quanti salti fa in 3 giorni?', '3 × 10 = 30', 'salti']],
  [['L’album ha 6 pagine. In ogni pagina ci sono 4 foto. Quante foto ci sono?', '6 × 4 = 24', 'foto'], ['Il nonno ha 12 uova. Ne usa 3 per la torta. Quante uova restano?', '12 − 3 = 9', 'uova'], ['Giocano 2 squadre. In ogni squadra ci sono 6 persone. Quante persone giocano?', '2 × 6 = 12', 'persone'], ['Edoardo legge 5 pagine al mattino e 9 alla sera. Quante pagine legge in tutto?', '5 + 9 = 14', 'pagine'], ['In frigorifero ci sono 16 yogurt. Ne mangiamo 5. Quanti yogurt restano?', '16 − 5 = 11', 'yogurt']],
];
const G2 = [
  [['Edoardo ha 13 figurine. Ioana gliene dà 6. Quante figurine ha adesso?', '13 + 6 = 19', 'figurine'], ['Ci sono 30 biglietti. Se ne vendono 8. Quanti biglietti restano?', '30 − 8 = 22', 'biglietti'], ['La mamma divide 12 fragole tra 3 bambini, in parti uguali. Quante fragole riceve ogni bambino?', '12 : 3 = 4', 'fragole'], ['Ogni tavolo ha 4 gambe. Quante gambe hanno 5 tavoli?', '5 × 4 = 20', 'gambe']],
  [['Lorenzo ha 20 castagne. Fa mucchietti da 5. Quanti mucchietti fa?', '20 : 5 = 4', 'mucchietti'], ['Un foglio ha 6 file di 3 adesivi. Quanti adesivi ci sono?', '6 × 3 = 18', 'adesivi'], ['Al museo entrano 15 bambini. Poi ne entrano altri 12. Quanti bambini ci sono adesso?', '15 + 12 = 27', 'bambini'], ['Nel vaso ci sono 24 rose. 10 sono appassite. Quante rose sono fresche?', '24 − 10 = 14', 'rose']],
  [['La zia compra 3 scatole di pennarelli. In ogni scatola ce ne sono 10. Quanti pennarelli compra?', '3 × 10 = 30', 'pennarelli'], ['Due amici si dividono 18 carte, in parti uguali. Quante carte riceve ognuno?', '18 : 2 = 9', 'carte'], ['In classe ci sono 26 sedie. Ne portiamo 4 in palestra. Quante sedie restano?', '26 − 4 = 22', 'sedie'], ['Chen mette nella scatola 14 cubetti rossi e 9 blu. Quanti cubetti ci sono?', '14 + 9 = 23', 'cubetti']],
  [['Sul pullman ci sono 35 posti. 20 posti sono occupati. Quanti posti sono liberi?', '35 − 20 = 15', 'posti'], ['Il viale ha 17 alberi da una parte e 14 dall’altra. Quanti alberi ci sono?', '17 + 14 = 31', 'alberi'], ['16 bambini si mettono in fila per due. Quante coppie ci sono?', '16 : 2 = 8', 'coppie'], ['Ginevra beve 4 bicchieri d’acqua al giorno. Quanti bicchieri beve in 7 giorni?', '7 × 4 = 28', 'bicchieri']],
  [['Blessing fa 4 braccialetti. In ogni braccialetto mette 5 perline grandi. Quante perline grandi usa?', '4 × 5 = 20', 'perline'], ['Nello stagno ci sono 11 anatre. Ne arrivano 8. Quante anatre ci sono adesso?', '11 + 8 = 19', 'anatre'], ['Metto 30 panini in 5 cestini, lo stesso numero in ogni cestino. Quanti panini ci sono in un cestino?', '30 : 5 = 6', 'panini'], ['Mattia ha 40 cm di carta. Ne usa 15 cm. Quanti centimetri restano?', '40 − 15 = 25', 'cm']],
];
const G3 = [
  [['Lorenzo raccoglie 17 pigne: 4 in più di Aurora. Quante pigne raccoglie Aurora?', '17 − 4 = 13', 'pigne'], ['Un nastro è lungo 15 cm. Lo taglio in pezzi da 3 cm. Quanti pezzi faccio?', '15 : 3 = 5', 'pezzi'], ['Compro 3 quaderni da 2 € e pago con 10 €. Quanto resto ricevo?', '3 × 2 = 6', '10 − 6 = 4', '€']],
  [['Omar ha 15 biglie. Ne ha 6 in più di Chen. Quante biglie ha Chen?', '15 − 6 = 9', 'biglie'], ['24 persone vanno in barca. In ogni barca salgono 4 persone. Quante barche servono?', '24 : 4 = 6', 'barche'], ['Ho 2 scatole da 10 matite. 5 matite sono senza punta. Quante matite hanno la punta?', '2 × 10 = 20', '20 − 5 = 15', 'matite']],
  [['Emma perde 8 figurine e gliene restano 12. Quante figurine aveva all’inizio?', '12 + 8 = 20', 'figurine'], ['Il papà divide 27 ciliegie in 3 ciotole, in parti uguali. Quante ciliegie mette in ogni ciotola?', '27 : 3 = 9', 'ciliegie'], ['Un biglietto costa 3 €. Compro 4 biglietti e pago con 20 €. Quanto resto ricevo?', '4 × 3 = 12', '20 − 12 = 8', '€']],
  [['Nel cesto ci sono 25 mele: 10 in più che nella cassetta. Quante mele ci sono nella cassetta?', '25 − 10 = 15', 'mele'], ['50 bambini formano squadre da 10. Quante squadre ci sono?', '50 : 10 = 5', 'squadre'], ['La nonna ha 16 €. Ne spende 6. Divide gli altri tra 2 nipoti, in parti uguali. Quanti euro riceve ogni nipote?', '16 − 6 = 10', '10 : 2 = 5', '€']],
  [['Il libro di Ioana ha 48 pagine. Ha 8 pagine in più del libro di Edoardo. Quante pagine ha il libro di Edoardo?', '48 − 8 = 40', 'pagine'], ['Con 35 cm di filo faccio pezzi da 5 cm. Quanti pezzi faccio?', '35 : 5 = 7', 'pezzi'], ['Ci sono 4 panchine da 3 posti. 7 posti sono occupati. Quanti posti sono liberi?', '4 × 3 = 12', '12 − 7 = 5', 'posti']],
];
const sg = (s) => / ([+−×:]) /.exec(s)[1];
PAGES['G2-146'] = {
  mode: 'quale-operazione', title: 'Quale operazione? Problemi con + − × :',
  how: {
    1: 'Il bambino legge e racconta la storia con le sue parole: metto insieme, tolgo o ripeto lo stesso numero? Poi cerchia il segno, calcola e scrive il risultato.',
    2: 'I segni sono quattro. Il bambino cerchia quello giusto e scrive tutta l’operazione con la risposta.',
    3: 'Qui le parole possono ingannare: «in più» non vuol dire sempre addizione, «perde» non vuol dire sempre sottrazione. Il bambino disegna la storia, poi scrive l’operazione. Per il problema c) servono due operazioni.',
  },
  need: 'Cubetti o tappi per mostrare la storia, se servono.',
  know: { 1: 'Il segno × va bene quando i gruppi sono tutti uguali.', 2: 'Il segno : serve in due casi: divido in parti uguali oppure formo gruppi uguali e conto i gruppi.', 3: 'Non esiste una parola che dice sempre quale operazione fare: conta quello che succede nella storia.' },
  talk: { 1: 'Come hai capito che ci voleva il segno ×?', 2: 'Quale storia si risolve anche con un disegno? Come?', 3: 'In quale problema una parola poteva ingannarti?' },
  fn(lv) {
    if (lv === 1) return { html: [part('Leggi il problema. Cerchia il segno, poi calcola.', () => col(th(G1).map(([t, o, u], i) => prob(i, t, () => { const r = o.split(' = ')[1]; note(`${o}, ${r} ${u}`); return [row([choice(['+', '−', '×'], sg(o), { nokey: 1, minW: 54, gap: 14, fs: 21, fact: { t: 'segno', s: t } }), P2.quanto(r, u, { fact: { t: 'testo', n: 1 } })], 46)]; }, { h: 127, gap: 8 })), 9))] };
    if (lv === 2) return { html: [part('Leggi il problema. Cerchia il segno. Scrivi l’operazione e la risposta.', () => col(th(G2).map(([t, o, u], i) => prob(i, t, () => { const r = o.split(' = ')[1]; return [row([choice(['+', '−', '×', ':'], sg(o), { nokey: 1, minW: 46, gap: 8, fs: 20, fact: { t: 'segno', s: t } }), eq(vuota(o).replace(/\[[+−×:]\]/, `[${sg(o)}]`)), conta(r, u, { fact: { t: 'testo', n: 1 } })], 18)]; }, { h: 158, gap: 16 })), 12))] };
    const L = th(G3), dis = (i, t, ops, u) => { const h = lab(i), last = ops[ops.length - 1].split(' = ')[1]; return card(row([h, col([text(t, { w: 352 }), ...ops.map((o) => eq(vuota(o))), conta(last, u, { pre: 'Risposta:', fact: { t: 'testo', n: ops.length } })], 12), K.draw(238, ops.length > 1 ? 232 : 172)], 12, 'align-items:flex-start'), { h: ops.length > 1 ? 254 : 194 }); };
    return { html: [part('Leggi e disegna la storia. Poi scrivi l’operazione e la risposta.', () => col([dis(0, L[0][0], [L[0][1]], L[0][2]), dis(1, L[1][0], [L[1][1]], L[1][2]), dis(2, L[2][0], [L[2][1], L[2][2]], L[2][3])], 10))] };
  },
};
module.exports = { PAGES };
void cols; void mid; void spots; void up;

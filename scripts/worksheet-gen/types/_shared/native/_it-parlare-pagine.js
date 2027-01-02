/**
 * _it-parlare-pagine.js: six pages of batch it-parlare (scuola dell'infanzia, 5 anni, unit «Parlo, ascolto, dico la mia», 2027-01-02):
 * why we talk, staying with one's story, asking back, one's opinion of a story, what a story reminds me of, the news of the week.
 * Parts and kit are those of batch it-lit-k; texts: data/literacy/it-parlare.js. The child does not read: the insegnante reads aloud.
 */
'use strict';
const K = require('./_it-lit-k-kit.js');
const { NA, D, SV, W, T } = K;
const { scegli, tabella, fisso, disegna, disegni, campi, campo1, ascolta } = require('./_it-lit-k-parti.js');
const X = require('../../../data/literacy/it-parlare.js');
const { p, ps, P } = D;
const S = {};
const no5 = (e) => (SV.noOf(e.ctx) - 1) % 5;
const lazyK = (() => { let k; return () => (k = k || require('./_it-world-k-kit.js')); })();

/* ---------------------------------------------------------------- signs and drawings of this batch: d:mondo-<key of it-world-k>, d:prl-<sign> */
if (!NA.DRAWN.mondo) NA.DRAWN.mondo = (ref, px) => lazyK().pic(ref, px, px);
/** two children who shake hands: the sign «fare pace» */
const pace = (px) => NA.svg(px, px, '0 0 100 100', NA.FA.R(2, 2, 96, 96, '#E3F3EC', 14, 2.2) + NA.FA.ki('ines', { x: 20, y: 96, s: 1.14, turn: 1, mood: 'smile', ra: [9, 2, 22, -1] }) + NA.FA.ki('noe', { x: 80, y: 96, s: 1.14, turn: -1, mood: 'smile', la: [-9, 2, -22, -1] }));
const freccia = (px) => NA.ICON.repeatSign(px);
if (!NA.DRAWN.prl) NA.DRAWN.prl = (id, px) => ({ pace, freccia })[id](px);
const triste = (id, px) => { const { w, g, ...k } = NA.FA.KIDS[id]; return NA.svg(px, px, '4 -4 92 92', NA.FA.person({ age: 'child', ...k, x: 50, y: 142, s: 2, mood: 'sad' }).svg); };
const pollice3 = [['hoch', 'mi piace'], ['mittel', 'così così'], ['runter', 'non mi piace']];
const soft = `background:${T.tealSoft};border-color:${T.tealSoft}`;
const fila = (h, inner, more = '') => `<div class="vk-row" style="width:${W}px;height:${h}px;flex-shrink:0;${more}">${inner}</div>`;
/** three pictures of a story, to look at while listening */
const figure = (lista, h) => fila(h, ps(lista).map((x) => K.cell(K.pic(x[1], h - 16), 'flex:1 1 0;padding:4px', 'data-vk-look="1"')).join(''));
const nomi = (lista) => ps(lista).map((x) => x[0]).join(', ') + '.';
/** a number of answers of each kind, so that the answers of a page are not always two and two */
const due = (o) => tabella({ proprie: true, ...o });

/* ================================================================ K-196 */
const SEGNO = { ridere: ['far ridere', 'd:doel-lachen'], spiegare: ['spiegare', 'd:doel-uitleggen'], chiedere: ['chiedere', 'd:doel-vragen'], pace: ['fare pace', 'd:prl-pace'] };
const LEGENDA = 'I segni: la faccia che ride = far ridere, la lampadina = spiegare, il punto di domanda = chiedere, i bambini che si danno la mano = fare pace.';
const motivi = Object.entries(X.MOTIVI).flatMap(([m, l]) => l.map(([f, say, x]) => ({ m, lead: p(f)[1], ln: p(f)[0], say, r: SEGNO[m], x: x.split(' ').map((q) => SEGNO[q]) })));
S['K-196'] = {
  mode: 'perche', title: 'Perché parliamo? Chiedo, spiego, faccio pace', stampa: ['Perché parliamo?', 'Chiedo, spiego, faccio pace'], full: 'Il bambino ascolta una frase e dice a che cosa serve: far ridere, spiegare, chiedere o fare pace. Poi trova le parole per finire un litigio.', short: 'Capire a che cosa serve una frase',
  scopo: 'Accorgersi che si parla per motivi diversi: far ridere, spiegare, chiedere, fare pace. Usare le parole per risolvere un litigio.', sapere: 'Diciamo anche «chiedere scusa», ma qui la scusa serve a fare pace: se un bambino sceglie il punto di domanda, ditegli che ha ascoltato bene la parola e chiedete che cosa succede dopo la frase.',
  l: [
    { i: 'Ascolta la frase. Perché la dice? Cerchia il segno giusto.', zo: 'Prima imparate i segni con un gesto per ognuno. Poi dite la frase con la voce giusta: allegra, calma, gentile, dispiaciuta. ' + LEGENDA, nomi: false, dopo: 'Dite di nuovo una frase con una faccia diversa. Funziona ancora?',
      d: [scegli({ n: 4, k: 2, leadW: 170, free: true, bank: motivi, together: (x, out) => !out.some((o) => o.m === x.m) })] },
    { i: 'Perché lo dice? Colora il cerchio sotto il segno giusto.', zo: 'Leggete una frase alla volta. I bambini mostrano prima il gesto, poi colorano il cerchio. ' + LEGENDA, dopo: 'Oggi fate attenzione: quante volte chiedete qualcosa? Quante volte fate ridere qualcuno?',
      d: [tabella({ n: 6, cols: ['ridere', 'spiegare', 'chiedere', 'pace'].map((m) => ({ id: m, w: SEGNO[m][0], p: SEGNO[m][1] })), pools: ['ridere', 'spiegare', 'chiedere', 'pace'].map((m) => X.FRASI[m]), colPx: 84 })] },
    { i: 'Due bambini litigano. Quale frase aiuta? Cerchia il numero. Poi disegna come fanno pace.', t: 'Parole per fare pace', zo: 'Raccontate il litigio. Leggete le tre frasi della prima riga: è il momento del litigio. Poi le tre frasi della seconda riga: uno dei due ci ha ripensato. Recitate il litigio a coppie, prima di disegnare.', dopo: 'Appendete vicino al tappeto il segno dei bambini che si danno la mano: chi litiga può andare a indicarlo.', sapere: 'Fare pace non vuol dire cedere sempre. Anche «Questo non mi piace» aiuta, se è detto senza gridare. Se non ci riescono da soli, i bambini chiamano un adulto.',
      testi: (e) => [['Il litigio', X.LITIGI[no5(e)].t]],
      d: (e) => { const q = X.LITIGI[no5(e)], coppia = [['karim', 'jeanne'], ['noe', 'awa'], ['malo', 'lea'], ['awa', 'karim'], ['ines', 'jeanne']][no5(e)];
        return [fisso(128, () => fila(128, [K.cell(K.svgBox(triste(coppia[0], 112)), `flex:1 1 0;padding:4px;${soft}`), K.cell(K.pic(p(q.f)[1], 112), 'flex:1 1 0;padding:4px', 'data-vk-look="1"'), K.cell(K.svgBox(triste(coppia[1], 112)), `flex:1 1 0;padding:4px;${soft}`)].join(''))),
          { n: 2, make: (v) => { const given = [q.a, q.b].map(([right, ...wrong], i) => ({ say: i ? 'Più tardi uno dei due ci ripensa. Che cosa può dire per fare pace?' : 'Che cosa può dire uno dei due, adesso?', right, wrong })), c = K.heard({ n: 2, k: 3, given, ban: [p(q.f)[0]], tag: v.tag, ctx: v.ctx, rng: v.rng, avail: 210, first: v.first }); return { html: c.html, say: c.say, key: c.key, namen: '', ord: [q.f].concat(c.key) }; }, h: 210 },
          disegna('Così fanno pace', 328)]; } },
  ],
};

/* ================================================================ K-194 */
const intrusi = X.INTRUSI.map(([say, x, r]) => ({ say: `${say} Che cosa non c’entra?`, r: p(r), x: ps(x) }));
const cornici = (h) => fisso(h, () => fila(h, [1, 2, 3, 4].map((k) => `<div style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;gap:6px">${SV.num(k)}${SV.draw('', h - 34, 100, 'width:100%;')}</div>`).join('')));
S['K-194'] = {
  mode: 'restosul', title: 'Resto sul mio racconto: che cosa non c’entra?', full: 'Il bambino racconta una cosa sola e non si perde: trova la figura che non c’entra, sceglie quelle del suo racconto e disegna prima, poi, alla fine.', short: 'Raccontare senza uscire dall’argomento',
  scopo: 'Raccontare un’esperienza restando sull’argomento. Accorgersi di quello che appartiene a un altro racconto.', sapere: 'A cinque anni è normale passare da una cosa all’altra. Non dite «questo non c’entra» a chi racconta: dite «Questo ce lo racconti dopo?», e poi fatelo davvero.',
  l: [
    { i: 'Ascolta. Quale figura non c’entra con il racconto? Cerchiala.', zo: 'Un bambino comincia a raccontare: leggete la sua frase. Tre figure appartengono al racconto, una no. Il bambino la cerchia e spiega perché.', dopo: 'Scegliete una riga e inventate insieme il racconto con le tre figure che c’entrano.', sapere: 'Se un bambino trova un modo sensato per far entrare la quarta figura, ascoltatelo: poi chiedete quale figura c’entra di meno.',
      d: [scegli({ n: 4, k: 4, bank: intrusi, leadW: 72, picMax: 118 })] },
    { i: 'Cerchia le quattro figure del racconto. Poi disegnale in piccolo e racconta.', zo: 'Leggete la prima frase del racconto. Quattro figure c’entrano, due no. Il bambino cerchia le quattro giuste e le ridisegna in piccolo nei riquadri, nell’ordine in cui vuole raccontarle. Poi racconta e indica ogni volta il disegno.', risposta: 'L’ordine nei riquadri lo sceglie il bambino.', dopo: 'A coppie: uno racconta, l’altro segue con il dito i quattro disegni.', testiL: 'La prima frase del racconto',
      d: (e) => { const [say, good, bad] = X.MIEI[no5(e)]; return [{ h: 372, make: (v) => { const c = K.multi({ rng: v.rng, good: ps(good), bad: ps(bad), cols: 3, ph: 180, first: v.first }); return { html: c.html, say: [say], key: 'C’entrano: ' + ps(good).map((x) => x[0]).join(', ') + '. Non c’entrano: ' + ps(bad).map((x) => x[0]).join(' e ') + '.', namen: c.namen, ord: [say], rad: 1 }; } }, cornici(346)]; } },
    { i: 'Disegna una cosa che hai fatto a scuola: prima, poi, alla fine. Racconta.', t: 'Il mio racconto: prima, poi, alla fine', zo: 'Guardate le tre figure in alto e leggete l’esempio. Poi il bambino sceglie una cosa sola che ha fatto a scuola e la disegna in tre momenti. Ritagliate il cartellino in basso: chi ascolta lo alza con gentilezza quando il racconto prende un’altra strada.', risposta: 'Va bene ogni racconto in cui i tre disegni parlano della stessa cosa.', dopo: 'Mettete in una scatola i racconti «per dopo»: a fine giornata se ne sceglie uno.',
      testi: (e) => [['L’esempio', X.MODELLI[no5(e)][1]]],
      d: [fisso(104, (e) => figure(X.MODELLI[no5(e)][0], 104)), disegni(['Prima', 'Poi', 'Alla fine'], 458), fisso(104, () => fila(104, K.cell(`<div style="display:flex;align-items:center;gap:22px">${K.pic('d:prl-freccia', 78)}${K.print('Torno al mio racconto!', 28)}</div>`, 'flex:1 1 0;border-style:dashed')))] },
  ],
};

/* ================================================================ K-929 */
S['K-929'] = {
  mode: 'epoi', title: 'E poi? Faccio una domanda e continuo a parlare', full: 'Il bambino ascolta un compagno e continua il discorso: capisce che cosa vuole sapere una domanda, sceglie quella adatta e ne fa una sua con chi, dove, quando.', short: 'Fare una domanda a chi racconta',
  scopo: 'Continuare una conversazione: capire una domanda e farne una che c’entra con quello che l’altro ha detto.', sapere: 'Spesso un bambino risponde con una cosa sua, perché la testa è già lì. Aiutatelo con un avvio: «Che cosa vuoi sapere del gattino?»',
  l: [
    { i: 'Ascolta la domanda. Quale figura può essere la risposta? Cerchiala.', zo: 'Leggete la domanda e fate sentire bene la prima parola: chi, dove, che cosa. Il bambino cerchia la figura e risponde con una frase intera.', dopo: 'Inventate tre domande che cominciano con «dove».',
      d: [scegli({ n: 4, k: 2, bank: X.RISPOSTE.map(([say, r, x]) => ({ say: `«${say}»`, r: p(r), x: ps(x) })) })] },
    { i: 'Un amico racconta. Quale domanda continua il discorso? Cerchia il numero.', zo: 'Leggete quello che racconta l’amico, poi le tre domande, tutte con lo stesso tono. Una sola parla della stessa cosa.', dopo: 'In cerchio: uno racconta una cosa di oggi, gli altri gli fanno tre domande.', nomi: false,
      d: [ascolta({ n: 4, leadW: 140, bank: X.NOTIZIE.map(([w, say, right, ...wrong]) => ({ lead: p(w)[1], ln: p(w)[0], say, right, wrong })) })] },
    { i: 'Disegna una tua notizia. Un amico ti fa una domanda: chi, dove o quando?', t: 'La mia notizia: chi, dove, quando?', zo: 'Il bambino disegna una cosa che vuole raccontare; le figure in mezzo danno solo un’idea. Il compagno guarda i tre segni e fa una domanda: la sagoma = chi, il segnaposto = dove, il sole e la luna = quando. L’adulto scrive una domanda e la risposta.', risposta: 'Va bene ogni domanda che parla della notizia.', dopo: 'Adesso scambiatevi i posti: chi ha fatto la domanda racconta.',
      d: [fisso(118, () => fila(118, [['hvem', 'CHI?'], ['hvor', 'DOVE?'], ['naar', 'QUANDO?']].map(([x, t]) => K.cell(K.pic('d:hv-' + x, 70) + K.print(t, 22), `flex:1 1 0;flex-direction:column;gap:4px;padding:4px;${soft}`)).join(''))), fisso(92, (e) => figure(['orsacchiotto dente bicicletta', 'cane regalo tenda', 'barca libro lumaca', 'gatto montagna palla', 'autobus conchiglia zucca'][no5(e)], 92)), disegna('La mia notizia', 348), campi('Il mio amico chiede:', 'Io rispondo:')] },
  ],
};

/* ================================================================ K-197 */
const storia = (e) => X.STORIE[X.TURNI[e.lv][no5(e)]];
/** the three thumbs at the top, then a row for me and one for each friend */
const pareri = (n, h, hT, ...say) => fisso(hT + n * h + n * 8, (e) => { const sg = K.signs(Math.max(1, n - 1), e.ctx, 'pareri' + e.lv, ps(storia(e).f).map((x) => x[0])), testa = fila(hT, K.cell(`<div style="display:flex;gap:6px">${ps(storia(e).f).map((x) => K.pic(x[1], 74)).join('')}</div>`, 'flex:0 0 290px;padding:4px', 'data-vk-look="1"') + pollice3.map(([k, t]) => K.cell(K.svgBox(NA.ICON.thumb(k, hT - 48)) + K.label(t), `flex:1 1 0;flex-direction:column;gap:2px;padding:4px;${soft}`)).join(''));
  const righe = Array.from({ length: n }, (_, i) => fila(h, (i ? K.leadSign(sg[i - 1])(h - 16, h, 96).replace(/flex:1 1 0/, 'flex:0 0 96px') : K.cell(K.print('IO', 30), `flex:0 0 96px;padding:3px;${soft}`)) + K.cell(K.aline(170, 42), 'flex:0 0 182px;padding:3px') + pollice3.map(() => K.cell(K.dot, 'flex:1 1 0')).join(''))).join('');
  return `<div style="display:flex;flex-direction:column;gap:8px;width:${W}px;flex-shrink:0">${testa}${righe}</div>`; }, { say });
const ALTRI = { 1: 'un compagno', 2: 'due compagni', 3: 'tre compagni' };
const parere = (lv, more) => ({ nomi: false, testi: (e) => [[storia(e).t, storia(e).s]], testiL: 'Le domande', risposta: 'Nessun parere è sbagliato. Controllate solo che i cerchi dicano quello che i bambini hanno detto.',
  zo: `Leggete la storia con calma. Il bambino dice: «Mi piace perché…», «Così così, perché…» oppure «Non mi piace perché…» e colora il suo cerchio nella riga IO. Poi va da ${ALTRI[lv]}, chiede «E a te?» e colora ${lv === 1 ? 'il suo cerchio' : 'un cerchio per ognuno'}. Il nome lo scrive il compagno, a modo suo. ${more}` });
S['K-197'] = {
  mode: 'mipiace', title: 'Mi piace, e a te? Dico che cosa penso di una storia', full: 'Il bambino ascolta una breve storia e dice se gli piace e perché. Poi chiede ai compagni che cosa ne pensano, segna le loro risposte e le confronta con la sua.', short: 'Dire il proprio parere e ascoltare quello degli altri',
  scopo: 'Dire che cosa si pensa di una storia e perché; ascoltare chi la pensa in un altro modo.', sapere: 'Anche «non mi piace» va bene: è il perché che conta. Due amici possono pensarla in modo diverso e restare amici. Dite per ultimi il vostro parere, altrimenti diventa quello di tutti.',
  l: [
    { i: 'Ascolta la storia. Ti piace? Colora il tuo cerchio e quello di un compagno.', ...parere(1, 'In basso disegna un momento della storia.'), dopo: 'Chi è d’accordo si mette vicino alla finestra, chi no vicino alla porta. Poi ognuno dice il suo perché.',
      d: [pareri(2, 92, 126, 'Ti piace questa storia? Perché?', 'E al tuo compagno?'), disegna('Un momento della storia', 340)] },
    { i: 'Ascolta la storia. Che cosa ne pensi? E due compagni? Colora i cerchi.', ...parere(2, 'Alla fine guardate le tre righe: la pensate tutti allo stesso modo o in modo diverso? Colorate il cerchio sotto la tabella.'), dopo: 'Contate i pollici di tutta la sezione: quanti in su, quanti di lato, quanti in giù?',
      d: [pareri(3, 82, 120, 'Ti piace questa storia? Perché?', 'E ai tuoi compagni?', 'La pensate tutti e tre allo stesso modo?'), fisso(54, () => `<div style="display:flex;justify-content:space-between;align-items:center;width:${W}px;height:54px;flex-shrink:0;padding:0 24px;box-sizing:border-box">${K.ring('Tutti e tre allo stesso modo')}${K.ring('In modo diverso')}</div>`), disegna('Il momento che ricordo meglio', 222)] },
    { i: 'Ascolta la storia. Colora il tuo cerchio e quelli di tre compagni. Poi disegna il perché di uno di loro.', t: 'Mi piace, e a voi? Il perché di un compagno', ...parere(3, 'Di un compagno il bambino ricorda anche il perché: lo disegna in basso e lo racconta. L’adulto scrive la frase.'), dopo: 'Raccontate al gruppo il parere di un altro: «A Omar piace perché…» Chiedete a lui: è giusto così?',
      d: [pareri(4, 70, 112, 'Ti piace questa storia? Perché?', 'E ai tuoi tre compagni?', 'Che cosa ti ha detto uno di loro? Perché la pensa così?'), disegna('Il perché di un mio compagno', 198), campi('Perché')] },
  ],
};

/* ================================================================ K-832 */
const SINO = K.pollice;
const VL = [{ id: 'vita', w: 'la mia vita', p: 'd:prl-vita' }, { id: 'libro', w: 'un libro', p: P('libro') }];
NA.DRAWN.prl = ((prima) => (id, px) => (id === 'vita' ? NA.HODE('Giulia', px) : prima(id, px)))(NA.DRAWN.prl);
const diChi = (L) => (e) => X.RACCONTI[L[no5(e)][0]];
const testo = (L) => (e) => { const r = diChi(L)(e); return [[r.t, r.s]]; };
const righeDi = (L) => (e) => L[no5(e)].slice(1);
S['K-832'] = {
  mode: 'inmente', title: 'Questa storia mi fa venire in mente…', full: 'Il bambino collega una storia alla propria esperienza o a un altro libro: sente quale ricordo assomiglia a quello che succede nella storia e racconta il suo.', short: 'Collegare una storia a un ricordo',
  scopo: 'Collegare quello che succede in una storia a un’esperienza propria o a un’altra storia.', sapere: 'Conta quello che succede, non una parola uguale: a una storia su un cane che si è perso non assomiglia «Il mio cane è nero», ma assomiglia «Avevo perso il mio ombrello e poi l’ho ritrovato». Ognuno sceglie che cosa raccontare e può dire: «Questo lo tengo per me».',
  l: [
    { i: 'Ascolta la storia. Chi racconta una cosa che le assomiglia? Colora sotto sì o no.', zo: 'Leggete la storia. Poi leggete che cosa dicono quattro bambini. È successo qualcosa di simile? Allora si colora il cerchio sotto il pollice in su.', testi: testo(X.SOMIGLIA), dopo: 'È successo anche a voi? Chi vuole lo racconta: «Questa storia mi fa venire in mente…»',
      d: [fisso(112, (e) => figure(diChi(X.SOMIGLIA)(e).f, 112)), due({ n: 4, cols: SINO, pools: righeDi(X.SOMIGLIA) })] },
    { i: 'Da dove viene il ricordo: dalla mia vita o da un libro? Colora il cerchio.', zo: 'Leggete la storia e poi che cosa viene in mente a quattro bambini. Qualcosa che è successo a loro? Oppure un’altra storia, che hanno sentito leggere? La faccia = la mia vita, il libro = un libro.', testi: testo(X.VIENE), dopo: 'Cercate nello scaffale un libro che assomiglia a questa storia.', sapere: 'Re, draghi, fate e animali che parlano vengono da un libro. Quello che può succedere a un bambino oggi viene dalla vita. I due ricordi valgono allo stesso modo.',
      d: [fisso(112, (e) => figure(diChi(X.VIENE)(e).f, 112)), due({ n: 4, cols: VL, pools: righeDi(X.VIENE), ban: ['libro'] })] },
    { i: 'Quale ricordo assomiglia alla storia? Colora. Poi disegna il tuo ricordo.', t: 'Questa storia mi fa venire in mente: il mio ricordo', zo: 'Leggete la storia e chiedete prima: «Che cosa succede? Com’era all’inizio? E alla fine?» Poi leggete i quattro ricordi. Per ogni sì il bambino dice che cosa è simile. Alla fine disegna un suo ricordo; l’adulto scrive la frase.', testi: testo(X.INSIEME), risposta: 'Il disegno: va bene ogni ricordo. Chi non ne trova uno può disegnare un altro libro.', dopo: 'Appendete i ricordi intorno alla copertina di un libro letto insieme.',
      d: [fisso(92, (e) => figure(diChi(X.INSIEME)(e).f, 92)), due({ n: 4, cols: SINO, pools: righeDi(X.INSIEME), headH: 98, colPx: 46 }), disegna('Il mio ricordo', 184), campi('A me viene in mente')] },
  ],
};

/* ================================================================ K-174 */
const nov = (s) => { const i = s.indexOf('='), q = s.slice(i + 1); return [s.slice(0, i), q[0] === '@' ? P(q.slice(1)) : q]; };
const domanda = (segno, t) => `<div style="display:flex;align-items:flex-end;gap:12px;width:${W}px;height:64px;flex-shrink:0">${K.pic('d:hv-' + segno, 56)}<div style="width:150px;flex-shrink:0;padding-bottom:6px">${K.print(t, 24)}</div><div style="flex:1 1 0;min-width:0;overflow:hidden">${K.aline(W, 52)}</div></div>`;
const QUALE = 'Scegliete insieme una notizia vera, successa qui vicino e bella per tutti: niente incidenti, niente che riguardi una sola famiglia. ';
const VERA = ['Che cosa è successo vicino a noi questa settimana?', 'Come facciamo a sapere che è vero? L’abbiamo visto noi, o ce l’ha letto un adulto?'];
S['K-174'] = {
  mode: 'notizia', title: 'La notizia della settimana: che cosa succede qui?', full: 'Il bambino sceglie con gli altri una notizia vera e vicina, la disegna e la racconta: che cosa è successo, dove e chi l’ha fatto. Poi pensa a che cosa si può fare.', short: 'Raccontare una notizia: che cosa, dove, chi',
  scopo: 'Raccontare agli altri un fatto vero e vicino: che cosa è successo, dove, chi c’era.', sapere: 'Una notizia racconta una cosa successa davvero. Prima di dirla agli altri si controlla: andiamo a vedere, oppure chiediamo a un adulto che lo sa. Le notizie vicine si trovano con una passeggiata, sulla bacheca della biblioteca o sul giornale locale.',
  l: [
    { i: 'Quale figura assomiglia alla vostra notizia? Colora il cerchio, poi disegna.', zo: (e) => `${QUALE}Nelle figure c’è ${X.NOVITA[no5(e)].a}: sono solo esempi. Il bambino colora il cerchio della figura che assomiglia di più alla vostra notizia; se nessuna le assomiglia, non colora niente. Poi disegna la notizia.`, risposta: 'Nessuna figura è quella giusta per tutti: dipende dalla vostra notizia.', dopo: 'Un bambino fa il giornalista e racconta la notizia alla sezione vicina.', testiL: 'Le domande',
      d: [{ h: 196, make: (e) => { const l = X.NOVITA[no5(e)].l.map(nov); return { html: fila(196, l.map((x) => K.cell(`<div style="height:134px;display:flex;align-items:center">${K.pic(x[1], 134)}</div>` + K.dot, 'flex:1 1 0;flex-direction:column;gap:8px;padding:4px', 'data-vk-look="1"')).join('')), say: VERA, key: [], namen: l.map((x) => x[0]).join(', ') + '.', ord: [l[0][0]] }; } }, disegna('La nostra notizia', 482)] },
    { i: 'Disegna la notizia. Che cosa è successo? Dove? Racconta a un adulto che scrive.', zo: `${QUALE}Leggete l’esempio e guardate la figura in alto. Poi il bambino disegna la vostra notizia e la racconta. L’adulto scrive le sue parole: accanto al punto esclamativo che cosa è successo, accanto al segnaposto dove.`, risposta: 'Le due righe rispondono alle due domande e parlano della stessa notizia.', dopo: 'Appendete la notizia vicino alla porta, con la data.', testiL: 'Le domande',
      testi: (e) => { const q = X.ESEMPI[no5(e)]; return [['L’esempio', `Che cosa? ${q[1]} Dove? ${q[2]}`]]; },
      d: [fisso(120, (e) => fila(120, K.cell(K.pic(p(X.ESEMPI[no5(e)][0])[1], 106), 'flex:0 0 190px;padding:4px', 'data-vk-look="1"') + K.cell(K.pic('d:hv-hva', 62) + K.print('CHE COSA?', 24), `flex:1 1 0;gap:12px;${soft}`) + K.cell(K.pic('d:hv-hvor', 62) + K.print('DOVE?', 24), `flex:1 1 0;gap:12px;${soft}`)), { say: VERA }), disegna('La nostra notizia', 406), fisso(140, () => `<div style="display:flex;flex-direction:column;gap:12px;width:${W}px;height:140px;flex-shrink:0">${domanda('hva', 'CHE COSA?')}${domanda('hvor', 'DOVE?')}</div>`)] },
    { i: 'Disegna la notizia: che cosa, dove, chi? Poi disegna una vostra idea.', t: 'La notizia della settimana e la nostra idea', zo: `${QUALE}Leggete l’esempio. Il bambino disegna la notizia e la racconta; l’adulto scrive che cosa, dove e chi. Poi pensate insieme: che cosa possiamo fare noi? L’idea si disegna nel riquadro in basso.`, risposta: 'Le tre righe parlano della stessa notizia. Va bene ogni idea che i bambini possono fare davvero.', dopo: 'Votate un’idea per alzata di mano e fatela.', testiL: 'Le domande',
      testi: (e) => { const q = X.ESEMPI3[no5(e)]; return [['L’esempio', `Che cosa? ${q[1]} Dove? ${q[2]} Chi? ${q[3]} E noi? ${q[4]}`]]; },
      d: [fisso(228, (e) => `<div class="vk-row" style="width:${W}px;height:228px;flex-shrink:0">${K.cell(K.pic(p(X.ESEMPI3[no5(e)][0])[1], 150), 'flex:0 0 170px;padding:4px', 'data-vk-look="1"')}${K.draw('La nostra notizia', 228, 100)}</div>`, { say: VERA.concat('Che cosa possiamo fare noi?') }), fisso(216, () => `<div style="display:flex;flex-direction:column;gap:12px;width:${W}px;height:216px;flex-shrink:0">${domanda('hva', 'CHE COSA?')}${domanda('hvor', 'DOVE?')}${domanda('hvem', 'CHI?')}</div>`), disegna('La nostra idea', 222)] },
  ],
};
module.exports = S;

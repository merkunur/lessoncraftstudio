/** _it-world-k-accoglienza.js: Italian pages of the unit «Di nuovo insieme: la sezione e gli amici» (itk-soc-accoglienza), 5 anni. The form of an entry stands in _it-world-k-autunno.js. */
'use strict';
const K = require('./_it-world-k-kit.js'), Z = require('./_it-world-k-parti.js');
const { V, pic, kies, tabel, klopt, oordeel, hoor, orde, alle, lijn, eigen, plaat, teken, vrij, add } = K, { gi } = Z, { LIST, p } = Z.libro();

/* ---------------------------------------------------------------- K-960 */
const REG = [
  { say: 'In sezione camminiamo.', q: 'fanno i bambini', r: ['i bambini camminano', 's:couloir'], x: [['il bambino corre', 's:couloircourt#5']], s: ['camminare', 'i:regola#cammina'] },
  { say: 'Ascoltiamo chi parla.', q: 'fanno i bambini', r: ['i bambini ascoltano', 's:histoirelue'], x: [['parlano tutti insieme', 's:parlenttous']], s: ['ascoltare', 'i:regola#ascolta'] },
  { say: 'Aspettiamo il nostro turno.', q: 'fa la bambina', r: ['la bambina aspetta vicino all’altalena', 's:balancoire2'], x: [['il bambino passa davanti', 's:doublefile']], s: ['aspettare', 'i:regola#turno'] },
  { say: 'Dopo il gioco mettiamo a posto.', q: 'fa il bambino', r: ['il bambino mette a posto', 's:range-caisse#5'], x: [['i pennarelli restano per terra', 's:feutresparterre#5']], s: ['mettere a posto', 'i:regola#ordine'] },
  { say: 'Prima di prendere una cosa chiediamo: «Posso?»', q: 'fa il bambino', r: ['il bambino chiede', 'i:invito#27'], x: [['il bambino strappa il gioco', 's:arrache#5']], s: ['chiedere', 'i:regola#chiedi'] },
  { say: 'Le cose di tutti si usano insieme.', q: 'fanno i bambini', r: ['i pennarelli stanno in mezzo', 'a:delar'], x: [['un bambino prende tutto', 'a:tarallt#5']], s: ['condividere', 'i:regola#condividi'] },
];
p('K-960', 'regole', 'Le regole della nostra sezione',
  ['Ascolta la regola. Chi la rispetta? Cerchia la figura.', 'Quale cartello va bene? Tira una linea.', 'A che cosa serve la regola? Ascolta e cerchia il numero. Poi disegna una regola per la tua sezione.'],
  'Il bambino conosce le regole della sezione, le riconosce in una figura, le collega al loro cartello e spiega a che cosa servono.', 'Conosco le regole della sezione e so a che cosa servono.',
  {
    weten: 'Cercate le regole insieme ai bambini: poche, dette con parole positive («camminiamo» invece di «non si corre»), ognuna con il suo cartello. La vostra sezione può averne altre.', letop: 'Parlate della regola, mai di chi l’ha dimenticata: capita a tutti, anche agli adulti.',
    lv: [
      { zo: 'Leggete la regola e guardate insieme le due figure. Che cosa fanno i bambini? Il bambino cerchia la figura dove la regola è rispettata.',
        b: [kies({ n: 4, k: 2, h: 690, picMax: 190, namen: false, bank: REG.map(({ say, r, x }) => ({ say, r, x })) })], praat: 'Quale regola abbiamo anche noi?' },
      { zo: 'Dite prima che cosa vuol dire ogni cartello a destra. Poi il bambino guarda che cosa fanno i bambini e tira una linea fino al cartello giusto.',
        b: [lijn({ n: 5, h: 690, picMax: 118, noem: true, paren: REG.map(({ r, s, q }) => ({ l: r, r: s, say: `Guarda: che cosa ${q}?` })) })], praat: 'Quale cartello manca nella nostra sezione?' },
      { zo: 'Leggete la regola e le due risposte: il bambino alza un dito o due e cerchia il numero. Poi pensa a una regola che serve ancora alla sezione e la disegna.',
        b: [hoor({ n: 4, k: 2, h: 450, leadW: 110, bank: [{ v: 'In sezione camminiamo. Perché?', lead: 'i:regola#cammina', r: 'Così nessuno si fa male.', x: ['Così arriva la pioggia in sezione.', 'Così le scarpe diventano grandi.'] }, { v: 'Mettiamo a posto i giochi. Perché?', lead: 'i:regola#ordine', r: 'Così domani li ritroviamo.', x: ['Così i giochi possono dormire.', 'Così nessuno gioca più con noi.'] }, { v: 'Ascoltiamo chi parla. Perché?', lead: 'i:regola#ascolta', r: 'Così capiamo che cosa dice.', x: ['Così le orecchie crescono.', 'Così la giornata è più corta.'] }, { v: 'Aspettiamo il nostro turno. Perché?', lead: 'i:regola#turno', r: 'Così tutti possono giocare.', x: ['Così gioca uno solo.', 'Così il gioco si rompe.'] }, { v: 'Chiediamo «Posso?» Perché?', lead: 'i:regola#chiedi', r: 'L’altro può dire sì o no.', x: ['Così la voce si stanca.', 'Così prendo tutto io.'] }, { v: 'Usiamo i pennarelli insieme. Perché?', lead: 'i:regola#condividi', r: 'Così tutti possono disegnare.', x: ['Così i colori spariscono dal foglio.', 'Così disegna un bambino solo.'] }] }), teken({ h: 230 })], key: 'Nel riquadro c’è la regola scelta dal bambino.', praat: 'Che cosa succede se tutti parlano insieme? Provate!' },
    ],
  });

/* ---------------------------------------------------------------- K-981 */
const LU = { sezione: ['la sezione', 's:salle-classe'], bagno: ['il bagno', 's:salle-toilettes'], salone: ['il salone', 'i:salone'], mensa: ['la mensa', 's:salle-cantine'], giardino: ['il giardino', 'i:giardino'], bibl: ['la biblioteca', 's:salle-biblio'] };
const PZ = ['sbmg', 'gmsb', 'bsgm', 'mgbs', 'sgbm'], NO = { s: 'sezione', b: 'bagno', m: 'mensa', g: 'giardino' }, DA = { s: 'Dalla sezione', b: 'Dal bagno', m: 'Dalla mensa', g: 'Dal giardino' }, AL = { s: 'alla sezione', b: 'al bagno', m: 'alla mensa', g: 'al giardino' }, VIA = ['sg', 'mb', 'bg', 'gm', 'sm'];
p('K-981', 'luoghi', 'I luoghi della scuola: che cosa ci faccio?',
  ['Dove vado? Ascolta e cerchia la figura.', 'Dove si fa? Tira una linea.', 'Ecco la scuola vista dall’alto. Disegna la strada. Poi ascolta e cerchia.'],
  'Il bambino dice il nome dei luoghi della scuola, sa che cosa si fa in ognuno e trova la strada sulla pianta di una piccola scuola.', 'Conosco i luoghi della scuola e trovo la strada.',
  {
    weten: 'La pianta mostra la scuola dall’alto, come se avesse perso il tetto. La scuola della pianta è inventata: poi disegnate insieme la vostra.', letop: 'Fate prima il giro della scuola vera. Nella vostra scuola un luogo può avere un altro nome: usate il vostro.',
    lv: [
      { zo: 'Fate il giro della scuola e dite il nome di ogni luogo. Poi leggete la frase. Il bambino cerchia dove si va.',
        b: [kies({ n: 4, h: 690, picMax: 176, free: true, bank: [['Ho fame: è ora di pranzo.', 'mensa', ['bagno', 'giardino', 'salone']], ['Mi lavo le mani.', 'bagno', ['bibl', 'salone', 'giardino']], ['Oggi facciamo musica e balliamo.', 'salone', ['bagno', 'mensa', 'bibl']], ['Fuori c’è il sole. Vado sullo scivolo.', 'giardino', ['mensa', 'bagno', 'bibl']], ['Mi siedo al tavolo e disegno.', 'sezione', ['bagno', 'giardino', 'salone']], ['Scelgo un libro da guardare sul tappeto.', 'bibl', ['bagno', 'mensa', 'giardino']]].map(([say, r, x]) => ({ say: say + ' Dove vado?', r: LU[r], x: x.map((z) => LU[z]) })) })], praat: 'Quale luogo della scuola ti piace di più?' },
      { zo: 'Il bambino guarda che cosa fa ogni bambino a sinistra e cerca il luogo a destra. Poi tira cinque linee.',
        b: [(env) => lijn({ n: 5, h: 690, noem: true, vast: true, paren: [[['disegna e ritaglia', 's:act-coupe'], 'sezione'], [['si lava le mani', 's:tvatta'], 'bagno'], [['salta nei cerchi', 's:hopp'], 'salone'], [['mangia', 's:act-mange'], 'mensa'], [['va in triciclo', 's:act-tricycle'], 'giardino']].map(([l, r], i) => ({ l: [l[0], l[1] + '#' + ((gi(env) + i) % 8)], r: LU[r] })) })(env)], praat: 'In quale luogo si parla piano?' },
      { zo: 'Spiegate la pianta: in mezzo c’è il salone, intorno ci sono la sezione con la matita, il bagno con il lavandino, la mensa con il piatto e il giardino con l’albero. I buchi nei muri sono le porte. Il bambino disegna la strada, poi risponde.',
        b: [(env) => plaat({ p: 'i:pianta#' + PZ[gi(env)], h: 440 })(env), (env) => { const i = gi(env), q = PZ[i], op = (k) => q[(q.indexOf(k) + 2) % 4], [a, b] = VIA[i], [c, d] = [...'sbmg'].filter((k) => k !== a && op(k) !== a).slice(0, 2), SG = { s: 'i:segno#s', b: 'i:segno#b', m: 'i:segno#m', g: 'i:segno#g', h: 'i:segno#h' }, nn = (k) => (k === 'h' ? ['il salone', SG.h] : [LU[NO[k]][0], SG[k]]);
          return kies({ n: 2, k: 4, h: 236, picMax: 96, free: true, bank: [{ say: `Disegna la strada: ${DA[a].toLowerCase()} ${AL[b]}. Da quale stanza passi?`, r: nn('h'), x: [...'sbmg'].filter((k) => k !== a && k !== b).map(nn).concat([nn(a)]) }, { say: `${DA[c]} attraversi il salone e vai dritto alla porta di fronte. Dove arrivi?`, r: nn(op(c)), x: [...'sbmgh'].filter((k) => k !== c && k !== op(c)).map(nn) }] })(env); }], key: 'La strada passa dalle porte e non attraversa i muri.', praat: 'Dov’è la porta che va in giardino nella nostra scuola?' },
    ],
  });

/* ---------------------------------------------------------------- K-961 */
const LAV = { maestra: ['la maestra', 'maestra'], maestro: ['il maestro', 'maestro'], cuoco: ['il cuoco', 'cuoco'], autista: ['l’autista', 'autista'], coll: ['la collaboratrice scolastica', 'collaboratrice'], dir: ['la dirigente', 'dirigente'] }, la = (k) => [LAV[k][0], 'i:adulto#' + LAV[k][1]], pe = (k) => [LAV[k][0], 'i:persona#' + LAV[k][1]];
p('K-961', 'lavoro', 'Chi lavora nella nostra scuola?',
  ['Chi è? Ascolta e cerchia la persona.', 'Che cosa usa per lavorare? Tira una linea.', 'Chi mi può aiutare? Cerchia la persona. Poi disegna un grazie per lei.'],
  'Il bambino conosce le persone che lavorano a scuola, sa che cosa fanno e che cosa usano e sa a chi chiedere aiuto.', 'So chi lavora a scuola e a chi chiedere aiuto.',
  {
    weten: 'La dirigente o il dirigente guida la scuola. La collaboratrice o il collaboratore scolastico apre, controlla e tiene in ordine. Ogni lavoro può farlo una donna o un uomo.', letop: 'Andate a salutare le persone della vostra scuola e chiamatele per nome. Nella vostra scuola qualcuno può mancare, per esempio lo scuolabus.',
    lv: [
      { zo: 'Dite i nomi delle persone nelle figure. Leggete la domanda. Il bambino cerchia chi fa quel lavoro.',
        b: [kies({ n: 4, k: 2, h: 690, picMax: 190, free: true, bank: [['Chi prepara il pranzo?', 'cuoco', ['autista', 'maestra', 'dir']], ['Chi guida lo scuolabus?', 'autista', ['cuoco', 'maestro', 'coll']], ['Chi pulisce il corridoio?', 'coll', ['autista', 'cuoco', 'dir']], ['Chi sta in sezione con i bambini tutta la mattina?', 'maestra', ['cuoco', 'autista', 'dir']], ['Chi guida tutta la scuola e parla con le famiglie nel suo ufficio?', 'dir', ['cuoco', 'coll', 'autista']], ['Chi fa vedere un triangolo ai bambini?', 'maestro', ['coll', 'dir', 'cuoco']]].map(([say, r, x]) => ({ say, r: la(r), x: x.map(la) })) })], praat: 'Chi hai visto per primo questa mattina a scuola?' },
      { zo: 'Presentate le persone a sinistra: leggete che cosa fanno. Il bambino cerca a destra la cosa che serve per quel lavoro.',
        b: [lijn({ n: 5, h: 690, picMax: 118, noem: true, vast: true, paren: [[pe('maestra'), ['il libro', 'classroom/book'], 'La maestra legge una storia.'], [pe('coll'), ['la scopa', 'around the house/broom'], 'La collaboratrice scolastica pulisce.'], [pe('cuoco'), ['la pentola', 'i:pentola'], 'Il cuoco cucina la pasta.'], [pe('dir'), ['il telefono e l’agenda', 'i:agenda'], 'La dirigente guida la scuola e parla con le famiglie.'], [pe('autista'), ['lo scuolabus', 'su/it-scuolabus'], 'L’autista porta i bambini a scuola.']].map(([l, r, say]) => ({ l, r, say })) })], praat: 'Che cosa succede se un giorno il cuoco non c’è?' },
      { zo: 'Leggete che cosa succede. Tra le persone della riga una è quella giusta per questo problema. Il bambino la cerchia. Poi disegna un grazie per una persona della scuola e glielo porta.',
        b: [kies({ n: 3, h: 450, picMax: 150, namen: true, free: true, bank: [['Ho rovesciato l’acqua nel corridoio.', 'coll', ['cuoco', 'autista', 'dir']], ['Sono in sezione e mi fa male la pancia.', 'maestra', ['cuoco', 'autista', 'dir']], ['Ho dimenticato il berretto sullo scuolabus.', 'autista', ['cuoco', 'dir']], ['La mia mamma vuole fare una domanda su tutta la scuola.', 'dir', ['autista', 'cuoco', 'coll']], ['Non posso mangiare le uova. Chi prepara un altro piatto per me?', 'cuoco', ['autista', 'coll', 'dir']], ['Siamo in sezione. La zip della mia felpa non si chiude.', 'maestro', ['autista', 'cuoco', 'dir']]].map(([say, r, x]) => ({ say: say + (say.includes('?') ? '' : ' A chi lo dico?'), r: la(r), x: x.map(la) })) }), teken({ h: 230 })], key: 'Se il bambino sceglie un altro adulto e sa spiegare perché, va bene. Il disegno è libero.', praat: 'Come si può dire grazie senza parole?' },
    ],
  });

/* ---------------------------------------------------------------- K-871 */
const CS = { matite: ['la scatola delle matite', 'i:casella#matite'], costruzioni: ['la scatola delle costruzioni', 'i:casella#costruzioni'], libri: ['la scatola dei libri', 'i:casella#libri'], puzzle: ['la scatola del puzzle', 'i:casella#puzzle'] };
const COL = { r: ['rossa', 'rosso'], b: ['blu', 'blu'], g: ['verde', 'verde'], y: ['gialla', 'giallo'], v: ['viola', 'viola'], o: ['arancione', 'arancione'] };
const cosa = (k, c) => (k === 'matite' ? ['la matita ' + COL[c][0], 'i:matita#' + c] : k === 'costruzioni' ? ['il mattoncino ' + COL[c][1], 'i:mattone#' + c] : k === 'libri' ? (/[rgv]/.test(c) ? ['il libro grande ' + COL[c][1], 'i:librone#' + c] : ['il libro piccolo ' + COL[c][1], 'i:librino#' + c]) : ['il pezzo di puzzle ' + COL[c][1], 'i:pezzo#' + c]);
const CK = Object.keys(CS);
p('K-871', 'posto', 'Ogni cosa al suo posto: riordino i giochi',
  ['Dove va questa cosa? Cerchia la scatola.', 'Dove va? Guarda i cartelli e colora il cerchio.', 'Che cosa c’è nella scatola sbagliata? Cerchiala. Poi disegna un cartello per la scatola delle forbici.'],
  'Il bambino mette a posto i materiali della sezione seguendo i cartelli, trova che cosa è fuori posto e inventa un cartello nuovo.', 'Metto ogni cosa al suo posto con i cartelli.',
  {
    zonder: ['stella'],
    weten: 'Un cartello con un disegno aiuta tutti, anche chi non parla ancora bene l’italiano. Fate i cartelli insieme ai bambini.', letop: 'Compito della settimana: ogni giorno un bambino diverso controlla uno scaffale. Chi ha dimenticato qualcosa riceve aiuto, non un rimprovero.',
    lv: [
      { zo: 'Dite il nome della cosa a sinistra. Guardate il disegno sulle scatole. Il bambino cerchia la scatola giusta.',
        b: [kies({ n: 4, h: 690, picMax: 136, leadW: 156, free: true, namen: false, bank: CK.flatMap((k, i) => ['r', 'y'].map((c) => { const w = cosa(k, c); return { g: k, say: `Dove va ${w[0]}?`, lead: w[1], r: CS[k], x: CK.filter((z) => z !== k).map((z) => CS[z]) }; })) })], praat: 'Quale cosa si perde più spesso nella nostra sezione?' },
      { zo: 'Dite che cosa vogliono dire i quattro cartelli in alto. Il bambino prende una cosa alla volta e colora il cerchio sotto la scatola giusta.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 100, leadW: 120, kop: CK.map((k) => [k, k, CS[k][1]]), sizes: [[2, 2, 1, 1], [1, 2, 2, 1], [1, 1, 2, 2], [2, 1, 1, 2], [2, 1, 2, 1]], bak: CK.map((k) => ['r', 'b', 'g', 'y'].map((c) => ({ t: cosa(k, c) }))) })], praat: 'Chi mette a posto le cose che non ha usato lui?' },
      { zo: 'Dite che cosa deve stare nella scatola a sinistra: guardate il cartello. A destra c’è quello che si trova dentro. Una cosa è sbagliata: il bambino la cerchia. Poi inventa un cartello per la scatola delle forbici.',
        b: [(env) => { const i = gi(env), T4 = [['libri', 'matite'], ['matite', 'puzzle'], ['costruzioni', 'libri'], ['puzzle', 'costruzioni']], g = [[0, 1, 2], [1, 2, 3], [2, 3, 0], [3, 0, 1], [0, 3, 2]][i]; return kies({ n: 3, k: 4, h: 440, picMax: 112, leadW: 132, free: true, bank: g.map((j) => { const [box, wrong] = T4[(j + (i === 4 ? 0 : 0)) % 4]; return { g: j, say: `Guarda ${CS[box][0]}. Che cosa non deve stare qui?`, lead: CS[box][1], r: cosa(wrong, 'rbgyo'[i]), x: ['r', 'b', 'v', 'y'].filter((c) => c !== 'rbgyo'[i]).slice(0, 3).map((c) => cosa(box, c)) }; }) })(env); }, teken({ h: 230, n: 1 })], key: 'Il cartello è giusto se un altro bambino capisce che lì vanno le forbici.', praat: 'Capisci il cartello del tuo compagno?' },
    ],
  });

/* ---------------------------------------------------------------- K-887 */
const UGU = [['x:schoenpaar#schoenp', 1, 'Guarda gli stivali.'], ['x:schoenpaar#schoend', 0, 'Guarda gli stivali.'], ['s:paire-tshirtp', 1, 'Guarda le magliette.'], ['s:paire-tshirtd', 0, 'Guarda le magliette.'], ['x:holder#p', 1, 'Guarda che cosa hanno in mano.'], ['x:holder#d', 0, 'Guarda che cosa hanno in mano.'], ['x:luer#p', 1, 'Guarda i berretti.'], ['x:luer#d', 0, 'Guarda i berretti.'], ['k:pari-reppu#p', 1, 'Guarda gli zaini.'], ['k:pari-reppu#d', 0, 'Guarda gli zaini.'], ['k:pari-lapanen#p', 1, 'Guarda le muffole.'], ['k:pari-lapanen#d', 0, 'Guarda le muffole.'], ['k:pari-kuppi#p', 1, 'Guarda le tazze.'], ['k:pari-kuppi#d', 0, 'Guarda le tazze.'], ['s:paire-cheveuxd', 0, 'Guarda i capelli.']];
const CP = { o: ['gli occhiali', 'i:grigio#o'], c: ['il berretto', 'i:grigio#c'], m: ['la maglietta', 'i:grigio#m'], s: ['gli stivali', 'i:grigio#s'], z: ['la sciarpa', 'i:grigio#z'], p: ['i pantaloni', 'i:grigio#p'] }, DIV = ['ocm', 'szp', 'omp', 'csz', 'oms'];
const PIACE = [{ lead: 'o:coeur', say: 'Con che cosa giochiamo insieme?', o: [['la palla', 'toys/ball'], ['le costruzioni', 'o:klosslada'], ['il puzzle', 'n:puzzel'], ['la corda per saltare', 'su/corda-saltare']] }, { lead: 'o:coeur', say: 'Quale frutta piace a tutti e due?', o: [['la mela', 'fruits/apple'], ['la banana', 'fruits/banana'], ['le fragole', 'fruits/strawberry'], ['l’arancia', 'fruits/orange']] }, { lead: 'o:coeur', say: 'Che cosa suoniamo insieme?', o: [['il tamburo', 'music/drum'], ['la chitarra', 'music/guitar'], ['il flauto', 'music/flute'], ['la tromba', 'music/trumpet']] }, { lead: 'o:coeur', say: 'Che cosa disegniamo insieme?', o: [['un gatto', 'pets/cat'], ['un arcobaleno', 'weather/rainbow'], ['un razzo', 'space/rocket'], ['un fiore', 'spring/flower']] }, { lead: 'o:coeur', say: 'Quale animale piace a tutti e due?', o: [['il cane', 'pets/dog'], ['il cavallo', 'farm animals/horse'], ['la farfalla', 'insects and bugs/butterfly'], ['il delfino', 'animals/dolphin']] }];
p('K-887', 'ioete', 'Io e te: uguali e diversi',
  ['Uguali o diversi? Cerchia il segno.', 'Ecco Emma e Amir. Che cosa è diverso? Cerchia tre figure.', 'Disegna te e un amico. Poi scegliete insieme: che cosa piace a tutti e due? Colorate i cerchi.'],
  'Il bambino osserva due bambini, dice che cosa è uguale e che cosa è diverso e scopre con un amico che cosa piace a tutti e due.', 'Trovo che cosa è uguale e che cosa è diverso tra noi.',
  {
    weten: 'Si può essere amici anche se piacciono cose diverse.', letop: 'Si confrontano vestiti, giochi e gusti. Il colore della pelle, il peso e quello che manca a qualcuno non sono mai un confronto.',
    lv: [
      { zo: 'Leggete che cosa guardare. Due cerchi uguali vogliono dire: uguali. Un cerchio e un triangolo vogliono dire: diversi. Il bambino cerchia il segno giusto.',
        b: [oordeel({ n: 4, h: 690, tekens: [['uguali', (px) => pic('g:ens', px, px, K.again)], ['diversi', (px) => pic('g:ulige', px, px, K.again)]], bank: UGU.map(([q, o, say]) => ({ p: q, ok: !!o, say })) })], praat: 'Che cosa è uguale tra te e chi ti sta vicino?' },
      { zo: 'Dite i nomi: Emma ha i capelli rossi, Amir ha i capelli neri. Guardate i vestiti dall’alto in basso: berretto, occhiali, sciarpa, maglietta, pantaloni, stivali. Il bambino cerchia le tre cose che non sono uguali.',
        b: [(env) => plaat({ p: 'i:coppia#' + DIV[gi(env)], h: 440 })(env), (env) => { const d = DIV[gi(env)]; return alle({ need: 3, n: 6, cols: 3, h: 240, picMax: 104, say: 'Che cosa è diverso tra Emma e Amir?', ja: [...d].map((k) => CP[k]), nee: Object.keys(CP).filter((k) => !d.includes(k)).map((k) => CP[k]) })(env); }], key: 'Una cosa che ha solo uno dei due è diversa.', praat: 'Emma e Amir possono essere amici? Sì, certo!' },
      { zo: 'Lavorate in coppia. A sinistra il bambino disegna sé stesso, a destra un amico. In basso si guardano le figure insieme: il cerchio a sinistra è del bambino, quello a destra dell’amico. Alla fine cercate: dove avete colorato la stessa figura?',
        b: [teken({ n: 2, h: 440 }), (env) => eigen({ rijen: [PIACE[gi(env)]], n: 1, k: 4, h: 240, twee: true, leadW: 104 })(env)], key: 'Tutte le risposte sono giuste.', praat: 'Che cosa di nuovo hai scoperto del tuo amico?' },
    ],
  });

/* ---------------------------------------------------------------- K-750 */
const DUE = [['l’altalena a bilico', 'i:bilico'], ['lanciarsi la palla', 'i:lancio'], ['portare la panca', 'i:panca'], ['darsi un abbraccio', 'a:kramas'], ['salutarsi', 'a:vinkja']], UNO = [['fare un puzzle', 'i:dasolo#puzzle'], ['guardare un libro', 'i:dasolo#libro'], ['disegnare', 'i:dasolo#disegno'], ['lavarsi le mani', 's:tvatta#4'], ['saltare nei cerchi', 's:hopp#7']];
p('K-750', 'indue', 'Gioco in due: che cosa facciamo insieme?',
  ['Che cosa si fa solo in due? Cerchialo.', 'Come invito un amico a giocare? Scrivi 1, 2, 3 e 4.', 'Lo posso fare da solo o bisogna essere in due? Colora il cerchio. Poi disegna un gioco per due.'],
  'Il bambino scopre che cosa si può fare solo in due, impara a invitare un amico passo dopo passo e disegna un gioco da fare insieme.', 'So invitare un compagno e giocare in due.',
  {
    weten: 'Molte cose si possono fare da soli o insieme, per esempio un puzzle. Per altre uno solo non basta: l’altalena a bilico resta giù.', letop: 'Anche giocare da soli va bene: qualche volta serve stare tranquilli. Un abbraccio si dà solo se l’altro è d’accordo.',
    lv: [
      { zo: 'Guardate le due figure. Provate a immaginare: funziona anche con un bambino solo? Il bambino cerchia quello che si fa solo in due.',
        b: [kies({ n: 3, k: 2, h: 690, picMax: 206, bank: DUE.slice(0, 4).map((r, i) => ({ say: 'Che cosa si fa solo in due?', r, x: [UNO[i], UNO[(i + 2) % 5], UNO[(i + 3) % 5]] })) })], praat: 'Con chi hai giocato oggi?' },
      { zo: 'Fate prima la scena con due bambini: guardo, chiedo «Giochi con me?», aspetto la risposta, giochiamo. Il bambino mette in ordine le figure.',
        b: [(env) => { const v = [0, 5, 6, 7, 1][gi(env)], R4 = [`guardo che cosa fa ${[2, 3, 4, 6].includes((v + 3) % 8) ? 'l’altra bambina' : 'l’altro bambino'}`, 'chiedo: «Giochi con me?»', 'aspetto la risposta', 'giochiamo insieme'].map((w, i) => ({ w, p: `i:invito#${i + 1}${v}` })); return orde({ cols: 2, h: 690, rijen: [R4, R4] })(env); }], praat: 'E se l’amico dice: «Adesso no»? Va bene: posso chiedere più tardi.' },
      { zo: 'Il primo segno vuol dire: lo posso fare da solo. Il secondo segno vuol dire: bisogna essere in due. Se il bambino non è sicuro, provatelo in sezione. Poi disegna un gioco per due.',
        b: [tabel({ n: 4, h: 510, headH: 96, colPx: 72, leadW: 190, kop: [['uno', 'da solo', 'i:uno'], ['due', 'in due', 'i:due']], bak: [UNO.map((t) => ({ t })), DUE.map((t) => ({ t }))] }), teken({ h: 170 })], key: 'Un puzzle si può fare e un libro si può guardare anche insieme, ma basta un bambino. Il disegno è libero.', praat: 'Che cosa riesce meglio in due che da soli?' },
    ],
  });

/* ---------------------------------------------------------------- K-807 */
const VUOI = '{Un bambino|Una bambina} vuole giocare con gli altri. Va bene fare così?';
p('K-807', 'amico', 'Vuoi giocare con me? Un amico nuovo',
  ['È un modo gentile? Cerchia il pollice.', 'Come si comincia a giocare insieme? Scrivi 1, 2, 3 e 4.', 'Che cosa ti risponde l’altro bambino? Che cosa fai tu? Cerchia il numero. Poi disegna un gioco per tanti.'],
  'Il bambino impara a entrare in un gioco con gentilezza, ad accogliere chi è solo e ad accettare un no senza arrabbiarsi.', 'So chiedere di giocare e accolgo chi arriva.',
  {
    weten: 'Quando arriva un bambino che parla ancora poco italiano, si può mostrare con la mano: indicare il gioco, sorridere, fare posto.', letop: 'Un «no» è permesso e non è una tragedia: si può chiedere a un altro bambino o riprovare più tardi. Se un bambino resta spesso solo, aiutatelo voi a cominciare un gioco.',
    lv: [
      { zo: 'Guardate la figura e leggete la riga. Che cosa fa il bambino? Come si sentono gli altri? Pollice in su: è gentile. Pollice in giù: non lo è.',
        b: [oordeel({ n: 4, h: 690, bank: [{ ok: true, p: 'a:hej#*', say: VUOI, key: 'saluta' }, { ok: true, p: 'a:fraga#*', say: VUOI, key: 'chiede' }, { ok: true, p: 'a:bjuder#*', say: 'Qualcuno è da solo. Guarda che cosa fanno gli altri. Va bene fare così?', key: 'lo invitano' }, { ok: true, p: 'i:invito#26', say: 'La bambina vuole giocare a palla. Va bene fare così?', key: 'chiede e aspetta' }, { ok: false, p: 'a:knuffar#*', say: VUOI, key: 'spinge' }, { ok: false, p: 's:arrache#*', say: VUOI, key: 'strappa il gioco' }, { ok: false, p: 'a:tarmossan#*', say: VUOI, key: 'prende il berretto dell’altro' }, { ok: false, p: 'a:river#*', say: VUOI, key: 'butta giù la torre' }] })], praat: 'Che cosa dici quando vuoi giocare anche tu?' },
      { zo: (env) => (gi(env) % 2 ? 'Leggete la storia: prima un bambino gioca da solo, poi un altro lo vede, poi gli dice «Vieni con noi!», alla fine giocano tutti. Il bambino scrive i numeri e racconta.' : 'Leggete la storia: prima il bambino guarda il gioco, poi si avvicina e dice «Ciao!», poi chiede «Posso giocare?», alla fine giocano tutti. Il bambino scrive i numeri e racconta.'),
        b: [(env) => { const v = [0, 5, 6, 7, 3][gi(env)], R4 = gi(env) % 2 ? [['gioca da solo', 'a:ensam#' + v], ['un altro bambino lo vede', 'a:ser#' + (v + 3) % 8], ['lo invita', 'a:bjuder'], ['giocano tutti insieme', 'a:leker']].map(([w, p]) => ({ w, p })) : [['guarda il gioco degli altri', 'a:ser'], ['si avvicina e saluta', 'a:hej'], ['chiede se può giocare', 'a:fraga'], ['giocano tutti insieme', 'a:leker']].map(([w, q]) => ({ w, p: `${q}#${v}` })); return orde({ cols: 2, h: 690, rijen: [R4, R4] })(env); }], praat: ['Quale passo è più difficile per te?', 'Con quali parole posso invitare qualcuno?', 'Che cosa faccio se i bambini rispondono di no?', 'Come si capisce che un bambino vuole giocare?', 'In quale gioco si può entrare quando è già cominciato?'] },
      { zo: 'Youssef chiede: «Giochi con me?» Leggete la risposta dell’altro bambino e poi le due frasi. Il bambino cerchia il numero di quello che può fare. In basso disegna un gioco per tanti bambini.',
        b: [hoor({ n: 3, k: 2, h: 440, leadW: 200, bank: [{ v: 'L’altro bambino dice: «Sì!» Che cosa fai?', lead: 'i:lancio', r: 'Comincio a giocare con lui.', x: ['Me ne vado senza dire niente.', 'Prendo la palla e scappo.'] }, { v: 'L’altro bambino dice: «Dopo». Che cosa fai?', lead: 'i:invito#35', r: 'Aspetto e faccio un altro gioco.', x: ['Gli porto via il gioco dalle mani.', 'Grido finché mi risponde sì.'] }, { v: 'L’altro bambino dice: «No, grazie». Che cosa fai?', lead: 's:du-dessin#7', r: 'Chiedo a un altro bambino.', x: ['Non gli parlo mai più.', 'Mi siedo sul suo disegno.'] }, { v: 'Un bambino nuovo parla ancora poco italiano. Che cosa fai?', lead: 'a:ensam#0', r: 'Gli mostro il gioco con la mano.', x: ['Aspetto che impari tutto l’italiano.', 'Rido delle sue parole.'] }, { v: 'Un bambino ti guarda mentre vai sull’altalena. Che cosa fai?', lead: 's:balancoire2#5', r: 'Gli dico: «Dopo tocca a te!»', x: ['Gli dico: «Vai via!»', 'Resto sull’altalena fino a sera.'] }] }), teken({ h: 236 })], key: 'Nel riquadro c’è il gioco del bambino.', praat: 'In quale gioco c’è posto per tutta la sezione?' },
    ],
  });
module.exports = LIST;

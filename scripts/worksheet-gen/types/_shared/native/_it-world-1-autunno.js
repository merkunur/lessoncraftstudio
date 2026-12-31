/** _it-world-1-autunno.js: unit it1-sci-autunno (settembre e ottobre): alberi, foglie, funghi, il nostro angolo, tracce, uccelli che partono. STAMPATO MAIUSCOLO, l’insegnante legge. */
'use strict';
const D = require('./_it-world-1-disegni.js');
module.exports = (K) => {
  const P = [];

  P.push({ id: 'G1-754', caps: true, title: 'L’albero: radici, tronco, rami, chioma e foglie', but: 'Dare il nome alle parti dell’albero e riconoscere latifoglie e conifere.', breve: 'Nominare le parti dell’albero.',
    ins: ['Scrivi la lettera di ogni parte. Poi cerchia che cosa viene da un albero.', 'Scrivi la lettera di ogni parte. Poi ascolta gli indovinelli.', 'Scrivi le lettere. Latifoglia o conifera? Poi disegna un albero.'],
    goal: 'Il bambino indica e nomina le parti di un albero vero e di uno disegnato e distingue le foglie larghe dagli aghi.',
    how: 'Prima andate da un albero vicino alla scuola: toccate il tronco, seguite un ramo con gli occhi, cercate le radici che escono dalla terra. Poi ritrovate le stesse parti nel disegno della quercia.',
    talk: 'Quale parte dell’albero non si vede? Perché ci serve lo stesso?',
    know: 'La quercia ha foglie larghe: è una latifoglia. L’abete ha gli aghi: è una conifera. Anche gli aghi sono foglie. Quasi tutte le conifere restano verdi in inverno; il larice invece perde gli aghi.',
    lv: (lv, c) => {
      const PA = lv === 1 ? ['chioma', 'tronco', 'radici'] : ['chioma', 'tronco', 'radici', 'rami', 'foglie'], L = c.melange(PA), at = Object.fromEntries(L.map((x, i) => [x, 'ABCDE'[i]]));
      const fig = { ...c.grand('Guarda la quercia. Le sue parti hanno una lettera.', 'alberi', [440, 250], () => D.BIG.alberi(at), { min: [230, 230, 156][lv - 1], max: 300 }), plain: true };
      const nomi = c.lettres('Quale lettera indica la parte? Scrivila.', PA.map((t) => [t, at[t]]), { cols: 3, min: 44, max: 56 });
      const si = [['@fQuercia', 'foglia di quercia'], ['@ghianda', 'ghianda'], ['@pigna', 'pigna'], ['@fTiglio', 'foglia di tiglio'], ['@castagna', 'castagna'], ['fruits/apple', 'mela']], no = [['@piuma', 'piuma'], ['@sasso', 'sasso'], ['@lombrico', 'lombrico'], ['birds 2/sparrow', 'passero']];
      if (lv === 1) return [fig, nomi, c.tocca('Che cosa viene da un albero? Cerchia quattro figure.', si, no, 4, 2, { cols: 3, max: 118 })];
      const ind = [['Prendono l’acqua dalla terra.', at.radici, 'prendono l’acqua'], ['È grosso e duro e regge tutto l’albero.', at.tronco, 'regge l’albero'], ['Partono dal tronco e portano le foglie.', at.rami, 'portano le foglie'], ['In autunno cambiano colore e cadono.', at.foglie, 'cadono in autunno'], ['È fatta di tutti i rami con le foglie.', at.chioma, 'rami e foglie insieme']];
      if (lv === 2) return [fig, nomi, c.lettres('Ascolta. Di quale parte si parla? Scrivi la lettera.', ind, { n: 3, cols: 1, min: 44, max: 58 })];
      const la = [['@fQuercia', 'foglia di quercia'], ['@fCastagno', 'foglia di castagno'], ['@fTiglio', 'foglia di tiglio'], ['@fAcero', 'foglia di acero']], co = [['@aghi', 'rametto di pino'], ['su/fichtenzweig', 'rametto di abete rosso']];
      return [fig, nomi, c.tri('Latifoglia o conifera? Cerchia.', ['latifoglia', 'conifera'], [la, co], 3, { min: 52, max: 66, figMax: 58 }), c.dessine(c.un(['Disegna l’albero più vicino alla scuola, con le radici.', 'Disegna un albero alto e magro, con le radici.', 'Disegna un albero che conosci, con le radici.', 'Disegna un albero dove vai a giocare, con le radici.', 'Disegna un albero con tanti rami e le radici.']), '', { min: 92, max: 200 })];
    } });

  P.push({ id: 'G1-764', caps: true, title: 'Ogni albero ha la sua foglia e il suo frutto', but: 'Abbinare foglie e frutti di cinque alberi: quercia, castagno, platano, olivo, melo.', breve: 'Abbinare a ogni albero la sua foglia e il suo frutto.',
    ins: ['Unisci ogni foglia al frutto dello stesso albero. Poi disegna una foglia.', 'Unisci cinque foglie ai loro frutti. Poi indovina: che albero sono?', 'Che cosa non viene da quell’albero? Poi ricalca una foglia vera.'],
    goal: 'Il bambino guarda forma e bordo della foglia e la mette insieme al frutto dello stesso albero.',
    how: 'Raccogliete da terra foglie e frutti e metteteli sul banco accanto alle figure. Passate il dito sul bordo della foglia: è liscio, a onde o con i denti?',
    talk: 'Quale di questi alberi cresce vicino a noi?',
    know: 'La ghianda è il frutto della quercia. Nel riccio con le spine c’è la castagna. Le palline del platano sono piene di semi. La castagna d’India sembra una castagna, ma è di un altro albero, l’ippocastano, e non si mangia.',
    safe: 'Le cose raccolte si guardano e si toccano, non si assaggiano.',
    lv: (lv, c) => {
      const A = { quercia: ['@fQuercia', '@ghianda', 'ghianda'], castagno: ['@fCastagno', '@castagna', 'castagna'], platano: ['i:platano', '!pplat', 'palline'], olivo: ['!folivo', '@olive', 'olive'], melo: ['!fmelo', 'fruits/apple', 'mela'] };
      const co = (k) => [A[k][0], k, A[k][1], '', k, A[k][2]];
      const dis = c.un(['Disegna una foglia che hai trovato.', 'Disegna una foglia grande e una piccola.', 'Disegna una foglia con le sue linee sottili.', 'Disegna una foglia gialla e una rossa.', 'Disegna una foglia e il suo picciolo.']);
      if (lv === 1) return [c.relie('Quale frutto viene dallo stesso albero? Unisci con una linea.', c.vaih([['quercia', 'olivo', 'melo'], ['castagno', 'melo', 'quercia'], ['olivo', 'castagno', 'quercia'], ['melo', 'castagno', 'olivo'], ['quercia', 'castagno', 'melo']]).map(co), 3, { min: 90, max: 118, lw: 280, rw: 280, figMax: 104 }), c.dessine(dis, '', { min: 160, max: 300 })];
      const ind = [['Le mie ghiande hanno un cappellino.', '', ['tree/oak', 'quercia'], [['tree/pine', 'abete'], ['tree/apple', 'melo']]], ['Il mio frutto sta in un riccio con le spine.', '', ['tree/chestnut', 'castagno'], [['tree/oak', 'quercia'], ['su/olivo-albero', 'olivo']]], ['Dal mio frutto si fa l’olio.', '', ['su/olivo-albero', 'olivo'], [['tree/apple', 'melo'], ['tree/oak', 'quercia']]], ['Il mio frutto è dolce e croccante. Lo mangi a merenda.', '', ['tree/apple', 'melo'], [['tree/oak', 'quercia'], ['tree/pine', 'abete']]]];
      if (lv === 2) return [c.relie('Quale frutto viene dallo stesso albero? Unisci con una linea.', ['quercia', 'castagno', 'platano', 'olivo', 'melo'].map(co), 5, { min: 66, max: 84, lw: 280, rw: 280 }), c.scegli('Ascolta. Che albero sono? Cerchia.', ind.map((x) => [x[0], '', x[2], x[3]]), 2, { max: 104, w: 98 })];
      const intr = [['castagno', '', [['@fCastagno', 'foglia lunga con i denti', 'la foglia lunga'], ['@castagna', 'castagna nel riccio', 'la castagna']], ['@ghianda', 'ghianda', 'la ghianda']], ['olivo', '', [['!folivo', 'foglia stretta', 'la foglia stretta'], ['@olive', 'olive', 'le olive']], ['i:platano', 'foglia larga', 'la foglia larga']], ['quercia', '', [['@fQuercia', 'foglia a onde', 'la foglia a onde'], ['@ghianda', 'ghianda', 'la ghianda']], ['@castagna', 'castagna nel riccio', 'la castagna']], ['melo', '', [['!fmelo', 'foglia ovale', 'la foglia ovale'], ['fruits/apple', 'mela', 'la mela']], ['!pplat', 'palline con i semi', 'le palline']], ['platano', '', [['i:platano', 'foglia a punte', 'la foglia a punte'], ['!pplat', 'palline con i semi', 'le palline']], ['@olive', 'olive', 'le olive']]];
      return [c.scegli('Una figura non viene da quest’albero. Quale? Cerchiala.', intr.map(([n, , o, r]) => [n, '', r, o]), 3, { max: 100, w: 104 }), c.dessine('Metti una foglia sotto il foglio e colora sopra: appare la foglia.', '', { min: 100, max: 230 }), c.ecris('Di quale albero è la tua foglia? Copia o scrivi il nome.', 1)];
    } });

  P.push({ id: 'G1-769', caps: true, title: 'Il fungo: parti e regole nel bosco', but: 'Nominare le parti del fungo e sapere che cosa fare quando ne trovo uno.', breve: 'Conoscere il fungo e non assaggiarlo mai.',
    ins: ['Scrivi la lettera di ogni parte del fungo. Che cosa fai se lo trovi?', 'Scrivi le lettere. Metti in ordine. Quali gesti vanno bene?', 'Scrivi le lettere. Vero o falso? Poi disegna.'],
    goal: 'Il bambino nomina cappello, gambo e lamelle e sa che un fungo trovato si guarda e basta.',
    how: 'Portate in classe un fungo coltivato del negozio: con uno specchietto guardate sotto il cappello. Poi leggete le frasi una alla volta e lasciate il tempo di pensare.',
    talk: 'Il fungo somiglia a una pianta. Perché non lo è? Dove trova il suo cibo?',
    know: 'Il fungo non è una pianta e non è un animale. Cresce dove ci sono foglie e legno vecchi e li consuma. Chi raccoglie funghi li fa controllare all’Ispettorato micologico dell’ASL: a occhio non si può sapere se un fungo è buono.',
    safe: 'Nessun fungo del bosco o del prato si assaggia. Se un bambino ne ha mangiato un pezzo, chiamate subito il 112 e tenete da parte il fungo.',
    lv: (lv, c) => {
      const PA = lv === 1 ? ['cappello', 'gambo'] : ['cappello', 'gambo', 'lamelle'], L = c.melange(PA), at = Object.fromEntries(L.map((x, i) => [x, 'ABC'[i]]));
      const fig = { ...c.grand('Guarda il fungo.', 'fungo', [440, 240], () => D.BIG.fungo(at), { min: [220, 176, 170][lv - 1], max: 290 }), plain: true };
      const nomi = c.lettres('Quale lettera indica la parte? Scrivila.', PA.map((t) => [t, at[t]]), { cols: PA.length, min: 44, max: 56 });
      const si = [['!guardafungo', 'lo guardo'], ['!chiamafungo', 'chiamo un adulto'], ['!disegnafungo', 'lo disegno'], ['!fotofungo', 'faccio una foto']], no = [['!mangiafungo', 'lo assaggio'], ['!pestafungo', 'lo calpesto'], ['!tascafungo', 'lo metto in tasca']];
      if (lv === 1) return [fig, nomi, c.tocca('Trovi un fungo nel bosco. Che cosa va bene? Cerchia due figure.', si, no, 2, 2, { max: 170 })];
      if (lv === 2) return [fig, nomi, ((x) => ({ ...x, key: x.key + '. Va bene anche: 1 mi fermo · 2 chiamo un adulto · 3 lo guardo' }))(c.ordre('Che cosa faccio nel bosco? Scrivi 1, 2, 3.', [['!fermafungo', 'mi fermo'], ['!guardafungo', 'lo guardo'], ['!chiamafungo', 'chiamo un adulto']], { min: 132, max: 170 })), c.tocca('Quali gesti vanno bene? Cerchia tre figure.', [['!disegnafungo', 'lo disegno'], ['!fotofungo', 'faccio una foto'], ['6:rg-mains', 'mi lavo le mani dopo']], no.slice(0, 2), 3, 2, { cols: 5, max: 112 })];
      const V = ['Alcuni funghi sono velenosi.', 'Il fungo non è un animale.', 'Il fungo cresce anche sul legno vecchio.', 'Se si trova un fungo, si chiama un adulto.'], F = ['Il fungo è una pianta.', 'Se lo mangia la lumaca, possiamo mangiarlo anche noi.', 'Un fungo bello è sempre buono da mangiare.', 'Le lamelle stanno sotto terra.'];
      return [fig, nomi, c.vf('Ascolta. Vero o falso? Cerchia V o F.', V, F, 3, { min: 42, max: 56 }), c.dessine(c.un(['Disegna un fungo visto da sotto, con le lamelle.', 'Disegna un fungo con il cappello grande e le lamelle.', 'Disegna tre funghi vicini.', 'Disegna un fungo tra le foglie secche.', 'Disegna un fungo alto e uno basso.']), '', { min: 100, max: 190 })];
    } });

  P.push({ id: 'G1-011', caps: true, title: 'Le quattro stagioni nel nostro angolo di natura', but: 'Osservare lo stesso posto in ottobre, gennaio, aprile e giugno e dire che cosa cambia.', breve: 'Osservare lo stesso posto in quattro stagioni.',
    ins: ['Che cosa trovi nel tuo angolo? Segna con una X. Poi disegna.', 'Guarda l’angolo in due mesi. In quale mese c’è? Poi disegna il tuo.', 'Che cosa è cambiato? Segna con una X. Poi disegna il tuo angolo oggi.'],
    goal: 'Il bambino torna nello stesso posto, guarda con calma e racconta un cambiamento.',
    how: 'Segnate con uno spago un quadrato di un metro sotto un albero del cortile. Tornateci in ottobre, gennaio, aprile e giugno, con una scheda per ogni visita. Se il cortile è di cemento, va bene anche un vaso grande.',
    talk: 'Che cosa resta uguale tutto l’anno?',
    know: 'Appendete i disegni uno accanto all’altro: così il cambiamento si vede. Si disegna quello che si vede oggi, non quello che si ricorda. La neve si disegna solo dov’è caduta davvero.',
    safe: 'Gli animaletti restano al loro posto. Dopo il lavoro lavatevi le mani.',
    lv: (lv, c) => {
      const M = { ott: 'ottobre', gen: 'gennaio', apr: 'aprile', giu: 'giugno' }, cosa = [['@fQuercia', 'foglia secca'], ['@ghianda', 'ghianda'], ['@lombrico', 'lombrico'], ['su/pflanze-margerite', 'fiore'], ['@formica', 'formica'], ['@sasso', 'sasso'], ['su/mossa', 'muschio'], ['@chiocciola', 'chiocciola'], ['2:grasstra', 'erba']].map((x) => [x[0] === '@fQuercia' ? '@fQuerciaB' : x[0], x[1]]);
      const prova = c.liste('Che cosa trovi oggi? Segna con una X.', c.melange(cosa).slice(0, lv === 1 ? 6 : 4), { cols: lv === 1 ? 3 : 4, max: 96 });
      if (lv === 1) return [prova, c.dessine(c.un(['Disegna il tuo angolo com’è oggi.', 'Disegna la cosa più piccola che hai trovato.', 'Disegna il tuo angolo con l’albero o il vaso.', 'Disegna il tuo angolo e i suoi colori.', 'Disegna tre cose che hai trovato.']), '', { min: 260, max: 420 })];
      const [a, b] = c.vaih([['ott', 'apr'], ['gen', 'giu'], ['ott', 'gen'], ['apr', 'gen'], ['giu', 'ott']]), scene = c.art(`Guarda bene: è lo stesso posto in ${M[a]} e in ${M[b]}.`, () => `<div style="display:flex;gap:14px;justify-content:center;width:675px">${[a, b].map((m) => `<div style="display:flex;flex-direction:column;gap:3px;align-items:center">${K.S.fig(c.fig('!angolo#' + m), 150)}<div class="w1-cap" data-dk-box style="width:190px">${M[m]}</div></div>`).join('')}</div>`, { min: 176 });
      const F = { ott: [['foglie gialle sull’albero', 1], ['ghianda per terra', 1]], gen: [['rami senza foglie', 1], ['cielo tutto grigio', 1]], apr: [['margherite', 1], ['foglie piccole e nuove', 1]], giu: [['chioma verde e folta', 1], ['erba alta', 1]] };
      const no = ['una panchina', 'un nido', 'una lumaca', 'una pozzanghera'];
      if (lv === 2) return [{ ...scene, plain: true }, c.tri('Ascolta. In quale mese lo vedi? Cerchia.', [M[a], M[b]], [F[a].map((x) => x[0]), F[b].map((x) => x[0])], 3, { min: 42, max: 52 }), prova, c.dessine('Disegna il tuo angolo com’è oggi.', '', { min: 90, max: 200 })];
      return [{ ...scene, plain: true }, c.coche(`Che cosa c’è solo in ${M[b]}? Segna con una X due cose.`, F[b].map((x) => x[0]), F[a].map((x) => x[0]).concat(no).slice(0, 5), 2, 2, { cols: 2 }), c.dessine('Disegna il tuo angolo com’è oggi.', '', { min: 150, max: 230 }), c.ecris('Copia una parola: ' + c.un(['FOGLIA, RAMO, TERRA.', 'TERRA, ERBA, SASSO.', 'RAMO, FOGLIA, ERBA.', 'SASSO, TERRA, RAMO.', 'ERBA, FOGLIA, TERRA.']), 1)];
    } });

  P.push({ id: 'G1-772', caps: true, title: 'Tracce di animali: chi è passato di qui?', but: 'Riconoscere impronte e altre tracce e dire quale animale le ha lasciate.', breve: 'Leggere le tracce degli animali.',
    ins: ['Chi ha lasciato questa traccia? Unisci. Poi disegna.', 'Chi ha lasciato la traccia? Unisci. Poi ascolta e trova l’impronta giusta.', 'Guarda il sentiero: chi è passato per ultimo? E per primo? Poi disegna.'],
    goal: 'Il bambino cerca indizi e li collega a un animale che non si vede.',
    how: 'Spiegate la regola del sentiero: l’impronta che sta sopra le altre è arrivata dopo. Dopo la pioggia cercate tracce in cortile o sul bordo di un’aiuola. Provate prima con le vostre scarpe nel fango o nella sabbia bagnata: che cosa si vede?',
    talk: 'Come fai a sapere chi è passato, se l’animale non c’è più?',
    know: 'La volpe lascia quattro dita con le unghie. Anche il gatto lascia quattro dita, ma senza unghie: quando cammina le tiene dentro. Il merlo ha tre dita avanti e una dietro. Lo scoiattolo rosicchia le pigne e lascia il torsolo sfilacciato.',
    safe: 'Le tracce si guardano e si fotografano, poi si lasciano dove sono. Nidi e tane non si toccano.',
    lv: (lv, c) => {
      const T = { uccello: ['@piuma', 'piuma', 'birds 2/sparrow', 'uccello'], ragno: ['!ragnatela', 'tela tra i rami', '@ragno', 'ragno'], bruco: ['!fogliabuchi', 'foglia con i buchi', 'forest creatures/caterpillar', 'bruco'], scoiattolo: ['su/pigna-scoiattolo', 'pigna rosicchiata', 'forest creatures/squirrel', 'scoiattolo'], volpe: ['!ormavolpe', 'impronta', 'forest creatures/fox', 'volpe'], merlo: ['!ormamerlo', 'impronta', 'su/amsel', 'merlo'], chiocciola: ['i:chiocciolina', 'guscio vuoto', '@chiocciola', 'chiocciola'] };
      const co = (k) => [...T[k], T[k][1] === 'impronta' ? 'impronta con ' + (k === 'volpe' ? 'le unghie' : 'tre dita avanti') : T[k][1], T[k][3]];
      if (lv === 1) return [c.relie('Chi ha lasciato la traccia? Unisci con una linea.', c.vaih([['uccello', 'ragno', 'bruco'], ['scoiattolo', 'uccello', 'ragno'], ['bruco', 'scoiattolo', 'chiocciola'], ['ragno', 'chiocciola', 'uccello'], ['scoiattolo', 'bruco', 'ragno']]).map(co), 3, { min: 84, max: 112, lw: 290, rw: 280 }), c.dessine(c.un(['Disegna l’impronta della tua scarpa.', 'Disegna l’impronta del tuo piede nudo.', 'Disegna l’impronta della tua mano.', 'Disegna le impronte di chi salta con due piedi.', 'Disegna la traccia di una bicicletta.']), '', { min: 180, max: 300 })];
      const q = [['Ha quattro dita e si vedono le unghie.', 'volpe'], ['Ha quattro dita e non si vedono le unghie.', 'gatto'], ['Ha tre dita avanti e una dietro.', 'merlo']].map(([t, k]) => [t, '', ['!orma' + k, '', 'l’impronta con ' + { volpe: 'le unghie', gatto: 'quattro dita e senza unghie', merlo: 'tre dita avanti' }[k]], ['volpe', 'gatto', 'merlo'].filter((x) => x !== k).map((x) => ['!orma' + x, '', x])]);
      if (lv === 2) return [c.relie('Chi ha lasciato la traccia? Unisci con una linea.', c.vaih([['uccello', 'ragno', 'bruco', 'scoiattolo', 'volpe'], ['merlo', 'ragno', 'chiocciola', 'bruco', 'scoiattolo'], ['volpe', 'merlo', 'ragno', 'chiocciola', 'bruco'], ['scoiattolo', 'volpe', 'uccello', 'ragno', 'chiocciola'], ['bruco', 'merlo', 'scoiattolo', 'ragno', 'volpe']]).map(co), 5, { min: 64, max: 82, lw: 290, rw: 280 }), c.scegli('Ascolta. Quale impronta è? Cerchiala.', q, 2, { max: 100, w: 98 })];
      const [a, b] = c.vaih([['gatto', 'merlo'], ['merlo', 'volpe'], ['volpe', 'gatto'], ['merlo', 'gatto'], ['volpe', 'merlo']]), an = { gatto: ['pets/cat', 'gatto'], merlo: ['su/amsel', 'merlo'], volpe: ['forest creatures/fox', 'volpe'] }, terzo = ['gatto', 'merlo', 'volpe'].find((x) => x !== a && x !== b);
      return [{ ...c.grand('Due animali sono passati sul sentiero. Guarda bene: la volpe lascia i segni delle unghie, il gatto no.', 'sentiero', [440, 150], () => D.BIG.sentiero(a, b), { min: 190, max: 230 }), plain: true }, c.scegli('Chi è passato? Cerchia l’animale giusto.', [['Chi è passato per ultimo?', '', an[b], [an[a], an[terzo]]], ['Chi è passato per primo?', '', an[a], [an[b], an[terzo]]]], 2, { max: 104, w: 100 }), c.dessine(c.un(['Un altro animale attraversa il sentiero. Disegna le sue tracce.', 'Disegna le tracce di un animale molto grande.', 'Disegna le tracce di due animali che si incontrano.', 'Disegna le tracce di un animale che scappa.', 'Disegna le tracce di un uccello che vola via.']), '', { min: 120, max: 210 })];
    } });

  P.push({ id: 'G1-952', caps: true, title: 'Uccelli migratori: chi parte e chi resta?', but: 'Distinguere gli uccelli che passano l’inverno in Africa da quelli che restano da noi, e dire perché.', breve: 'Sapere quali uccelli partono prima dell’inverno e perché.',
    ins: ['Parte o resta? Cerchia. Poi disegna.', 'Parte o resta? Cerchia. Poi segui il viaggio della rondine.', 'Perché la rondine parte? Metti in ordine il viaggio. Poi disegna.'],
    goal: 'Il bambino sa che la rondine parte perché in inverno trova pochi insetti e che il passero e il merlo restano.',
    how: 'Ogni settimana guardate insieme il cielo e i tetti per cinque minuti. Quando avete visto le ultime rondini? Chi c’è ancora in novembre? Segnatelo su un cartellone.',
    talk: 'Che cosa mangia in inverno un uccello che resta?',
    know: 'La rondine, il rondone e il cuculo passano l’inverno in Africa. Il rondone e il cuculo partono già in estate, la rondine in autunno. La rondine torna tra marzo e aprile. Il pettirosso, il merlo, il passero e la cornacchia da noi si vedono anche in inverno. Qualche pettirosso arriva perfino dai Paesi più freddi del Nord.',
    lv: (lv, c) => {
      const VA = [['birds 2/swallow', 'rondine'], ['su/rondone', 'rondone'], ['su/kuckuck', 'cuculo']], RE = [['birds 2/sparrow', 'passero'], ['birds 2/robin', 'pettirosso'], ['su/amsel', 'merlo'], ['!cornacchia', 'cornacchia']];
      const h = 'D’inverno resta da noi o parte prima? Cerchia parte o resta.', dis = c.dessine(c.un(['Disegna un uccello che vedi dalla finestra.', 'Disegna un uccello che vola in alto.', 'Disegna un uccello sul ramo.', 'Disegna tre rondini in volo.', 'Disegna un uccello che cerca il cibo.']), '', { min: 150, max: 290 });
      if (lv === 1) return [c.tri(h, ['parte', 'resta'], [VA, RE], 4, { min: 66, max: 86 }), dis];
      const via = [['!viaggioA', 'autunno: la rondine parte'], ['!viaggioB', 'inverno: è in Africa'], ['!viaggioC', 'primavera: torna da noi'], ['!viaggioD', 'poi fa il nido']];
      if (lv === 2) return [c.tri(h, ['parte', 'resta'], [VA.slice(1), RE], 5, { min: 54, max: 66, seat: { first: 2, rows: [[0, 1, 1, 0, 1], [1, 0, 1, 1, 0], [1, 1, 0, 0, 1], [0, 1, 0, 1, 1], [1, 0, 1, 0, 1]] } }), c.ordre('Il viaggio della rondine: comincia dall’autunno. Scrivi 1, 2, 3.', via.slice(0, 3), { min: 170, max: 230 })];
      return [c.q('Ascolta e scegli il motivo. Segna con una X.', [['Perché la rondine parte in autunno?', 'In inverno trova pochi insetti.', ['Le piace volare con l’aereo.', 'Vuole dormire tutto l’inverno.']], ['Perché il passero può restare?', 'Trova semi e briciole anche in inverno.', ['Non sa volare.', 'Dorme fino a primavera.']], ['Perché la rondine torna in primavera?', 'Da noi ci sono di nuovo tanti insetti.', ['In Africa finisce la scuola.', 'Da noi comincia a fare freddo.']]], 2, { stack: true }), c.ordre('Il viaggio della rondine: comincia dall’autunno. Scrivi 1, 2, 3, 4.', via, { cols: 4, min: 160, max: 210 }), c.dessine(c.un(['Disegna la rondine sopra il mare.', 'Disegna le rondini pronte a partire, sul filo.', 'Disegna la rondine che torna al suo nido.', 'Disegna il passero che resta, in inverno.', 'Disegna la rondine e gli insetti che mangia.']), '', { min: 100, max: 190 })];
    } });

  return P;
};

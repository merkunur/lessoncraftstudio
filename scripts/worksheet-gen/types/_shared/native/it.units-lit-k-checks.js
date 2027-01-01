/**
 * it.units-lit-k-checks.js (it-units-lit-k1, 2026-12-31): the cards of the observations in the 13 units of the 5-year-olds, i discorsi e le parole, and of the three observations of the year. The insegnante reads every
 * question; the child circles a picture and never reads a word. The first picture of a card is the right one, the engine sets the places. {N} = the names of the pictures in the order in which they stand on the page.
 * The part the insegnante watches: WRITE below and drafts/rubrics.build.js.
 */
'use strict';
const engine = require('./_unit-checks-engine.js'), F = require('./_it-units-lit-k-checks-figs.js');
const nm = (w) => w.replace(/=.*/, '').replace(/_/g, ' '), src = (w) => (w.includes('=') ? w.slice(w.indexOf('=') + 1) : w);
const o = (w) => ({ h: () => F.pic(src(w)), c: nm(w) });
/** question, 'right wrong wrong' */
const V = (q, ws, fig) => ({ q, fig, o: ws.split(' ').map(o) });
/** the same signs in the same order on every card */
const SG = (all) => (q, right, fig) => ({ q, fig, fast: 1, right, o: all.map(([c, h]) => ({ h, c })) });
const voce = SG([['sussurro', () => F.pic('d:stem-chuchoter')], ['voce normale', () => F.pic('d:stem-parler')], ['voce forte', () => F.pic('d:tegn-ute')]]);
const eq = SG([['uguali', () => F.pic('d:gelijk-zelfde')], ['diverse', () => F.pic('d:gelijk-anders')]]), UD = (a, b) => eq(`«${a} – ${b}.» Uguali o diverse?`, a === b ? 'uguali' : 'diverse');
const batti = SG([2, 3, 4].map((n) => [n + ' battiti', () => F.dots(n)])), B = (w, n, p) => batti(`Batti le mani: «${w}». Quanti battiti?`, n + ' battiti', p ? () => F.lead(p) : undefined);
const libro = SG([['storia', () => F.pic('d:werk-sagobok')], ['spiega', () => F.pic('d:blad-documentaire')]]);
const rima = (w, ws) => V(`Quale parola fa rima con «${nm(w)}»: {N}?`, ws, () => F.lead(src(w)));
const intruso = (ws) => V('Due parole fanno rima, una no. Quale non fa rima: {N}?', ws);
const riga = (q, r, ...x) => ({ q, o: [r, ...x].map(([k, c]) => ({ h: () => F.line(k), c })) });
const R = { giu: ['giu', 'la riga in piedi'], piana: ['piana', 'la riga sdraiata'], obliqua: ['obliqua', 'la riga in salita'], denti: ['denti', 'la riga a zigzag'], onda: ['onda', 'l’onda'], occhielli: ['occhielli', 'gli occhielli'], spirale: ['spirale', 'la spirale'], croce: ['croce', 'la croce'], cerchio: ['cerchio', 'il cerchio'], quadrato: ['quadrato', 'il quadrato'], triangolo: ['triangolo', 'il triangolo'] };
const lettera = (n, r, ...x) => ({ q: 'Guarda il cartellino. Con quale lettera comincia?', fig: () => F.tag(n), words: 1, o: [r, ...x].map((c) => ({ t: c, c })), who: n });
const PG = { rosso: 'Cappuccetto_Rosso=d:it-cappuccetto', cenerentola: 'Cenerentola=d:it-cenerentola', biancaneve: 'Biancaneve=d:it-biancaneve', stivali: 'il_Gatto_con_gli_stivali=d:it-gattostivali', porcellini: 'i_tre_porcellini=d:it-porcellini', pinocchio: 'Pinocchio=sachunterricht/pinocchio', caccia: 'il_cacciatore=d:it-cacciatore', lupo: 'il_lupo=lupo', fata: 'la_fata=fata', strega: 'la_strega=strega', re: 'il_re=re', nonna: 'la_nonna=nonna', mamma: 'la_mamma=mamma' };
const chi = (q, ws) => V(q, ws.split(' ').map((k) => PG[k]).join(' '));
const SGN = (q, ws) => V(q, ws.split(' ').map((k) => `${k}=d:segno-${k}`).join(' '));
const passo = (q, a, i) => ({ q, o: [i, ...[1, 2, 3].filter((x) => x !== i)].map((x) => ({ h: () => F.pic(`d:passo-${a}${x}`, 62), c: ['prima', 'durante', 'dopo'][x - 1] })) });
const va = (ws, a) => V('Quale va insieme a queste tre: {N}?', a, () => F.row(ws.split(' ')));
/** the robot says the first sound and then the rest of the word, as in the lesson: 'nnn… ido' */
const senti = (w, a) => V(`Il robot dice: «${w}». Che cosa vuole dire?`, a), ROBOT = 'Unisci i due pezzi del robot. Cerchia la figura.';
const inizio = (w, a) => V(`Senti come comincia «${w}». Quale comincia allo stesso modo: {N}?`, a, () => F.lead(w));
const lunga = (a) => V('Quale parola è la più lunga: {N}?', a), corta = (a) => V('Quale parola è la più corta: {N}?', a);
const FIG = 'Cerchia la figura.';

const units = {
  'itk-ita-accoglienza': {
    'K-930': ['Che voce serve? Cerchia il segno.', ...[['La sezione dei piccoli dorme e noi passiamo lì davanti.', 'sussurro'], ['Nour disegna accanto a me e io le chiedo il pennarello rosso.', 'voce normale'], ['Il vento porta via il cappello di Leo, che è lontano. Lo avviso.', 'voce forte'],
      ['Emma è dall’altra parte del cortile e dobbiamo rientrare. La chiamo.', 'voce forte'], ['A teatro lo spettacolo è cominciato e dico una cosa al mio vicino.', 'sussurro'], ['Racconto a chi è seduto con me che cosa ho costruito.', 'voce normale']].map(([s, r]) => voce(s + ' Sussurro, voce normale o voce forte?', r))],
    'K-932': ['Un bambino chiede aiuto. Di che cosa parla? Cerchia la figura.', V('«Piove e non riesco ad aprirlo!» Che cosa?', 'ombrello cuscino trenino'), V('«La punta si è rotta e non scrive più!» Che cosa?', 'matita guanto palla'), V('«Ho rovesciato l’acqua e il tavolo è tutto bagnato!» Che cosa gli diamo?', 'spugna libro mela'),
      V('«Ho freddo alle mani e il pollice non trova il suo posto!» Che cosa?', 'guanti occhiali sedia'), V('«È sullo scaffale più alto e lo vorrei sfogliare!» Che cosa?', 'libro scarpa tamburo'), V('«Non si chiude e le matite cadono fuori!» Che cosa?', 'astuccio cappello torta')] },
  'itk-ita-orecchie': {
    'K-903': ['Ascolta il rumore. ' + FIG, V('«Bzzz, bzzz!» Vola da un fiore all’altro.', 'ape pesce lumaca'), V('«Ciuf ciuf, tuuu!» Viaggia sui binari.', 'treno barca bicicletta'), V('«Din don, din don!» Suona in alto, sul campanile.', 'campana tazza sedia'),
      V('«Pio, pio!» È appena uscito dall’uovo.', 'pulcino coniglio cavallo'), V('«Brum, bruuum!» Ha due ruote e il motore.', 'moto aereo nave'), V('«Uhuu, uhuu!» Canta di notte nel bosco.', 'gufo gallina rana')],
    'K-914': ['Ascolta due parole. Cerchia il segno giusto.', UD('fune', 'fune'), UD('torta', 'porta'), UD('mare', 'male'), UD('mulino', 'mulino'), UD('dente', 'gente'), UD('sera', 'sera'), UD('candela', 'candela'), UD('riso', 'viso')] },
  'itk-ita-filastrocche': {
    'K-352': ['Ascolta la fine delle parole. ' + FIG, rima('chiave', 'nave telefono gonna'), rima('scarpa', 'sciarpa calzino luna'), rima('mano', 'divano guanto pera'), rima('fiore', 'trattore foglia pesce'), rima('palla', 'farfalla dado libro'), rima('banana', 'campana chiodo vestito')],
    'K-538': ['Ascolta tre parole. Cerchia quella che non fa rima.', intruso('pera martello cappello'), intruso('uva limone pallone'), intruso('topo rana lana'), intruso('tazza pane cane'), intruso('balena delfino cuscino'), intruso('cucchiaio forchetta bicicletta')] },
  'itk-ita-storie': {
    'K-940': ['Ascolta la storia. Che cosa succederà? ' + FIG, V('Mia prende l’ombrello e mette gli stivali. Dove salterà?', 'pozzanghera letto casa'), V('Il nonno pianta un seme e lo annaffia ogni giorno. Che cosa spunterà?', 'fiore uova foca'), V('È tutto bianco, in giardino. I bambini fanno due palle, una grande e una piccola. Che cosa sarà?', 'pupazzo_di_neve barchetta aquilone'),
      V('La gallina cova da tanti giorni. Chi uscirà?', 'pulcino gattino maialino'), V('Nour mette le candeline e spegne la luce. Che cosa porterà a tavola?', 'torta scopa tappeto'), V('Il papà gonfia, gonfia, gonfia… Che cosa scoppierà?', 'palloncino bottiglia cuscino')],
    'K-942': ['C’è un problema. Che cosa serve? ' + FIG, V('Il gattino è salito sul tetto e non sa scendere. Che cosa serve?', 'scala cuscino secchio'), V('È notte e la lepre non vede il sentiero. Che cosa serve?', 'torcia piatto palla'), V('Il riccio deve passare il fiume e non vuole bagnarsi. Che cosa serve?', 'ponte forno letto'),
      V('La porta del castello è chiusa e la fata vuole entrare. Che cosa serve?', 'chiave mela tamburo'), V('Il pupazzo di neve ha il collo tutto gelato. Che cosa serve?', 'sciarpa forchetta trottola'), V('Il mantello del re si è scucito prima della festa. Che cosa serve?', 'ago limone pettine')] },
  'itk-ita-sillabe': {
    'K-541': ['Batti la parola. Cerchia i puntini.', B('fragola', 3, 'fragola'), B('nido', 2, 'nido'), B('mongolfiera', 4, 'mongolfiera'), B('ombrello', 3, 'ombrello'), B('caramella', 4, 'caramella'), B('pesce', 2, 'pesce')],
    'K-904': ['Batti le tre parole. ' + FIG, lunga('formica treno orso'), corta('gru lumaca coccinella'), lunga('pulcino casa nave'), lunga('farfalla ponte lupo'), corta('tram formica margherita'), lunga('lucertola balena leone')] },
  'itk-ita-pregrafismo': {
    'K-244': ['Guarda le righe. Cerchia quella giusta.', riga('Quale riga scende diritta come la pioggia?', R.giu, R.piana, R.obliqua), riga('Quale riga fa le onde come il mare?', R.onda, R.denti, R.piana), riga('Quale riga si arrotola come il guscio della lumaca?', R.spirale, R.onda, R.denti),
      riga('Quale riga sta sdraiata come una strada in pianura?', R.piana, R.giu, R.obliqua), riga('Quale riga ha i denti come una sega?', R.denti, R.onda, R.piana), riga('Quale riga fa gli anelli come un nastro?', R.occhielli, R.denti, R.onda)],
    'K-386': ['Guarda le figure. Cerchia quella giusta.', riga('Quale figura non ha punte?', R.cerchio, R.quadrato, R.triangolo), riga('Quale figura ha tre punte?', R.triangolo, R.quadrato, R.cerchio), riga('In quale figura due righe si incontrano in mezzo?', R.croce, R.triangolo, R.cerchio),
      riga('Quale figura ha quattro punte?', R.quadrato, R.triangolo, R.cerchio), riga('Quale figura è rotonda come una ruota?', R.cerchio, R.triangolo, R.quadrato), riga('Quale figura è il segno «più»?', R.croce, R.quadrato, R.triangolo)] },
  'itk-ita-nome': {
    'K-736': ['Batti il nome. Cerchia i puntini.', B('Tommaso', 3), B('Margherita', 4), B('Marco', 2), B('Giacomo', 3), B('Caterina', 4), B('Nadir', 2)],
    'K-169': ['Guarda il cartellino. Cerchia la prima lettera.', lettera('TEO', 'T', 'O', 'L'), lettera('NOUR', 'N', 'R', 'M'), lettera('FILIPPO', 'F', 'P', 'E'), lettera('RITA', 'R', 'A', 'P'), lettera('MEI', 'M', 'I', 'N'), lettera('ELENA', 'E', 'A', 'F')] },
  'itk-ita-parole': {
    'K-235': ['Guarda le tre figure. Quale va con loro? Cerchiala.', va('sciarpa cappello guanti', 'maglione cucchiaio lumaca'), va('autobus moto treno', 'bicicletta tavolo orso'), va('chitarra tamburo flauto', 'violino martello torta'), va('carota cipolla patata', 'broccolo pallone matita'), va('letto sedia tavolo', 'armadio foglia nave'), va('puzzle trottola orsacchiotto', 'bambola pentola lupo')],
    'K-909': ['Due figure hanno lo stesso nome. Ascolta tutta la frase. ' + FIG, V('Collo. È di vetro e in cima c’è il tappo. Quale figura?', 'il_collo_della_bottiglia=d:it-colloBottiglia il_collo_della_giraffa=d:it-colloGiraffa sole'), V('Pianta. Ha le foglie e sta vicino alla finestra. Quale figura?', 'la_pianta_nel_vaso=d:it-pianta la_pianta_del_piede=d:it-piantapiede treno'),
      V('Gru. Al cantiere solleva i tubi di ferro. Quale figura?', 'la_gru_del_cantiere=gru la_gru_che_vola=sachunterricht/kranich dado'), V('Lingua. Sta sotto i lacci e ogni tanto scivola giù. Quale figura?', 'la_lingua_della_scarpa=d:it-linguaScarpa la_lingua_in_bocca=lingua pesce'), V('Spina. Va nella presa, e la radio suona. Quale figura?', 'la_spina_della_lampada=d:it-spinapresa la_spina_della_rosa=d:it-spinarosa gelato'),
      V('Vite. Se si allenta, la sedia balla. Quale figura?', 'la_vite_di_metallo=sachunterricht/vite-metallo la_vite_con_l’uva=sachunterricht/vite-pianta gatto')] },
  'itk-ita-teatro': {
    'K-944': ['Siamo nella fiaba di Cappuccetto Rosso. Chi parla? ' + FIG, chi('«La mamma ha detto di andare diritta, ma qui ci sono tanti fiori!» Chi parla?', 'rosso lupo nonna'), chi('«Che voce strana ho sentito… Sarà davvero la mia nipotina?» Chi parla?', 'nonna caccia rosso'), chi('«Conosco una strada più corta e lei non lo sa.» Chi parla?', 'lupo nonna mamma'),
      chi('«Torna prima che faccia buio, bambina mia!» Chi parla?', 'mamma lupo rosso'), chi('«Nonna, perché hai le mani così pelose?» Chi parla?', 'rosso caccia mamma'), chi('«Passavo di qui e qualcuno russava troppo forte.» Chi parla?', 'caccia nonna rosso')],
    'K-121': ['Ascolta l’indovinello. Chi è? ' + FIG, chi('Sono di legno e il mio papà si chiama Geppetto. Chi sono?', 'pinocchio re stivali'), chi('Le mie sorellastre mi fanno lavorare tutto il giorno. Chi sono?', 'cenerentola strega porcellini'), chi('Soffio e soffio, ma la casa di mattoni non cade. Chi sono?', 'lupo fata re'),
      chi('Lo specchio dice che la più bella sono io, e la regina si arrabbia. Chi sono?', 'biancaneve lupo porcellini'), chi('Il mio padrone è povero, ma io sono furbo e lo aiuto. Chi sono?', 'stivali fata pinocchio'), chi('Mi chiamano così per la mantellina che porto. Chi sono?', 'rosso re strega')] },
  'itk-ita-suoni': {
    'K-228': ['Ascolta il primo suono. ' + FIG, inizio('foglia', 'fungo albero pera'), inizio('luna', 'limone stella cane'), inizio('mano', 'mucca dito treno'), inizio('sole', 'sedia nuvola pane'), inizio('rosa', 'riccio margherita dado'), inizio('naso', 'nave bocca topo')],
    'K-908': [ROBOT, senti('nnn… ido', 'nido nave dado'), senti('rrr… ete', 'rete rana tenda'), senti('fff… oca', 'foca fungo oca'), senti('d… ito', 'dito dado topo'), senti('sss… ale', 'sale sole pala'), senti('vvv… aso', 'vaso volpe naso')] },
  'itk-ita-libri': {
    'K-905': ['Ascolta. Quale cartello serve? Cerchialo.', SGN('Sono finiti i cerotti. Dove andiamo a comprarli?', 'farmacia posta scuola'), SGN('Vorremmo una focaccia ancora calda. Dove andiamo?', 'pane stop bagno'), SGN('Il film è finito e tutti si alzano. Quale cartello seguiamo?', 'uscita mercato farmacia'),
      SGN('Vogliamo mandare una cartolina alla zia. Dove andiamo?', 'posta bagno pane'), SGN('Prima di mangiare ci laviamo le mani. Dove andiamo?', 'bagno bus uscita'), SGN('Siamo stanchi e aspettiamo chi ci porta a casa. Dove ci fermiamo?', 'bus mercato farmacia')],
    'K-744': ['Da quale libro viene la frase? Cerchia il libro.', ...[['La tartaruga comprò un monopattino per arrivare prima.', 'storia'], ['La tartaruga di mare depone le uova nella sabbia.', 'spiega'], ['Il castoro costruisce dighe con i rami.', 'spiega'], ['Il castoro aprì una pizzeria sul fiume.', 'storia'], ['Il gufo si mise gli occhiali e raccontò una barzelletta.', 'storia'], ['Il gufo vede bene anche quando c’è poca luce.', 'spiega']].map(([s, r]) => libro(`«${s}» Racconta una storia o spiega?`, r))] },
  'itk-ita-racconto': {
    'K-118': ['Tre figure, la stessa azione. Ascolta e cerchia quella giusta.', passo('«Ha già tagliato il foglio.» Quale figura?', 'taglio', 3), passo('«Sta versando l’acqua.» Quale figura?', 'verso', 2), passo('«Sta per mangiare la mela.» Quale figura?', 'mangio', 1), passo('«Sta disegnando un sole.» Quale figura?', 'disegno', 2), passo('«Sta per gonfiare il palloncino.» Quale figura?', 'gonfio', 1), passo('«Ha già costruito la torre.» Quale figura?', 'costruisco', 3)],
    'K-927': ['Ascolta il racconto. Rispondi alla domanda e cerchia la figura.', V('Nel bosco Pietro ha visto uno scoiattolo. Dov’era?', 'bosco spiaggia scuola'), V('In cortile Amina ha perso un guanto. Che cosa ha perso?', 'guanto chiave cappello'), V('Dario ha fatto i biscotti con il nonno. Con chi era?', 'nonno maestra pompiere'),
      V('In piazza Lucia ha ascoltato la banda. Dov’era?', 'piazza fiume castello'), V('In autobus Leo ha perso l’ombrello. Che cosa ha perso?', 'ombrello palla libro'), V('Ada ha piantato i semi con la maestra. Con chi era?', 'maestra postino nonna')] },
  'itk-ita-lingue': {
    'K-906': ['Una parola in tante lingue. ' + FIG, V('«Star» in inglese, «stea» in romeno, «estrella» in spagnolo. Che cosa sarà?', 'stella tavolo lumaca'), V('«Train» in inglese, «tren» in spagnolo, «tren» in turco. Che cosa sarà?', 'treno candela bottone'), V('«Barcă» in romeno, «barque» in francese, «barco» in spagnolo. Che cosa sarà?', 'barca pettine fungo'),
      V('«Carrot» in inglese, «carotte» in francese, «karotë» in albanese. Che cosa sarà?', 'carota pinguino sedia'), V('«Lup» in romeno, «loup» in francese, «lobo» in spagnolo. Che cosa sarà?', 'lupo scarpa forno'), V('«Bottle» in inglese, «bouteille» in francese, «botella» in spagnolo. Che cosa sarà?', 'bottiglia ape divano')],
    'K-880': ['Ascolta il biglietto. A chi lo diamo? ' + FIG, V('«Grazie perché ci curi quando ci facciamo male.» A chi va?', 'dottore cuoco postino'), V('«Grazie perché ci porti lettere e pacchi.» A chi va?', 'postino bibliotecaria pompiere'), V('«Grazie perché ci aiuti a scegliere i libri da portare a casa.» A chi va?', 'bibliotecaria dottore cuoco'), V('«Grazie per la minestra calda e per la pasta al forno.» A chi va?', 'cuoco postino bibliotecaria'), V('«Grazie perché corri a spegnere il fuoco.» A chi va?', 'pompiere dottore cuoco'), V('«Grazie perché ogni mattina ci accogli in sezione.» A chi va?', 'maestra postino pompiere')] },
};
const year = {
  'year-k-literacy-beginning': {
    'K-903': [V('«Sssss, sssss!» Striscia nell’erba.', 'serpente orso anatra'), V('«Drin, drin!» Rispondiamo: «Pronto?» Che cos’è?', 'telefono piatto matita'), V('«Ihiii, ihiii!» Galoppa nel prato.', 'cavallo riccio pesce'), V('«Zzin, zzan!» Taglia un ramo.', 'sega cuscino mela')],
    'K-914': [UD('lago', 'mago'), UD('riso', 'riso'), UD('vela', 'vela'), UD('moto', 'voto')],
    'K-235': [va('cane mucca pecora', 'cavallo libro torta'), va('piatto bicchiere forchetta', 'cucchiaio luna scarpa'), va('mela arancia fragola', 'pera palla letto'), va('gonna maglietta calzini', 'pantaloni pesce chiave')],
    'K-932': ['Un bambino chiede aiuto. Di che cosa parla? Cerchia la figura.', V('«La lanciavamo ed è finita sul tetto!» Che cosa?', 'palla libro uva'), V('«La minestra è pronta e non so con che cosa mangiarla!» Che cosa gli diamo?', 'cucchiaio luna scarpa'), V('«Il laccio si è sciolto e rischio di cadere!» Che cosa?', 'scarpa cappello mela'), V('«Sono stanco e vorrei appoggiare la testa su una cosa morbida!» Che cosa gli diamo?', 'cuscino martello pera')] },
  'year-k-literacy-middle': {
    'K-352': [rima('bottiglia', 'conchiglia gelato cane'), rima('coltello', 'martello forchetta luna'), rima('uccello', 'anello nido tazza'), rima('mulino', 'pulcino fiume scarpa')],
    'K-538': [intruso('fiore gatto piatto'), intruso('drago caramella padella'), intruso('pesce bottone leone'), intruso('luna castello ombrello')],
    'K-904': [lunga('candela nave orso'), corta('cane coccinella formica'), corta('sole gallina tartaruga'), lunga('margherita albero casa')],
    'K-541': [B('gufo', 2, 'gufo'), B('semaforo', 4, 'semaforo'), B('mappamondo', 4, 'mappamondo'), B('pera', 2, 'pera')],
    'K-940': [V('Il nonno mette la pappa nella ciotola e chiama: «Micio, micio!» Chi arriverà?', 'gatto mucca riccio'), V('La volpe sente un rumore e corre a nascondersi. Dove andrà?', 'tana scuola barca'), V('Soffia il vento. Chen prende il filo e corre sul prato. Che cosa volerà?', 'aquilone libro sedia'), V('È sera, Omar sbadiglia e mette il pigiama. Dove andrà?', 'letto spiaggia farmacia')],
    'K-942': ['C’è un problema. Che cosa serve? ' + FIG, V('Il pirata vuole arrivare all’isola. Che cosa serve?', 'barca bicicletta forno'), V('La fata vuole leggere, ma la stanza è buia. Che cosa serve?', 'candela torta scarpa'), V('La bambola è tutta sporca di fango. Che cosa serve?', 'spugna chiave pera'), V('Il chiodo non entra nel muro. Che cosa serve?', 'martello cuscino banana')] },
  'year-k-literacy-end': {
    'K-904': [lunga('pomodoro nave luna'), corta('re balena telefono'), corta('pane farfalla bicicletta'), lunga('fragola treno casa')],
    'K-909': [V('Penna. Con questa firmo il biglietto. Quale figura?', 'la_penna_per_scrivere=penna la_penna_di_un_uccello=easter/feather mela'), V('Riccio. Si apre e fa cadere tre castagne. Quale figura?', 'il_riccio_della_castagna=sachunterricht/castagna-riccio il_riccio_che_cammina=riccio pera'), V('Gru. Fa il nido vicino alla palude. Quale figura?', 'la_gru_che_vola=sachunterricht/kranich la_gru_del_cantiere=gru biscotto'), V('Vite. In autunno ci sono i grappoli. Quale figura?', 'la_vite_con_l’uva=sachunterricht/vite-pianta la_vite_di_metallo=sachunterricht/vite-metallo tamburo')],
    'K-228': [inizio('vaso', 'volpe fiore mela'), inizio('lupo', 'lana riccio dado'), inizio('fata', 'farfalla strega topo'), inizio('moto', 'mela autobus sole')],
    'K-908': [ROBOT, senti('fff… ata', 'fata foca patata'), senti('nnn… ave', 'nave neve chiave'), senti('rrr… ana', 'rana rosa lana'), senti('mmm… ela', 'mela mano candela')],
    'K-905': [SGN('Vogliamo comprare le pesche alla bancarella. Dove andiamo?', 'mercato posta bagno'), SGN('Le auto arrivano all’incrocio. Quale cartello le ferma?', 'stop bar pane'), SGN('Il papà vuole un cappuccino. Dove andiamo?', 'bar farmacia stop'), SGN('Suona la campanella e i bambini entrano. Dove siamo?', 'scuola bus uscita')],
    'K-118': [passo('«Sta gonfiando il palloncino.» Quale figura?', 'gonfio', 2), passo('«Ha già soffiato sulla candelina.» Quale figura?', 'soffio', 3), passo('«Ha già mangiato la mela.» Quale figura?', 'mangio', 3), passo('«Sta per versare l’acqua.» Quale figura?', 'verso', 1)] },
};
/** the last part of every observation: what the child does while the insegnante watches (form A, form B) */
const write = {
  'K-922': [['burattino', 'Il burattino è arrivato oggi. Salutalo e raccontagli qualcosa di te.'], ['ospite', 'L’orsacchiotto cerca un amico. Salutalo e raccontagli che cosa ti piace.']],
  'K-933': [['tavolo', 'Ascolta e fai quello che ti chiedo con le cose del tavolo.'], ['tappeto', 'Ascolta e fai quello che ti chiedo con le cose del tappeto.']],
  'K-910': [['conosciuta', 'Diciamo insieme una filastrocca che conosci e battiamo le mani.'], ['nuova', 'Diciamo insieme la filastrocca di questa settimana e battiamo le mani.']],
  'K-941': [['porcellini', 'Racconta I tre porcellini. Le figure ti aiutano.'], ['scelta', 'Scegli una storia che abbiamo letto e raccontala. Il libro ti aiuta.']],
  'K-912': [['merenda', 'Giochiamo con i nomi della merenda: li dividiamo e li ricomponiamo.'], ['sezione', 'Giochiamo con i nomi delle cose della sezione: li dividiamo e li ricomponiamo.']],
  'K-423': [['mare', 'Disegna il mare e le montagne sul foglio grande.'], ['temporale', 'Disegna la pioggia e le nuvole sul foglio grande.']],
  'K-523': [['cartellino', 'Scrivi il tuo nome per l’armadietto, come lo sai fare tu.'], ['firma', 'Firma il tuo disegno, come lo sai fare tu.']],
  'K-928': [['scatola', 'Tocca una cosa nella scatola e descrivila: io indovino.'], ['sacchetto', 'Guarda nel sacchetto e descrivi una cosa: io indovino.']],
  'K-113': [['lupo', 'Prendi un burattino e fai parlare il lupo.'], ['nonna', 'Prendi un burattino e fai parlare la nonna.']],
  'K-916': [['gettoni', 'Dico una parola. Metti un gettone per ogni suono.'], ['passi', 'Dico una parola. Fai un passo per ogni suono.']],
  'K-951': [['preferito', 'Prendi il libro che ti piace di più e raccontami perché.'], ['nuovo', 'Prendi un libro che non conosci e dimmi di che cosa parla, secondo te.']],
  'K-907': [['gioco', 'Racconta un gioco che hai fatto a scuola: io scrivo quello che dici.'], ['uscita', 'Racconta una cosa che abbiamo fatto tutti insieme: io scrivo quello che dici.']],
  'K-881': [['quaderno', 'Scegli un tuo lavoro di quest’anno e mostramelo.'], ['parete', 'Scegli un lavoro appeso in sezione e raccontami come l’avete fatto.']],
};
const out = engine({ loc: 'it', name: 'units-lit-k', units, year, write });
// the names are said in the order in which the pictures stand on the page
for (const s of Object.values(out.SETS)) for (const x of Object.values(s)) for (const it of x.A.concat(x.B)) if (it.q.includes('{N}')) { const n = it.o.map((y) => y.c); it.q = it.q.replace('{N}', n.slice(0, -1).join(', ') + ' o ' + n[n.length - 1]); }
module.exports = out;

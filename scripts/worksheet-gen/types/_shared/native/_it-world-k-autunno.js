/**
 * _it-world-k-autunno.js: Italian pages of the unit «Autunno: foglie, frutti e semi» (itk-sci-autunno), 5 anni. One entry: p(type, mode,
 * title, [the instruction on level 1, 2, 3], the full skill sentence, the short one, the page). Words: _it-world-k-parole.js, blocks:
 * _it-world-k-kit.js and -parti.js, facts: stage-p/it/world-k/SOURCES.md.
 */
'use strict';
const K = require('./_it-world-k-kit.js'), Z = require('./_it-world-k-parti.js');
const { kies, tabel, oordeel, klopt, orde, alle, lijn, teken, add } = K, { LIST, p } = Z.libro();

/* ---------------------------------------------------------------- K-745 */
const FOGLIE = ['fPlatano', 'fQuercia', 'fTiglio', 'fCastagno', 'fAcero', 'fBetulla', 'fFaggio'], FRUTTI = ['ghianda', 'castagna', 'bacche', 'samara', 'nocciole', 'noci', 'faggiole'];
const via = (r, x) => ({ say: 'Quale figura non va con le altre?', r, x });
p('K-745', 'trovati', 'Raccolta d’autunno: foglie, semi e frutti',
  ['Guarda che cosa abbiamo trovato. Cerchia le foglie.', 'È una foglia? È un seme o un frutto? Colora il cerchio giusto.', 'Guarda ogni riga. Che cosa non va con le altre? Cerchialo. In basso disegna che cosa hai trovato tu.'],
  'Il bambino osserva da vicino foglie, semi e frutti trovati in autunno, li mette insieme quando si somigliano e spiega perché.', 'Osservo e ordino foglie, semi e frutti dell’autunno.',
  {
    letop: 'Si raccoglie solo da terra. Bacche, ghiande e castagne del parco non si mangiano: le castagne d’India somigliano a quelle buone, ma fanno male. Dopo la passeggiata ci si lava le mani.',
    lv: [
      { zo: 'Prima uscite nel parco o in cortile e stendete un lenzuolo con le cose trovate. Il bambino tocca, guarda e racconta. Poi cerca nella scheda tutte le foglie: sono quattro.',
        b: [alle({ need: 4, n: 9, cols: 3, h: 690, picMax: 150, ja: FOGLIE, nee: ['ghianda', 'castagna', 'pigna', 'bacche', 'piuma', 'sasso', 'bastone', 'guscio', 'noci', 'nocciole'] })],
        praat: 'Come fai a capire che è una foglia? Da quale albero è caduta?' },
      { zo: 'Preparate due cestini veri, uno per le foglie e uno per i semi e i frutti. Leggete da quale albero viene. Il bambino guarda la figura, dice in quale cestino va e colora il cerchio sotto la foglia o sotto la ghianda.',
        b: [tabel({ n: 6, h: 690, colPx: 84, kop: [['foglia', 'foglia', 'o:feuilles'], ['seme', 'seme o frutto', 'o:graines-arbre']], bak: [[['fPlatano', 'dal platano'], ['fQuercia', 'dalla quercia'], ['fTiglio', 'dal tiglio'], ['fCastagno', 'dal castagno'], ['fAcero', 'dall’acero'], ['fBetulla', 'dalla betulla'], ['fFaggio', 'dal faggio'], ['aghi', 'dal pino']].map(([t, a]) => ({ t, say: `Viene ${a}.` })), [['ghianda', 'dalla quercia'], ['castagna', 'dal castagno'], ['samara', 'dall’acero'], ['nocciole', 'dal nocciolo'], ['noci', 'dal noce'], ['faggiole', 'dal faggio'], ['bacche', 'da una siepe']].map(([t, a]) => ({ t, say: `Viene ${a}.` }))] })],
        weten: 'Anche gli aghi di pino sono foglie, lunghe e sottili. La pigna non è nella scheda: non è né una foglia né un frutto, ma tiene al riparo i semi del pino.', praat: 'Che cosa può nascere da una ghianda?' },
      { zo: 'In ogni riga due figure vanno insieme e una no. Chiedete sempre «Perché?»: conta la spiegazione. Nell’ultimo riquadro il bambino disegna una cosa trovata da lui.',
        b: [kies({ n: 3, h: 440, picMax: 130, bank: [via('piuma', ['ghianda', 'castagna', 'noci']), via('sasso', ['fPlatano', 'fQuercia', 'fAcero']), via('ghianda', ['fTiglio', 'fBetulla', 'fFaggio']), via('fCastagno', ['bacche', 'nocciole', 'samara']), via('guscio', ['faggiole', 'ghianda', 'nocciole']), via('bacche', ['fPlatano', 'fTiglio', 'fCastagno']), via('fAcero', ['castagna', 'noci', 'ghianda']), via('bastone', ['fQuercia', 'fBetulla', 'fFaggio'])] }), teken({ h: 230 })],
        key: 'Le altre due sono tutte e due foglie, oppure tutte e due semi o frutti.', praat: 'Dove hai trovato la tua cosa? Com’è da toccare?' },
    ],
  });

/* ---------------------------------------------------------------- K-962 */
const MESI = ['ott', 'gen', 'apr', 'giu'], IN = { ott: 'in ottobre', gen: 'in gennaio', apr: 'in aprile', giu: 'in giugno' }, ALB = { tiglio: 'il tiglio', acero: 'l’acero', quercia: 'la quercia', ciliegio: 'il ciliegio', platano: 'il platano' };
add(Object.fromEntries(Object.entries(ALB).flatMap(([t, w]) => MESI.map((m) => [`${t}-${m}`, [`${w} ${IN[m]}`, `i:albron#${t}.${m}`]])))); /* one neutral ground for all: the colour of the ground never tells the month */
const DICE = { ott: 'È ottobre. Metto la giacca e raccolgo le castagne.', gen: 'È gennaio. Fa freddo: metto il cappotto, il berretto e la sciarpa.', apr: 'È aprile. Ci sono i primi fiori e le rondini sono tornate.', giu: 'È giugno. Fa caldo, esco in maglietta.' }, ALTRI = { ott: ['gen', 'apr'], gen: ['ott', 'giu'], apr: ['gen', 'ott'], giu: ['gen', 'ott'] };
const mese = (m, t, v) => ({ say: DICE[m], lead: `i:mese#${m}${v}`, g: m, r: `${t}-${m}`, x: ALTRI[m].map((q) => `${t}-${q}`) });
const quadro = (t, a, b, v, ok, say, key) => ({ p: `i:quadro#${t}.${a}.${b}${v}`, ok, say, key });
p('K-962', 'albero', 'L’albero nelle stagioni: come cambia il nostro albero',
  ['Guarda i vestiti. Che mese è? Cerchia l’albero di quel mese.', 'L’anno di scuola comincia in autunno. Metti in ordine l’albero: scrivi 1, 2, 3 e 4.', 'L’albero e i vestiti vanno bene insieme? Cerchia il pollice. In basso disegna il nostro albero oggi.'],
  'Il bambino torna a trovare lo stesso albero in ottobre, gennaio, aprile e giugno e scopre che cosa cambia: foglie gialle, rami nudi, foglie nuove, chioma verde.', 'Guardo lo stesso albero in quattro stagioni e dico che cosa cambia.',
  {
    zonder: ['foglia', 'fiore', 'sole', 'nuvola'],
    lv: [
      { zo: 'Scegliete insieme un albero vicino alla scuola che perde le foglie. Visitatelo quattro volte e fate una foto sempre dallo stesso posto. Nella scheda il bambino guarda i vestiti, dice che mese è e cerchia l’albero.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 176, free: true, namen: false, bank: [mese('ott', 'tiglio', 1), mese('gen', 'tiglio', 2), mese('apr', 'tiglio', 4), mese('giu', 'tiglio', 3), mese('ott', 'acero', 5), mese('gen', 'acero', 0), mese('apr', 'acero', 7), mese('giu', 'acero', 6), mese('gen', 'platano', 4), mese('giu', 'platano', 2)] })],
        praat: 'Com’era il nostro albero l’ultima volta? Che cosa è cambiato?' },
      { zo: 'Il primo numero va all’albero d’autunno, quando le foglie diventano gialle o rosse. Poi vengono i rami nudi, le foglie piccole e nuove, la chioma verde e folta. Il bambino scrive i numeri con i punti o con le cifre.',
        b: [orde({ cols: 2, h: 690, rijen: Object.keys(ALB).map((t) => MESI.map((m) => ({ w: IN[m], p: `i:albero#${t}.${m}` }))) })],
        praat: 'Che cosa succede dopo giugno? E dopo l’estate?' },
      { zo: 'Guardate insieme l’albero e i vestiti. Se tutti e due sono della stessa stagione, il pollice è in su. Se non vanno insieme, il pollice è in giù e il bambino dice che cosa cambierebbe. In basso disegna l’albero della scuola com’è oggi.',
        b: [oordeel({ n: 4, cols: 2, h: 440, bank: [quadro('tiglio', 'ott', 'ott', 1, true, 'Le foglie sono gialle e il bambino ha la giacca.'), quadro('acero', 'ott', 'ott', 6, true, 'Le foglie sono rosse e la bambina ha la giacca.'), quadro('platano', 'gen', 'gen', 5, true, 'I rami sono nudi e il bambino ha il cappotto e la sciarpa.'), quadro('quercia', 'giu', 'giu', 3, true, 'L’albero è tutto verde e la bambina mangia il gelato in maglietta.'), quadro('ciliegio', 'giu', 'giu', 7, true, 'L’albero è tutto verde e il bambino mangia il gelato in maglietta.'),
          quadro('tiglio', 'gen', 'giu', 0, false, 'I rami sono nudi e il bambino mangia il gelato in maglietta.', 'con i rami nudi fa freddo'), quadro('acero', 'giu', 'gen', 2, false, 'L’albero è tutto verde e la bambina ha il cappotto e la sciarpa.', 'in estate fa caldo'), quadro('platano', 'giu', 'gen', 4, false, 'L’albero è pieno di foglie verdi e la bambina ha il berretto e la sciarpa.', 'in estate fa caldo'), quadro('ciliegio', 'gen', 'giu', 6, false, 'Sui rami non c’è una foglia e la bambina è in maglietta con il gelato.', 'con i rami nudi fa freddo'), quadro('quercia', 'gen', 'giu', 5, false, 'L’albero non ha foglie e il bambino è in maglietta con il gelato.', 'con i rami nudi fa freddo')] }), teken({ h: 230 })],
        weten: 'Non tutti gli alberi perdono le foglie: il pino e il leccio restano verdi tutto l’anno. Un albero senza foglie non è morto: sui rami ci sono già le gemme.', praat: 'Come sarà il nostro albero la prossima volta?' },
    ],
  });

/* ---------------------------------------------------------------- K-964 */
const TERRA = ['carota', 'patata', 'cipolla', 'ravanello'], PIANTA = ['pomodoro', 'zucchina', 'melanzana', 'fragola', 'peperone'], ALBERO = ['mela', 'pera', 'arancia', 'olive', 'limone', 'pesca', 'castagna'];
const CR = { terra: 'sotto terra', pianta: 'su una pianta bassa', albero: 'su un albero' }, NM = { carota: 'le carote', patata: 'le patate', cipolla: 'le cipolle', ravanello: 'i ravanelli', pomodoro: 'i pomodori', zucchina: 'le zucchine', melanzana: 'le melanzane', fragola: 'le fragole', mela: 'le mele', pera: 'le pere', arancia: 'le arance', limone: 'i limoni', pesca: 'le pesche' };
const cre = (k, c, ok) => ({ p: `i:cresce#${k}.${c}`, ok: !ok, say: `Qui ${NM[c]} crescono ${CR[k]}.`, key: ok ? `crescono ${CR[ok]}` : undefined });
p('K-964', 'dovecresce', 'Dove cresce? Frutta e verdura dalla terra all’albero',
  ['Guarda la frutta e la verdura. Dove cresce? Tira una linea.', 'Sotto terra, su una pianta bassa o su un albero? Colora il cerchio giusto.', 'Cresce davvero lì? Cerchia il pollice in su o il pollice in giù. In basso disegna una pianta con i suoi frutti.'],
  'Il bambino scopre che cosa cresce sotto terra, che cosa su una pianta bassa e che cosa su un albero, e riconosce la figura sbagliata.', 'So dove crescono carote, pomodori e mele.',
  {
    zonder: ['mela', 'albero', 'foglia', 'fiore'],
    lv: [
      { zo: 'Se potete, portate in sezione una carota con le foglie, un pomodoro sulla sua piantina e un ramo con un frutto. Il bambino guarda le tre figure a destra: sotto terra, sulla pianta bassa, sull’albero. Poi tira una linea da punto a punto.',
        b: [(env) => { const v = K.SV.noOf(env.ctx) - 1, t = [TERRA[v % 4], PIANTA[v % 5], ALBERO[(v * 2) % 7]]; return lijn({ n: 3, h: 690, picMax: 190, vast: true, paren: [{ l: t[0], r: 'postoTerra' }, { l: t[1], r: 'postoPianta' }, { l: t[2], r: 'postoAlbero' }] })(env); }],
        praat: 'Quale di queste cose hai già visto crescere?' },
      { zo: 'Leggete il nome. Il bambino pensa: devo scavare, chinarmi o guardare in su? Poi colora il cerchio sotto la terra, sotto la pianta o sotto l’albero.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 78, kop: [['terra', 'sotto terra', 'i:dove#terra'], ['pianta', 'su una pianta bassa', 'i:dove#pianta'], ['albero', 'su un albero', 'i:dove#albero']], bak: [TERRA, PIANTA, ALBERO] })],
        weten: 'L’uva non è nella scheda: la vite non è una pianta bassa e non è un albero. Chi ha visto una vigna lo racconta.', praat: 'Quale frutto o quale verdura è di stagione adesso?' },
      { zo: 'Qualcuno ha fatto confusione. Leggete la frase e guardate bene la figura. Pollice in su se è vero, pollice in giù se è sbagliato. Quando è sbagliato, il bambino dice dove cresce davvero.',
        b: [oordeel({ n: 4, cols: 2, h: 440, bank: [cre('terra', 'carota'), cre('terra', 'cipolla'), cre('pianta', 'pomodoro'), cre('pianta', 'melanzana'), cre('albero', 'mela'), cre('albero', 'arancia'), cre('albero', 'patata', 'terra'), cre('terra', 'mela', 'albero'), cre('albero', 'carota', 'terra'), cre('pianta', 'cipolla', 'terra'), cre('terra', 'pera', 'albero'), cre('albero', 'zucchina', 'pianta'), cre('terra', 'limone', 'albero')] }), teken({ h: 230 })],
        praat: 'Che cosa pianteresti nell’orto della scuola?' },
    ],
  });
add({ postoTerra: ['sotto terra', 'i:dove#terra'], postoPianta: ['su una pianta bassa', 'i:dove#pianta'], postoAlbero: ['su un albero', 'i:dove#albero'] });

/* ---------------------------------------------------------------- K-963 */
add({ invRiccio: ['un mucchio di foglie', 'i:inverno#riccio'], invRondine: ['il volo sopra il mare', 'i:inverno#rondine'], invScoiattolo: ['le noci e le ghiande nascoste', 'i:inverno#scoiattolo'], invVolpe: ['le orme nel bosco, di notte', 'i:inverno#volpe'] });
p('K-963', 'animalinverno', 'Animali in inverno: chi dorme e chi parte?',
  ['Ascolta. Quale animale fa così in inverno? Cerchialo.', 'Che cosa fa l’animale in inverno? Tira una linea.', 'Ascolta la frase. È vera? Cerchia il pollice in su o il pollice in giù. In basso disegna un animale in inverno.'],
  'Il bambino scopre come passano l’inverno quattro animali: il riccio dorme, la rondine parte, lo scoiattolo cerca le sue provviste, la volpe resta sveglia.', 'So che cosa fanno in inverno il riccio, la rondine, lo scoiattolo e la volpe.',
  {
    zonder: ['foglia'],
    lv: [
      { zo: 'Leggete la frase e fate il gesto: dormire raggomitolati, volare via. Il bambino cerca l’animale e lo cerchia. Alla fine giocate: chi è riccio si addormenta, chi è rondine vola via.',
        b: [kies({ n: 4, h: 690, picMax: 142, free: true, dubbel: 1, bank: [
          { say: 'Si arrotola sotto le foglie e dorme per mesi, fino alla primavera.', r: 'riccio', g: 'r', x: ['mucca', 'passero', 'coniglio', 'cavallo'] }, { say: 'In autunno vola fino in Africa, dove fa caldo.', r: 'rondine', g: 'n', x: ['gallina', 'riccio', 'gatto', 'passero'] },
          { say: 'In autunno ha nascosto noci e ghiande. In inverno le cerca e le mangia.', r: 'scoiattolo', g: 's', x: ['rondine', 'mucca', 'rana', 'cane'] }, { say: 'Resta sveglia tutto l’inverno. Il suo pelo diventa più folto e la tiene al caldo.', r: 'volpe', g: 'v', x: ['rondine', 'rana', 'riccio', 'gallina'] },
          { say: 'Ha le spine sulla schiena. Quando fa freddo si addormenta sotto un mucchio di foglie.', r: 'riccio', g: 'r', x: ['volpe', 'gallina', 'lepre'] }, { say: 'Ha la coda a forbice. Prima dell’inverno parte con le compagne e passa sopra il mare.', r: 'rondine', g: 'n', x: ['scoiattolo', 'gallina', 'merlo'] },
          { say: 'Vive sugli alberi. In inverno scende a cercare le provviste nascoste nella terra.', r: 'scoiattolo', g: 's', x: ['pecora', 'cane', 'riccio'] }, { say: 'Ha il pelo rosso e una lunga coda. Anche in inverno esce di notte a cercare da mangiare.', r: 'volpe', g: 'v', x: ['rondine', 'riccio', 'mucca'] },
        ] })],
        praat: 'E tu, che cosa fai quando fa freddo?' },
      { zo: 'Guardate prima le figure a destra e dite che cosa si vede. Poi leggete la frase dell’animale. Il bambino tira una linea da punto a punto.',
        b: [lijn({ n: 4, h: 690, picMax: 140, vast: true, rw: 230, noem: true, paren: [{ l: 'riccio', r: 'invRiccio', say: 'Il riccio cerca un letto caldo per dormire.' }, { l: 'rondine', r: 'invRondine', say: 'La rondine fa un lungo viaggio.' }, { l: 'scoiattolo', r: 'invScoiattolo', say: 'Lo scoiattolo ha preparato la dispensa.' }, { l: 'volpe', r: 'invVolpe', say: 'La volpe esce anche quando è buio e freddo.' }] })],
        weten: 'Il lungo sonno del riccio si chiama letargo. Lo scoiattolo non va in letargo: quando fa molto freddo resta nel nido, poi esce di nuovo.', praat: 'Perché la rondine non resta qui? Mangia insetti, e in inverno ce ne sono pochissimi.' },
      { zo: 'Qui non ci sono figure che aiutano. Leggete la frase due volte. Il bambino ci pensa, alza o abbassa il pollice e poi lo cerchia. Se è falso, dice com’è davvero.',
        b: [klopt({ n: 5, h: 470, bank: [{ t: 'Il riccio parte per l’Africa.', ok: false, key: 'dorme sotto le foglie' }, { t: 'La rondine vola molto lontano.', ok: true }, { t: 'Lo scoiattolo dorme tutto l’inverno.', ok: false, key: 'esce a cercare le provviste' }, { t: 'La volpe esce anche in inverno.', ok: true }, { t: 'Il riccio dorme sotto un mucchio di foglie.', ok: true }, { t: 'La rondine passa l’inverno sotto terra.', ok: false, key: 'va in Africa' }, { t: 'Lo scoiattolo nasconde le noci in autunno.', ok: true }, { t: 'La volpe dorme fino alla primavera.', ok: false, key: 'resta sveglia' }, { t: 'In inverno il pelo della volpe è più folto.', ok: true }, { t: 'La rondine torna in primavera.', ok: true }, { t: 'Un riccio che dorme va svegliato.', ok: false, key: 'si lascia dormire' }] }), teken({ h: 200 })],
        praat: 'Come possiamo aiutare gli animali del cortile quando fa freddo?' },
    ],
  });
module.exports = LIST;

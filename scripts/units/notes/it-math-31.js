'use strict';
/** Note per l'insegnante, matematica in classe terza: numeri fino a 1.000, calcoli in colonna (1 gennaio 2027). Scritte in italiano, non tradotte. */
module.exports = {
  loc: 'it',
  points: {
    // ---------- I numeri fino a 1.000 (settimane 1-3)
    '3:thousand-bundled': {
      title: 'Mille: 10 centinaia, 100 decine, 1.000 unità',
      objective: 'L’alunno compone 1.000 con centinaia, decine e unità e dice quante decine intere ci sono in un numero.',
      routine: 'Ogni bambino ritaglia dal quaderno un quadrato di dieci quadretti per dieci: sono cento. Dieci quadrati in fila sulla parete, e la classe ha davanti mille quadretti veri. Contateli insieme, cento alla volta, toccandoli. «E se li contassimo a strisce di dieci?» Qualcuno dirà dieci strisce, e il compagno gli farà vedere che in un quadrato solo ce ne sono già dieci. Il giorno dopo copri una parte della parete con un foglio: quanti quadretti si vedono, quanti ne mancano a mille?',
      note: {
        mistake: 'In 470 trova sette decine, perché il 7 sta al posto delle decine; le quaranta chiuse dentro le quattro centinaia non le ha contate.',
        words: '«Dieci centinaia fanno mille.» «Quante decine intere, contando anche quelle dentro le centinaia?»',
        watch: 'La scheda chiede le decine «in tutto il numero»: leggete insieme quelle parole, perché in seconda la risposta era una cifra sola. Da quest’anno mille si scrive 1.000, con il punto. Se il vostro libro lascia uno spazio, mostra tutte e due le forme e sceglietene una.',
      },
    },
    '3:represent-numbers-to-1000': {
      title: 'Leggo e scrivo i numeri fino a 1.000',
      objective: 'L’alunno legge e scrive in cifre e in lettere i numeri fino a 1.000, li scompone e li riconosce sulla linea dei numeri.',
      routine: 'Gioco del centralino, a coppie, con i cartellini da 0 a 9. Uno pesca tre cartellini, legge a voce il numero che viene fuori, e il compagno, senza guardare, lo scrive in cifre. Poi si confronta. Dopo qualche turno metti tu uno zero in mezzo: seicentoquattro. Le quattro coppie più vicine alla lavagna scrivono, e quasi sempre compaiono due risposte diverse. Quale delle due ha sei centinaia e nessuna decina? Il secondo giorno si lavora sulla linea da 0 a 1.000, disegnata lunga quanto la lavagna, con una tacca ogni cinquanta.',
      note: {
        mistake: 'Per seicentoquattro scrive 6004: prima il seicento intero, poi il quattro, proprio nell’ordine in cui li sente.',
        words: '«Quante centinaia? Quante decine? Quante unità?» «Nessuna decina: lo dice lo zero.»',
        watch: 'Sul foglio i numeri in lettere si leggono soltanto: per scriverli bastano cinque parole sul quaderno, dettate da te. Il numero è una parola sola, anche se lunga, e duecentottanta si può scrivere pure duecentoottanta. Prima di guardare le frecce della scheda si cerca quanto vale una tacca: è scritto sopra la linea.',
      },
    },
    '2:compare-order-3-digit#quale-cifra-decide-confronto-i-numeri': {
      title: 'Quale cifra decide? Confronto i numeri',
      objective: 'L’alunno confronta e ordina numeri di tre cifre partendo da sinistra e compone il numero più grande e il più piccolo con tre cartellini.',
      routine: 'Tre caselle a testa sul quaderno: h, da, u. Peschi una cifra alla volta e la dici; ognuno la sistema subito in una casella, e non può più spostarla. Dopo la terza cifra si leggono i numeri: chi ha il più grande? Giocate cinque turni, poi chiedi dove conviene mettere un 9 e dove un 2. La risposta arriva da sola, e con lei la regola del confronto. Nella lezione seguente la sfida cambia: vince il numero più piccolo, e lo zero in prima casella non vale.',
      note: {
        mistake: 'Dice che 389 è maggiore di 412, perché 8 e 9 sono cifre grandi; guarda le cifre una per una e non il posto in cui stanno.',
        words: '«Comincio da sinistra.» «Le centinaia sono uguali: allora guardo le decine.»',
        watch: 'Il primo foglio lavora con i cartellini e avverte che un numero non comincia con 0: 037 è soltanto 37. Il secondo foglio, per un altro giorno, fa sottolineare la prima cifra diversa, e quella sottolineatura vale più del segno. I segni < e > si leggono sempre a voce.',
      },
    },
    '3:mental-math-hundreds-tens': {
      title: 'Calcolo a mente con centinaia e decine',
      objective: 'L’alunno aggiunge e toglie a mente centinaia e decine intere e supera il centinaio fermandosi un momento.',
      routine: 'Due barattoli sulla cattedra: uno porta scritto 100, l’altro 10. Parti da 350 e infila una matita nel primo: la classe dice il numero nuovo. Togli una matita dal secondo, e si cambia ancora. Dopo un po’ i comandi li dà un bambino, in silenzio, e gli altri calcolano guardando soltanto le mani. Quando il gioco scorre, scrivi 280 + 50. Dove ci si ferma a riposare? Trecento è la sosta, e dopo la sosta mancano tre decine.',
      note: {
        mistake: 'A 340 + 20 risponde 540: il 2 lo ha dato alle centinaia. Ha sommato tre e due senza chiedersi due che cosa.',
        words: '«Cambiano le centinaia o le decine?» «Mi fermo a trecento, poi riparto.»',
        watch: 'La scheda ha una domanda aperta, «Come hai fatto?»: una riga basta, e va bene anche un disegno con le frecce. Ascolta più strade per lo stesso calcolo e non dire quale è la migliore. Con le sottrazioni sopra il centinaio conviene aspettare che la sosta sia diventata facile.',
      },
    },
    '2:round-to-ten': {
      title: 'Arrotondo alla decina',
      objective: 'L’alunno trova le due decine vicine a un numero e lo arrotonda a quella più vicina; con 5 unità arrotonda per eccesso.',
      routine: 'Disegna una collina larga tutta la lavagna: ai piedi, da una parte 60, dall’altra 70, e in cima 65. Una pallina di carta posata su 62 da che parte rotola? E quella su 68? I bambini vengono a far rotolare i loro numeri. Su 65 la pallina sta ferma: si può discutere, ma ci vuole un accordo, e l’accordo di tutti è di andare avanti. Solo alla fine nascono le parole: per difetto chi torna indietro, per eccesso chi va avanti.',
      note: {
        mistake: 'Arrotonda 68 a 60. Secondo lui arrotondare vuol dire cancellare l’ultima cifra e metterci uno zero.',
        words: '«Tra quali decine sta?» «A quale è più vicino?» «Circa settanta.»',
        watch: 'Il primo foglio si fa con gli occhi, guardando il puntino sulla linea; nel secondo la linea non c’è e decide la cifra delle unità: tienili per due giorni diversi. Se un bambino recita la regola del 5 ma sbaglia decina, torna alla collina e fagli dire i due piedi.',
      },
    },
    '3:rounding': {
      title: 'Arrotondo al centinaio',
      objective: 'L’alunno arrotonda un numero di tre cifre al centinaio più vicino guardando la cifra delle decine.',
      routine: '«Al concerto c’erano circa 400 persone.» Scrivi la frase e chiedi quante potevano essere davvero. Qualcuno propone 398, un altro 420. E 360? E 460, andrebbe bene? Mettete tutte le proposte su una linea e cercate insieme il primo e l’ultimo numero che si possono chiamare «circa quattrocento». Il giorno dopo si gioca al contrario: tu dici un numero esatto, le coppie scrivono il titolo del giornale con il centinaio più vicino.',
      note: {
        mistake: 'Con 349 fa due passi: prima 350, poi 400. Ogni passo da solo sembra giusto, ma 349 è più vicino a 300.',
        words: '«Per il centinaio guardo le decine.» «Circa quattrocento: poteva essere…»',
        watch: 'Nella scheda con le caselle i numeri con 5 decine vanno al centinaio dopo, anche quando le unità sono zero. L’altra scheda ha la linea e si può dare a chi vuole ancora vedere le distanze. Quando serve una stima? Raccogli esempi: le pagine di un libro, i gradini di una torre.',
      },
    },
    '3:arithmetic-patterns': {
      title: 'Scopro la regola della successione',
      objective: 'L’alunno trova il salto fra un numero e il successivo, dice la regola e completa la successione.',
      routine: 'Scrivi 7, 16, 25 e fermati. Chi ha capito non svela la regola: dice soltanto il numero che viene dopo. Quando quasi tutti hanno la mano alzata, la regola si dice ad alta voce e si prova all’indietro, partendo dall’ultimo numero. Ora tocca a loro. Ogni banco inventa una fila con un posto vuoto in mezzo e la passa al banco vicino, che la completa e scrive sotto il salto. Nella seconda ora solo salti grandi, di 25, di 50, di 75, contati in coro.',
      note: {
        mistake: 'Calcola la distanza proprio dove manca un numero e trova un salto doppio. Da lì in avanti usa quello.',
        words: '«Ogni volta aggiungo…» «Lo controllo anche tra altri due numeri.» «La regola è più nove.»',
        watch: 'Il salto si cerca tra due numeri vicini, e si verifica in un secondo punto della fila prima di scrivere. Nella scheda dei grandi salti si passa dal centinaio: chi si perde conta con le dita le cinquantine. Una fila inventata male, con due regole mescolate, è un’ottima occasione per discutere.',
      },
    },
    // ---------- Addizioni e sottrazioni in colonna fino a 1.000 (settimane 4-6)
    '3:column-regrouping#addizioni-in-colonna-fino-a-1-000': {
      title: 'Addizioni in colonna con il riporto fino a 1.000',
      objective: 'L’alunno somma in colonna numeri di due e tre cifre con uno o due riporti e controlla il risultato con una stima.',
      routine: 'Scrivi 478 + 156 e chiedi soltanto questo: supera 600? Si vota. Una coppia lavora alla lavagna con quadrati, barrette e puntini disegnati, un’altra accanto con le cifre, e le due coppie devono andare alla stessa velocità. Quattordici puntini: dieci diventano una barretta, e anche fra le cifre compare un piccolo 1. Tredici barrette: succede di nuovo, un posto più a sinistra. Alla fine la classe confronta il risultato con il voto. I giorni seguenti il disegno sparisce e restano le cifre.',
      note: {
        mistake: 'Il primo riporto lo fa bene. Quando sono le decine a superare il dieci, però, scrive 13 tutto intero, e il totale diventa 5134.',
        words: '«Dieci decine fanno un centinaio.» «Anche qui riporto.» «È vicino alla mia stima?»',
        watch: 'Nel primo foglio i numeri hanno due cifre, ma il totale passa spesso il cento: è il ponte verso le tre cifre, che stanno nel secondo foglio. La consegna stampata parla di riporto e di prestito perché è la stessa per tutti i fogli in colonna; qui serve soltanto il riporto.',
      },
    },
    '3:explain-written-addition': {
      title: 'Spiego ogni passo e trovo l’errore',
      objective: 'L’alunno racconta i passi di un’addizione in colonna, riconosce un errore e dice da dove viene.',
      routine: 'Alla lavagna c’è già un calcolo sbagliato: 374 + 18 con il 18 spinto sotto le centinaia e le decine, risultato 554. Non dire che è sbagliato, chiedi che cosa ne pensano. Chi se ne accorge fa il detective e racconta che cosa ha pensato chi l’ha scritto. Poi lo stesso calcolo si rifà bene, con un bambino che parla e uno che scrive soltanto quello che sente. Se chi parla dimentica il riporto, la mano di chi scrive non lo mette.',
      note: {
        mistake: 'Cancella tutto e riscrive il risultato giusto, senza dire che cosa non andava, e alla prossima colonna lo sbaglio ritorna uguale.',
        words: '«Che cosa avrà pensato?» «Unità sotto unità.» «Scrivo… e riporto…»',
        watch: 'Gli errori da cercare sono di tre tipi: numeri incolonnati male, riporto dimenticato, somma delle unità sbagliata. Uno alla volta, all’inizio. La regola chiesta alla fine del foglio si prepara a voce, e ognuno la scrive con parole sue. Gli esempi sbagliati li fai sempre tu, non li prendi dal quaderno di un alunno.',
      },
    },
    '3:column-regrouping#sottrazioni-in-colonna-con-il-prestito': {
      title: 'Sottrazioni in colonna con il prestito: due cifre, poi tre',
      objective: 'L’alunno ripassa il prestito con numeri di due cifre e lo usa in colonna con numeri di tre cifre, anche due volte nello stesso calcolo.',
      routine: 'Il primo giorno si riprende il filo della seconda: la scheda ha numeri di due cifre, e a coppie uno calcola mentre l’altro dice se le unità bastano. Il secondo giorno alla lavagna compare 532 − 178. Due unità, e ne devo togliere otto: il prestito lo sappiamo fare. Di decine però ne sono rimaste due, e ne servono sette. Chi le presta? Lascia un momento di silenzio. Le centinaia stavano lì apposta. L’ultimo giorno ogni coppia prepara una sottrazione con due prestiti per i vicini e la risolve prima di consegnarla.',
      note: {
        mistake: 'Al secondo prestito torna a guardare il 3 stampato, non il 2 che è rimasto: calcola 13 − 7 e scrive 6 invece di 5.',
        words: '«Le unità bastano?» «Quante decine sono rimaste?» «Chiedo alle centinaia.»',
        watch: 'La cifra barrata e quella nuova devono restare leggibili, perciò lasciate una riga libera sopra il calcolo. Prestito o cambio: usate la parola del vostro libro. Con tre cifre la scheda non aiuta ancora: si lavora sul quaderno, tre operazioni al giorno e non dieci.',
      },
    },
    '3:column-regrouping#sottrazioni-con-lo-zero-500-236': {
      title: 'Sottrazioni con lo zero: 500 − 236',
      objective: 'L’alunno sottrae in colonna da un numero con uno o due zeri e sa spiegare da dove viene ogni prestito.',
      routine: 'Cinque biglietti con scritto 100 in mano a un bambino. Deve darne via 236, e da solo non ce la fa: nessuno accetta mezzo biglietto. Serve la banca, cioè tu. Un biglietto da cento torna indietro con dieci da dieci; poi uno da dieci si cambia con dieci da uno. Contate: quattro, nove e dieci. È sempre cinquecento. Chi guarda scrive i tre numerini sopra la colonna, 4, 9, 10, e solo dopo si sottrae. Ripetete con 403 − 158, dove lo zero è uno solo.',
      note: {
        mistake: 'Dallo zero non si può togliere niente, quindi scrive la cifra di sotto: per 500 − 236 gli viene 336.',
        words: '«Lo zero non ha niente da prestare: chiedo più in là.» «Ho ancora cinquecento, in pezzi diversi.»',
        watch: 'È la sottrazione più difficile dell’anno, e due giorni possono non bastare. Un’altra strada è contare in avanti, da 236 a 240, a 300, a 500: alcuni la preferiscono e arrivano allo stesso numero. Lo zero al posto delle unità e quello al posto delle decine chiedono un prestito diverso, e la scheda li mescola.',
      },
    },
    '3:estimate-by-rounding': {
      title: 'Stimo la somma prima di calcolare',
      objective: 'L’alunno arrotonda due addendi alla decina, somma i numeri arrotondati e usa la stima per giudicare un risultato.',
      routine: 'Tre risultati alla lavagna per 46 + 33: 79, 709, 59. Dieci secondi, nessuno calcola: quale può essere giusto? La strada più veloce è arrotondare, 50 + 30, e due risposte cadono subito. Chiedi a chi ha indovinato che cosa ha guardato. Si gioca ancora con altri numeri, e a turno un banco prepara i due risultati impossibili, che devono sembrare veri. Chi inventa bene una risposta sbagliata ha capito che cosa vuol dire stimare.',
      note: {
        mistake: 'Calcola prima il risultato esatto e poi arrotonda quello. La stima è arrivata quando non serviva più a niente.',
        words: '«Circa ottanta.» «Può venire settecento?» «Prima stimo, poi calcolo.»',
        watch: 'Una stima non è giusta o sbagliata come un calcolo: è vicina o lontana. La scheda però chiede un metodo preciso, tutti e due i numeri alla decina, così i risultati si possono confrontare. Da oggi ogni operazione in colonna comincia con una stima, scritta a matita in un angolo.',
      },
    },
    '3:two-step-word-problems': {
      title: 'Problemi con due operazioni fino a 1.000',
      objective: 'L’alunno legge un problema in cui succedono due cose, trova il risultato che serve a metà strada e risponde con una frase.',
      routine: 'Racconta una storia senza numeri: in un magazzino ci sono dei quaderni, alcuni partono, poi ne arrivano altri. Alla fine saranno di più o di meno? Non si può sapere, e proprio questo mette voglia di numeri. Eccoli: 430, 160, 240. La classe disegna la scena in tre quadretti, come un fumetto, e sotto la freccia tra un quadretto e l’altro scrive l’operazione. Il secondo giorno la storia la leggono loro, il terzo ogni gruppo ne scrive una per i vicini.',
      note: {
        mistake: 'Dopo la prima operazione si ferma e risponde 270: il foglio è pieno, un numero c’è. Non ha riletto la domanda.',
        words: '«Che cosa so adesso che prima non sapevo?» «Rileggo la domanda.» «Mi manca ancora un passo.»',
        watch: 'La scheda stampa già le due operazioni da completare. Per un problema coprile con un foglietto e chiedi come comincerebbero loro. La risposta si dice con una frase intera, anche quando il foglio vuole soltanto il numero.',
      },
    },
    '3:column-regrouping#mi-alleno-riporto-e-prestito-insieme': {
      title: 'Mi alleno: riporto e prestito insieme',
      objective: 'L’alunno decide prima di calcolare se serve il riporto, il prestito o niente, e calcola in colonna senza confondere i segni.',
      routine: 'Scrivi sei operazioni miste e non far calcolare niente. Tre gesti: il pugno chiuso vuol dire riporto, la mano aperta prestito, le braccia conserte nessuno dei due. A ogni operazione la classe risponde con il gesto, e chi è in disaccordo spiega. Dopo, ciascuno ne sceglie tre, quelle che secondo lui gli servono di più, e le calcola sul quaderno. Nella lezione seguente la scelta la fa il compagno di banco, che spiega perché proprio quelle.',
      note: {
        mistake: 'Finita un’addizione, continua ad aggiungere anche nella sottrazione che le sta accanto: il segno non l’ha guardato.',
        words: '«Che segno c’è?» «Riporto, prestito o niente?» «Torna con la stima?»',
        watch: 'Fai cerchiare il segno prima di cominciare: è un gesto da un secondo e salva metà dei calcoli. Il primo foglio ha numeri di due cifre, il secondo di tre, con qualche zero. Chi è sicuro lavora solo sul secondo. Nessuna gara di velocità: qui si premia chi si accorge di un errore.',
      },
    },
  },
};

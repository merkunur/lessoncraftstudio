'use strict';
/** Note per l'insegnante, matematica in classe terza: dati e probabilità, coordinate e coding (1 gennaio 2027). Scritte in italiano, non tradotte. */
module.exports = {
  loc: 'it',
  points: {
    // ---------- Dati e probabilità (settimane 32-33)
    '3:scaled-graphs': {
      title: 'Il grafico a colonne con la scala',
      objective: 'L’alunno legge un grafico a colonne in cui una tacca vale cinque e spiega perché la scala serve.',
      routine: 'La biblioteca ha prestato 45 libri a settembre, 60 a ottobre, 35 a novembre. Si comincia a disegnare, un quadretto per libro, e dopo un minuto il foglio è finito. Serve un’idea. Di solito la trova chi ha il quaderno più pieno: un quadretto ne vale cinque. Scrivete la scala sull’asse, cinque, dieci, quindici, e le colonne tornano a stare nella pagina. Poi coprite i numeri sull’asse: il grafico è ancora bello, ma non dice più niente. Rimetterli tocca alla classe.',
      note: {
        mistake: 'Conta i quadretti della colonna e risponde 7 invece di 35. L’asse lo ha visto, ma come decorazione.',
        words: '«Quanto vale una tacca?» «Seguo la cima fino all’asse.» «Ogni quadretto ne vale cinque.»',
        watch: 'In alto sul foglio c’è un avviso: la scala va di cinque in cinque. L’altro foglio fa costruire un grafico con la scala da uno, ed è un buon ripiego per chi non ne ha mai disegnato uno. Un righello appoggiato in orizzontale aiuta a leggere le colonne lontane dall’asse.',
      },
    },
    '3:scaled-graphs#un-disegno-vale-cinque': {
      title: 'Un disegno vale cinque',
      objective: 'L’alunno legge un ideogramma in cui ogni disegno vale cinque e calcola il numero vero.',
      routine: 'Cinque dita, una mano. Chiedi alla classe di contare le dita di tutti senza contarle una per una: si contano le mani. Su questo si regge il grafico di oggi. Disegna una mano per ogni cinque bambini che hanno scelto un gioco, tre mani per la palla, sei per la corda, quattro e mezza per i birilli. Ma come, mezza? Nessuno può essere mezzo bambino, e mezza mano qui non si può usare: meglio scoprirlo insieme. Infine ognuno disegna una fila per il vicino e ne riceve una.',
      note: {
        mistake: 'Conta i disegni e scrive 6 invece di 30; la riga in alto, quella che spiega quanto vale un disegno, l’ha saltata.',
        words: '«Un disegno vale cinque.» «Sei disegni: sei per cinque.»',
        watch: 'È la stessa idea della scala, soltanto con le figure. Se un bambino conta di cinque in cinque toccando ogni immagine fa bene, e chi moltiplica fa prima. Chiedi anche una domanda al contrario: per venticinque quanti disegni servono?',
      },
    },
    '3:two-way-table': {
      title: 'La tabella a doppia entrata',
      objective: 'L’alunno legge una tabella a doppia entrata e trova un numero mancante usando i totali.',
      routine: 'Tracciate con il nastro una tabella sul pavimento, due colonne e due righe: «preferisco la palla», «preferisco la corda», e sopra «disegno a matita», «disegno a pennarello». Otto bambini alla volta vanno a mettersi in una casella, e ognuno deve guardare in due direzioni prima di scegliere. Gli altri contano e scrivono i totali a destra e in basso. Dopo, una casella si copre con un foglio: con il totale e l’altro numero si ritrova chi c’era. È una sottrazione, e nessuno l’ha annunciata.',
      note: {
        mistake: 'Somma anche i totali, e il numero in fondo viene il doppio: quei bambini sono già stati contati nelle loro caselle.',
        words: '«Questa riga, questa colonna.» «Dove manca un numero solo?»',
        watch: 'Nella seconda tabella mancano più numeri e non si possono trovare in un ordine qualsiasi: si parte dalla riga o dalla colonna in cui ne manca uno. Il numero in basso a destra controlla tutto, in orizzontale e in verticale.',
      },
    },
    '3:scaled-graphs#la-mia-indagine-dalla-domanda-al': {
      title: 'La mia indagine: dalla domanda al grafico',
      objective: 'L’alunno raccoglie risposte con le stanghette, sceglie quanto vale una tacca, disegna il grafico e trova la moda.',
      routine: 'Ogni gruppo sceglie una domanda che interessa davvero alla scuola: quale gioco comprare per il cortile, quale libro leggere la prossima volta. Le risposte possibili sono quattro, non di più, altrimenti il grafico si perde. Scrivete prima la previsione. Poi si raccolgono le risposte in due classi, con le stanghette a mazzetti di cinque. La seconda ora è per il disegno: il numero più grande decide quanto deve valere una tacca. Alla fine ogni gruppo scrive una frase che il suo grafico può dimostrare.',
      note: {
        mistake: 'Scrive sull’asse i numeri che ha raccolto, 9, 14, 23, a distanze uguali. Una scala cresce sempre dello stesso passo.',
        words: '«Il numero più grande ci deve stare.» «La moda è la risposta più frequente.»',
        watch: 'Niente domande su casa, famiglia, cibo che manca, vacanze o aspetto: gusti e giochi bastano. Nel foglio i dati sono già pronti e si sceglie tra uno, due e cinque; fallo prima dell’indagine vera. Quattro stanghette e una di traverso: il quinto segno chiude il mazzetto.',
      },
    },
    '3:chance-more-likely': {
      title: 'È più probabile da quale sacchetto?',
      objective: 'L’alunno confronta due sacchetti e spiega da quale è più probabile estrarre un certo colore.',
      routine: 'Due sacchetti di stoffa, e il contenuto scritto fuori, così nessuno deve fidarsi. Nel primo due gettoni gialli e sei verdi, nel secondo due gialli e due verdi. Vogliamo il giallo. I gialli sono sempre due, e molti diranno che è indifferente. Fate votare, poi lasciate parlare chi guarda i verdi: nel primo sacchetto danno fastidio in sei. Dieci estrazioni da ciascuno, rimettendo dentro il gettone, e i mucchietti di stanghette sulla lavagna raccontano qualcosa. Non sempre, però, e va detto.',
      note: {
        mistake: 'Conta solo i gettoni del colore che cerca: cinque gialli tra venti gli sembrano meglio di tre gialli tra quattro.',
        words: '«Quanti gialli, e tra quanti?» «Più probabile non vuol dire sicuro.»',
        watch: 'In classe non servono numeri per la probabilità, bastano le parole: più probabile, meno probabile, ugualmente probabile. Il foglio fa segnare una casella accanto al sacchetto; la versione difficile ha anche il segno di uguale, da spiegare prima.',
      },
    },
    '3:chance-experiments': {
      title: 'Prevedo, estraggo, confronto',
      objective: 'L’alunno fa una previsione, prova con molte estrazioni, registra i risultati e li confronta con la previsione.',
      routine: 'Laboratorio a coppie, con un sacchetto, quattro tappi uguali al tatto, tre rossi e uno blu, e un foglio di carta. Prima di toccare qualunque cosa si scrive la previsione. Poi venti estrazioni: uno pesca senza guardare, rimette dentro e mescola, l’altro segna. A metà ci si scambia. Quando tutte le coppie hanno finito, scrivete i risultati uno sotto l’altro alla lavagna, perché è lì che succede qualcosa: i numeri non sono tutti uguali, eppure si somigliano quasi tutti. Di solito il totale della classe si avvicina ancora di più alla previsione.',
      note: {
        mistake: 'Dopo tre rossi di fila è convinto che adesso debba uscire il blu, ma il sacchetto non si ricorda che cosa è successo prima.',
        words: '«Rimetto dentro e mescolo.» «La previsione non è una promessa.»',
        watch: 'Un risultato diverso dalla previsione non è un errore e non si corregge: chi vuole «aggiustare» le stanghette va rassicurato. Le biglie del foglio possono essere tappi, gettoni o cubetti, purché al tatto siano uguali. Certo, possibile, impossibile tornano nella versione più facile.',
      },
    },
    '3:count-all-possibilities': {
      title: 'Quante combinazioni? Tabella e diagramma ad albero',
      objective: 'L’alunno trova tutte le combinazioni con ordine, le rappresenta con una tabella o un diagramma ad albero e le conta con una moltiplicazione.',
      routine: 'Un pupazzo di carta, due cappelli, quattro sciarpe. Ogni banco veste il pupazzo in un modo e lo disegna su un foglietto; i foglietti vanno alla lavagna, e si scopre che alcuni sono doppi e altri mancano. Come si fa a essere sicuri di averli tutti? Tenete fermo un cappello e cambiate le sciarpe. Da questo ordine nasce l’albero, con i rami che si dividono. La volta dopo gli stessi vestiti entrano in una tabella, e chi conta le caselle trova una moltiplicazione.',
      note: {
        mistake: 'Somma invece di moltiplicare: due cappelli e quattro sciarpe fanno sei combinazioni; ha contato i vestiti, non i modi di metterli insieme.',
        words: '«Tengo fermo il primo e cambio il secondo.» «Ogni fine di ramo è una combinazione.»',
        watch: 'Il diagramma del foglio è già cominciato, e si leggono i rami dall’inizio alla fine. Nell’ultimo esercizio si può scegliere tra albero e tabella: è una scelta vera, non suggerirla. Chi trova le combinazioni senza ordine le troverà quasi tutte, e «quasi» è la parola su cui fermarsi.',
      },
    },
    // ---------- Coordinate e coding (settimana 34)
    '2:grid-coordinates#scrivo-le-coordinate-da-solo': {
      title: 'Scrivo le coordinate da solo',
      objective: 'L’alunno trova una casella con lettera e numero su una griglia e scrive da solo il codice di una casella.',
      routine: 'La pianta della vostra aula diventa una griglia: le file di banchi hanno un numero, le colonne una lettera. Chiama «C2» e si alza chi abita lì. Dopo qualche chiamata tocca ai bambini, e sbagliare l’ordine fa alzare la persona sbagliata, cosa che tutti ricorderanno. Passate poi alla carta quadrettata: ognuno colora cinque caselle e detta i codici al compagno senza mostrare il foglio. I due disegni, messi uno accanto all’altro, devono essere gemelli.',
      note: {
        mistake: 'Scrive prima il numero e poi la lettera, oppure conta le caselle partendo dal posto sbagliato, e il disegno del compagno viene girato di lato.',
        words: '«Prima la lettera, poi il numero.» «Scendo da C, vado avanti fino a 2.» «Da quale angolo si comincia?»',
        watch: 'Un foglio fa colorare le caselle e nasconde un disegno, l’altro chiede di scrivere i codici, ed è quello che dà il nome alla lezione. Il primo va bene anche per gli ultimi giorni di scuola. Spunta ogni codice con una lineetta, e non se ne perde nessuno.',
      },
    },
    '3:plans-and-perspectives': {
      title: 'Da dove guardi? La stessa piazza vista da altri',
      objective: 'L’alunno si mette nei panni di chi guarda da un altro punto e dice che cosa ha davanti, a destra e a sinistra.',
      routine: 'Al centro di un gruppo di quattro banchi una bottiglia, un libro in piedi e una tazza. Quattro bambini seduti ai quattro lati disegnano soltanto quello che vedono dal loro posto, in tre minuti. Mescola i disegni e ridalli: di chi è questo? Qui la tazza è a destra, là è a sinistra, e non ha sbagliato nessuno. Poi uno si alza, si mette dietro un compagno e guarda come lui. Con una piazza disegnata dall’alto si fa lo stesso, girando il foglio.',
      note: {
        mistake: 'Dà a tutti la propria destra. Il bambino del disegno gli sta di fronte, e la destra di chi sta di fronte è dall’altra parte.',
        words: '«Mi metto al suo posto.» «Giro il foglio finché guarda come me.»',
        watch: 'Girare il foglio non è un trucco da piccoli, è il metodo, e la pagina per l’insegnante lo dice. Chi confonde ancora la destra con la sinistra si fa un puntino sulla mano con cui scrive e si ricorda quale è. In cortile lo stesso gioco funziona con quattro birilli.',
      },
    },
    '3:program-a-sequence': {
      title: 'Programmo il robot e correggo gli errori',
      objective: 'L’alunno scrive un programma con avanti e gira, lo prova passo per passo e corregge il comando sbagliato.',
      routine: 'Oggi il robot sei tu, e fai esattamente quello che ti dicono. «Vai alla porta» non lo capisci. «Avanti quattro, gira a destra, avanti due» sì, e se vai a sbattere contro il cestino la colpa è del programma. La classe corregge, tu riprovi da capo. Dopo qualche risata si passa alla griglia, con una gomma al posto del robot e la matita che le fa da naso. Chi scrive il programma non lo può spiegare: lo prova un altro banco, e dove si ferma si cerca l’errore.',
      note: {
        mistake: 'Scrive «gira a destra» guardando il foglio dall’alto. Il robot però sta venendo verso di lui, e la sua destra è dall’altra parte.',
        words: '«La destra del robot, non la mia.» «Gira: resta nella casella, cambia solo il naso.»',
        watch: 'Ogni programma che arriva alla meta è giusto, anche se è lungo; cercarne uno più corto viene dopo, come sfida. Quando un programma non funziona si riparte dalla prima casella e non dal punto dell’errore, altrimenti la correzione non si capisce.',
      },
    },
    '3:block-program-repeat': {
      title: 'Ripeti 4 volte: il ciclo',
      objective: 'L’alunno segue un ciclo «ripeti», scopre quale linea disegna e lo usa per scrivere un programma più corto.',
      routine: 'Scrivi alla lavagna: batti, batti, schiocca, batti, batti, schiocca, batti, batti, schiocca. Leggerlo è una noia, eseguirlo un divertimento. Si può scrivere in una riga sola? Ripeti tre volte, e sotto i tre comandi, un po’ rientrati. La classe inventa cicli per mani e piedi e li prova da seduta. Poi la matita diventa il robot: avanti sei, gira a destra, ripetuto quattro volte, e la linea si chiude. È un quadrato, disegnato con due comandi soltanto.',
      note: {
        mistake: 'Ripete soltanto il primo comando: avanti sei, avanti sei, avanti sei, e alla fine una girata; il blocco va ripetuto tutto.',
        words: '«Dall’inizio del blocco alla fine, poi da capo.» «Quante volte l’ho già fatto?»',
        watch: 'Siamo all’ultima settimana, e questa lezione regge anche con mezza classe. Fai mettere una crocetta per ogni giro completato, così il conto non si perde. Chi finisce prova il ciclo per un rettangolo, che ha due comandi in più.',
      },
    },
  },
};

'use strict';
/** Note per l'insegnante, matematica in classe seconda: figure, solidi e simmetria; dati, grafici e probabilità (1 gennaio 2027). Scritte in italiano, non tradotte. */
module.exports = {
  loc: 'it',
  points: {
    // ---------- Figure, solidi e simmetria (settimane 13-15)
    '2:lines-parallel-perpendicular': {
      title: 'Punto, retta, segmento',
      objective: 'L’alunno distingue punto, retta e segmento, misura un segmento con il righello e dice se una linea è orizzontale, verticale o obliqua.',
      routine: 'Due bambini tengono teso uno spago, un pezzo in mano e il resto arrotolato dietro la schiena. Il tratto che si vede è un segmento, perché comincia e finisce tra quattro mani. E se i gomitoli non finissero mai, da tutte e due le parti? Quella sarebbe una retta, e nessuno al mondo può disegnarla tutta. E se cominciasse in un punto e non finisse mai? Quella è una semiretta. Fate girare lo spago: orizzontale come l’acqua ferma nel bicchiere, verticale come il filo con il peso in fondo, obliquo in tutti gli altri casi. Il righello serve nella seconda lezione, e si parte dallo zero.',
      note: {
        mistake: 'Appoggia il righello dal bordo di plastica, oppure dall’1, e ogni segmento gli viene più lungo o più corto di quello che è.',
        words: '«Comincia qui e finisce qui: segmento.» «Lo zero sul primo punto.» «Obliqua: né in piedi né sdraiata.»',
        watch: 'I punti si chiamano con una lettera grande, le rette con una piccola. Basta dirlo una volta, poi ci pensa la scheda. Per disegnare un segmento si segna prima il punto di arrivo. Chi preme troppo fa muovere il righello: una mano lo tiene al centro.',
      },
    },
    '2:2d-attributes': {
      title: 'Classifico le figure: lati e vertici',
      objective: 'L’alunno conta lati e vertici di una figura e la mette nel gruppo giusto, qualunque sia la sua posizione.',
      routine: 'Ritaglia prima della lezione una dozzina di figure strane: un triangolo lunghissimo, uno storto, un rettangolo sottile come una strada, un pentagono che sembra una casa. Ogni gruppo le divide in mucchi come preferisce e poi spiega perché. Colore, grandezza, «queste pungono»: va tutto bene. Alla fine proponi tu la regola: conta soltanto quanti lati. Le figure tornano a mescolarsi e certi vicini non se li aspettava nessuno. Il secondo giorno ognuno ne disegna una nuova per ogni mucchio, con il righello.',
      note: {
        mistake: 'Riconosce il triangolo solo quando sta seduto sulla base. Girato, con la punta in giù, diventa «un triangolo sbagliato» e finisce da un’altra parte. Anche il quadrato inclinato perde il nome.',
        words: '«Contiamo i lati con il dito.» «L’ho girato: è cambiato qualcosa?»',
        watch: 'Un segno sul primo lato evita di contarlo due volte. Fai notare che lati e vertici sono sempre lo stesso numero, e lascia che la classe ci provi con una figura sua. I nomi pentagono ed esagono si possono dire, ma non si interrogano.',
      },
    },
    '2:draw-shapes-on-grid': {
      title: 'Disegno figure sul quaderno a quadretti',
      objective: 'L’alunno disegna con il righello rettangoli, quadrati e triangoli con le misure date in quadretti.',
      routine: 'Dettato, ma di figure. «Dal pallino andate a destra di sette quadretti. Adesso giù di due. A sinistra di sette. Chiudete.» Che cosa è nato? Il prossimo lo detta un bambino, e bisogna parlare con precisione, perché la classe disegna quello che sente. Il giorno dopo si passa ai triangoli con un angolo retto, che sui quadretti vengono bene da soli, e agli ordini senza aiuti: soltanto il nome e le misure.',
      note: {
        mistake: 'Conta gli incroci e non i quadretti. Parte dicendo «uno» sul pallino, e il lato gli viene più corto di un quadretto.',
        words: '«Conto gli spazi.» «Lungo, alto.» «L’ultimo lato chiude la figura.»',
        watch: 'Matita appuntita, quadretti da un centimetro per chi fatica con la mano. Quando due rettangoli sono girati uno rispetto all’altro, parlatene: lungo otto e alto tre o il contrario, sono due disegni e la stessa figura. Un quadrato si controlla girando il foglio.',
      },
    },
    '2:solids-in-real-life': {
      title: 'I solidi intorno a noi',
      objective: 'L’alunno riconosce cubo, parallelepipedo, cilindro, cono, sfera e piramide in oggetti di tutti i giorni.',
      routine: 'Le scatole di dicembre non si buttano: su due banchi uniti ce ne sono di alte, di tonde, una con il coperchio a punta, e intorno barattoli, palline, un imbuto. Sei cartelli con sei nomi. In silenzio, uno alla volta, si posa un oggetto accanto al suo cartello, e chi non è d’accordo lo sposta, sempre in silenzio. Alla fine si parla. L’imbuto divide la classe in due, ed è una fortuna, perché per decidere bisogna guardarlo sul serio.',
      note: {
        mistake: 'Chiama cerchio la palla e quadrato il dado. I nomi piatti li conosce da più tempo e li usa per tutto quello che ha quella sagoma, e correggere la parola senza mettergli in mano le due cose serve a poco.',
        words: '«Cerchio sul foglio, sfera in mano.» «Rotola? Si impila?»',
        watch: 'Gli oggetti veri non sono solidi perfetti: una lattina ha i bordi, un cappellino da festa è aperto sotto. Accettalo con la classe, «somiglia a un cilindro». La caccia può continuare a casa, in cucina, con le parole e senza compiti scritti.',
      },
    },
    '2:3d-faces-edges-vertices': {
      title: 'Facce, spigoli e vertici',
      objective: 'L’alunno tocca e conta facce, spigoli e vertici di un solido senza contarne uno due volte.',
      routine: 'Una scatola vuota per ogni coppia, da tè o da dentifricio. Con il palmo si cercano le facce, con un dito gli spigoli, con la punta del dito i vertici, e ogni volta la mano sente una cosa diversa. Per non perdersi, un pezzetto di nastro su ogni faccia già contata. Il giorno seguente si costruisce: bastoncini e palline di plastilina, uno scheletro di scatola. Quanti bastoncini ti servono? Bisogna prevederlo prima, prendere quelli e soltanto quelli, e poi vedere se bastano.',
      note: {
        mistake: 'Conta le facce che vede stampate sulla scheda e si ferma lì. Quelle dietro non ci sono nel disegno, quindi per lui non esistono. Con il solido in mano l’errore sparisce.',
        words: '«Facce con il palmo, spigoli con il dito.» «E dietro, che cosa c’è?»',
        watch: 'Ci sono tre schede brevi: nella prima lezione le facce, nella seconda una a scelta tra spigoli e vertici. Cilindro e cono hanno anche una superficie curva, per questo la consegna parla di facce piatte.',
      },
    },
    '2:cube-buildings-plans': {
      title: 'La costruzione vista dall’alto',
      objective: 'L’alunno legge e scrive la pianta di una costruzione di cubetti, con un numero per ogni torre.',
      routine: 'Tre torri di cubetti su un foglio a quadretti grandi: alte quattro, una, due. Alzatevi in piedi, guardate dritto dall’alto. Si vedono tre quadrati, e le altezze sono sparite! Come facciamo a non perderle? Un numero scritto in ogni quadrato, ed ecco la pianta. Nella lezione dopo le coppie si siedono schiena contro schiena: uno costruisce e scrive la pianta, l’altro riceve solo il foglio e ricostruisce. Poi ci si gira a guardare.',
      note: {
        mistake: 'Nel disegno conta soltanto i cubetti che si vedono. Una torre alta tre, se davanti ce n’è un’altra, diventa alta uno.',
        words: '«Quanti uno sull’altro?» «Davanti, dietro.» «Zero: qui non c’è niente.»',
        watch: 'Con dei dadi, delle zollette o dei blocchi piccoli si lavora bene lo stesso. Scrivi «davanti» sul bordo del foglio e sul banco, altrimenti la pianta gira. A chi vede subito la soluzione chiedi che cosa si vedrebbe stando seduti davanti.',
      },
    },
    '2:symmetry-line': {
      title: 'L’asse di simmetria',
      objective: 'L’alunno riconosce se una linea è asse di simmetria immaginando di piegare la figura.',
      routine: 'Ogni bambino ritaglia da un foglio piegato una mezza foglia, un mezzo vaso, quello che vuole, e apre. La piega è l’asse. Raccogli anche qualche figura storta fatta da te e chiedi dove si potrebbe piegare: in certi casi da nessuna parte. Poi prova con un rettangolo lungo e piegalo da un angolo all’altro. Le due parti sono uguali, eppure non si coprono! È il momento più importante della lezione, e si ripete con il foglio in mano finché tutti lo hanno visto.',
      note: {
        mistake: 'Crede che basti dividere in due parti uguali, e siccome la diagonale del rettangolo lo fa, la segna con la spunta.',
        words: '«Piego: si coprono?» «Due parti uguali, ma combaciano?» «Asse.»',
        watch: 'Sulla prima scheda si cerchia la spunta o la croce: mostra i due segni alla lavagna e che cosa vogliono dire. Uno specchietto appoggiato sulla linea toglie ogni dubbio. La seconda scheda chiede l’immagine uguale dai due lati, e va letta insieme, con un esempio tuo.',
      },
    },
    '2:symmetry-complete': {
      title: 'Completo la figura simmetrica sui quadretti',
      objective: 'L’alunno completa una figura sui quadretti contando la distanza di ogni quadretto dalla linea.',
      routine: 'Con il gesso in cortile, o con il nastro in aula, una linea lunga e tanti quadrati da una parte e dall’altra. Un bambino si mette in un quadrato, a tre passi dalla linea; il compagno deve trovare il posto giusto dall’altra parte. Se uno si avvicina, si avvicina anche l’altro. Dopo cinque o sei mosse non serve più nessun comando, si capisce con gli occhi. Tornati al banco, il dito fa la stessa strada: conto fino alla linea, conto oltre la linea, coloro.',
      note: {
        mistake: 'Copia la metà invece di ribaltarla, come se la facesse scivolare. Le due parti guardano tutte e due a destra.',
        words: '«Quanti quadretti fino alla linea?» «Vicino resta vicino.» «Dall’altra parte, uguale.»',
        watch: 'Si parte dai quadretti attaccati alla linea e poi si va verso l’esterno, riga per riga. Un puntino leggero prima di colorare permette di tornare indietro. Quattro disegni sono tanti: ne bastano due colorati con cura. Il resto può aspettare un momento tranquillo.',
      },
    },
    // ---------- Dati, grafici e probabilità (settimane 16-17)
    '2:bar-graphs': {
      title: 'Dalle stanghette al grafico a colonne',
      objective: 'L’alunno raccoglie dati con le stanghette e li riporta in un grafico a colonne che poi sa leggere.',
      routine: 'La finestra, cinque minuti, un foglio diviso in quattro: automobili, biciclette, persone, cani. Ogni volta che passa qualcosa, una stanghetta. Una fila conta, una fila controlla. Alla quinta stanghetta si fa il fiammifero di traverso e il mucchietto si vede a colpo d’occhio. Il giorno dopo i mucchietti diventano colonne, un quadretto per ogni stanghetta, dal basso verso l’alto e senza buchi. Chi non era alla finestra riesce a dire, guardando il grafico, che cosa è successo là fuori?',
      note: {
        mistake: 'Colora il quadretto accanto al numero e lascia vuoti quelli sotto. Per lui sette è quel quadretto lì, in alto, e una colonna che parte da terra non gli serve.',
        words: '«Cinque, con quella di traverso.» «Dal basso, uno sopra l’altro.»',
        watch: 'Il titolo e i nomi sotto le colonne fanno parte del grafico. Nella seconda scheda le domande sono fatte di figure: leggetele ad alta voce, «quanti sono insieme questi due animali?», «quanti in più?». Poi lasciateli andare. Se non passa nessuno, contate i colori delle giacche appese.',
      },
    },
    '2:chart-words-and-own-questions': {
      title: 'La tabella: riga, colonna e la mia domanda',
      objective: 'L’alunno legge un dato in una tabella o in un grafico e scrive una domanda a cui il grafico sa rispondere.',
      routine: 'Disegna alla lavagna una tabella con i piatti scelti in mensa in tre giorni: pasta, riso, minestra, e tre colonne per lunedì, martedì, mercoledì. Un bambino mette una mano sulla riga del riso, una bambina una mano sulla colonna di martedì: le mani camminano e si incontrano in una casella. Ripetete finché viene da sé. «E adesso fatemi voi una domanda.» La scrivono su un biglietto e la passano al banco dietro, che deve trovare la risposta nella tabella, e soltanto lì.',
      note: {
        mistake: 'Legge la riga giusta e la colonna accanto, perché guarda le parole in alto una volta sola e poi va a memoria.',
        words: '«Un dito qui, uno qui.» «Il grafico lo sa?» «Fammi vedere dove.»',
        watch: 'Le domande con «in più» sono sottrazioni, quelle con «in tutto» addizioni: fallo dire a loro, dopo averne risolte un paio. Accetta qualunque domanda che trovi la risposta nel foglio. Sulla scheda principale i dati stanno in un grafico a colonne: il giorno è scritto sotto, il numero si legge a sinistra. Nella versione più facile si colorano riga e colonna, e l’incrocio salta fuori.',
      },
    },
    '2:scaled-pictograph': {
      title: 'L’ideogramma: un disegno vale due',
      objective: 'L’alunno legge un ideogramma in cui ogni disegno vale due e scrive la quantità vera.',
      routine: 'La classe vuole disegnare quattordici ombrelli, uno per ogni ombrello visto all’ingresso. Al quinto le mani sono stanche. Qualcuno ha un’idea per farne di meno? Un ombrello disegnato potrebbe valere due ombrelli veri, e allora ne bastano sette. Ma come fa a saperlo chi passa nel corridoio? Bisogna scriverlo, in un angolo, ben visibile: è la legenda. Cancella la legenda per un momento e chiedete a un’altra classe di leggere il cartellone. Che disastro!',
      note: {
        mistake: 'Conta i disegni a uno a uno. La legenda l’ha letta, ma nel momento di contare il dito fa quello che ha sempre fatto.',
        words: '«Quanto vale un disegno?» «Due, quattro, sei…»',
        watch: 'Meglio toccare ogni disegno contando di due in due a voce bassa: è già la preparazione delle settimane che vengono. Prima di scrivere si guarda ancora la legenda. Un mezzo disegno quanto varrebbe? Buona domanda per chi ha voglia di pensarci.',
      },
    },
    '2:what-the-graph-tells': {
      title: 'La nostra indagine: che cosa dice il grafico?',
      objective: 'L’alunno fa un’indagine in classe e distingue quello che il grafico dice da quello che non può dire.',
      routine: 'Che libro leggiamo la settimana prossima? Tre titoli, un voto a testa, una tabella con le stanghette e poi il grafico su un foglio grande. Ora comincia il gioco vero. Tu dici una frase e la classe si alza se il grafico la dice: «il secondo libro ha avuto più voti del terzo», «il primo libro è più lungo», «hanno votato tutti». Per qualche frase si deve tornare a contare, e per altre non c’è conto che basti. La volta dopo ogni gruppo prepara un’indagine sua.',
      note: {
        mistake: 'Mescola quello che legge con quello che sa o immagina. «Ha vinto perché ha le figure belle»: può essere vero, ma nessuna colonna lo racconta. Separare le due cose è un lavoro lungo, che qui comincia.',
        words: '«Dove lo vedi?» «Lo dice il grafico o lo pensi tu?»',
        watch: 'Scegli domande leggere, gioco, libro, animale, mai cose di casa o del corpo. Il totale dei voti si trova sommando le colonne, e deve essere uguale ai bambini che hanno votato. Chi fa l’indagine da sé chieda ad almeno dieci persone.',
      },
    },
    '2:find-the-sorting-rule': {
      title: 'Con quale regola? Scopro il criterio',
      objective: 'L’alunno scopre con quale criterio sono stati formati due gruppi e scrive un’etichetta adatta.',
      routine: 'Due cerchi di corda sul pavimento, senza dire niente. Metti nel primo un righello, una foglia e una sciarpa, nel secondo una tazza, una palla e una campanella. Chi crede di avere capito non lo dice: prende un oggetto dell’aula e lo mette nel cerchio giusto, e tu rispondi con la testa. Quando metà classe lo sa, si scrivono le etichette. Il secondo giorno si fa lo stesso con i numeri, e una regola sola non basta mai: 13, 43 e 73 stanno insieme per più di un motivo.',
      note: {
        mistake: 'Scrive un’etichetta vera per un oggetto solo. Trova la parola che va bene per il primo del gruppo e non la prova con gli altri. Oppure ne scrive una così larga, «cose», che ci sta dentro tutto.',
        words: '«Va bene per tutti?» «E quelli di là, perché sono fuori?»',
        watch: 'Ogni etichetta che funziona per tutto il gruppo e lascia fuori gli altri è giusta, anche se non è quella che avevi in mente. Fai controllare la regola con un oggetto nuovo. Per chi fatica a scrivere, una parola sola oppure un disegno.',
      },
    },
    '2:chance-certain-possible': {
      title: 'Esperimento: estraggo e conto',
      objective: 'L’alunno fa una previsione, ripete un’estrazione e confronta quello che è successo con quello che aspettava.',
      routine: 'Davanti a tutti metti in un sacchetto otto gettoni verdi e due gialli, e mostra che non c’è altro. Estrarre un gettone rosso: certo, possibile o impossibile? E uno verde, e uno giallo? Le tre parole si scrivono in tre punti della lavagna. Poi si prevede quale colore uscirà più spesso e si comincia: si estrae senza guardare, una tacca, e il gettone torna dentro. Ogni coppia fa le sue prove e alla fine i risultati si mettono tutti insieme, perché venti estrazioni raccontano poco e duecento raccontano molto di più.',
      note: {
        mistake: 'Dopo quattro verdi di fila è sicuro che adesso tocchi al giallo. Il sacchetto, pensa, si ricorda e fa i turni.',
        words: '«Certo, possibile, impossibile.» «Più probabile non vuol dire sicuro.»',
        watch: 'Il gettone va rimesso ogni volta, altrimenti l’esperimento cambia. Se esce più spesso il colore raro non è un errore, succede: scrivete quello che è uscito davvero. Il grafico di ogni coppia sarà diverso, e proprio di questo si parla.',
      },
    },
  },
};

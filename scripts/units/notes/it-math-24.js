'use strict';
/** Note per l'insegnante, matematica in classe seconda: moltiplicazione, tabelline, divisione (1 gennaio 2027). Scritte in italiano, non tradotte. */
module.exports = {
  loc: 'it',
  points: {
    // ---------- La moltiplicazione (settimane 18-19)
    '2:equal-groups-times': {
      title: 'Gruppi uguali: aggiungo sempre lo stesso',
      objective: 'L’alunno riconosce gruppi con la stessa quantità e trova quanti sono in tutto con un’addizione ripetuta.',
      routine: 'Apparecchiate per una merenda finta: tre piatti, e su ogni piatto nove noci. Quante noci? I bambini contano, e qualcuno dice nove più nove più nove. Scrivilo. Ora sposta una noce da un piatto all’altro: il totale è sempre quello, eppure la scrittura di prima non va più bene. Perché? È la domanda che serve, e vale tutta la mattina. Nella seconda lezione la classe prepara gruppi uguali con quello che trova nell’aula, e un’altra coppia scrive l’addizione.',
      note: {
        mistake: 'Somma i numeri che vede: tre piatti e nove noci, dodici. Non ha ancora capito che uno dei due numeri non conta noci, conta piatti. È lo stesso errore che farà fra pochi giorni con il segno per, se adesso non se ne parla.',
        words: '«In ogni gruppo quanti?» «Quanti gruppi?» «Sono tutti uguali?»',
        watch: 'La seconda scheda porta già il segno ×: leggilo «volte» e non fermarti a spiegare, perché ci torni nella prossima lezione. Le crocette in un cerchio vanno bene come le noci. Una domanda da lasciare in sospeso: si può fare con gruppi da zero?',
      },
    },
    '2:equal-groups-times#dall-addizione-alla-moltiplicazione-il-segno': {
      title: 'Dall’addizione alla moltiplicazione: il segno ×',
      objective: 'L’alunno scrive un’addizione ripetuta come moltiplicazione e legge il segno × con la parola «volte».',
      routine: '«Scrivete in fretta il quattro nove volte, sempre con il più in mezzo.» Le matite corrono, poi si fermano. Che noia! I matematici erano d’accordo con voi, e hanno inventato una scrittura corta. Parti da un caso piccolo, 8 × 2: otto volte un gruppo da due. Ogni bambino lo disegna a modo suo, e i disegni appesi uno accanto all’altro si somigliano tutti. Il giorno dopo il gioco va al contrario: dal segno al disegno, e dal disegno all’addizione.',
      note: {
        mistake: 'Legge 8 × 2 e pensa 8 + 2. Il segno nuovo è soltanto un più un po’ storto.',
        words: '«Otto volte due.» «Il primo dice quante volte, il secondo quanti ogni volta.»',
        watch: 'Qui il primo numero conta i gruppi, e le schede fanno così dall’inizio alla fine. Se il vostro libro lo scrive al contrario, dillo una volta e poi scegli: cambiare a metà confonde più di qualunque spiegazione. Tieni il cartellone con «volte» ben visibile. Nella versione facile i gruppi sono pochi, e si contano ancora con il dito.',
      },
    },
    '2:arrays': {
      title: 'Schieramenti: righe e colonne',
      objective: 'L’alunno descrive uno schieramento con il numero delle righe e quello delle colonne e scrive la moltiplicazione.',
      routine: 'Una confezione di uova vuota, una scatola di acquerelli, la tavoletta di cioccolato disegnata: cose che stanno in riga per non occupare posto. Quante righe? Quante in ogni riga? Con i tappi ogni coppia costruisce uno schieramento di tre righe da sette e poi lo allunga di una riga sola: che cosa è cambiato nella scrittura? Il secondo giorno tu scrivi la moltiplicazione e loro cercano lo schieramento, tra quattro che hai disegnato alla lavagna e che sembrano gemelli.',
      note: {
        mistake: 'Conta due volte il tappo dell’angolo, oppure non sa se dire prima le righe o le colonne e ogni volta cambia.',
        words: '«Le righe sono sdraiate.» «Le colonne stanno in piedi.» «Tre righe da sette.»',
        watch: 'Passare il dito su una riga intera dicendo «una volta sei» aiuta molto. Nella seconda scheda due schieramenti hanno lo stesso totale e solo uno va cerchiato: si guarda quante sono le righe. Lascia i tappi sul banco anche a chi dice di non averne bisogno.',
      },
    },
    '2:arrays#quanti-quadrati-uso-la-moltiplicazione': {
      title: 'Quanti quadrati? Uso la moltiplicazione',
      objective: 'L’alunno divide un rettangolo in quadrati uguali e li conta con una moltiplicazione.',
      routine: 'Il pavimento dell’aula è fatto di piastrelle, e qualcuno vuole sapere quante sono. Contarle tutte? Con i banchi sopra non si può. Basta una riga, e poi basta una colonna: due numeri piccoli, e il resto lo fa il per. Provate su un rettangolo di carta a quadretti con sette quadretti in ogni riga, coprendone una metà con un foglio, come fanno i banchi. I conti tornano anche con quello che non si vede. A quel punto righello e matita, e si traccia.',
      note: {
        mistake: 'Traccia le linee a occhio, storte, e ne vengono quadrati grandi e piccoli. Contandoli a uno a uno il numero cambia ogni volta. Lui dà la colpa al conto, mentre è colpa delle linee.',
        words: '«Una riga quanti?» «E quante righe?» «Da un segno all’altro.»',
        watch: 'La scheda chiede prima la somma delle righe: chi vuole scriva accanto anche la moltiplicazione. Il righello va appoggiato su tutti e due i segni prima di tirare la linea. Chi ha la mano incerta usi la versione con una riga e una colonna già disegnate.',
      },
    },
    '3:commutative#giro-lo-schieramento-3-5-e': {
      title: 'Giro lo schieramento: 3 × 5 e 5 × 3',
      objective: 'L’alunno capisce che scambiando i due fattori il prodotto non cambia.',
      routine: 'Attacca quindici bollini su un cartoncino, tre righe da cinque. «Quanti sono?» Adesso gira il cartoncino di un quarto, piano, davanti a tutti. Nessuno ha aggiunto niente, nessuno ha tolto niente, e le righe sono diventate cinque. Chiedi di scrivere tutte e due le moltiplicazioni e di metterci in mezzo il segno uguale. Ognuno prepara poi il suo cartoncino segreto, lo mostra dritto e poi girato, e i compagni dicono le due scritture.',
      note: {
        mistake: 'Impara che si può girare tutto, e gira anche le sottrazioni: 9 − 4 come 4 − 9.',
        words: '«L’ho solo girato.» «Stesso prodotto, due scritture.» «Vale per il più, vale per il per.»',
        watch: 'La scoperta dimezza il lavoro che viene: chi sa due volte dieci sa già anche dieci volte due. Un disegno di tre file da cinque e uno di cinque file da tre restano comunque due disegni diversi, e in una storia la differenza si sente. Le uguaglianze sulla scheda vanno a coppie.',
      },
    },
    '2:math-vocabulary': {
      title: 'Addendi, somma, differenza, fattori, prodotto',
      objective: 'L’alunno chiama con il loro nome i termini dell’addizione, della sottrazione e della moltiplicazione.',
      routine: 'Ogni bambino ha un cartellino sul petto, un numero davanti e niente sul retro. Chiama in fila 6, +, 7, =, 13 e distribuisci i nomi: tu sei un addendo, tu pure, e tu sei la somma. Poi si formano 15 − 8 = 7 e 4 × 10 = 40, e i nomi cambiano. «Il 7 di prima era un addendo, adesso è la differenza.» Un numero non ha un mestiere suo, ce l’ha quando entra in un’operazione. L’ultimo giro lo guida un alunno con il registro dei nomi in mano.',
      note: {
        mistake: 'Chiama somma qualsiasi risultato, perché è il primo nome che ha imparato.',
        words: '«Che lavoro fa questo numero?» «Fattore per fattore: prodotto.»',
        watch: 'Minuendo e sottraendo si possono leggere sul cartellone ogni volta che servono: capire viene prima di ricordare. Usa tu le parole giuste nelle prossime settimane, e loro le prenderanno senza una lezione apposta. Chi si diverte inventi un indovinello: «la mia somma è 12 e i miei addendi sono uguali».',
      },
    },
    // ---------- Le tabelline (settimane 20-22)
    '3:mult-number-line': {
      title: 'La tabellina è una fila di salti',
      objective: 'L’alunno segna salti uguali sulla linea dei numeri partendo da zero e legge i numeri di arrivo.',
      routine: 'In palestra, sulla linea lunga disegnata con il nastro. Il canguro salta sempre di tre, la rana di due, e chi guarda chiama ad alta voce il numero su cui atterrano. Dopo quattro salti dov’è il canguro? E la rana lo raggiunge mai sullo stesso numero? I bambini se ne accorgono da soli, e vogliono controllare. In classe gli stessi salti si disegnano con archi uguali, sempre a partire dallo zero, e sotto ogni arrivo si scrive il numero.',
      note: {
        mistake: 'Il primo salto lo fa partire da 1. Da lì in poi tutti gli arrivi sono spostati, e la tabellina che viene fuori non assomiglia a nessuna.',
        words: '«Lo zero è la partenza.» «Salti tutti lunghi uguali.» «Terzo salto: dove sei?»',
        watch: 'Il numero dei salti e il numero di arrivo sono due cose diverse: falli dire insieme, «tre salti, sono sul nove». I salti si disegnano senza staccare la matita, e chi si stanca ne fa la metà. Una striscia piegata a fisarmonica va bene al posto della linea.',
      },
    },
    '3:times-tables#la-tabellina-del-2': {
      title: 'La tabellina del 2',
      objective: 'L’alunno conosce la tabellina del 2 e la usa per rispondere anche quando le domande sono in disordine.',
      routine: 'Chi sa già i doppi ha quasi finito. Mettete in fila dieci paia di scarpe lungo il muro: un paio, due scarpe, due paia, e così fino in fondo, toccandole mentre si dice. Al ritorno si conta all’indietro. Poi qualcuno copre un paio con una giacca e chiede: quante scarpe fin qui? Il giorno dopo ognuno costruisce il proprio mazzetto, domanda davanti e risposta dietro, e comincia a dividerlo in due: quelle che so e quelle che sto imparando.',
      note: {
        mistake: 'Recita tutta la fila dall’inizio per trovare un solo risultato. Alla settima volta ha già dimenticato a che punto era.',
        words: '«Sette paia: il doppio di sette.» «Quale sai già bene? Parti da lì.»',
        watch: 'Cinque minuti al giorno valgono più di un’ora al venerdì. Le moltiplicazioni sono scritte con il 2 al secondo posto: tante volte due. Se il vostro libro scrive 2 × 7, dillo il primo giorno: il risultato è lo stesso, e in classe se ne usa uno solo. A chi inciampa dai un appiglio solo, il cinque per due, e da lì avanti o indietro. Le scarpe, se qualcuno non vuole toglierle, si disegnano.',
      },
    },
    '3:times-tables#la-tabellina-del-10-e-quella': {
      title: 'La tabellina del 10 e quella del 5',
      objective: 'L’alunno conosce le tabelline del 10 e del 5 e usa la prima per ricordare la seconda.',
      routine: 'Mani aperte sul banco. Ogni mano vale cinque, e la fila intera conta passando di mano in mano: un’onda che attraversa l’aula. Seconda volta: si alzano le mani a due a due, e adesso si conta per dieci. Quante decine fanno quattro mani? E sei? Ecco il segreto che lega le due tabelline, e conviene farlo scoprire prima di dirlo. Il giorno seguente si guardano le ultime cifre: nella tabellina del 5 ce ne sono soltanto due, e si danno il cambio.',
      note: {
        mistake: 'Attacca uno zero a ogni risultato, anche nella tabellina del 5, perché con il 10 funzionava così bene.',
        words: '«Due mani, una decina.» «Finisce con zero o con cinque.» «È la metà.»',
        watch: 'Le schede sono due, una per tabellina, e il 10 viene per primo. Per la tabellina del 5 tenete in vista l’orologio, che tra qualche settimana servirà: i minuti si contano proprio così. Un foglio con tutte le risposte sul banco non è un imbroglio, è un aiuto che dura poco.',
      },
    },
    '2:skip-count-3-4': {
      title: 'Conto per 3 e per 4',
      objective: 'L’alunno continua una fila di numeri saltando di 3 o di 4 e trova quelli che mancano.',
      routine: 'In piedi, ognuno accanto al suo banco. Si conta a bassa voce e ogni terzo numero si dice forte, battendo un piede: uno, due, TRE. Al secondo giro i numeri piano si pensano soltanto, e si sente solo il passo lungo. Scrivi i numeri forti alla lavagna mentre la classe li dice. Nella seconda lezione si passa al quattro, con un battito in più, e si scopre che certi numeri stanno in tutte e due le file. Cerchiateli: che cosa hanno di speciale?',
      note: {
        mistake: 'Aggiunge bene finché la decina non cambia, poi perde un passo. Dopo il 27 dice 31, oppure 29.',
        words: '«Tre avanti.» «Controlla il salto prima e quello dopo.»',
        watch: 'Sulla scheda i numeri mancanti possono stare in mezzo o in fondo, e il primo numero della fila quasi mai è lo zero: fate insieme la prima riga. La tavola del 100 colorata di tre in tre fa un disegno a scalini che vale la pena di guardare. Chi sbaglia una casella trascina l’errore fino in fondo, quindi si controlla a metà.',
      },
    },
    '3:times-tables#la-tabellina-del-3': {
      title: 'La tabellina del 3',
      objective: 'L’alunno conosce la tabellina del 3 e ricostruisce un risultato dimenticato partendo da uno vicino.',
      routine: 'Triangoli di bastoncini, oppure di cannucce tagliate, appoggiati sul banco e non incollati. Uno ne vuole tre, due ne vogliono sei, e per dieci triangoli quanti bastoncini ci devono essere nella scatola? Costruite, contate, scrivete la fila in verticale sul quaderno. Nella lezione dopo la fila si impara a pezzi: prima i risultati già noti, quelli del 2, del 5 e del 10 con i fattori scambiati, che si colorano di giallo. Quelli ancora bianchi sono pochi, e su quelli si lavora.',
      note: {
        mistake: 'Confonde due risultati vicini, in fondo alla fila, e li scambia sempre nello stesso modo. A forza di ripeterli scambiati li ha imparati così, e bisogna smontarli uno alla volta. La fila detta in coro non basta.',
        words: '«Questa quale ti ricorda?» «Tre in più, tre in meno.»',
        watch: 'Meglio due o tre moltiplicazioni nuove per volta che la fila intera. Nella versione difficile manca un fattore, e si cerca quante volte. Chi studia a casa lo faccia a voce con qualcuno, in cucina o sul tram, per poco tempo.',
      },
    },
    '3:times-tables#la-tabellina-del-4': {
      title: 'La tabellina del 4',
      objective: 'L’alunno conosce la tabellina del 4 e la ricava raddoppiando due volte.',
      routine: 'Piega un foglio a metà: due parti. Piegalo ancora: quattro. Raddoppiare il doppio, ecco la tabellina di oggi. Scrivi 12 alla lavagna, e accanto la classe scrive il doppio, e accanto ancora il doppio. «È quattro volte dodici!» Provate con altri tre numeri e controllate con una fila di quadrati di carta, quattro lati ciascuno. Il giorno dopo si gioca a tombola con i risultati della tabellina: chi chiama dice la moltiplicazione e mai il numero.',
      note: {
        mistake: 'Raddoppia una volta sola e si ferma, e così quattro volte gli viene uguale a due volte. Il secondo raddoppio non si vede, e a lui pare di avere finito.',
        words: '«Doppio, e ancora doppio.» «Gira i due numeri: in quale ordine lo sai già?»',
        watch: 'Chi non è sicuro sui doppi sopra il 10 ha bisogno di quelli, e non della tabellina: dedicateci dieci minuti. Nella tombola ogni casella va coperta con un foglietto, perché le cartelle si usano di nuovo. I risultati sono tutti pari, e prima o poi qualcuno lo fa notare.',
      },
    },
    '2:tables-1-to-5-and-10-mixed': {
      title: 'Tabelline mescolate: 2, 3, 4, 5 e 10',
      objective: 'L’alunno risponde a memoria a moltiplicazioni di tabelline diverse e le usa in un problema.',
      routine: 'Il gioco delle sedie, ma nessuno esce e le sedie restano al loro posto. Su ogni banco c’è un cartoncino con una moltiplicazione; finché suona la musica si cammina piano, quando si ferma ci si siede al posto più vicino, si legge e si risponde al vicino di destra, che controlla. Le tabelline arrivano tutte insieme, e questo è il difficile. Tra i cartoncini infila 1 × 7 e 0 × 6, che fanno discutere parecchio: zero gruppi da sei, quante cose ci sono? L’ultima parte è più calma, due problemi da leggere e una moltiplicazione da scrivere.',
      note: {
        mistake: 'Zero volte sei gli viene sei. «Non ho fatto niente, quindi resta com’era»: è quello che succede nell’addizione, e qui non succede.',
        words: '«Zero scatole, zero biscotti.» «Una volta sola.» «Quale tabellina ti serve?»',
        watch: 'Segna per ogni bambino le due o tre che non arrivano: su quelle si lavora, le altre riposano. Nei problemi fai dire prima quanti gruppi e quanti in ogni gruppo. Le tabelline del 6, del 7, dell’8 e del 9 aspettano la terza, e nessuno resta indietro se non le sa. Il tempo non si misura.',
      },
    },
    // ---------- La divisione (settimane 23-24)
    '2:share-and-group': {
      title: 'Distribuisco in parti uguali',
      objective: 'L’alunno divide una quantità in parti uguali e dice quanto tocca a ogni parte.',
      routine: 'Diciotto cracker e tre piatti. Una bambina fa la cameriera: uno a te, uno a te, uno a te, e si ricomincia dal primo. La classe deve fermarla se sbaglia giro. Quanti ne ha ognuno? Tutti lo stesso numero? Prova a mano, in silenzio, senza contare prima. Poi la domanda cattiva: e se i piatti fossero due soltanto, ne toccherebbero di più? Il giorno dopo la stessa cosa con la matita, un trattino alla volta, dentro i contenitori disegnati.',
      note: {
        mistake: 'Dà a occhio, una manciata per piatto, e poi aggiusta. Il conto qualche volta torna per fortuna. Allora il metodo sembra buono, e la volta dopo ci riprova.',
        words: '«Uno per uno, a giro.» «A ognuno lo stesso.» «È rimasto qualcosa fuori?»',
        watch: 'Ogni oggetto già dato va cancellato con una barretta, altrimenti si distribuisce due volte. Qui le divisioni vengono sempre senza resto. Se un bambino chiede che cosa si fa quando avanza qualcosa, fateglielo raccontare con i cracker, e per il resto ci sarà la terza.',
      },
    },
    '2:share-and-group#raggruppo-quanti-gruppi-vengono': {
      title: 'Raggruppo: quanti gruppi vengono?',
      objective: 'L’alunno forma gruppi con la stessa quantità e conta quanti gruppi vengono.',
      routine: 'Oggi si conosce la quantità di ogni gruppo e non si sa quanti gruppi saranno. Quindici matite, cinque in ogni astuccio: quanti astucci servono? Si riempie il primo, si chiude, si passa al secondo. Mettete sul banco accanto la storia di ieri, tre piatti e diciotto cracker, e confrontate: che cosa sapevo allora, che cosa so adesso? Nell’altra lezione le coppie ricevono un sacchetto di tappi e una regola sola, «gruppi da tre» oppure «gruppi da cinque», e scoprono se tutti trovano posto.',
      note: {
        mistake: 'Risponde con la quantità di un gruppo e non con il numero dei gruppi: «cinque», dice, guardando un astuccio. Il conto era giusto.',
        words: '«Che cosa sto contando, matite o astucci?» «Quante volte ci sta?»',
        watch: 'Fai numerare i gruppi man mano che si chiudono, e la risposta è l’ultimo numero scritto. Sulla scheda i gruppi sono già fatti: si contano i cerchi grandi, con calma. Chi ha voglia di altro può cercare tutti i modi di sistemare ventiquattro tappi senza che ne avanzi uno.',
      },
    },
    '3:division-sharing': {
      title: 'Il segno : divido tutto',
      objective: 'L’alunno scrive una divisione con il segno : e la legge come distribuzione in parti uguali.',
      routine: 'Scrivi 22 : 2 e domanda chi sa leggerlo. Qualcuno dirà «due punti», e ha ragione: è la stessa punteggiatura, con un altro lavoro. Ventidue diviso due. Due bambini si dividono ventidue cartoncini davanti a tutti, e la classe scrive quello che vede, pezzo per pezzo: quanti erano, in quanti si divide, quanti a ognuno. La seconda mattina si parte dalla scrittura e si inventa la storia, e sono ammessi pirati, cuochi e astronauti purché facciano parti uguali.',
      note: {
        mistake: 'Scrive i numeri nell’ordine in cui li sente: «in due si dividono ventidue cartoncini» diventa 2 : 22.',
        words: '«Prima tutto, poi in quante parti.» «Ventidue diviso due.» «A ognuno?»',
        watch: 'Nella sottrazione e nella divisione si comincia dal numero che si ha in mano: un cartellone con le due frasi vicine aiuta. Il disegno con i contenitori serve ancora, e non c’è fretta di toglierlo. A voce alta si dice «diviso», mai «due punti».',
      },
    },
    '3:mult-div-relationship#moltiplicazione-e-divisione-sono-legate': {
      title: 'Moltiplicazione e divisione sono legate',
      objective: 'L’alunno usa una moltiplicazione che conosce per trovare le due divisioni collegate.',
      routine: 'Uno schieramento sulla lavagna, tre righe da dieci. Con la mano larga raccogli le righe: quante? Poi con la mano stretta scendi lungo una colonna. Sono trenta in tutto, e da questo disegno solo escono quattro scritture, due con il per e due con il diviso. Chi le trova tutte? Una squadra le detta, l’altra le controlla sul disegno. Infine cancella lo schieramento e lascia i tre numeri, 3, 10 e 30, come si faceva in prima con le famiglie del più e del meno.',
      note: {
        mistake: 'Nelle divisioni mette davanti il numero piccolo, perché nelle moltiplicazioni l’ordine non importava e nessuno protestava. Trenta, che è il più grande, finisce sempre in fondo.',
        words: '«Chi è tutto?» «Quante volte il tre sta nel trenta?» «Da un disegno, quattro scritture.»',
        watch: 'La divisione si risolve pensando alla tabellina: «tre per quanto fa trenta?». Chi la sa così non ha bisogno di distribuire niente. Nella scheda ogni schieramento ha il suo gruppo di quattro operazioni, e tre numeri soltanto. Colorare allo stesso modo il totale, dappertutto, rende la cosa evidente.',
      },
    },
    '2:choose-the-operation': {
      title: 'Quale operazione? + − × :',
      objective: 'L’alunno legge un problema, sceglie tra quattro operazioni e spiega la scelta.',
      routine: 'Quattro angoli dell’aula, quattro segni grandi. Leggi una storia brevissima, senza chiedere il risultato: «Cinque bambine portano due palloni ciascuna». Ognuno cammina verso l’angolo che gli sembra giusto, e chi è arrivato dice perché. Spesso gli angoli pieni sono due, e discutere è il lavoro vero. Nella seconda lezione le storie le scrivono i bambini, una per segno, e si leggono ai compagni coprendo il segno con un dito.',
      note: {
        mistake: 'Sceglie guardando i numeri. Due numeri grandi: più o meno. Uno grande e uno piccolo: diviso.',
        words: '«Che cosa succede nella storia?» «Gruppi uguali?» «Metto insieme, tolgo, ripeto, divido.»',
        watch: 'Un disegno veloce prima di cerchiare il segno evita metà degli errori. Alcune storie si possono risolvere in due modi, per esempio con un’addizione ripetuta: il risultato è giusto e si accetta, poi si cerca insieme la scrittura più corta. La versione difficile chiede a volte due operazioni, e va bene per lavorare a coppie.',
      },
    },
  },
};

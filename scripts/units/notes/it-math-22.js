'use strict';
/** Note per l'insegnante, matematica in classe seconda: calcoli in colonna, problemi (1 gennaio 2027). Scritte in italiano, non tradotte. */
module.exports = {
  loc: 'it',
  points: {
    // ---------- Addizioni e sottrazioni in colonna (settimane 7-9)
    '2:column-method': {
      title: 'In colonna senza cambio',
      objective: 'L’alunno incolonna due numeri di due cifre e calcola addizioni e sottrazioni senza cambio, partendo dalle unità.',
      routine: 'Con il nastro adesivo dividi il pavimento in due corsie, da e u. Quattro bambini con un cartello ciascuno diventano 43 + 25: chi ha le unità si mette nella corsia delle unità, e chi sbaglia corsia se ne accorge guardando chi ha davanti. «Chi parla per primo?» Le unità, sempre. Nella stessa posizione si prova anche 78 − 36. Poi il quaderno: un quadretto per ogni cifra, il segno a sinistra, la riga sotto. Le prime due operazioni le scrivete tutti insieme.',
      note: {
        mistake: 'Incolonna da sinistra, come quando scrive una parola: il 5 di 43 + 5 finisce sotto il 4. Il risultato è 93. Nessuno gli ha ancora detto che qui si parte dal fondo.',
        words: '«Unità sotto unità.» «Comincio da destra.» «Ogni cifra ha la sua corsia.»',
        watch: 'In questa lezione non c’è nessun cambio, e va bene così: serve la mano, non la testa. Guarda i quaderni da vicino, perché un quadretto saltato adesso diventa un errore fra due settimane. La scheda con le sottrazioni è per il secondo giorno.',
      },
    },
    '2:add-with-blocks': {
      title: 'Addizioni con i blocchi: cambio 10 unità',
      objective: 'L’alunno somma due numeri con barre e cubetti e cambia dieci unità con una decina quando le unità sono dieci o più.',
      routine: 'I mazzetti di settembre escono dalla scatola. Un banco prepara 47, il banco vicino 26, e si mettono insieme: sei mazzetti e tredici cannucce sciolte. Tredici sciolte non si possono lasciare così. Un elastico, dieci cannucce legate, e i mazzetti diventano sette. Fai rifare lo stesso lavoro con il disegno, barrette e puntini nella tabella, cerchiando i dieci puntini che se ne vanno. Chi gioca con i blocchi veri e chi disegna raccontano la stessa storia.',
      note: {
        mistake: 'Cerchia i dieci puntini, disegna la barretta nuova e si dimentica di togliere i puntini cerchiati. Li conta due volte, e il totale cresce di dieci.',
        words: '«Dieci unità escono, una decina entra.» «Quante sciolte sono rimaste?»',
        watch: 'Cannucce, blocchi, abaco, regoli: quello che avete va bene, e con niente in mano si disegna. Il gesto del cambio si dice sempre a voce alta. Nella seconda scheda i blocchi sono già disegnati, e lì bisogna solo contare con ordine e scrivere il totale. Un foglietto sopra i cubetti già contati aiuta molto.',
      },
    },
    '1:column-addition-with-a-carry': {
      title: 'Il riporto: dove scrivo la decina in più?',
      objective: 'L’alunno riconosce quando un’addizione in colonna chiede il riporto e scrive la decina in più sopra la colonna delle decine.',
      routine: 'Alla lavagna 38 + 24, in colonna, e accanto gli stessi numeri con le cannucce. Otto e quattro, dodici: due sciolte restano, un mazzetto nasce. Dove lo scrivo? I bambini propongono, e qualcuno vorrà scrivere 12 tutto intero sotto le unità. Provate: viene fuori un numero enorme, e con le cannucce davanti si vede che non può essere. Allora il piccolo 1 trova casa sopra le decine. Nell’ora seguente lancia operazioni a voce: la classe alza la mano soltanto se serve il riporto, senza calcolare il resto.',
      note: {
        mistake: 'Il piccolo 1 lo scrive in alto, ben visibile, e poi se ne dimentica quando somma le decine.',
        words: '«Due li scrivo, uno lo riporto.» «Quanto vale questo piccolo uno?» «Una decina.»',
        watch: 'La domanda «serve il riporto?» viene prima del calcolo: basta guardare le unità. Attenzione a chi riporta sempre, per abitudine, anche quando le unità insieme sono meno di dieci. Fai leggere a voce la decina riportata insieme alle altre.',
      },
    },
    '3:column-regrouping#addizioni-in-colonna-con-il-riporto': {
      title: 'Addizioni in colonna con il riporto',
      objective: 'L’alunno calcola in colonna addizioni con il riporto entro il 100 e controlla se il risultato è possibile.',
      routine: 'Prima del calcolo, una scommessa: 49 + 23 supera 70? Ognuno decide e si mette da un lato dell’aula, sì o no. Un bambino calcola alla lavagna parlando, gli altri seguono sul quaderno, e alla fine si guarda chi aveva ragione. Da quel momento la stima diventa il primo passo di ogni operazione. Nella seconda lezione si correggono due calcoli preparati da te, uno giusto e uno con il riporto dimenticato, e la classe fa il medico: dove gli fa male?',
      note: {
        mistake: 'Scrive 612 in fondo a 49 + 23: sei decine, dodici unità, una accanto all’altra. Le due colonne, per lui, sono due operazioni separate che non si parlano.',
        words: '«Può venire seicento?» «Prima stimo.» «Il piccolo uno l’hai contato?»',
        watch: 'Poche operazioni, fatte bene, con il riporto scritto piccolo ma leggibile. Qui il cambio c’è in ogni esercizio, perciò ogni tanto inserisci tu alla lavagna un’addizione che non lo chiede.',
      },
    },
    '2:subtract-with-blocks': {
      title: 'Sottrazioni con i blocchi: apro una decina',
      objective: 'L’alunno sottrae con barre e cubetti e apre una decina quando le unità non bastano.',
      routine: 'Un bambino ha 52 cannucce, cinque mazzetti e due sciolte. Ne deve dare via 27. I due mazzetti li consegna subito, ma sette sciolte non le ha. Lasciate che ci pensi lui: prima o poi la mano va all’elastico. Un mazzetto aperto, dodici sciolte, e il conto si può fare. Ripetete la scena con altri due bambini e altri numeri, sempre con la stessa domanda prima di cominciare: le unità bastano? Sulla scheda la domanda è stampata, e si risponde prima di toccare i disegni.',
      note: {
        mistake: 'Le unità non bastano, e allora toglie quelle che ha e si ferma. Due via, ne mancavano cinque, pazienza. Il mazzetto chiuso gli sembra intoccabile.',
        words: '«Bastano le unità?» «Apro una decina.» «Ho ancora cinquantadue, solo messe in un altro modo.»',
        watch: 'Il punto delicato è proprio l’ultima frase: aprire un mazzetto non cambia il numero. Fai contare di nuovo tutto, una volta, perché se ne convincano. I blocchi stampati sulla seconda scheda si possono cancellare con una crocetta.',
      },
    },
    '3:column-regrouping#sottrazioni-in-colonna-prestito-entro-il-100': {
      title: 'Sottrazioni in colonna con il prestito',
      objective: 'L’alunno calcola in colonna sottrazioni con il prestito entro il 100 e le controlla con l’addizione.',
      routine: 'Tre giorni per la cosa più difficile dell’autunno. Il primo si lavora in due su 64 − 28: uno muove le cannucce, l’altro scrive ogni gesto in colonna. Il 6 diventa 5, il 4 diventa 14, e sul foglio si legge tutta la manovra. Il secondo giorno senza cannucce, con la lavagna divisa in quattro e quattro alunni che calcolano mentre gli altri leggono ad alta voce. L’ultimo giorno si prova un numero con lo zero, 70 − 34, e si impara la prova: sommando i due numeri in basso deve tornare quello in alto.',
      note: {
        mistake: 'In 64 − 28 toglie il 4 dall’8, perché «dal più grande si toglie il più piccolo», e scrive 44. È l’errore più comune di tutta la seconda, e nasce da una regola che ha funzionato per un anno intero.',
        words: '«Da quattro non posso togliere otto.» «Prendo una decina in prestito.» «Faccio la prova.»',
        watch: 'Il numero barrato e quello nuovo vanno scritti chiari, non uno sopra l’altro. Prestito o cambio sono due parole per lo stesso gesto: scegli quella del vostro libro e usa sempre la stessa. Quando un bambino si perde, rimettigli in mano le cannucce senza farne un passo indietro. La prova con l’addizione toglie molte incertezze, e i bambini smettono di chiedere se è giusto.',
      },
    },
    '2:column-method#tre-e-quattro-addendi-in-colonna': {
      title: 'Tre e quattro addendi in colonna',
      objective: 'L’alunno somma in colonna tre o quattro numeri e cerca tra le unità due cifre che fanno dieci.',
      routine: 'Tre classi vanno in biblioteca: 16 bambini, 27 e 14. Ci staranno tutti nella sala da sessanta posti? Scrivi i tre numeri in colonna e, prima di cominciare, chiedi di guardare soltanto le unità. Sei e quattro fanno dieci, e sette: il conto è quasi finito. Qualcuno preferisce andare in ordine dall’alto in basso, e arriva allo stesso numero con più fatica. Inventate insieme un’altra colonna in cui la coppia che fa dieci sia nascosta bene.',
      note: {
        mistake: 'Con tre numeri scrive sempre 1 come riporto, anche quando le unità fanno più di venti. L’uno gli è rimasto nella mano.',
        words: '«Cerca chi fa dieci.» «Ventidue: quante decine riporto?»',
        watch: 'Un segnetto leggero sulle due cifre che fanno dieci evita di contarle due volte. Gli esercizi sono otto: quattro oggi sono abbastanza per quasi tutti. Nella versione più facile non c’è riporto, e chi lavora lì può fare lo stesso la caccia al dieci.',
      },
    },
    // ---------- Problemi (settimane 10-12)
    '2:two-step-word-problems': {
      title: 'Domanda, operazione, risposta',
      objective: 'L’alunno legge un problema, riconosce o scrive la domanda, sceglie l’operazione e risponde con una frase.',
      routine: 'Scrivi alla lavagna: «Nell’armadio ci sono 52 quaderni. Le classi ne prendono 17». E poi niente. I bambini aspettano, e dopo un po’ qualcuno protesta: manca la domanda! Raccoglietene due o tre, ce n’è più di una. Solo allora compaiono le altre righe, operazione e risposta, e la risposta è una frase con dentro la parola quaderni. Il giorno dopo leggi tu quattro problemi, uno alla volta, e le coppie mostrano in silenzio il segno: più o meno, con le dita.',
      note: {
        mistake: 'Cerca nel testo la parola magica. Se trova «in più» somma, se trova «via» toglie, e del resto della storia non si cura.',
        words: '«Che cosa so già?» «Che cosa mi chiedono?» «Rispondo con una frase.»',
        watch: 'Il numero da solo non è una risposta: trentacinque che cosa? Il quaderno può avere quattro righe fisse, DATI, DOMANDA, OPERAZIONE, RISPOSTA, anche dove la scheda ne stampa meno. A chi legge ancora piano il testo lo legge un compagno, e il ragionamento resta suo.',
      },
    },
    '2:two-step-word-problems#disegno-il-problema-con-le-barre': {
      title: 'Disegno il problema con le barre',
      objective: 'L’alunno rappresenta un problema con una barra divisa in due parti e mette il punto interrogativo su quello che cerca.',
      routine: 'Una striscia di carta lunga quanto la lavagna, e una piega che la divide in due pezzi diversi. Racconta: «Nel parcheggio delle biciclette ce n’erano 23. Ne arrivano altre, e adesso sono 51». Dove scrivo 23? E 51, che è tutto? Resta un pezzo senza numero, e lì va il punto interrogativo. Guardando la striscia quasi tutti vedono che si può togliere, anche se nella storia le biciclette arrivano. Con una seconda storia la striscia si disegna sul quaderno, due righe di matita e via.',
      note: {
        mistake: 'Nella storia qualcosa arriva, dunque somma: 23 più 51. Il totale era già scritto nel testo, e lui lo usa come se fosse una parte.',
        words: '«Quale numero è tutto intero?» «Il punto interrogativo sta sulla parte che non so.»',
        watch: 'La barra non deve essere precisa al quadretto: basta che la parte più grande si veda. Chiedi sempre di raccontare la storia indicando la barra con il dito, prima di scrivere l’operazione.',
      },
    },
    '2:two-step-word-problems#quanti-erano-all-inizio': {
      title: 'Quanti erano all’inizio?',
      objective: 'L’alunno trova la quantità iniziale di una storia in cui si conosce soltanto quello che è successo dopo.',
      routine: 'La storia comincia dalla fine, come un film che torna indietro. Metti dei gessetti in una scatola senza dire quanti, ne togli 12 davanti a tutti, poi la classe conta quelli rimasti: 25. Quanti erano prima? Una bambina rimette dentro i 12 e si verifica. «Ne ho tolti, eppure per saperlo ho aggiunto.» È una frase strana, e vale la pena di farla ripetere a più voci. La volta dopo si prova il caso contrario: qualcosa è stato aggiunto, e si torna indietro togliendo.',
      note: {
        mistake: 'Segue il verbo. Hanno tolto, quindi toglie anche lui: 25 meno 12. Il risultato è più piccolo di quello che è rimasto nella scatola, e non se ne accorge.',
        words: '«Torniamo indietro.» «All’inizio erano di più o di meno?»',
        watch: 'La seconda domanda delle parole giuste va fatta prima del calcolo, ogni volta. Chi si confonde metta in scena la storia con i tappi, al rovescio. Sulla scheda l’operazione può essere scritta in due modi, per esempio ▢ − 12 = 25 oppure 25 + 12: accetta tutti e due.',
      },
    },
    '2:two-step-word-problems#quanti-in-piu-quanti-in-meno': {
      title: 'Quanti in più, quanti in meno?',
      objective: 'L’alunno confronta due quantità con due barre e trova la differenza oppure una delle due quantità.',
      routine: 'Due strisce di carta una sotto l’altra, allineate a sinistra: i voti per il gioco della settimana, 34 per la palla prigioniera e 19 per la campana. Il pezzo che sporge è la risposta. Il secondo giorno cambia la domanda: conosco la striscia corta e so che l’altra è lunga 8 in più. La disegno, e poi calcolo. Il terzo giorno ogni gruppo riceve una frase sola, «in meno» o «in più», e costruisce un problema per un altro gruppo, che deve risolverlo disegnando.',
      note: {
        mistake: '«In più» vuol dire più, e somma. Alla domanda «quanti voti in più?» risponde con il totale, e un totale non confronta niente.',
        words: '«Chi ne ha di più?» «Quanto sporge?» «In meno: la barra è più corta.»',
        watch: 'Tre giorni servono, perché sono tre domande diverse che si somigliano. Fai dire prima quale barra è la più lunga. Nella versione difficile le barre si disegnano da sé. Confrontate voti, oggetti, pagine lette da un personaggio, mai i bambini tra loro.',
      },
    },
    '2:two-step-word-problems#problemi-con-due-operazioni': {
      title: 'Problemi con due operazioni',
      objective: 'L’alunno risolve un problema in due passaggi e usa il primo risultato per il secondo.',
      routine: 'Teatro dell’autobus, con le sedie in fila: partono 30 passeggeri finti, 14 scendono alla scuola, 9 salgono in piazza. Una persona sola scrive, gli altri recitano. Dopo la prima fermata si congela la scena: quanti sono adesso? Quel numero, trovato a metà strada, serve per ripartire. Il secondo giorno la scena si fa con due freccette sul quaderno, e il terzo si lavora con i dati scritti in colonna. Nell’ultima scheda c’è una scatola di uova: per ora va benissimo un’addizione ripetuta, perché il segno per arriva dopo le vacanze.',
      note: {
        mistake: 'Fa la prima operazione, trova un numero e si ferma. Ha lavorato, ha un risultato, il problema per lui è finito.',
        words: '«Che cosa è successo prima? E poi?» «Hai risposto alla domanda?»',
        watch: 'Rileggere la domanda alla fine è metà del lavoro. In qualche problema le strade sono due: togliere una spesa alla volta, oppure sommare le spese e togliere tutto insieme. Se escono tutte e due, mettetele vicine alla lavagna e guardatele con calma.',
      },
    },
    '2:ask-and-write-story-problems': {
      title: 'Che cosa posso calcolare? Invento la domanda',
      objective: 'L’alunno inventa una domanda adatta ai dati, scrive l’operazione e risponde.',
      routine: 'Porta un volantino, un orario, la locandina di una festa: roba vera, piena di numeri. Che cosa si può chiedere? In cinque minuti nascono domande buone e domande impossibili, tipo di che colore è il furgone, e anche queste servono, perché si capisce che cosa manca. Poi la coppia sceglie due numeri e scrive il proprio problema su un cartoncino, con la soluzione dietro. Il secondo giorno i cartoncini girano per i banchi: ogni problema risolto riceve la firma di chi l’ha risolto.',
      note: {
        mistake: 'Scrive una domanda che ha già la risposta nel testo: «Quante pagine ha il libro?». Per lui una domanda è una domanda, e che non ci sia niente da calcolare non lo nota.',
        words: '«Si può calcolare o si legge soltanto?» «Quale dato mi serve?»',
        watch: 'Le domande giuste sono più di una e le risposte pure: nella correzione si guarda se domanda, operazione e risposta vanno d’accordo. Dove ci sono scatole tutte uguali si può sommare più volte lo stesso numero. Tieni i cartoncini migliori, diventano i problemi delle settimane dopo.',
      },
    },
  },
};

'use strict';
/** Note per l'insegnante, matematica in classe terza: tabelline, divisione, moltiplicazioni e divisioni in colonna (1 gennaio 2027). Scritte in italiano, non tradotte. */
module.exports = {
  loc: 'it',
  points: {
    // ---------- Le tabelline del 6, del 7, dell'8 e del 9 (settimane 7-10)
    '3:times-tables': {
      title: 'Ripasso le tabelline che so già',
      objective: 'L’alunno dice a memoria le tabelline del 2, 3, 4, 5 e 10 e riconosce quali prodotti deve ancora imparare.',
      routine: 'Ognuno disegna sul quaderno una griglia di dieci per dieci con i numeri sui bordi e colora in giallo tutti i prodotti che sa già senza contare. Prima le righe del 2, del 5 e del 10, poi quelle del 3 e del 4. E le colonne? Girando il quaderno ci si accorge che si possono colorare anche loro. Alla fine contate le caselle rimaste bianche: sono sedici in tutto, se avete colorato anche la riga dell’1, e molte sono gemelle. Il giallo è già tanto. Appendete una griglia grande, che si riempirà settimana dopo settimana.',
      note: {
        mistake: 'Davanti a 3 × 9 salta di nove in nove e si perde, perché la tabellina del 9 non l’ha ancora studiata. Girato, 9 × 3, lo saprebbe già.',
        words: '«Quali so già?» «Se so tre per otto, so anche otto per tre.»',
        watch: 'Il foglio comprende anche 6 × 7 e 7 × 7, quello di uscita 8 × 9 e 6 × 8: sono tra le caselle ancora bianche. Falli cerchiare e lasciare per ultimi; chi non li sa li salta, e li ritroverà nelle prossime settimane. Guarda chi conta ancora sulle dita il 3 e il 4: con loro si ripassa cinque minuti al giorno, sempre la stessa riga, finché il giallo arriva.',
      },
    },
    '3:times-tables#la-tabellina-del-6-e-quella': {
      title: 'La tabellina del 6 e quella del 7 con i trucchi',
      objective: 'L’alunno costruisce le tabelline del 6 e del 7 partendo da quella del 5 e comincia a ricordarle.',
      routine: 'Metti sulla lavagna otto file di cinque calamite, e accanto a ogni file aggiungi una calamita di un altro colore. Quante sono adesso? Quaranta, e poi le otto nuove. La classe ha appena fatto otto per sei senza averlo imparato. Il giorno dopo le calamite nuove per ogni fila diventano due, ed ecco il 7. Chiedi ogni volta la stessa cosa: quale parte sapevo, quale ho aggiunto? L’ultimo giorno ciascuno sceglie i due prodotti che gli scappano e li scrive su un segnalibro.',
      note: {
        mistake: 'Per passare da 8 × 5 a 8 × 6 aggiunge 6, non 8: aggiunge il numero che ha appena letto e non una calamita per ogni fila.',
        words: '«Parto dal cinque.» «Una in più per ogni fila.» «Otto file, otto in più.»',
        watch: 'Il primo foglio ha la tabellina del 6 in ordine, il secondo le scomposizioni stampate riga per riga. Chi lavora sul foglio con i trucchi deve dire a voce che cosa significa il pezzo aggiunto, altrimenti riempie soltanto caselle. Impararla a memoria viene dopo, e viene più in fretta.',
      },
    },
    '3:times-tables#mi-alleno-con-la-tabellina-del': {
      title: 'Mi alleno con la tabellina del 7',
      objective: 'L’alunno ricostruisce ogni prodotto della tabellina del 7 da uno vicino che conosce e lo dice sempre più in fretta.',
      routine: 'Quanti giorni ci sono in quattro settimane? La tabellina del 7 sta appesa in ogni classe, ed è il calendario. Prendete un mese che comincia di lunedì, coprite i nomi dei giorni e contate le domeniche: sette, quattordici, ventuno. Poi si gioca a mosca cieca con i numeri, ma restando seduti: un bambino chiude gli occhi, la classe indica in silenzio una settimana, lui chiede «prima o dopo la quinta?» con poche domande trova la settimana e dice il prodotto. Ripetete il giorno seguente con le settimane scritte alla rovescia.',
      note: {
        mistake: 'Recita bene la fila dall’inizio, ma a 8 × 7 deve ripartire da uno: conosce la canzone, non ancora i numeri.',
        words: '«Cinque settimane sono trentacinque giorni.» «Una settimana in più, una in meno.»',
        watch: 'I prodotti del foglio sono in ordine e chi è furbo somma ogni volta sette: lasciaglielo fare, ma poi interroga in ordine sparso. Tre domande al giorno, fatte in fila per la mensa, valgono più di una pagina intera. Le risposte lente ma ragionate meritano lo stesso «giusto».',
      },
    },
    '3:times-tables#la-tabellina-dell-8': {
      title: 'La tabellina dell’8',
      objective: 'L’alunno trova i prodotti della tabellina dell’8 raddoppiando quelli del 4 e li ricorda.',
      routine: 'Raddoppia, raddoppia, raddoppia. Una striscia di carta lunga piegata in due, ancora in due, ancora in due: quante parti? Otto. Scrivi 6 e fai partire il telefono senza fili dei doppi, con tre bambini in fila: il primo dice dodici, il secondo ventiquattro, il terzo quarantotto. Che cosa abbiamo calcolato? Tre doppi uno dopo l’altro sono «per otto». Ogni gruppo prova con il suo numero e controlla sulla tabellina. Nella lezione dopo il telefono parte dal secondo bambino: chi sa il 4 raddoppia una volta sola.',
      note: {
        mistake: 'Si ferma dopo il secondo doppio e dice che 6 × 8 fa 24: ha trovato per quattro, e manca ancora un raddoppio.',
        words: '«Per quattro, e poi il doppio.» «Quanti raddoppi ho fatto?»',
        watch: 'Il doppio di 28 o di 36 è il punto dove molti si bloccano, e non c’entra la tabellina: lì serve un foglietto. Domanda da tenere pronta: perché tutti i risultati di questa riga sono pari? Chi risponde «perché sono doppi» ha capito più di chi la recita.',
      },
    },
    '3:times-tables#la-tabellina-del-9': {
      title: 'La tabellina del 9',
      objective: 'L’alunno trova i prodotti della tabellina del 9 togliendo dalla decina intera e scopre le sue regolarità.',
      routine: 'Scrivete la tabellina del 9 in colonna, uno sotto l’altro i risultati, e poi zitti per un minuto a guardare. Che cosa notate? Le decine salgono, le unità scendono; le due cifre insieme fanno sempre nove; 18 e 81, 27 e 72 sono gli stessi numeri scritti al contrario. Ogni scoperta prende il nome di chi l’ha fatta. Dopo viene il perché: una fila di dieci posti con uno vuoto, e poi un’altra, e un’altra ancora. E se le file fossero sette, quanti posti sarebbero occupati?',
      note: {
        mistake: 'Per 6 × 9 calcola 60 − 9 e trova 51: toglie nove, mentre manca un posto per ognuna delle sei file.',
        words: '«Dieci per ognuno, meno uno per ognuno.» «Le due cifre insieme fanno nove?»',
        watch: 'La somma delle cifre è un controllo, non una strada: 18 va bene sia per 2 × 9 sia per un errore fortunato. Esiste anche il trucco con le dita, che i bambini portano volentieri da fuori; accettalo, e chiedi quante decine mostrano le dita a sinistra.',
      },
    },
    '3:commutative': {
      title: 'Trucchi per le tabelline: il doppio e il 10',
      objective: 'L’alunno ricava un prodotto difficile da uno facile con il doppio, la metà o la decina meno una parte.',
      routine: 'Mercato dei trucchi. Su ogni banco un cartellino con un prodotto che fa paura, per esempio 9 × 7. Le coppie hanno cinque minuti per inventare una strada senza contare, e poi metà classe gira a raccogliere strade mentre l’altra metà resta al banco a spiegarle. Ci si scambia. Alla fine quali trucchi si usano di più? Di solito vincono il doppio e il dieci. Il giorno dopo si torna al mercato con i prodotti girati: se 7 × 9 è comodo, conviene farlo anche quando c’è scritto 9 × 7.',
      note: {
        mistake: 'Raddoppia tutti e due i numeri: da 5 × 4 passa a 10 × 8, trova 80 e non si stupisce. Uno solo dei due va raddoppiato.',
        words: '«Quale dei due è più comodo?» «Il doppio di che cosa?» «Ho tolto la parte giusta?»',
        watch: 'Alla classe le parentesi non servono ancora: nel foglio facile si legge «prima questo», e basta. Lascia a ciascuno il trucco che preferisce. Chi conosce già il prodotto a memoria può saltare il trucco, purché lo sappia raccontare a un compagno.',
      },
    },
    '3:times-tables#scompongo-7-8-e-completo-la': {
      title: 'Scompongo 7 × 8 e completo la tavola pitagorica',
      objective: 'L’alunno divide una moltiplicazione difficile in due facili e completa la tavola pitagorica leggendo righe e colonne.',
      routine: 'Un rettangolo di quadretti, sette righe da otto, ritagliato e pronto per le forbici. Dove tagliereste? Chi taglia dopo la quinta riga ottiene 40 e 16, chi dopo la seconda ottiene gli stessi numeri al contrario, chi taglia a metà scopre che sette righe a metà non vanno. I pezzi si incollano sul quaderno con il loro conto. Il secondo giorno la tavola pitagorica: due dita, una dalla riga e una dalla colonna, che si incontrano. Il terzo giorno gioco a coppie, una casella coperta con un bottone, e l’altro dice che cosa c’è sotto.',
      note: {
        mistake: 'Divide tutti e due i numeri: di 7 × 8 fa 5 × 5 e 2 × 3; due angoli del rettangolo sono rimasti fuori.',
        words: '«Taglio le righe, le colonne restano.» «Due pezzi, e poi li sommo.»',
        watch: 'Sul foglio dei rettangoli la linea si traccia tra due righe di quadretti, non in mezzo a un quadretto. Nella tavola pitagorica conviene riempire prima le righe sicure. La diagonale merita una sosta: che cosa hanno in comune 1, 4, 9, 16?',
      },
    },
    '3:muldiv-word-problems': {
      title: 'Problemi con la moltiplicazione',
      objective: 'L’alunno riconosce i gruppi uguali in un problema, scrive la moltiplicazione e distingue quando deve trovare il totale e quando il numero dei gruppi.',
      routine: 'Apri l’armadio della classe e fai parlare le cose: quattro scatole di gessetti, in ognuna otto; tre pile di quaderni, in ognuna nove. I bambini scrivono una domanda per ogni ripiano, non la risposta. Scambiatevi le domande e risolvete. Nel giorno seguente si parte da un totale: trentasei figurine, sei per pagina. Qui che cosa si cerca? Lasciate sulla lavagna le due storie una accanto all’altra, con sotto lo stesso disegno di file e colonne. L’ultimo giorno ognuno racconta un ripiano della biblioteca o di un negozio.',
      note: {
        mistake: 'Somma i due numeri del testo: quattro scatole e otto gessetti gli danno dodici. Nessuno ha immaginato di aprire le scatole.',
        words: '«In ognuna ci sono…» «Quanti gruppi? Quanti in ogni gruppo?» «Cerco il totale o i gruppi?»',
        watch: 'I due fogli hanno storie brevi con il disegno; alcuni oggetti sono buffi e fanno ridere, va benissimo. Il secondo foglio, con la divisione accanto, prepara l’unità che segue. Chiedi sempre la frase di risposta con il nome delle cose, perché «32» da solo non dice trentadue che cosa.',
      },
    },
    // ---------- La divisione e il resto (settimane 11-12)
    '3:division-repeated-subtraction': {
      title: 'Quante volte posso togliere?',
      objective: 'L’alunno conta quante volte un numero si può togliere da un altro fino a zero e scrive la divisione.',
      routine: 'Ventuno graffette in un barattolo trasparente. Un bambino ne prende sempre tre per volta e le consegna al compagno, la classe conta le prese, non le graffette. Dopo sette prese il barattolo è vuoto. Nessuno ha diviso niente, eppure sulla lavagna si può scrivere 21 : 3 = 7. Disegnate lo stesso viaggio su una linea, a salti indietro. E se le prese fossero da sette? Prima si scommette, poi si prova, e qualcuno comincia a sospettare che il 3 e il 7 si scambino il posto.',
      note: {
        mistake: 'Conta le tacche su cui si posa, compresa quella di partenza, e trova un salto in più. Da 21 a 0 dice otto.',
        words: '«Conto i salti, non i punti.» «Quante volte ci sta?» «Torno indietro fino a zero.»',
        watch: 'È una lezione sola e serve a vedere la divisione da un’altra parte, perciò i numeri restano piccoli. Chi arriva subito alla risposta con la tabellina ha ragione: fagli dire quale prodotto ha usato. Gli altri fanno l’archetto per ogni salto e lo numerano.',
      },
    },
    '3:mult-div-relationship': {
      title: 'Il fattore mancante e la famiglia di × e :',
      objective: 'L’alunno trova il fattore che manca e scrive le due moltiplicazioni e le due divisioni di tre numeri.',
      routine: 'Tre bambini alla lavagna tengono un foglio ciascuno: 5, 9, 45. Gli altri dirigono: chi si mette davanti, chi in mezzo, chi in fondo, e quale segno ci vuole tra loro? Ogni ordine che funziona viene scritto. Ne escono quattro, e non uno di più. Poi uno dei tre gira il foglio e sparisce: la classe lo ritrova guardando gli altri due. Cambiate i tre attori e anche il numero che si nasconde. Quando si nasconde il più grande, quale operazione serve?',
      note: {
        mistake: 'Scrive anche 5 : 45 = 9, perché con il «per» si poteva girare: nella divisione l’ordine conta, e si parte dal totale.',
        words: '«Tre numeri, quattro operazioni.» «Chi è il totale?» «Per quanto?»',
        watch: 'Il foglio con gli schieramenti mostra le file, e il fattore che manca si può contare. L’altro foglio, quello con il tetto, è un’alternativa per chi non ha più bisogno del disegno; quest’anno la lezione dura un giorno e ne basta uno.',
      },
    },
    '3:muldiv-word-problems#distribuisco-o-raggruppo-due-tipi-di': {
      title: 'Distribuisco o raggruppo? Due tipi di problema',
      objective: 'L’alunno capisce se un problema chiede quanti per ognuno o quanti gruppi e risolve tutti e due con una divisione.',
      routine: 'Dodici carte da gioco, due scene da recitare. Prima scena: quattro giocatori, si distribuisce una carta a testa finché finiscono. Seconda scena: si fanno mazzetti da quattro finché finiscono. La classe guarda e non parla. Dodici diviso quattro è andato bene tutte e due le volte, eppure i gesti erano diversi: che cosa abbiamo trovato la prima volta, e che cosa la seconda? Nel giorno che segue leggete solo le domande dei problemi, senza il resto, e a ogni domanda si risponde con il gesto giusto.',
      note: {
        mistake: 'Fa sempre il gesto di distribuire, anche quando il testo dice «tre per ogni scatola». Il conto torna, la frase di risposta no: scrive tre scatole.',
        words: '«Quante ne riceve ognuno?» «Quanti gruppi vengono?» «Tre che cosa?»',
        watch: 'Un foglio per tipo: nel primo si distribuisce nei riquadri, nel secondo si cerchiano i gruppi nel disegno. Le due parole difficili del titolo, ripartizione e contenenza, sono per te; ai bambini bastano distribuisco e raggruppo.',
      },
    },
    '3:division-remainder': {
      title: 'Che cosa avanza? Il resto',
      objective: 'L’alunno divide una quantità in parti uguali, dice quanti oggetti riceve ogni parte e quanti ne restano.',
      routine: 'Diciassette fogli colorati e cinque gruppi di lavoro. Distribuisci senza dire niente, uno a testa per ogni giro, e fermati quando in mano te ne rimangono due. Dalli a qualcuno? La discussione è immediata: non è giusto, non bastano per tutti. Ecco che cosa vuol dire resto. Scrivete insieme 17 : 5 = 3 resto 2 e leggetelo indicando i fogli veri. Poi i gruppi provano con altre cose che hanno sul banco, e ognuno scrive la sua riga sulla lavagna.',
      note: {
        mistake: 'Dimentica il resto oppure lo regala: scrive 17 : 5 = 4, perché secondo lui quei due fogli qualcuno li avrà pur presi.',
        words: '«Non bastano per un altro giro.» «Tre a testa, e ne avanzano due.»',
        watch: 'La scheda scrive «resto» con la r puntata accanto ai riquadri: mostralo prima. Se un gruppo trova resto zero, scrivete anche quello, perché la parola «esatta» arriverà tra poco. L’altro foglio fa cerchiare i gruppi, e va bene per chi preferisce disegnare.',
      },
    },
    '3:division-remainder#divisioni-con-il-resto-in-riga': {
      title: 'Divisioni con il resto in riga',
      objective: 'L’alunno calcola a mente una divisione con il resto cercando nella tabellina il prodotto più vicino senza superare il numero.',
      routine: 'La settimana non è mai intera. Tra 32 giorni c’è la recita: quante settimane, e quanti giorni ancora? Cercate nella tabellina del 7 il numero più vicino senza superarlo. Ventotto va bene, trentacinque è troppo. Quattro settimane, e avanzano quattro giorni. Chi vuole lo rifà sulla linea, saltando indietro di sette in sette fino a dove il salto non ci sta più. In un altro giorno le domande le portano i bambini: bottoni, pagine, minuti di ricreazione.',
      note: {
        mistake: 'Prende il prodotto più vicino anche se è più grande: per 34 : 7 pensa a 35, scrive 5 e poi non sa che cosa farsene dell’uno.',
        words: '«Ci sto sotto, non sopra.» «Quanto manca per arrivarci?» «Il resto è quattro.»',
        watch: 'Prima il foglio con la linea, e in un’altra giornata quello con le divisioni in riga: lì la linea non c’è, e in ogni riga avanza qualcosa. Chi fatica tiene accanto la tabellina scritta: dividere è già abbastanza lavoro, ricordare può aspettare.',
      },
    },
    '3:division-remainder#il-resto-e-sempre-minore-del': {
      title: 'Il resto è sempre minore del divisore',
      objective: 'L’alunno riconosce se una divisione è esatta e si accorge che un resto più grande del divisore non può andare bene.',
      routine: 'In un negozio qualcuno prepara sacchetti da 4 mele e dice: «Ne avevo 30, ho fatto 6 sacchetti e me ne restano 6». Che cosa gli direste? Con sei mele avanzate un altro sacchetto si riempie. Fate parlare più bambini, perché la frase da trovare è una sola e ognuno la dice a modo suo: finché ne ho abbastanza, continuo. Cercate allora tutti i resti possibili quando si divide per quattro. Tre, due, uno, zero. Quattro no. E dividendo per nove?',
      note: {
        mistake: 'Confronta il resto con il risultato e non con il divisore: 49 : 9 = 5 resto 4 gli va bene, 52 : 9 = 5 resto 7 lo cancella, perché 7 è più di 5.',
        words: '«Ce ne sta ancora uno?» «Esatta: non avanza niente.» «Il resto lo confronto con il divisore.»',
        watch: 'Per la lezione basta il foglio con «esatta» o «con il resto»; l’altro, tutto di errori da barrare, è una sfida per chi vuole fare l’insegnante. Qui non si corregge nessun compagno: gli errori sono stampati, e di nessuno.',
      },
    },
    '3:check-results': {
      title: 'La prova: controllo con l’operazione inversa',
      objective: 'L’alunno controlla una sottrazione con l’addizione e una divisione con la moltiplicazione e corregge il risultato se la prova non torna.',
      routine: 'Avanti e indietro. Dalla porta alla cattedra un bambino fa undici passi, poi ne fa undici all’indietro: dove arriva? Le operazioni si controllano nello stesso modo. Scrivi 640 − 275 = 365 e chiedi come si torna a casa. Con più 275, e se la casa è 640 tutto è in ordine. Provate con una divisione, 56 : 7 = 8: qui si torna con il per. Infine scrivi un risultato falso senza avvisare. Chi fa la prova se ne accorge, chi si fida no.',
      note: {
        mistake: 'Per prova rifà da capo lo stesso calcolo, e trova volentieri lo stesso errore. Il controllo deve passare da un’altra strada.',
        words: '«Torno al numero di partenza?» «La prova non torna: dov’è lo sbaglio?»',
        watch: 'Nel foglio i calcoli da controllare sono già svolti, e qualcuno è sbagliato. Due su tre sono addizioni: lì la prova è una sottrazione. Per le prove con tre cifre serve la colonna, su un foglio a parte. Se la prova non torna, può essere sbagliata la prova: ricontrollatela prima di cambiare il risultato.',
      },
    },
    // ---------- Moltiplicare numeri più grandi (settimane 13-14)
    '3:multiply-multiples-of-10': {
      title: 'Moltiplico per 10, per 100 e per le decine',
      objective: 'L’alunno moltiplica per 10 e per 100 spiegando come cambiano di posto le cifre e calcola prodotti con le decine intere.',
      routine: 'Con il nastro di carta segna sul pavimento, davanti alla lavagna, tre caselle grandi, da destra: unità, decine, centinaia. Un bambino con il numero 7 sta nelle unità. «Per dieci!» e lui fa un passo verso le decine; nel posto vuoto entra chi tiene lo zero. Ancora per dieci, ancora un passo. Poi due bambini insieme, 3 e 8, trentotto che diventa trecentottanta. Il giorno dopo si contano decine come si contano mele: 7 mele per 3 sono 21 mele, 7 per 3 decine sono 21 decine.',
      note: {
        mistake: 'In 3 × 70 trova bene 21 e si ferma lì, oppure aggiunge due zeri per sicurezza: ha perso di vista che quei 21 erano decine.',
        words: '«Ventuno decine: duecentodieci.» «Ogni cifra vale dieci volte tanto.»',
        watch: '«Aggiungo uno zero» funziona oggi e tradirà domani, con i numeri con la virgola. Lascialo dire, ma fai sempre vedere il passo delle cifre. Negli ultimi esercizi del foglio si divide per una decina o si torna indietro: il primo fatelo a voce tutti insieme.',
      },
    },
    '3:multiply-in-steps': {
      title: 'Scompongo: 4 × 37 = 4 × 30 + 4 × 7',
      objective: 'L’alunno scompone il fattore più grande in decine e unità, moltiplica i due pezzi e li somma.',
      routine: 'Quanti quadretti ci sono in quattro righe da trentadue? Contarli uno a uno stanca. Su un foglio a quadretti disegnate il rettangolo e tagliatelo con una riga rossa dopo la trentesima colonna: da una parte 120, dall’altra 8. Le coppie scrivono i due conti dentro i due pezzi, poi il totale sotto. Nella seconda lezione il disegno si fa a mano libera, senza contare i quadretti: un pezzo largo e uno stretto, e dentro i numeri. È il disegno che nella colonna non si vede più.',
      note: {
        mistake: 'Moltiplica soltanto le decine e poi aggiunge le unità com’erano: 4 × 32 diventa 120 + 2. Nel disegno il pezzo stretto ha quattro righe, non una.',
        words: '«Quattro volte trenta e quattro volte due.» «Tutti e due i pezzi!»',
        watch: 'In classe si chiama proprietà distributiva, e il foglio porta quel titolo; un nome in più da riconoscere, non da recitare. Il problema del foglio chiede anche di scrivere i due pezzi. Chi arriva a mente al risultato li scrive lo stesso, perché tra poco servono.',
      },
    },
    '3:written-multiplication': {
      title: 'La moltiplicazione in colonna',
      objective: 'L’alunno moltiplica in colonna un numero di due o tre cifre per una cifra sola, tenendo conto del riporto.',
      routine: 'Due strade per 3 × 47, scritte una accanto all’altra: a sinistra i due pezzi, 120 e 21; a destra la colonna, che ancora nessuno sa leggere. Cercate dove sono finiti il 21 e il 120. L’1 si vede subito, e il due? Sta in alto, piccolo, e aspetta le decine: dodici più due, quattordici. A questo punto la classe detta e tu scrivi, lentamente, un passo per voce. Il giorno dopo arriva la terza cifra, e si scopre che il lavoro è uguale, soltanto più lungo.',
      note: {
        mistake: 'Aggiunge il riporto troppo presto: 4 più 2 fa 6, e poi tre per sei. Trova 181 invece di 141.',
        words: '«Prima moltiplico, poi aggiungo il riporto.» «È vicino alla mia stima?»',
        watch: 'Si comincia sempre con una stima, e anche la pagina per l’insegnante lo consiglia. Il moltiplicatore ha una cifra sola per tutto l’anno; la prova con due cifre è per chi cerca una sfida. Chi sbaglia i prodotti e non i passi ripassi la tabellina, non la colonna.',
      },
    },
    '3:times-as-many': {
      title: 'Il doppio, il triplo, il quadruplo',
      objective: 'L’alunno distingue «3 in più» da «3 volte tanto» e calcola il doppio, il triplo e il quadruplo di un numero.',
      routine: 'Una striscia di carta verde, lunga quanto una matita. Preparate la striscia blu che è il triplo: quante matite ci stanno? Poi la striscia rossa, che ha tre centimetri in più. Mettetele una sotto l’altra. Tre volte e tre in più, e la differenza salta agli occhi senza bisogno di spiegarla. Ora tocca alle frasi: tu ne dici una, metà classe alza il segno ×, metà il segno +, e chi cambia idea lo può fare fino al tre. Chiudete con una domanda girata: 24 è il quadruplo di quale numero?',
      note: {
        mistake: 'Legge «il triplo di 8» e risponde 11; il numero 3 lo ha trovato, che cosa farne no.',
        words: '«Tre volte tanto, non tre in più.» «La metà, il doppio, il triplo.»',
        watch: 'Le barre disegnate valgono anche storte, basta che i pezzi siano uguali. Nel foglio c’è una tabella: la riga del quadruplo si può ottenere raddoppiando quella del doppio, e qualcuno lo scoprirà. «Quattro volte tante» è una frase che alcuni sentono per la prima volta.',
      },
    },
    '3:choose-method-exact-or-estimate': {
      title: 'A mente, in colonna o basta una stima?',
      objective: 'L’alunno decide se per rispondere basta una stima o serve il calcolo preciso e sceglie come calcolare.',
      routine: 'Tre angoli della lavagna: «a mente», «in colonna», «basta una stima». Leggi una situazione per volta e chiedi dove metterla. I biglietti per il teatro: uno in meno sarebbe un guaio. Il tempo per arrivare in biblioteca: circa venti minuti, e siamo contenti così. 300 + 250: chi prende la penna? Per ogni scelta ci vuole un perché, e a volte due bambini con risposte diverse hanno ragione tutti e due. Finite con una situazione inventata da ogni banco.',
      note: {
        mistake: 'Calcola tutto in colonna, anche 300 × 3. La colonna è sicura e lo fa sentire tranquillo, ma i numeri non li guarda più.',
        words: '«Bastano?» «Mi serve proprio il numero preciso?» «Qui faccio prima a mente.»',
        watch: 'Il foglio chiede sì o no e poi il calcolo dove la stima non basta. L’ultima riga è la più ricca, una domanda scritta da loro: raccogline cinque e usale nei giorni successivi come inizio di lezione.',
      },
    },
    '3:two-step-word-problems#due-operazioni-moltiplico-e-divido': {
      title: 'Due operazioni: moltiplico e divido',
      objective: 'L’alunno risolve un problema con due operazioni diverse e spiega perché una viene prima dell’altra.',
      routine: 'Scrivi soltanto la domanda: «Quante matite restano?» Che cosa dovremmo sapere per rispondere? Quante ce n’erano, quante ne abbiamo usate. Aggiungi la prima riga, sei astucci con otto matite, e chiedi di nuovo se basta. Poi la seconda: undici le prestiamo a un’altra classe. Costruito così, al contrario, il problema mostra da solo quale operazione viene prima. Ogni gruppo ne costruisce uno partendo dalla domanda e lo consegna ai vicini, che cercano il numero nascosto in mezzo.',
      note: {
        mistake: 'Usa i numeri nell’ordine in cui li legge e fa 6 + 8 − 11. Tre numeri, due segni, e la storia è sparita.',
        words: '«Che cosa devo sapere prima?» «Questo numero non c’era nel testo: l’ho trovato io.»',
        watch: 'Anche qui il foglio prepara le due operazioni. La colonna dei passi a) e b) aiuta, ma nasconde la scelta: prima di scrivere, fai dire a voce che cosa si troverà con il passo a). Chi è pronto prova la versione senza operazioni stampate.',
      },
    },
    // ---------- La divisione in colonna (settimane 15-17)
    '3:divide-in-steps': {
      title: 'Divido un pezzo alla volta: 84 : 4',
      objective: 'L’alunno spezza il dividendo in due pezzi facili da dividere, divide ogni pezzo e somma i risultati.',
      routine: 'Cinquantasette bottoni, o tappi, da dividere in tre ciotole. Uno a testa è eterno. «Quante ne possiamo dare subito a ognuno, senza sbagliare?» Dieci. Trenta sono sistemate, ne restano ventisette, e quelle la tabellina le conosce. Annotate i due momenti uno sotto l’altro. Il secondo giorno si cercano per lo stesso numero spezzature diverse, e si tiene la più comoda. Nel terzo niente bottoni: un rettangolo lungo sul quaderno, diviso in due pezzi, con dentro i due conti.',
      note: {
        mistake: 'Spezza sempre in decine e unità: 57 diventa 50 e 7, e nessuno dei due si divide bene per tre; la spezzatura la decide il divisore.',
        words: '«Dieci per ognuno quanto fa?» «Che cosa resta da dividere?» «Sommo i due risultati.»',
        watch: 'Nel foglio facile le decine si dividono subito, in quello principale bisogna scegliere i pezzi: il salto è grande e merita il terzo giorno. La prova con la moltiplicazione chiude ogni calcolo. Più spezzature sono giuste, e alla lavagna se ne scrivono almeno due.',
      },
    },
    '3:written-division': {
      title: 'La divisione in colonna: i passi',
      objective: 'L’alunno esegue in colonna una divisione con una cifra al divisore, scrive il resto e controlla con la prova.',
      routine: 'Settantaquattro euro finti, sette biglietti da dieci e quattro monete da uno, per tre persone. Prima i biglietti: due a testa, e uno non si può dare. Si cambia. Adesso le monete sono quattordici: quattro a testa, e ne avanzano due. Chi segue alla lavagna scrive ogni gesto nella colonna, mentre succede: 2, avanza 1, abbasso il 4, quattordici, 4, resto 2. Nei giorni dopo un gesto per volta sparisce, prima i soldi, poi le parole. Quattro giorni servono tutti, con due o tre divisioni al giorno.',
      note: {
        mistake: 'Dopo la prima cifra lascia indietro la decina avanzata e divide soltanto il 4: scrive 21 e un resto che non torna con la prova.',
        words: '«Quante volte ci sta?» «Moltiplico, tolgo, abbasso.» «Quoziente per divisore, più il resto.»',
        watch: 'Alcuni libri scrivono la sottrazione sotto il dividendo, altri la fanno a mente: segui il vostro, e spiega il foglio prima di darlo. Con il divisore piccolo si vedono meglio i passi. Le divisioni con tre cifre stanno solo nella versione più difficile e possono aspettare.',
      },
    },
    '3:operation-words': {
      title: 'Dividendo, divisore, quoziente e resto',
      objective: 'L’alunno chiama con il loro nome i numeri delle quattro operazioni e trova un numero partendo da un indizio.',
      routine: 'Cartellini con i nomi, niente definizioni. Quattro bambini ricevono un numero della divisione 53 : 6 = 8 resto 5 e si mettono in ordine davanti alla classe; altri quattro hanno un nome a testa e devono consegnarlo alla persona giusta. Chi sbaglia consegna prova di nuovo. Poi si fa la stessa cosa con una sottrazione, dove i due nomi si somigliano troppo. Il giorno dopo indovinelli: «Sono il quoziente, il dividendo è 32, il divisore è 4. Chi sono?»',
      note: {
        mistake: 'Scambia dividendo e divisore, che cominciano uguale. Chi divide e chi viene diviso: la differenza sta tutta in fondo alla parola.',
        words: '«Il dividendo viene diviso.» «Il divisore divide.» «Il resto è più piccolo del divisore.»',
        watch: 'I nomi servono per parlarsi: un cartellone con le quattro operazioni può restare appeso tutto l’anno, e nessuno deve recitarli in fila. Nel foglio è già stampato il nome sopra ogni spazio: si copia il numero giusto, e l’ultima domanda chiede un perché.',
      },
    },
    '3:muldiv-word-problems#problemi-moltiplico-o-divido': {
      title: 'Problemi: moltiplico o divido?',
      objective: 'L’alunno decide se un problema chiede il totale o una parte e sceglie la moltiplicazione o la divisione.',
      routine: 'Coprite i numeri con dei foglietti e leggete: «In palestra ci sono ▢ squadre, in ogni squadra ▢ bambini. Quanti bambini?» Si può già scegliere l’operazione? Sì, e non serve neanche un numero. Provate con altre quattro storie coperte; a ogni storia la classe disegna in aria una scatola grande, se manca il totale, oppure una piccola. Il giorno seguente i foglietti si tolgono e si calcola. Nell’ultima lezione si gioca a cambiare la domanda: stessa storia, stessi numeri, operazione diversa.',
      note: {
        mistake: 'Guarda la grandezza dei numeri: se uno è grande e uno piccolo divide, se sono simili moltiplica. Spesso indovina, e proprio per questo non se ne accorge.',
        words: '«Conosco il totale o lo cerco?» «Ogni gruppo ne ha lo stesso numero?»',
        watch: 'Il primo foglio ha due problemi che si risolvono entrambi dividendo, il secondo mescola per e diviso: tienili per giorni diversi, e leggi tu le consegne, che sono lunghe. Una risposta con il numero giusto e la parola sbagliata va riaperta con una domanda sola: quanti che cosa?',
      },
    },
    '3:muldiv-word-problems#tre-problemi-misti-in-un-foglio': {
      title: 'Tre problemi misti in un foglio',
      objective: 'L’alunno legge tre problemi diversi, sceglie per ciascuno l’operazione e scrive una risposta completa.',
      routine: 'Prima di tutto, tre matite colorate. Con il blu si sottolinea che cosa so, con il rosso che cosa mi chiedono, e il verde resta per la risposta. Fatelo insieme su un problema proiettato o copiato alla lavagna: cinque tavoli, trenta bicchieri, lo stesso numero su ogni tavolo. Poi a coppie si prepara un problema gemello, con gli stessi numeri, in cui però si deve moltiplicare. Trenta per cinque? Vedete se la storia sta ancora in piedi. Nel secondo giorno si spiega a un compagno il problema più difficile del foglio.',
      note: {
        mistake: 'Risolve il primo problema e applica la stessa operazione agli altri due, come si fa in una pagina di esercizi tutti uguali.',
        words: '«Ogni problema ricomincia da capo.» «Che cosa mi chiedono?» «La risposta con parole intere.»',
        watch: 'Il foglio lo dice nella consegna: prima di rispondere, capisci che cosa chiede ognuno. Chi fa fatica a leggere lavora con un compagno che legge a voce bassa. I calcoli qui sono facili apposta, così l’attenzione resta tutta sulla scelta.',
      },
    },
  },
};

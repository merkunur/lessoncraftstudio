'use strict';
/** Note per l'insegnante, italiano, classe terza: diario, lettera, messaggi in rete (settimane 29-30), discuto, ascolto, presento (31-32), lingue, dialetti e il mio percorso (33-34; 1 gennaio 2027, UI4). Scritte in italiano, non tradotte. */
const AVVISO = 'Se nel parlare un bambino racconta di aver subito del male, ascoltalo con calma e credigli, senza domande insistenti e senza promettere il segreto; scrivi subito le sue parole esatte e lo stesso giorno avvisa per iscritto il dirigente: la scuola ha l’obbligo di segnalare. Non parlarne con la persona indicata e, se i fatti riguardano la famiglia, nemmeno con la famiglia.';
module.exports = {
  loc: 'it',
  points: {
    // ---------- Diario, lettera, messaggi (settimane 29-30)
    '3:diary-page': {
      title: 'Una pagina di diario',
      objective: 'L’alunno scrive una pagina di diario con la data, l’apertura, un fatto, uno stato d’animo e il saluto.',
      routine: 'Apri un quadernetto con un lucchetto finto e leggi: «Caro diario, sono il gesso. Oggi mi hanno consumato a metà, e per una moltiplicazione sbagliata.» Chi scrive così? Uno che si confida. Nel diario chi racconta è anche quello a cui è successo, e oltre al fatto ci mette come si è sentito. Ogni bambino sceglie un oggetto dell’aula e gli presta la voce per cinque righe. Il giorno dopo si guarda come è fatta la pagina, dalla prima riga all’ultima, e si scrive quella di un personaggio dei libri.',
      note: {
        mistake: 'Fa l’elenco della giornata, sveglia, scuola, cena, letto. Quello che ha provato non compare da nessuna parte.',
        words: '«E tu, diario, che cosa avresti voluto sapere ancora?» «Di tutta la giornata, il minuto che ti è rimasto addosso?»',
        watch: 'Il diario vero è privato: non si raccoglie, non si corregge, non si legge ad alta voce. A scuola si scrivono diari inventati, e nessuno deve raccontare la propria casa. ' + AVVISO,
      },
    },
    '3:write-a-letter-or-invitation': {
      title: 'Una lettera a un adulto che non conosco',
      objective: 'Scrivere una lettera formale con le sue parti, dando del Lei e facendo una richiesta chiara.',
      routine: '«Ciao! Ci fai vedere i treni? Rispondi. La 3ª B.» Mettetevi nei panni del capostazione. Risponderebbe? Che cosa non sa ancora di noi? Lentamente la lettera si rimette in piedi: chi siamo, che cosa chiediamo, perché, quando, e un grazie. Scegliete una persona vera, qualcuno che la classe vorrebbe incontrare, e scrivete a più mani alla lavagna. Il secondo giorno ognuno copia la sua parte in bella grafia, e si spedisce davvero. Una lettera che parte insegna più di dieci lettere nel quaderno, anche quando la risposta tarda.',
      note: {
        mistake: 'Comincia con il Lei e dopo due righe torna al tu, appena arriva la cosa che gli interessa.',
        words: '«Lei: La aspettiamo, Le scriviamo. Prova a dirlo a me come se non mi conoscessi.»',
        watch: 'Dopo la virgola dell’apertura si continua con la minuscola: sembra strano, ed è così. «Lo sappiamo che ha poco tempo» può diventare una frase gentilissima, e vale la pena inventarne altre. Le lettere le firmano la classe o i nomi senza cognome, l’indirizzo è quello della scuola. Chi non scrive ancora bene fa la busta.',
      },
    },
    '3:write-for-a-reader': {
      title: 'A chi scrivo? Cambio il tono',
      objective: 'L’alunno cambia saluto, parole e pronomi secondo la persona a cui scrive, senza cambiare la notizia.',
      routine: 'Una cosa sola da dire: un pallone è finito in un giardino. Bussi tre volte. Prima apre un amico, poi una persona mai vista, poi la sindaca o il sindaco in persona. Chi parla deve dire ogni volta la stessa cosa, e ogni volta la voce, le mani, le parole sono diverse. Che cosa è rimasto fermo, e che cosa si è cambiato d’abito? Lascia che lo dicano loro, e non scriverlo ancora. Alla lavagna si fanno due colonne di parole che dicono lo stesso. Poi si scrive, e chi riceve il biglietto deve indovinare a chi era diretto.',
      note: {
        mistake: 'Pensa che formale voglia dire difficile, e riempie il biglietto di parole che non sa usare.',
        words: '«A chi lo mandi?» «Lo diresti così alla signora del terzo piano?»',
        watch: 'Il modo di parlare con gli amici non è sbagliato, è giusto nel suo posto: dillo prima di cominciare. Il Lei non è usato in ogni lingua né in ogni casa, e per qualcuno è del tutto nuovo. Le scenette aiutano chi teme il foglio. Una sola frase ben trasformata è già il lavoro di un giorno.',
      },
    },
    '3:write-on-a-computer': {
      title: 'Scrivo e correggo un testo al computer',
      objective: 'Trovare e correggere gli errori di battitura di un testo e usare i comandi copia, taglia e incolla.',
      routine: 'Con le forbici vere e la colla vera si impara il computer. Una ricetta scritta grande su un foglio ha un passaggio fuori posto: si taglia la striscia, si sposta, si incolla. Ecco due comandi, e non abbiamo ancora acceso niente. E la macchina, sa correggere? Scrivi alla lavagna «Mangio una pena matura» e fai la faccia del correttore: nessun segno rosso. Perché? Dopo, a turno, tre per volta, si va allo schermo con un testo proprio di poche righe. Gli altri intanto danno la caccia agli errori con la matita.',
      note: {
        mistake: 'Batte la barra dello spazio tante volte per spostare una parola, e si fida ciecamente delle righe rosse.',
        words: '«Il computer conosce questa parola. Ma è quella che volevi?»',
        watch: 'La lezione riesce anche senza un solo computer: la carta basta. Quando c’è lo schermo, chi è esperto spiega e tiene le mani dietro la schiena. Si salva prima di correggere, con un nome che si possa ritrovare. Chi scrive male a mano qui spesso respira: il testo al computer vale come gli altri.',
      },
    },
    '3:write-for-a-reader#chi-legge-il-mio-messaggio-scrivo': {
      title: 'Chi legge il mio messaggio? Scrivo in rete',
      objective: 'L’alunno decide se un messaggio si può pubblicare e riscrive quello che mette a disagio o svela troppo.',
      routine: 'Scrivi un biglietto, piegalo, consegnalo a Elia. Chi l’ha letto? Solo lui. Adesso lo stesso biglietto lo attacchi fuori dal portone, con quattro puntine. Chi può leggerlo? La vicina, il postino, qualcuno fra due anni. La rete somiglia al portone molto più che al biglietto. La classe cerca le domande da farsi prima di attaccare qualcosa là fuori, e le scrive su un cartoncino grande come una mano. Arrivano poi alcuni messaggi da giudicare, e quelli che non passano l’esame non si strappano: si riscrivono, finché si possono appendere.',
      note: {
        mistake: 'Pensa che, se lo manda a un amico solo, resti a quell’amico per sempre.',
        words: '«Chi lo vede, oltre a chi volevi tu?» «Fra un anno ti piacerà ancora?» «Se fosse la tua faccia, saresti d’accordo?»',
        watch: 'Alla loro età i profili li aprono i grandi, e non si chiede chi ne ha già uno. Di una cosa che in rete fa paura o fa vergogna si parla subito con un adulto di fiducia, e chi lo dice non perde niente. ' + AVVISO,
      },
    },
    // ---------- Discuto, ascolto, presento (settimane 31-32)
    '3:opinion-and-reason-in-talk': {
      title: 'La mia opinione e il perché',
      objective: 'Dire la propria opinione con un motivo che regge e un esempio.',
      routine: 'Una sedia ha quattro gambe. Ne togli una, per finta, e chiedi chi ci si siede. Un’opinione senza motivo è una sedia così. «I pinguini sono meglio delle giraffe.» Perché? «Perché sì.» Cade. «Perché scivolano sulla pancia, e una giraffa non ci riuscirebbe mai.» Regge, anche se tu preferisci le giraffe. Si prendono argomenti leggeri, e a ogni motivo la classe prova la sedia con una spinta: dimostra qualcosa, o ripete soltanto? Il secondo giorno arriva l’esempio, e chi ne ha uno buono spesso convince anche chi la pensava al contrario.',
      note: {
        mistake: '«Lo dicono tutti.» Conta le persone invece di portare un motivo.',
        words: '«Che cosa cambia, se facciamo come dici tu?» «Un esempio, uno solo.»',
        watch: 'Dopo «secondo me» il verbo va liscio, «secondo me è», e si può stare tranquilli. Nessuna delle due parti ha ragione per forza: si valuta il motivo, non la scelta. Chi cambia idea a metà riceve i complimenti. Lontani dai temi che feriscono: religione, soldi, aspetto, tifo troppo acceso.',
      },
    },
    '3:group-discussion': {
      title: 'Discussione in gruppo: chiedo, commento, continuo',
      objective: 'L’alunno discute restando sul tema, risponde a ciò che ha detto un altro e riporta il gruppo all’argomento.',
      routine: 'Un gomitolo passa di mano in mano: chi parla lo tiene, e prima di lanciarlo ferma il filo nella mano chiusa. Dopo dieci minuti c’è una ragnatela, e si vede chi ha parlato con chi. C’è un filo che va dritto fuori dalla porta, dice uno, ed è quello di chi ha parlato della sua cena. Come si riporta dentro senza offendere nessuno? Trovate insieme tre frasi gentili per farlo. Il giorno dopo i gruppi devono decidere davvero qualcosa, per esempio quale gioco tenere in classe, e hanno un quarto d’ora.',
      note: {
        mistake: 'Aspetta il suo turno guardando per aria, e poi dice la cosa che aveva in testa già dall’inizio.',
        words: '«Aggancia la tua frase a quella di prima.»',
        watch: 'In ogni gruppo servono una persona che guarda l’ora e una che scrive la decisione. Chi parla pochissimo può avere due gettoni da usare quando vuole. Chi parla tanto ne ha tre, e poi ascolta. Una decisione presa a malincuore da uno si riapre: chiedete che cosa gli andrebbe bene.',
      },
    },
    '3:ask-and-summarize': {
      title: 'Ascolto attivo: lo ripeto con parole mie',
      objective: 'Ripetere con parole proprie ciò che un altro ha detto, senza aggiungere e senza cambiare.',
      routine: 'Tu dici: «Mi piacerebbe imparare a fischiare, però con questo dente non ci riesco.» Un volontario ripete, e non può usare fischiare. «Se ho capito bene, vorresti fare come i merli, ma c’è il dente di mezzo.» Sì, proprio così! Funziona come uno specchio un po’ particolare, che ridà la stessa cosa con altre parole. A coppie, con frasi inventate pescate da una scatola: uno parla, l’altro rispecchia, e soltanto il primo può dire se l’immagine è giusta. Il secondo giorno allo specchio si aggiunge una domanda.',
      note: {
        mistake: '«Anche a me una volta…» Comincia a ripetere e dopo tre parole racconta di sé. L’altro resta lì con la sua frase.',
        words: '«Se ho capito bene, tu…» «Ho lasciato fuori qualcosa?»',
        watch: 'Le frasi nella scatola sono inventate, perché nessuno sia costretto a dire una cosa propria. ' + AVVISO + ' Ripetere non significa essere d’accordo: chiariscilo presto, toglie molta fatica. Chi sta imparando l’italiano può ripetere con meno parole, o con un gesto e una parola.',
      },
    },
    '3:give-and-follow-directions': {
      title: 'Come arrivo in biblioteca? Do indicazioni',
      objective: 'L’alunno dà e segue indicazioni su una mappa, con destra, sinistra, prima e seconda strada.',
      routine: 'Con il nastro adesivo sul pavimento nasce un paese: due strade lunghe, tre corte, scatole al posto delle case. Un bambino lo attraversa piano, guidato solo dalla voce di un compagno. «Gira a destra.» La sua destra o la tua? Siete faccia a faccia, ed ecco il pasticcio che capita a tutti i turisti. Si mette dietro di lui, e le cose tornano. Dal pavimento si passa al foglio, con un tappo di bottiglia che cammina fra le case: quando il tappo va verso il basso, il foglio si può girare.',
      note: {
        mistake: 'Conta la destra dalla parte dove sta seduto. Quando la strada scende sulla mappa finisce sempre dal lato opposto.',
        words: '«Sei il tappo. Verso dove stai guardando?» «Prima o seconda strada? Contale.»',
        watch: 'Alcuni adulti confondono destra e sinistra tutta la vita: un segnetto sulla mano non è barare. Le indicazioni riguardano mappe inventate o la scuola, non la strada di casa. Un punto di riferimento, la fontana, il semaforo, aiuta più di un numero di passi. Sul pavimento ci si muove camminando, e chi è in carrozzina ha strade larghe.',
      },
    },
    '3:short-talk': {
      title: 'Preparo un’esposizione: parole chiave e figura',
      objective: 'Preparare un breve discorso con cinque cartoncini: apertura, tre punti e chiusura.',
      routine: 'Fai la brutta copia di un’esposizione: testa nel foglio, voce bassa, tutto letto di corsa. Poi la stessa con un cartoncino in mano e quattro parole scritte sopra, gli occhi alzati. Che cosa è cambiato? Lo dicono loro, e lo dicono bene. Ognuno sceglie un argomento che conosce o che ha studiato quest’anno, e lo spezza in cinque: come comincio, tre cose da sapere, come finisco. Su ogni cartoncino al massimo quattro parole. Poi si prova in piedi, a un compagno solo, e si cronometra per curiosità: due minuti sono tantissimi.',
      note: {
        mistake: 'Scrive sul cartoncino il discorso intero, piccolo piccolo. Al momento di parlare non riesce più a staccarsi.',
        words: '«Che cosa ti ricorda, questa parola?» «Con che frase li svegli?»',
        watch: 'Una figura serve se fa capire qualcosa che la voce non riesce a dire; se decora, resta nello zaino. Le prime parole si possono sapere a memoria, il resto no. Argomenti presi dalla scuola o dai libri, così tutti partono alla pari. Chi balbetta o si blocca decide lui come presentare: seduto, in coppia, con una registrazione.',
      },
    },
    '3:feedback-on-a-talk': {
      title: 'Presento: voce, sguardo, postura',
      objective: 'L’alunno presenta davanti alla classe e dà a un compagno un complimento preciso e un consiglio gentile.',
      routine: 'Un minuto sui gatti, e fai tutto quello che non si dovrebbe: dondoli, parli alla lavagna, ti mangi le parole. Consigli? Ne arrivano otto. Accettane uno soltanto, e riprova. È molto meglio, e ne hai corretto uno. Oggi si presenta così: chi parla sceglie prima che cosa vuole che si guardi, la voce, lo sguardo o le mani. Chi ascolta gli regala un complimento che dica una cosa precisa, e un consiglio che cominci con «Prova a». Tre o quattro presentazioni al giorno, non di più, e un applauso per ciascuna.',
      note: {
        mistake: 'Dice «bravo» e pensa di aver dato un aiuto, oppure elenca cinque difetti uno dopo l’altro.',
        words: '«In quale momento ti è piaciuto ascoltare?» «Prova a…»',
        watch: 'Si parla di voce e sguardo, mai dell’accento, del corpo o dei vestiti di chi presenta. Guardare negli occhi non è facile per tutti: fissare l’orologio in fondo va benissimo. Chi non se la sente presenta a te e a due amici, e vale come gli altri. Nessun voto al primo giro.',
      },
    },
    // ---------- Lingue, dialetti e il mio percorso (settimane 33-34)
    '3:dialect-colloquial-standard': {
      title: 'Dialetto e italiano: due modi di parlare',
      objective: 'Capire una breve poesia in dialetto e dire che cosa ci comunica.',
      routine: '«Cocomero», «anguria», «melone d’acqua»: chi ne usa una? L’Italia ha un frutto verde e rosso e almeno tre nomi per chiamarlo. Alcune parole sono italiane di zone diverse, altre appartengono a un dialetto, che è nato dal latino proprio come l’italiano. Poi ascoltano la poesia, letta da te senza imitare nessuno, e la prima volta cercano soltanto la musica. La seconda cercano il senso, aiutandosi con le parole che somigliano alle loro. Che cosa voleva dirci il poeta? Ognuno lo scrive in una riga, in italiano.',
      note: {
        mistake: 'Pensa che il dialetto sia italiano detto male. Corregge la poesia come se fosse un dettato.',
        words: '«Quale parola assomiglia a una che usi tu?»',
        watch: 'Nessuna imitazione di accenti, nemmeno per ridere. Chi sente parlare un dialetto o un’altra lingua può regalare una parola, se vuole, e non deve spiegare da dove viene. In molte zone il dialetto lo sanno solo i nonni, e un canto o un proverbio trovato nei libri va bene uguale.',
      },
    },
    '3:compare-languages': {
      title: 'La stessa parola in molte lingue',
      objective: 'L’alunno confronta la stessa parola in lingue diverse e riconosce quelle che si somigliano.',
      routine: 'Scrivi in colonna: libro, libro, livre, livro. E di fianco: book, Buch. Una riga separa due gruppi, e non hai detto niente. Chi sa spiegare la riga? Come in una famiglia, ci sono lingue che hanno gli stessi bisnonni, e si vede dalla faccia delle parole. Per l’italiano il bisnonno si chiama latino. Con un’altra parola, preparata su cartoncini, i gruppi fanno da soli: avvicinano, allontanano, discutono. L’ultimo cartoncino è bianco. Ci va la parola in una lingua che qualcuno conosce o che avete trovato in un libro: di quale famiglia sarà?',
      note: {
        mistake: 'Crede che due lingue siano sorelle perché hanno una parola uguale, come «computer» o «pizza».',
        words: '«Guarda le prime lettere: a chi somiglia?»',
        watch: 'Pronunciarle bene non importa, oggi si guarda com’è scritta la parola. Le famiglie delle lingue sono molte di più delle due della scheda, e nessuna vale più di un’altra: il cinese e l’arabo hanno le loro. Chi parla in casa un’altra lingua può aggiungere un cartoncino, oppure no.',
      },
    },
    '3:old-and-new-words': {
      title: 'Parole di ieri e di oggi',
      objective: 'Riconoscere parole che non si usano più e parole antiche che hanno preso un significato nuovo.',
      routine: '«Passami il calesse.» Nessuno si muove. Una parola può andare in pensione, quando la cosa che nominava è sparita dalle strade. E «finestra»? Quella lavora ancora, anzi ha trovato un secondo impiego: si apre anche sullo schermo. La classe cerca altre parole con il doppio lavoro, guardando un computer spento o una penna, e ne trova tante. Poi la caccia alle pensionate, con un vecchio libro di lettura. Di ognuna si fa un biglietto: che cosa voleva dire, dove si usava, e chi ha preso il suo posto.',
      note: {
        mistake: 'Chiama vecchia ogni parola che non conosce, anche quando è soltanto rara.',
        words: '«La cosa esiste ancora?» «Con chi la useresti, e dove?»',
        watch: 'Una persona anziana della scuola o del quartiere può venire a raccontare tre parole: la invita l’insegnante, e nessun bambino è obbligato a chiedere ai nonni. Le parole inglesi del computer non sono nemiche dell’italiano. Anche loro, i bambini, usano parole che tu non conosci: fattene spiegare una.',
      },
    },
    '3:cursive-sentences': {
      title: 'Frasi in corsivo da ricopiare',
      objective: 'L’alunno trasforma in corsivo una frase stampata, con le parole ben staccate e le lettere sulla riga.',
      routine: 'Scrivi una frase alla lavagna in corsivo, a occhi chiusi. Sale, scende, si arrampica su se stessa: perché non si legge? Le lettere volano via dalla riga, e fra una parola e l’altra non passa neanche un dito. La riscrivete con cura, e si legge la frase intera prima di muovere la mano: due o tre parole in testa, poi si scrive senza guardare il modello. Scaldate prima le dita, con onde larghe nell’aria e poi strette sul foglio. Poche righe fatte volentieri, e una pausa appena il polso si irrigidisce.',
      note: {
        mistake: 'Copia lettera per lettera, alzando gli occhi a ogni segno, e la parola si spezza in tre pezzetti.',
        words: '«Quante parole tieni in testa? Scrivile, poi torna su.»',
        watch: 'Il corsivo di terza serve a scrivere in fretta e a farsi leggere, non a fare ricami. Chi usa la sinistra gira il foglio verso destra e tiene la mano sotto la riga. Per chi il corsivo resta una fatica vera va bene lo stampato chiaro, e non è una sconfitta. Una riga bella si sceglie e si cerchia da soli.',
      },
    },
    '3:final-copy': {
      title: 'Scrittura chiara: preparo la bella copia',
      objective: 'Riconoscere che cosa rende difficile leggere una pagina e preparare una bella copia chiara.',
      routine: 'Trovi in tasca una lista della spesa scritta di corsa. «Tre… cani? Tre pani?» Una lettera stretta, e a cena arriva un canile. Da qui la domanda: che cosa rende leggibile una pagina? I bambini diventano medici, e guardano tre righe malate: una ha le parole appiccicate, una ha lettere giganti e nane, una scivola in salita. Ogni malattia ha la sua cura. Poi ciascuno sceglie il testo dell’anno a cui vuole più bene e ne prepara la bella copia per il libro della classe, senza fretta e con il margine.',
      note: {
        mistake: 'Ricopia curando molto il titolo, colorandolo perfino, e dalla terza riga la mano torna quella di sempre.',
        words: '«Quale riga ti è venuta meglio?»',
        watch: 'Chiara, non bella: la grafia è di ognuno, e non si danno premi. Gli errori si correggono prima di copiare, altrimenti si imparano due volte. Un testo lungo si può copiare solo in parte, e chi scrive meglio al computer usa quello. La pagina può restare senza nome, se l’autore preferisce.',
      },
    },
    '3:reflect-on-learning': {
      title: 'La mia mappa: che cosa so fare dopo la terza',
      objective: 'L’alunno trova nei suoi quaderni le prove di ciò che ha imparato e sceglie un traguardo.',
      routine: 'Il quaderno di settembre e quello di adesso, aperti uno accanto all’altro. Silenzio, e poi le risate: «Ho scritto davvero così?» È il modo più onesto di vedere un anno. Ognuno cerca una prova, una pagina precisa, di una cosa che prima non riusciva e ora sì, e ci mette un segnalibro. Poi la racconta al vicino con il dito sulla riga. Sulla mappa le cinque isole si colorano da soli, senza confronti. In fondo resta posto per un consiglio a chi arriverà in terza: le frasi migliori finiscono in una busta.',
      note: {
        mistake: 'Scrive «sono migliorato in tutto» oppure «non so fare niente». Nei due casi il quaderno è rimasto chiuso.',
        words: '«Fammi vedere la pagina.» «Chi ti ha aiutato, quella volta?»',
        watch: 'Niente punteggi e niente classifiche: ogni mappa si confronta con quella di ieri. Chi ha avuto un anno difficile trovi con te la sua prova, perché c’è sempre. Il traguardo per la quarta è piccolo e si può raggiungere, e nessuno lo chiederà indietro. La busta passa alla prossima terza.',
      },
    },
  },
};

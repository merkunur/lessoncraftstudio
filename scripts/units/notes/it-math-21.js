'use strict';
/** Note per l'insegnante, matematica in classe seconda: numeri fino a 100, calcolo a mente (1 gennaio 2027). Scritte in italiano, non tradotte. */
module.exports = {
  loc: 'it',
  points: {
    // ---------- Ripartiamo: i numeri fino a 100 (settimane 1-3)
    '1:fluency-within-20#me-lo-ricordo-ancora-calcolo-fino': {
      title: 'Me lo ricordo ancora? Calcolo fino a 20',
      objective: 'L’alunno esegue a mente addizioni e sottrazioni fino a 20 e dice con quale strategia le ha trovate.',
      routine: 'Tre mesi di vacanza, e i numeri sono ancora lì sotto, un po’ impolverati. Scrivi 9 + 4 e 14 − 6, senza commenti, e dai un minuto. Poi ascolta le strade: uno parte dal 9 e fa 1 più 3, un’altra conta sulle dita, un terzo lo sa e basta. Raccogli i nomi che la classe usava in prima, amici del 10, doppi, conto in avanti, e scrivili su un cartellone che resta appeso tutto l’anno. La scheda si fa in silenzio, a matita, senza gara.',
      note: {
        mistake: 'Conta anche il numero da cui parte: 9 + 4 diventa nove, dieci, undici, dodici. Il risultato è sempre uno in meno. Eppure le dita le ha alzate tutte, e a lui il conto sembra fatto bene.',
        words: '«Da quale numero parti?» «Uno per arrivare a dieci, e poi?»',
        watch: 'Oggi si guarda e non si giudica: segna per te chi conta ancora tutto sulle dita, perché la settimana di calcolo a mente è a ottobre e c’è tempo. Chi è incerto comincia dalla scheda con i numeri fino a 10.',
      },
    },
    '1:doubles-halves#il-doppio-e-la-meta-fino': {
      title: 'Il doppio e la metà fino a 20',
      objective: 'L’alunno trova il doppio dei numeri fino a 10 e la metà dei numeri pari fino a 20, anche quando manca il numero di partenza.',
      routine: 'A coppie, uno di fronte all’altro. Il primo alza alcune dita, l’altro ne alza altrettante, e si dice quante sono insieme. Dopo un po’ le dita non servono più: basta il numero. Il giorno dopo arriva la macchina, una scatola di cartone con due buchi: entra un 9, esce un 18. Che cosa fa? La classe lo scopre con tre numeri, poi la macchina gira al contrario e ne fa uscire la metà. L’ultima parte è la più bella: si vede solo quello che esce, e bisogna dire che cosa era entrato.',
      note: {
        mistake: 'Confonde il doppio con «due in più»: il doppio di 9, scrive, è 11, perché la parola doppio gli fa pensare al numero 2 e non a due volte la stessa quantità.',
        words: '«Due volte nove.» «Metà: due parti con lo stesso numero.» «Che cosa è entrato nella macchina?»',
        watch: 'La metà si controlla sempre con il doppio, e chi lo fa da sé è già avanti. Per chi fatica, due file di tappi una sotto l’altra. Nella seconda scheda a volte manca il numero che entra: leggete insieme il primo caso.',
      },
    },
    '2:bundle-ten-ones': {
      title: 'Raggruppo per dieci: decine e unità',
      objective: 'L’alunno conta una quantità formando gruppi di dieci e dice quante decine e quante unità ci sono.',
      routine: 'Rovescia sul tavolo una scatola di cannucce, più di cinquanta. Ogni banco scrive una stima, poi si conta. A una a una ci si perde quasi sempre, qualcuno parla e si ricomincia. Serve un’idea migliore, e di solito la trovano loro: mazzetti da dieci con l’elastico. Alla fine si contano i mazzetti e le cannucce sciolte, e si scrive il numero. Nella seconda lezione ogni gruppo prende una manciata di tappi e prepara il conto per il gruppo vicino, che deve dire il numero guardando soltanto, senza toccare.',
      note: {
        mistake: 'Cerchia gruppi a occhio, uno da nove e uno da undici. Il disegno è ordinato. Il numero però viene sbagliato, perché una decina che non è di dieci non conta come decina.',
        words: '«Conta fino a dieci e chiudi.» «Quanti gruppi? E quante restano fuori?»',
        watch: 'Sulla scheda fai mettere un puntino su ogni oggetto contato prima di cerchiare. Quante ne mancano per un’altra decina? Chiedilo a chi ha già contato tutto. Tenete da parte i mazzetti: torneranno a novembre, con i calcoli in colonna.',
      },
    },
    '1:number-words#numeri-in-parole-ventotto-trentatre': {
      title: 'Numeri in parole: ventotto, trentatré',
      objective: 'L’alunno legge i numeri in parole fino a cento e li collega alle cifre.',
      routine: '«Ventiotto» o «ventotto»? Scrivili tutti e due alla lavagna e fai votare. Poi si cerca la regola insieme: davanti a uno e a otto la decina perde l’ultima lettera, trentuno, quarantotto. E tre, in fondo a un numero, prende l’accento, novantatré. Ogni alunno scrive un numero in parole su una striscia, la piega e la mette nel cappello; chi pesca legge ad alta voce e un compagno scrive le cifre. Il secondo giorno le strisce diventano un gioco delle coppie, parole da una parte e cifre dall’altra.',
      note: {
        mistake: 'Scrive 38 quando sente ottantatré. Ha sentito un otto e un tre, ma non ha ascoltato quale dei due portava la parola della decina.',
        words: '«Quale parte dice le decine?» «Ottanta… e poi?» «Tre con l’accento.»',
        watch: 'Per chi legge a fatica bastano le decine, venti, trenta, quaranta, scritte a colori sul muro: il resto del numero è quello che sa già. Chi conosce un’altra lingua può mostrare come si dice là, e spesso è una bella sorpresa.',
      },
    },
    '1:number-of-the-day#il-numero-del-giorno-fino-a': {
      title: 'Il numero del giorno fino a 99',
      objective: 'L’alunno presenta un numero di due cifre in più modi: parole, decine e unità, blocchi, vicini, posto sulla linea.',
      routine: 'Al centro della lavagna un solo numero, 64, e intorno niente. Che cosa sappiamo di lui? Una bambina dice il nome, un’altra lo spezza in 6 decine e 4 unità, qualcuno trova il 65 che gli sta accanto, e c’è chi lo mette sulla linea un po’ dopo il 60. La lavagna si riempie come un ritratto. Poi ognuno fa il ritratto di un altro numero sulla propria scheda, una casella alla volta, e chi ha finito va a cercare un compagno per confrontarlo.',
      note: {
        mistake: 'Per trovare dieci in più cambia la cifra sbagliata: da 64 passa a 65, oppure scrive 614, e non vede che cresce solo il posto delle decine.',
        words: '«Chi sono i suoi vicini?» «Dieci in più: quale cifra si muove?»',
        watch: 'Sono tante caselle in una pagina sola: dite insieme che cosa chiede ciascuna, poi lasciali lavorare. Può diventare un’abitudine dei primi cinque minuti di matematica, con un numero nuovo ogni mattina, scelto a turno.',
      },
    },
    '2:hundreds-chart-moves': {
      title: 'Salti sulla tavola del cento',
      objective: 'L’alunno si muove sulla tavola del 100 e sa che su e giù cambiano le decine, a destra e a sinistra le unità.',
      routine: 'Appendi la tavola del 100 e metti una calamita sul 36. «Chiudete gli occhi, la sposto.» Si riaprono: adesso è sul 46. Che strada ha fatto? Un passo in giù, dieci in più. Dopo qualche mossa copri tutta la tavola tranne la casella di partenza e fai muovere la calamita a parole: giù, giù, a sinistra. Chi immagina la tavola sa dov’è arrivata senza vederla. Nell’ultima parte si lavora al contrario, da due punti diversi, e le due strade devono incontrarsi nella stessa casella.',
      note: {
        mistake: 'Muove la pedina in giù e conta uno: da 36 passa a 37. La tavola è per lui una fila lunga piegata, e non ha ancora notato che ogni riga è una decina.',
        words: '«Giù: dieci in più.» «A sinistra: uno in meno.» «Dove sei adesso?»',
        watch: 'Sulle schede si vede soltanto la casella di partenza con le frecce. Chi non riesce a immaginare usi la tavola intera e ci passi il dito, senza fretta di toglierla. Tenete i numeri dentro la tavola: dal 97, in giù, si cade fuori.',
      },
    },
    '2:number-line-not-from-zero': {
      title: 'Linee dei numeri che non partono da zero',
      objective: 'L’alunno legge un pezzo della linea dei numeri partendo dal numero scritto più vicino.',
      routine: 'Srotola sul pavimento una linea lunga fatta di carta e coprine i due capi con due quaderni. Si vede soltanto un pezzo, con due numeri scritti, 20 e 25, e tante tacche vuote in mezzo. Metti un tappo su una tacca: che numero è? Chi comincia a contare da zero non trova lo zero, e bisogna inventare un altro punto di partenza. Ripeti in altri pezzi della linea. Poi sono i bambini a mettere il tappo per il compagno e a dire da dove sono partiti.',
      note: {
        mistake: 'Conta le tacche cominciando da quella con il numero: il 20 diventa «uno». Così ogni numero trovato è più grande di uno.',
        words: '«Qual è il numero scritto prima della freccia?» «Parto da qui, la prima tacca dopo è ventuno.»',
        watch: 'Le tacche lunghe aiutano: sono quelle dei numeri scritti. Chi si perde può segnare con la matita un archetto per ogni passo. Nella seconda scheda la linea è più fitta e si arriva a 100, quindi meglio tenerla per il secondo giorno.',
      },
    },
    '2:odd-even': {
      title: 'Pari e dispari fino a 100',
      objective: 'L’alunno riconosce se un numero fino a 100 è pari o dispari guardando la cifra delle unità e spiega perché basta quella.',
      routine: 'Tredici bambini in piedi si mettono a due a due: uno rimane fuori. Arrivano altri dieci compagni, e quello resta fuori lo stesso. Strano? Dieci si sistemano sempre in coppie, e anche venti, e trenta. È questa la scoperta da far dire alla classe: le decine non cambiano niente, decidono le unità. Scrivila con le parole dei bambini. Subito dopo, a turno, ognuno lancia un numero di due cifre e gli altri si alzano se è pari, restano seduti se è dispari.',
      note: {
        mistake: 'Guarda la prima cifra, perché si legge per prima: 34 lo chiama dispari, «c’è il tre». E un numero come 50 lo mette in dubbio, perché lo zero gli pare niente.',
        words: '«Quale cifra decide?» «Tutti in coppia: pari.» «Uno resta fuori: dispari.»',
        watch: 'La prima scheda porta la regola intera, la seconda la ricorda con una riga sola: «Guarda l’ultima cifra per decidere». Per chi è incerto tornano i tappi, a due a due, con numeri piccoli. Chi è svelto cerchi un numero pari fatto di due cifre dispari: esiste?',
      },
    },
    // ---------- Calcolo a mente: strategie fino a 100 (settimane 4-6)
    '2:addition-tables-both-ways': {
      title: 'La tabella dell’addizione avanti e indietro',
      objective: 'L’alunno usa un’addizione che conosce per trovare il numero mancante e le due sottrazioni collegate.',
      routine: 'Disegna alla lavagna un pezzo di tabella dell’addizione, righe 6, 7, 8 e colonne 4, 5, 6, con le caselle vuote. Si comincia in avanti: un dito sulla riga, uno sulla colonna, e dove si incontrano si scrive la somma. Poi cancella tutti i bordi e lascia una casella sola, 10, sulla riga del 6. Quale numero stava in cima? La tabella adesso lavora all’indietro e somiglia a una sottrazione. Il giorno seguente le coppie inventano buchi da riempire e si scambiano il foglio.',
      note: {
        mistake: 'In ▢ + 6 = 10 somma i due numeri che vede e scrive 16, perché il segno più comanda e il posto del quadratino non gli dice nulla.',
        words: '«Sei e quanto fa dieci?» «Quale numero è la somma?» «Avanti, e adesso indietro.»',
        watch: 'Fai leggere la frase intera con la parola «qualcosa» al posto del buco. Alcune uguaglianze cominciano dalla somma, 10 = ▢ + 6: il foglio le mescola apposta. Chi è sicuro controlli ogni buco con una sottrazione.',
      },
    },
    '1:bonds-to-100': {
      title: 'Gli amici del 100',
      objective: 'L’alunno trova quanto manca a 100 partendo da una decina intera o da un numero che finisce con 5.',
      routine: 'Dieci bambini in piedi, ognuno è una decina. «Quattro si siedono: quante decine restano in piedi?» Ripeti in fretta con altri numeri: gli amici del 10 li sanno già, qui cambiano soltanto vestito. Dopo arriva la parte nuova. Scrivi 15 e chiedi quanto manca a 100. Ottantacinque o novantacinque? Si prova sulla linea, prima fino a 20, poi fino in fondo, e si scopre che cosa succede quando un numero finisce con 5. I problemi della scheda si leggono insieme, a voce alta.',
      note: {
        mistake: 'Con 15 cerca l’amico del dieci e quello del cinque, novanta e cinque, e risponde 95. Le due coppie sono giuste ciascuna per conto suo, ma insieme superano il 100.',
        words: '«Prima alla decina, poi al cento.» «Controlla: insieme quanto fanno?»',
        watch: 'La prova vale più della velocità: sommare i due amici e vedere se viene proprio 100. Dieci monete da 10 centesimi sono un aiuto che molti capiscono subito. Chi ha finito cerchi coppie che non finiscono né con 0 né con 5.',
      },
    },
    '1:mental-math-to-100#passo-la-decina-38-5': {
      title: 'Passo la decina: 38 + 5',
      objective: 'L’alunno aggiunge un numero a una cifra passando per la decina successiva.',
      routine: 'Cartoni da uova da dieci, con le palline di carta: 38 sono tre cartoni pieni e uno con otto. Ne arrivano altre 5. Dove le mettiamo? Due riempiono il cartone, tre vanno in quello nuovo. Scrivi quello che le mani hanno appena fatto, 38 + 2 + 3, e leggetelo insieme. Poi la stessa storia con 47 + 6 e senza palline, soltanto con due archi sulla linea dei numeri. La scheda chiede proprio i due archi: la decina è la fermata obbligatoria.',
      note: {
        mistake: 'Arriva alla decina e poi aggiunge di nuovo tutto: da 38 salta a 40 e da lì fa altri 5. Il primo salto, per lui, non aveva consumato niente.',
        words: '«Quanto manca alla decina?» «Ne hai già usati due. Quanti ne restano?»',
        watch: 'Tutto si regge sullo spezzare il numero piccolo: se 5 come 2 e 3 non viene subito, torna ai numeri fino a 10 per qualche minuto al giorno. Chi vola provi a dire quando passare la decina non serve affatto.',
      },
    },
    '1:open-number-line#addizioni-a-salti-sulla-linea-vuota': {
      title: 'Addizioni a salti sulla linea vuota',
      objective: 'L’alunno somma due numeri di due cifre disegnando i propri salti su una linea senza numeri.',
      routine: 'Una riga tirata con il gesso e nient’altro. «Devo fare 36 + 27. Da dove parto?» Scrivi 36 a sinistra e aspetta le proposte. C’è chi fa due salti da dieci, chi uno solo da venti, chi prima va al 40. Disegnali tutti, uno sotto l’altro: arrivano nello stesso punto. Quale linea ha meno salti? E quale è più sicura per te? Ognuno copia sul quaderno la propria e non quella del compagno. Nella seconda lezione si prova con due numeri nuovi, parlando a bassa voce.',
      note: {
        mistake: 'Disegna bene i salti e scrive come risultato l’ultimo salto, 7, oppure la somma dei salti, 27. Il punto di arrivo lo lascia senza numero.',
        words: '«Scrivi dove atterri ogni volta.» «Dieci, altri dieci, sette.»',
        watch: 'I salti non devono essere in scala, ma dopo ogni arco ci vuole il numero. Accetta ogni strada che arriva. A chi disegna ventisette saltini da uno proponi il primo salto da dieci, e lascia che il resto venga da sé.',
      },
    },
    '1:open-number-line#sottrazioni-a-salti-sulla-linea-vuota': {
      title: 'Sottrazioni a salti sulla linea vuota',
      objective: 'L’alunno sottrae due numeri di due cifre saltando all’indietro sulla linea vuota.',
      routine: 'In corridoio, con una fila di piastrelle che fa da linea: una bambina cammina all’indietro con cautela, un compagno le sta accanto. Ogni piastrella è una decina. Parte da 72 e deve togliere 25: due passi lunghi, e siamo a 52, poi cinque unità. Chi la segue scrive i numeri su un foglietto a ogni fermata. In classe la stessa passeggiata diventa un disegno, che stavolta va da destra a sinistra. Confrontate due disegni diversi della stessa sottrazione e cercate dove si dividono.',
      note: {
        mistake: 'Toglie le decine all’indietro e poi aggiunge le unità in avanti: da 52 sale a 57. Il verso del secondo salto gli sfugge, perché i salti in avanti li ha appena imparati.',
        words: '«Parto da destra.» «Togliere: da che parte vado?» «Mi fermo sulla decina.»',
        watch: 'Una freccetta disegnata in cima al foglio ricorda la direzione. Quando le unità da togliere sono tante conviene spezzarle e passare dalla decina, come nelle addizioni. Chi lo capisce può spiegarlo a un altro con parole sue.',
      },
    },
    '1:mental-math-to-100#decine-con-decine-unita-con-unita': {
      title: 'Decine con decine, unità con unità',
      objective: 'L’alunno somma separatamente decine e unità e poi mette insieme i due risultati.',
      routine: 'Due vassoi, due colori. Sul primo 26 con barre e cubetti, sul secondo 37. Un alunno raccoglie tutte le barre, un’altra tutti i cubetti: cinque barre, tredici cubetti. E adesso che numero è? Cinquantatredici non esiste, e la classe ride; bisogna rimettere insieme 50 e 13. Scrivi i tre passaggi uno sotto l’altro, proprio come compariranno sulla scheda, e chiedi a tre persone diverse di leggerne uno ciascuna. Poi si lavora con la matita.',
      note: {
        mistake: 'Attacca i due risultati invece di sommarli: 50 e 13 diventa 5013, oppure 513. Scrive quello che sente dire, non quello che vale.',
        words: '«Cinquanta e tredici insieme: quanto?» «Barre con barre, cubetti con cubetti.»',
        watch: 'L’ultimo passaggio è quello che decide, e merita un minuto di attenzione in più degli altri due. Chi si confonde scrive le decine in un colore e le unità in un altro. Nella versione più difficile i passaggi si scrivono tutti da sé.',
      },
    },
    '2:explain-strategies': {
      title: 'La mia strategia e la tua: 47 + 28',
      objective: 'L’alunno spiega come ha calcolato a mente e riconosce che la strada di un altro porta allo stesso risultato.',
      routine: 'Una domanda sola per tutta la lezione: 48 + 26. Silenzio, pugno davanti al petto, pollice fuori quando si ha un risultato. Poi i racconti, e tu li scrivi così come arrivano, con il nome accanto, anche quelli storti. Una parte da 48 e aggiunge 20 e poi 6, un altro somma le decine e le unità e mette insieme. Chi vuole provare con la strada di un compagno? Il secondo giorno ogni coppia prepara un foglio che la spieghi a chi è stato assente.',
      note: {
        mistake: 'Pensa che esista una strada giusta, quella dell’insegnante, e che le altre siano sbagliate anche se il risultato è uguale. Allora nasconde la propria e aspetta.',
        words: '«Come hai fatto?» «Chi l’ha fatto in un altro modo?» «Le decine prima.»',
        watch: 'Le strade sono di Sofia e di Amir, e tutte e due danno lo stesso numero: fai dire in che cosa sono diverse. Chi è bloccato ne impari bene una. L’ultima domanda della scheda non ha una risposta sola, conta il perché.',
      },
    },
    '1:mental-math-to-100#mi-alleno-calcolo-a-mente-fino': {
      title: 'Mi alleno: calcolo a mente fino a 100',
      objective: 'L’alunno sceglie una strategia adatta e calcola a mente addizioni e sottrazioni fino a 100.',
      routine: 'Cartoncini sparsi sul tavolo, un’operazione su ciascuno: 52 + 7, 90 − 40, 27 + 5, 64 − 30. Prima di calcolare si divide: di qua quelli che si fanno in un soffio, di là quelli che chiedono una fermata sulla decina. Le coppie discutono, e qualche cartoncino cambia mucchio. Soltanto dopo si calcola, cominciando dai facili. È un allenamento, e come in palestra conta farlo bene: la scheda può finire anche domani, nessuno guarda l’orologio.',
      note: {
        mistake: 'In 64 − 30 toglie il 3 dalle unità e scrive 61: ha visto un tre, e lo toglie alla cifra più vicina.',
        words: '«Tolgo decine o unità?» «Questa la so già.» «Qui mi fermo sulla decina.»',
        watch: 'I segni sono mescolati: chiedi di cerchiarli prima di cominciare. Chi finisce scelga i due calcoli più difficili e racconti come li ha risolti. Chi si stanca ne faccia metà, e l’altra metà un altro giorno, che è comunque allenamento.',
      },
    },
  },
};

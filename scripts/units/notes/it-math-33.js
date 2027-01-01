'use strict';
/** Note per l'insegnante, matematica in classe terza: migliaia, figure e strumenti, perimetro e area, misure (1 gennaio 2027). Scritte in italiano, non tradotte. */
module.exports = {
  loc: 'it',
  points: {
    // ---------- I numeri oltre il mille (settimane 18-19)
    '3:thousand-bundled#migliaia-centinaia-decine-unita': {
      title: 'Migliaia, centinaia, decine, unità',
      objective: 'L’alunno compone e scompone numeri di quattro cifre e dice quanto vale ogni cifra secondo il suo posto.',
      routine: 'Una risma di carta contiene 500 fogli. Portane due e posale una sull’altra: ecco mille, alto dieci centimetri, una mano di traverso. Quante risme per 3.000? E per 2.500? La classe può quasi toccarli. Appendi poi quattro buste con le lettere k, h, da, u e lascia pescare le cifre; il numero si legge soltanto quando tutte le buste sono piene. Il giorno dopo le parti arrivano in disordine, «3 u, 8 k, 5 da», e manca una lettera: quella busta resta con uno zero.',
      note: {
        mistake: 'Scrive le cifre nell’ordine in cui le ascolta: 3 u, 8 k, 5 da per lui è 385; le lettere non le ha guardate.',
        words: '«Otto migliaia, nessuna centinaia.» «Quanto vale qui il 5?»',
        watch: 'La lettera k sta per mille, come in chilometro e in chilogrammo; se il vostro libro scrive «um», dillo una volta e andate avanti. Nel foglio una riga ha più di nove unità: dieci di loro si cambiano in una decina. Da questa unità in poi il punto delle migliaia si scrive sempre.',
      },
    },
    '3:compare-4-digit': {
      title: 'Confronto numeri di quattro cifre',
      objective: 'L’alunno confronta due numeri di quattro cifre cominciando dalle migliaia e sceglie il segno giusto.',
      routine: 'Le montagne si prestano bene: il Gran Sasso arriva a 2.912 metri, l’Etna supera i 3.300, il Vesuvio si ferma a 1.281. Scrivi altezze e nomi su strisce di carta e falle mettere in ordine da tre bambini per volta, mentre gli altri controllano la prima cifra. Quando due monti hanno le stesse migliaia si passa alle centinaia, e chi guida il gioco deve dirlo: «Uguali, avanti». Ogni banco aggiunge una montagna vera o inventata e la infila al suo posto.',
      note: {
        mistake: 'Confronta l’ultima cifra, perché è la prima che vede vicino al segno: 4.109 gli sembra maggiore di 4.370.',
        words: '«Le migliaia sono uguali: avanti.» «Decide la prima cifra diversa.» «Più migliaia, più grande.»',
        watch: 'In questo foglio i numeri sono stampati senza il punto: 6150 è il nostro 6.150, e conviene dirlo subito. Alcune coppie sono perfettamente uguali, e lì serve il segno =. La scheda è una sola per tutti; a chi fatica puoi coprire le ultime due cifre con una striscia.',
      },
    },
    '3:compare-order-to-10000': {
      title: 'Compreso tra, precedente, successivo',
      objective: 'L’alunno trova il precedente e il successivo di un numero, riconosce i numeri compresi tra altri due e conta passando per le migliaia.',
      routine: 'Il contachilometri di una vecchia automobile, disegnato alla lavagna con quattro finestrelle: segna 8.998. Un bambino gira le cifre, la classe legge a ogni chilometro. Ottomilanovecentonovantanove, e poi tutte e quattro le finestrelle si muovono insieme. Fallo ripetere all’indietro, perché è lì che si inciampa. Poi si passa a «tra»: scrivi 7.200 e 7.300 ai due capi della lavagna e fai attaccare in mezzo cinque numeri, ciascuno scelto da un banco diverso. Chi sta fuori dai bordi torna indietro con il suo foglietto.',
      note: {
        mistake: 'Dopo 8.999 scrive 8.1000: ha fatto crescere l’ultima parte e non si è accorto che le migliaia erano otto e diventano nove.',
        words: '«Uno prima, uno dopo.» «Più grande di settemiladuecento e più piccolo di settemilatrecento.»',
        watch: '«Compreso tra» è il linguaggio del foglio: i due numeri dati non contano. Se qualcuno chiede perché, disegna i due paletti di un cancello. Per l’esercizio di conteggio basta la voce, e si può fare insieme prima di scrivere.',
      },
    },
    '3:rounding#arrotondo-alla-decina-e-al-centinaio': {
      title: 'Arrotondo alla decina e al centinaio',
      objective: 'L’alunno arrotonda lo stesso numero alla decina e al centinaio e riconosce tutti i numeri che si arrotondano a una decina data.',
      routine: 'Due giornalisti raccontano la stessa partita con 678 spettatori. Uno è preciso e scrive «circa 680», l’altro ha fretta e scrive «circa 700». Hanno ragione tutti e due, ma hanno guardato cifre diverse. A coppie, un giornalista a testa, arrotondano sei numeri che tu detti e poi confrontano i titoli. Per il secondo giorno la domanda si rovescia: il titolo dice «circa 90», e si cercano tutti i numeri che potevano esserci dietro, dal più piccolo al più grande. Sono dieci, non uno di più.',
      note: {
        mistake: 'Per il centinaio parte dal numero già arrotondato alla decina: 648 diventa 650 e poi 700. Ogni volta si riparte dal numero vero.',
        words: '«Per la decina guardo le unità, per il centinaio le decine.» «Da 85 a 94.»',
        watch: 'Il primo foglio fa cerchiare i numeri, ed è un buon riscaldamento; nel secondo ogni numero si arrotonda due volte, in due caselle. Tieni d’occhio i casi in cui cambia anche il centinaio: sono quelli che fanno scoprire se la regola è capita oppure copiata dall’esempio.',
      },
    },
    '3:mental-math-hundreds-tens#aggiungo-38-tolgo-29-passo-dalla': {
      title: 'Aggiungo 38, tolgo 29: passo dalla decina',
      objective: 'L’alunno aggiunge o toglie un numero vicino alla decina passando dalla decina intera e correggendo di una o due unità.',
      routine: 'Scena alla cassa. Devi dare 29 punti della raccolta e hai soltanto cartoncini da dieci: ne dai tre, e chi sta alla cassa te ne restituisce uno sciolto. Recitatela con cartoncini di carta, partendo da 240 punti. Ne restano 211, e tutti hanno visto passare di mano quel punto restituito. Rifatela con 38 e con 19. Da ultimo la stessa scena al contrario, quando i punti si ricevono: te ne spettano 38, ti danno quattro cartoncini da dieci e tu restituisci due punti sciolti.',
      note: {
        mistake: 'Togliendo 29 toglie 30 e poi toglie ancora 1, perché nell’addizione alla fine si toglieva, e da 240 arriva a 209.',
        words: '«Ho tolto troppo: restituisco.» «Ho aggiunto troppo: tolgo.»',
        watch: 'Il foglio principale è di sottrazioni, quello facile di addizioni: chi lo riceve impara il verso più semplice, e va bene così. La scena con i cartoncini resta pronta in un cassetto. Ogni volta che il verso si confonde, due minuti di recita rendono più di una regola.',
      },
    },
    '3:word-problems-with-sketch': {
      title: 'Problemi con numeri grandi e schema a barre',
      objective: 'L’alunno disegna due barre per confrontare due quantità, segna il punto di domanda e sceglie l’operazione.',
      routine: 'Niente numeri per cominciare. «Il castello ha avuto più visitatori del museo.» Disegnate due barre e decidete quale è più lunga; la parte che sporge si colora. Solo adesso arrivano 2.450 visitatori al castello e 300 in meno al museo, e ogni numero cerca il suo posto nel disegno. Dove non c’è posto per nessun numero si mette il punto di domanda. Il giorno dopo ogni coppia riceve un disegno già pronto, senza storia, e deve inventare la storia che gli sta bene.',
      note: {
        mistake: 'Vede «in più» e somma sempre. «Costa 40 euro in più della sedia» può voler dire che la sedia costa meno, e allora si toglie.',
        words: '«Chi ha di più?» «La parte che sporge è la differenza.» «Dov’è il punto di domanda?»',
        watch: 'Le barre non vanno misurate: basta che la più lunga sia la più lunga. Borgo Pino, Borgo Olmo e gli altri paesi dei fogli sono inventati. I conti passano il mille, ma hanno molti zeri e si fanno a mente; se serve la colonna, aggiungete la casella delle migliaia.',
      },
    },
    // ---------- Figure e strumenti (settimane 20-21)
    '2:geometry-words': {
      title: 'Segmento, punto medio, angolo',
      objective: 'L’alunno misura un segmento, ne segna il punto medio, confronta un angolo con quello retto e legge i segni su una figura.',
      routine: 'Una striscia di carta lunga diciotto centimetri per ciascuno. Trovate il mezzo senza righello: si piega, un capo sull’altro, e la piega è il punto medio. Poi si controlla misurando, nove e nove. Con la stessa striscia piegata si costruisce un angolo che si apre e si chiude come un ventaglio. Ogni bambino lo apre piano finché il compagno dice «retto!» e insieme lo confrontano con l’angolo di un foglio. Più chiuso, più aperto: le parole acuto e ottuso possono arrivare adesso.',
      note: {
        mistake: 'Crede che un angolo sia più grande quando ha i lati più lunghi. Allunga i lati di un angolo stretto e dice che è cresciuto.',
        words: '«Divide il segmento in due parti uguali.» «Quanto è aperto?» «Il quadratino vuol dire angolo retto.»',
        watch: 'I trattini sui lati e il quadratino nell’angolo sono una piccola scrittura da imparare a leggere prima del foglio. Lì c’è anche un nome di troppo, che non serve a nessuna figura: avvisa, così nessuno lo sistema per forza.',
      },
    },
    '3:right-angles': {
      title: 'A caccia di angoli retti',
      objective: 'L’alunno riconosce un angolo retto in qualunque posizione, controllandolo con un foglio piegato due volte.',
      routine: 'Prendete un foglio qualsiasi, anche strappato ai bordi. Una piega dove capita, poi una seconda che fa combaciare la prima su se stessa: l’angolo che nasce è retto, sempre. È lo strumento di oggi. Con quello in mano la classe parte a caccia, seduta prima e poi in piedi vicino ai muri, e ogni scoperta si prova appoggiando la carta. La finestra sì, la lancetta delle quattro no, la copertina del quaderno sì. Ogni coppia elenca cinque angoli retti e due che ci somigliano soltanto.',
      note: {
        mistake: 'Riconosce l’angolo retto solo se è «dritto», con un lato orizzontale. In un quadrato che poggia su un vertice dice che non ce n’è nessuno.',
        words: '«Lo provo con la carta.» «Anche girato resta retto.» «Questo è più chiuso, questo è più aperto.»',
        watch: 'Il foglio dice «un angolo come quello di un quadrato», e quel paragone basta. Chiedi di girare la pagina quando sono in dubbio: l’angolo resta lo stesso, cambia lo sguardo. Gli strumenti di carta si conservano in una busta, serviranno anche per le rette perpendicolari.',
      },
    },
    '3:geodreieck-parallel-perpendicular': {
      title: 'Rette parallele e perpendicolari',
      objective: 'L’alunno distingue rette parallele, incidenti e perpendicolari e disegna con riga e squadra una parallela e una perpendicolare.',
      routine: 'La prima lezione è di parole e di occhi: due matite sul banco, e tu chiami «parallele», «incidenti», «perpendicolari». Ogni banco le sistema e alza il pollice quando è pronto. I binari, le righe del quaderno, un incrocio visto dall’alto danno gli esempi. La seconda lezione è di mani. La riga sta ferma, tenuta con tre dita, e la squadra le scivola accanto come un tram. Provate prima senza matita. Poi un segno, uno spostamento, un altro segno, e le due rette non si incontreranno mai.',
      note: {
        mistake: 'Le due linee del disegno non si toccano sul foglio, allora sono parallele: non pensa che si possono allungare.',
        words: '«Le allungo: si incontrano?» «La riga sta ferma, la squadra scorre.» «Formano angoli retti.»',
        watch: 'Il foglio va stampato al 100 %, altrimenti i tre centimetri di distanza non tornano. Gira tra i banchi e guarda le mani, non la pagina: se la riga scappa, lavorano in due, uno tiene e uno disegna. Una retta un po’ storta ma con il metodo giusto è una buona retta.',
      },
    },
    '3:classify-quadrilaterals': {
      title: 'I quadrilateri: quando è un rettangolo?',
      objective: 'L’alunno decide se un quadrilatero è un rettangolo controllando gli angoli e spiega perché anche il quadrato lo è.',
      routine: 'Club dei rettangoli, con una regola sola sulla porta: quattro lati e quattro angoli retti. Tu fai entrare le figure, una alla volta, disegnate su carta grande, e la classe fa il portiere. Il rombo resta fuori, e sa perché. Il trapezio ne ha al massimo due, e resta fuori anche lui. Poi si presenta il quadrato. Vietato rispondere «no, lui è un quadrato»: bisogna leggere la regola e controllare. Quattro lati, quattro angoli retti. Entra, e la discussione che segue è la lezione.',
      note: {
        mistake: 'Manda via il quadrato perché «ha già un nome». Una figura può avere due nomi, come un gatto è anche un animale.',
        words: '«Rispetta la regola?» «È un rettangolo con i lati tutti uguali.»',
        watch: 'La scheda scrive in alto che anche i quadrati sono rettangoli: leggetelo insieme prima di collegare. Le figure inclinate si controllano con l’angolo di carta. Un «perché» detto male ma con gli angoli dentro vale molto più di un «si vede».',
      },
    },
    '3:symmetry': {
      title: 'Quanti assi di simmetria?',
      objective: 'L’alunno trova tutti gli assi di simmetria di una figura e controlla piegando se le due parti combaciano.',
      routine: 'Ritagliate un rettangolo e un quadrato. Il rettangolo si piega per lungo e per largo, e va bene; ora in diagonale, e le due parti non combaciano. Silenzio, perché quasi tutti erano sicuri del contrario. Con il quadrato la diagonale funziona. Scrivete i numeri accanto alle figure, due e quattro, e cercate una figura che ne abbia tre: un triangolo con i lati uguali, ritagliato e piegato, mette tutti d’accordo. Per il cerchio le pieghe non finiscono mai, e qualcuno vorrà continuare durante la ricreazione.',
      note: {
        mistake: 'Conta la diagonale del rettangolo come asse, perché divide la figura in due parti uguali: uguali sì, ma piegando non si sovrappongono.',
        words: '«Combaciano?» «Due parti uguali non bastano: devono specchiarsi.» «Piego e guardo.»',
        watch: 'Nel foglio si scrive soltanto un numero, ma le linee si possono tracciare leggere sulla figura. Copie ritagliate delle forme più difficili aiutano chi non riesce a piegare con la mente. Lo zero è una risposta possibile quando nessuna piega funziona.',
      },
    },
    '2:draw-with-instruments': {
      title: 'Disegno con riga, squadra e compasso',
      objective: 'L’alunno disegna con gli strumenti un quadrato, un rettangolo, un triangolo rettangolo e un cerchio con le misure date.',
      routine: 'Lezione da artigiani. Detta tu, un gesto per frase, e tutti insieme: disegno un lato di sette centimetri, appoggio la squadra, salgo di sette, torno indietro. Un quadrato. Passatevi i fogli e controllate quello del vicino con il righello, perché in bottega ci si fida, ma si misura. La seconda volta tocca al compasso: prima si impara a girarlo tenendolo dalla testa, con il foglio sopra un cartoncino, e per cinque minuti si fanno solo cerchi, grandi, piccoli, uno dentro l’altro. Dopo viene la misura.',
      note: {
        mistake: 'Apre il compasso di quattro centimetri e dice che il cerchio è largo quattro. Da una parte all’altra ne misura otto: quattro è il raggio.',
        words: '«Dal centro al bordo: il raggio.» «L’angolo lo fa la squadra, non l’occhio.»',
        watch: 'Compassi con la punta corta e uno ogni due bambini vanno benissimo. Il primo giorno quadrato, rettangolo e triangolo, il secondo il cerchio, così il foglio si fa in due volte. Accetta uno scarto di due millimetri, e loda chi cancella e rifà.',
      },
    },
    '3:cube-nets-and-tipping': {
      title: 'Lo sviluppo del cubo',
      objective: 'L’alunno immagina di chiudere uno sviluppo, trova le facce opposte e riconosce quando sei quadrati formano un cubo.',
      routine: 'Una scatola a forma di cubo, tagliata con te lungo gli spigoli finché resta piatta sulla cattedra. Sei quadrati attaccati, una croce. Scrivi una lettera su ognuno, poi richiudila piano e fermati a metà: la classe scommette quale lettera finirà di fronte alla prima. Dopo la prova ogni coppia disegna su carta a quadretti grandi una disposizione diversa, la ritaglia e la chiude. Alcune funzionano, altre hanno due facce una sull’altra e un buco. Appendetele tutte, con un sì o un no.',
      note: {
        mistake: 'Basta che i quadrati siano sei e per lui è un cubo. Sei in fila si arrotolano, e sopra e sotto resta aperto.',
        words: '«Quale faccia fa da fondo?» «Nella fila, quella di fronte è due più in là.»',
        watch: 'Chi non vede il cubo nella testa ha bisogno di forbici, non di spiegazioni: la pagina per l’insegnante suggerisce proprio carta a quadretti. Nell’ultimo esercizio più posti vanno bene, perciò fai provare con il ritaglio prima di dire che un disegno è sbagliato.',
      },
    },
    // ---------- Perimetro e area (settimane 22-23)
    '3:perimeter': {
      title: 'Il perimetro: cammino sul contorno',
      objective: 'L’alunno spiega che il perimetro è la lunghezza del contorno e lo conta lato per lato su una figura a quadretti.',
      routine: 'In cortile o in palestra, un rettangolo di nastro adesivo sul pavimento. Una formica, che è un bambino con passi piccolissimi, parte da un angolo e cammina sul bordo finché ritorna lì, mentre gli altri contano. Poi in classe la formica diventa una matita su carta a quadretti, e ogni lato di quadretto è un passo. Segnate il punto di partenza con una crocetta rossa. Un filo di lana posato sullo stesso contorno e poi steso mostra il perimetro come una linea dritta.',
      note: {
        mistake: 'Conta i quadretti lungo il bordo invece dei loro lati: nell’angolo ne conta uno, ma i passi sono due.',
        words: '«Faccio il giro e torno dove sono partito.» «Conto i lati, non i quadretti.» «Il perimetro è tutto il giro.»',
        watch: 'Il filo di lana resta sul banco e non attorno al collo o ai polsi. Il titolo del foglio, «Cammina sul bordo», racconta già tutto, e si risolve contando: la somma dei lati arriverà con il righello. Chi ha scoperto che i lati sono uguali a due a due lo racconti, senza farne ancora una regola.',
      },
    },
    '3:perimeter#misuro-i-lati-e-calcolo-il': {
      title: 'Misuro i lati e calcolo il perimetro',
      objective: 'L’alunno misura i lati di una figura, li somma per trovare il perimetro e ricava un lato mancante dal perimetro.',
      routine: 'Quanto nastro serve per bordare la copertina del diario? Ogni coppia sceglie un oggetto piatto, misura tutti i lati, scrive la somma e solo dopo taglia la striscia di carta da provare. Se la striscia è corta, è il momento più istruttivo della mattina: un lato è stato saltato. Nel secondo giorno si gioca a nascondere un lato. Il perimetro è 30 cm, tre lati si vedono, il quarto è sotto un foglietto. C’è chi somma e poi toglie, c’è chi aggiunge a poco a poco, e vanno bene entrambi.',
      note: {
        mistake: 'Nel rettangolo somma soltanto i due numeri scritti, 9 e 6, e si ferma a 15. Gli altri due lati non hanno un numero, ma ci sono.',
        words: '«Quanti lati? Quanti numeri?» «Li ho contati tutti?» «Da 30 tolgo quelli che conosco.»',
        watch: 'Il primo foglio si misura davvero, perciò va stampato al 100 %. L’altro foglio chiama x il lato nascosto e chiede di scrivere un’uguaglianza: dallo solo a chi è curioso, e leggi x come «il lato che non conosco»; alla classe basta il foglietto.',
      },
    },
    '3:same-perimeter': {
      title: 'Stesso perimetro, forma diversa',
      objective: 'L’alunno costruisce rettangoli diversi con lo stesso perimetro e si accorge che lo spazio dentro cambia.',
      routine: 'Cannucce di carta tagliate corte, tutte uguali. Ogni gruppo ne riceve venti e deve chiudere un recinto rettangolare usandole tutte. Viene un quadrato, viene un rettangolo lungo e stretto, e in mezzo ce ne sono altri. Riempite i recinti con cubetti o con tappi, che sono le pecore. Stesso recinto, e in quello più stretto ci sta poco più di un terzo del gregge. Raccogliete i risultati in una tabella e lasciate che siano i bambini a dire quale recinto sceglierebbe chi ha tante pecore.',
      note: {
        mistake: 'Pensa che con lo stesso contorno ci sia per forza lo stesso spazio; ha misurato il recinto e crede di aver misurato il prato.',
        words: '«Il giro è lungo uguale.» «Il recinto è lo stesso, il prato no.»',
        watch: 'Nella scheda si cerca il rettangolo con lo stesso perimetro, e una delle scelte ha invece lo stesso numero di quadretti. Dopo la risposta fai contare anche quelli, a voce. È il modo più semplice per preparare un’idea che domani avrà un nome: l’area.',
      },
    },
    '3:area-model': {
      title: 'L’area: conto i quadretti',
      objective: 'L’alunno misura l’area di un rettangolo con i quadretti e la trova con una moltiplicazione.',
      routine: 'Coprite il banco con foglietti adesivi quadrati, senza buchi e senza sovrapporli. Trentacinque foglietti, e nessuno vuole contarli uno per uno: cinque file da sette. Scrivi la parola area e sotto quello che la classe ha appena detto. Un altro gruppo ha usato foglietti più piccoli e gliene sono serviti di più, eppure il banco è lo stesso. Il giorno seguente si passa alla carta quadrettata: ognuno disegna un rettangolo, lo copre con una mano e dice al compagno soltanto file e colonne. L’altro indovina l’area.',
      note: {
        mistake: 'Conta i quadretti del bordo e si ferma, perché il perimetro è ancora fresco; quelli dentro li considera già contati.',
        words: '«Quante file? Quanti in ogni fila?» «L’area è lo spazio dentro.»',
        watch: 'Foglietti tutti uguali, altrimenti il conto non vuol dire niente. La moltiplicazione nel foglio è già preparata e resta da scrivere il prodotto. Con chi fatica colorate una fila per volta, di due colori alternati: si vedono sia le file sia i quadretti.',
      },
    },
    '3:area-model#l-area-del-rettangolo-moltiplico-i': {
      title: 'L’area del rettangolo: moltiplico i lati',
      objective: 'L’alunno calcola l’area di un rettangolo moltiplicando le misure dei lati e scrive l’unità giusta.',
      routine: 'Un tappeto ha due lati di 3 metri e di 2 metri, e nessun quadretto stampato sopra. Con il nastro di carta si segna sul pavimento un metro quadrato vero e ci si sale in piedi: i bambini contano in quanti ci stanno. Poi si immagina quante volte entra nel tappeto, tre in una fila, due file. Da qui la scorciatoia, lato per lato. La volta dopo ogni coppia misura una gomma, un’etichetta o un astuccio stretto, con almeno un lato più corto di dieci centimetri, e calcola quanti centimetri quadrati lo coprirebbero. Un quadretto da un centimetro, colorato, resta accanto al quaderno.',
      note: {
        mistake: 'Confonde il giro con lo spazio: per un rettangolo di 3 e 2 scrive area 10. Gli chiedevano quanto spazio c’è dentro.',
        words: '«Un metro quadrato è un quadrato di un metro per lato.» «Il giro o lo spazio dentro?»',
        watch: 'Sul foglio l’unità è scritta con un piccolo 2 in alto: cm² si legge centimetri quadrati, m² metri quadrati. Le figure sono disegnate in piccolo, le misure vere sono quelle scritte, perciò niente righello.',
      },
    },
    '3:same-area': {
      title: 'Stessa area, forma diversa',
      objective: 'L’alunno trova rettangoli diversi con la stessa area e li riconosce contando o moltiplicando.',
      routine: 'Venti tappi a ogni gruppo, da disporre in file complete. Quanti rettangoli diversi si riescono a fare senza lasciarne fuori nemmeno uno? Un bambino disegna, uno controlla, gli altri spostano. Quattro per cinque e cinque per quattro danno una bella discussione: è lo stesso rettangolo girato, decidete voi se contarlo. Finita la raccolta, scrivete tutte le moltiplicazioni una sotto l’altra. Il gruppo che ne ha trovate di meno cerca quella che manca, e la tabellina glielo suggerisce.',
      note: {
        mistake: 'Sceglie il rettangolo che assomiglia di più al primo. Più lungo vuol dire più grande, secondo lui, e le file non le conta.',
        words: '«Stesso numero di quadretti, altra forma.» «Quattro per cinque, due per dieci: sempre venti.»',
        watch: 'Il foglio scrive STESSO in maiuscolo, perché una figura sbagliata è molto simile. Se qualcuno risponde guardando il contorno, tornate ai recinti di cannucce della settimana prima. Una bella domanda di chiusura: con diciannove tappi, quanti rettangoli?',
      },
    },
    // ---------- Misure di lunghezza, peso e capacità (settimane 24-25)
    '2:measure-with-ruler#i-millimetri-misuro-con-precisione': {
      title: 'I millimetri: misuro con precisione',
      objective: 'L’alunno misura e disegna segmenti in centimetri e millimetri e sceglie l’unità adatta a una cosa piccola.',
      routine: 'Una matita è lunga dodici centimetri e qualcosa. Che cosa ne facciamo di quel qualcosa? Guardate il righello da vicino: tra un centimetro e l’altro ci sono dieci spazi piccolissimi. Contateli con la punta della matita e date loro un nome. Poi ogni banco riceve cinque strisce di carta quasi uguali, tagliate da te con pochi millimetri di differenza, e le mette in ordine misurando, perché a occhio non si riesce. Una striscia di 64 mm, e subito accanto 6 cm e 4 mm.',
      note: {
        mistake: 'Parte dal bordo del righello e non dallo zero. Tutte le sue misure sono più corte di qualche millimetro, sempre degli stessi.',
        words: '«Lo zero sta qui, non sul bordo.» «Dieci millimetri fanno un centimetro.» «Sessantaquattro millimetri, cioè sei centimetri e quattro millimetri.»',
        watch: 'Stampa la scheda al 100 %, e usa matite appuntite: una punta grossa è già larga un millimetro, e uno o due millimetri di scarto si accettano. L’ultima riga chiede di cercare in classe due cose da misurare, e va fatta in piedi.',
      },
    },
    '3:convert-and-order-quantities': {
      title: 'Metro, decimetro, centimetro, millimetro',
      objective: 'L’alunno trasforma misure di lunghezza usando la tabella m, dm, cm, mm e confronta misure scritte in unità diverse.',
      routine: 'Quattro righe di carta appese in verticale: una lunga un metro, una un decimetro, una un centimetro, una sottilissima di un millimetro. Chiedi quante di queste servono per fare quella sopra. Dieci, dieci, dieci, e la scoperta ricorda migliaia, centinaia, decine e unità. Perciò la tabella funziona allo stesso modo. Il secondo giorno, sfida di misure travestite: su ogni cartellino una lunghezza, e chi ha la stessa lunghezza scritta in un altro modo si alza e cerca il compagno.',
      note: {
        mistake: 'Confronta soltanto i numeri: 58 mm gli sembra più lungo di 7 cm, ma il 58 è grande, i millimetri sono piccoli.',
        words: '«Prima la stessa unità, poi confronto.» «L’ultima cifra sta sotto l’unità scritta.»',
        watch: 'Nella tabella del foglio ogni cifra ha la sua colonna, e si comincia dall’ultima. Il decimetro è la misura che conoscono meno: la larghezza di una mano, per molti, ci va vicino. Evita regole come «aggiungo uno zero» e torna sempre alla colonna.',
      },
    },
    '3:kilometres-and-metres': {
      title: 'Il chilometro: 1 km = 1.000 m',
      objective: 'L’alunno trasforma chilometri e metri, ordina distanze e calcola quanto manca a un chilometro.',
      routine: 'Il corridoio è lungo, mettiamo, quaranta metri: per un chilometro bisogna percorrerlo venticinque volte. Calcolatelo davvero, con la misura della vostra scuola, e poi scegliete sulla mappa del paese un posto che dista circa mille metri. Camminando ci vogliono più o meno quindici minuti. Adesso il chilometro è una cosa che si conosce. Scrivi 4 km e 60 m e chiedi quanti metri sono; lascia a ciascuno il tempo di scriverlo e confronta i quaderni, perché lo zero in mezzo ne trarrà in inganno parecchi.',
      note: {
        mistake: 'Trasforma 4 km e 60 m in 460 m, attaccando i numeri. Quattro chilometri, da soli, sono già quattromila metri.',
        words: '«Quante migliaia di metri?» «Sessanta metri: le centinaia sono zero.»',
        watch: 'Nella versione più ampia del foglio c’è una strada con paesi inventati e si sommano i tratti. Non chiedere quanto dista casa di ognuno: bastano la biblioteca, il ponte, il campo sportivo. La bicicletta e il treno aiutano a scegliere fra metri e chilometri.',
      },
    },
    '3:weights-benchmarks-weighing': {
      title: 'Grammo, etto, chilogrammo',
      objective: 'L’alunno stima e legge un peso, somma i pesi della bilancia e trasforma chilogrammi, etti e grammi.',
      routine: 'Un pacco di sale da un chilo passa di mano in mano, a occhi chiusi, poi un sacchetto con cento grammi dello stesso sale. Questi due pesi restano nella mano. Ora altre cose dall’armadio: pesa più o meno del sale? Si scrive una stima e si controlla con la bilancia della cucina. Nel secondo giorno il banco del formaggio: «Me ne dia tre etti». Il bambino che serve deve trovare i pesi giusti sulla bilancia disegnata, e chi compra controlla in grammi.',
      note: {
        mistake: 'Pensa che una cosa grande pesi sempre di più: mette il rotolo di carta da cucina sopra la scatoletta di tonno.',
        words: '«Un etto sono cento grammi.» «Dieci etti fanno un chilo.» «Lo tengo in mano, poi lo peso.»',
        watch: 'Sul foglio si sommano prima i chilogrammi e poi i grammi. Il simbolo hg è nuovo, la parola etto la conoscono tutti. Sulla bilancia non sale nessun bambino e nemmeno lo zaino di qualcuno: solo oggetti della classe.',
      },
    },
    '3:weight-word-problems': {
      title: 'Problemi con i pesi',
      objective: 'L’alunno sceglie l’operazione in un problema con i pesi e controlla che le unità siano uguali prima di calcolare.',
      routine: 'La ricetta del pane, scritta su un cartellone: 600 grammi di farina, 380 di acqua, 20 di lievito e sale. Fate pesare alla classe tutto insieme, con la mente: viene un chilo esatto, e piace. Poi cambiate la storia. Il pane è per due tavoli, per mezzo tavolo, cuocendo perde 150 grammi. Ogni volta un bambino dice che cosa succede alla ricetta con un verbo, unisco, divido, tolgo, ripeto, e solo dopo si scrive il segno. La crosta la mangiamo un’altra volta.',
      note: {
        mistake: 'Sottrae 200 g da 2 kg e risponde 198, oppure meno 198. Due di che cosa, duecento di che cosa: non se l’è chiesto.',
        words: '«Le unità sono uguali?» «Due chili sono duemila grammi.» «Unisco, tolgo, ripeto o divido?»',
        watch: 'L’ultima domanda del foglio chiede quale parola ha fatto capire che si divide, e vale la pena leggerne tre o quattro ad alta voce. Chi sbaglia il calcolo ma sceglie bene l’operazione ha fatto la parte difficile. Per il risultato in chili e grammi serve la tabella dei pesi.',
      },
    },
    '3:litre-decilitre-centilitre': {
      title: 'Litro, decilitro, centilitro',
      objective: 'L’alunno trasforma litri, decilitri e centilitri e confronta quantità di liquido scritte in unità diverse.',
      routine: 'Serve una caraffa graduata da un litro, e l’acqua. Accanto, cinque contenitori di plastica con l’etichetta ancora attaccata: 1 l, 75 cl, 50 cl, 33 cl, 250 ml. La classe li allinea a occhio, poi li svuota nella caraffa uno per volta e legge il livello. Sorpresa, il più alto non era il più capiente. Scrivete 1 l, 10 dl, 100 cl uno sotto l’altro e cercate per ogni etichetta un modo diverso di dirla. Gli asciugamani stanno già pronti sul davanzale.',
      note: {
        mistake: 'Sceglie 80 cl come più grande di 9 dl, perché ottanta è più di nove; le due letterine dopo il numero le ha saltate.',
        words: '«Dieci decilitri fanno un litro.» «Cento centilitri fanno un litro.» «Che unità c’è scritta?»',
        watch: 'I millilitri si trovano su tante etichette e qualcuno li chiederà: mille fanno un litro, e per oggi basta. Nel foglio c’è una ricetta da raddoppiare, con il risultato scritto due volte, prima in decilitri e poi in litri e decilitri.',
      },
    },
    '3:volume-cubes': {
      title: 'Torri di cubetti: quanto spazio occupano?',
      objective: 'L’alunno conta tutti i cubetti di una costruzione, anche quelli nascosti, procedendo per strati.',
      routine: 'Costruisci tu, dietro un libro aperto, un muro di tre cubetti per due, alto due. Togli il libro e lascia guardare da un lato solo. Quanti cubetti? Le risposte saranno diverse, e nessuno può alzarsi. Disegnate insieme la pianta del primo strato, sei quadretti, e poi chiedi quanti strati. Adesso si può smontare, contando ad alta voce. Ogni coppia costruisce per i vicini una torre con almeno due cubetti che non si vedono e scrive il numero su un foglietto piegato.',
      note: {
        mistake: 'Conta le facce che vede, e uno stesso cubetto d’angolo lo conta due o tre volte; quelli dietro, invece, per lui non ci sono.',
        words: '«Quanti in uno strato? Quanti strati?» «Qualcuno regge quello in alto: c’è, anche se non si vede.» «Strato per strato.»',
        watch: 'Sul foglio le torri sono profonde un cubetto solo e si vede tutto: servono per contare a file. I cubetti nascosti stanno nelle vostre costruzioni, ed è su quelle che si prepara la verifica. La parola volume si può dire, una volta, come nome dello spazio occupato. Chi conta a strati sta già moltiplicando: faglielo notare.',
      },
    },
  },
};

'use strict';
/** Note per l'insegnante, matematica in classe terza: tempo e temperatura, frazioni, decimi ed euro (1 gennaio 2027). Scritte in italiano, non tradotte. */
module.exports = {
  loc: 'it',
  points: {
    // ---------- Tempo e temperatura (settimane 26-27)
    '3:time-to-minute': {
      title: 'L’ora al minuto',
      objective: 'L’alunno legge l’ora su un orologio a lancette con la precisione di un minuto.',
      routine: 'Disegnate in cortile, con il gesso, un orologio grande con sessanta tacche. Un bambino fa la lancetta lunga, un passo per ogni minuto, e la classe conta da cinque in cinque quando passa davanti ai numeri, poi uno per uno. Si ferma tre tacche dopo il 4: venti, ventuno, ventidue, ventitré. La lancetta corta intanto si è mossa appena, e vale la pena farlo notare. Tornati in aula, ogni coppia posa due matite di lunghezza diversa su un cerchio di carta e si interroga a turno.',
      note: {
        mistake: 'Alle 7:54 legge 8:54, perché la lancetta corta è già quasi sull’8. L’ora però cambia soltanto quando quella lunga ha finito il giro.',
        words: '«Quale ora è già passata?» «Cinque, dieci, quindici… e poi uno per uno.»',
        watch: 'Le risposte del foglio sono tutte vicine tra loro: la sbagliata ha un minuto in più oppure l’ora accanto. Fai leggere prima l’ora e poi i minuti, e fai dire l’ora intera prima di cerchiare. L’orologio della vostra aula è l’esercizio migliore, tre volte al giorno.',
      },
    },
    '3:time-12-24': {
      title: 'Le sette e mezza di sera sono le 19:30',
      objective: 'L’alunno passa dall’ora detta a voce, di mattina o di sera, all’ora scritta in 24 ore e viceversa.',
      routine: 'Scrivi l’orario di apertura di una farmacia: 8:45 – 12:45 e 15:15 – 19:45. Perché nessuno scrive «dalle 3 e un quarto»? Dopo mezzogiorno si continua a contare, tredici, quattordici, quindici, e non si ricomincia. Costruite una linea lunga ventiquattro quadretti, con il sole al centro e la luna ai due capi, e metteteci sopra la vita di una scuola, dall’arrivo di chi apre il cancello fino alle luci spente. Ogni momento si scrive in tutti e due i modi.',
      note: {
        mistake: 'Toglie dieci invece di dodici: le 17:40 per lui sono le sette e quaranta di sera. Quel 7 dopo l’1 lo inganna ogni volta.',
        words: '«Dopo mezzogiorno aggiungo dodici.» «Di mattina o di sera?»',
        watch: 'Il foglio scrive gli orari con due cifre e i due punti, 06:00, come sui tabelloni. A voce tutti dicono «le sei e mezza»: accetta i due modi e chiedi sempre di mattina o di sera. Mezzanotte e mezzogiorno sono i casi da discutere insieme.',
      },
    },
    '3:elapsed-duration': {
      title: 'Quanto tempo è passato?',
      objective: 'L’alunno calcola una durata in ore e minuti fermandosi alle ore intere su una linea del tempo.',
      routine: 'Il treno da Firenze parte alle 9:35 e arriva a Roma alle 11:10. Nessuna colonna, per carità: una linea e dei salti. Il primo salto, piccolo, porta alle dieci; il secondo, grande, alle undici; l’ultimo è di dieci minuti. Scrivete i salti sopra la linea e sommateli. Un’ora e trentacinque. Altri viaggi li propongono i bambini, e ogni volta il primo salto si ferma all’ora intera. La lezione successiva comincia con gli orologi a lancette del primo foglio, che chiede soltanto ore intere.',
      note: {
        mistake: 'Sottrae come con i numeri normali, 1110 meno 935, e trova 175: un’ora e settantacinque. Un’ora però ha sessanta minuti, non cento.',
        words: '«Mi fermo all’ora intera.» «Quanti minuti mancano alle dieci?»',
        watch: 'Le ore di partenza nei fogli sono comode, e il salto si può fare con il dito. Chi si trova con 75 minuti li cambia in un’ora e quindici, come si cambiano le monete. Lascia la linea a disposizione per tutta l’unità, anche nella prova finale.',
      },
    },
    '3:add-subtract-time': {
      title: 'Aggiungo e tolgo ore e minuti',
      objective: 'L’alunno trova l’ora che viene dopo o prima aggiungendo o togliendo ore e minuti.',
      routine: 'La macchina del tempo è una scatola di cartone con una fessura. Dentro entra un’ora, per esempio le 10:20, e fuori c’è scritto + 2 h 15 min. Che cosa esce? Un gruppo sta dietro la scatola e calcola, gli altri controllano sul quaderno. Dopo qualche prova si cambia il cartellino, e la macchina va indietro: − 1 h 30 min. Le ore prima, i minuti dopo, è la strada che si perde di meno. A metà lezione il gruppo dietro la scatola si scambia con un altro.',
      note: {
        mistake: 'Togliendo mezz’ora dalle 9:15 scrive 9:45: è tornato indietro con i minuti e ha dimenticato che cambiava anche l’ora.',
        words: '«Prima le ore, poi i minuti.» «Passo per le nove: prima o dopo?»',
        watch: 'Accanto all’orologio del foglio c’è scritto quanto aggiungere o togliere, e il segno meno è piccolo: fallo cerchiare. Chi lavora con l’orologio di carta sposta davvero le lancette. Vanno bene le risposte a voce, se scrivere l’ora costa troppo.',
      },
    },
    '3:timetables': {
      title: 'Leggo l’orario dell’autobus',
      objective: 'L’alunno legge un orario, calcola la durata di un viaggio e dice quanto deve aspettare.',
      routine: 'Procurati un orario vero, di un autobus o di un traghetto, e fanne una copia grande. Un minuto per guardarlo. Ognuno dice una cosa che ha capito, e una che non capisce. Le righe sono i posti, le colonne i viaggi: questo basta per partire. La classe fa da sportello informazioni, un viaggiatore chiede «devo essere in centro per le quattro, quale prendo?» e lo sportello risponde indicando con due dita. Nella seconda ora le domande diventano di minuti: il viaggio, l’attesa.',
      note: {
        mistake: 'Confronta due ore nella stessa riga invece che nella stessa colonna, e trova quanto passa tra un autobus e l’altro, non quanto dura il viaggio.',
        words: '«Seguo una colonna: è un viaggio.» «Ho perso questo, prendo il prossimo.»',
        watch: 'Nel foglio le fermate hanno nomi inventati e gli orari sono in 24 ore. Se due dita non bastano, una striscia di carta sotto la riga aiuta gli occhi. Non far calcolare tutto a mente: si può contare sulla linea del tempo fatta nelle lezioni precedenti.',
      },
    },
    '3:thermometer': {
      title: 'Leggo il termometro',
      objective: 'L’alunno legge la temperatura su un termometro dopo aver capito quanto vale una tacca.',
      routine: 'Un termometro vero sul davanzale interno, guardato alle nove e di nuovo prima di uscire. Il numero cambia, e non perché qualcuno l’abbia toccato. Disegnate alla lavagna una colonnina alta un metro, con i numeri di cinque in cinque, e colorate fino a dove sta il rosso oggi. Poi togli alcuni numeri e chiedi come si ritrovano. Un bambino racconta una giornata, «ho messo la giacca, l’ho tolta», e un altro alza o abbassa il colore. Dite sempre gradi, mai soltanto un numero.',
      note: {
        mistake: 'Crede che ogni tacca valga un grado e, tre tacche sopra il 20, legge 23. Su questo termometro le tacche saltano di cinque.',
        words: '«Quanto vale una tacca?» «Venticinque gradi: fa caldo.»',
        watch: 'Nelle tre versioni del foglio la scala non è la stessa: in quella facile sale di dieci, nelle altre di cinque: prima di scrivere, un dito su due numeri vicini. Le temperature di oggi vi serviranno tra poco, quando si scenderà sotto lo zero: annotatele su un foglio.',
      },
    },
    '3:temperatures-below-zero': {
      title: 'Sotto zero: più freddo di 0 °C',
      objective: 'L’alunno legge una temperatura sotto zero, confronta due temperature e dice di quanti gradi sono diverse.',
      routine: 'In un paese di montagna, a gennaio, il termometro segna quattro gradi sotto zero; in riva al mare dodici sopra. Dov’è lo zero nella nostra colonnina? Finora stava in fondo, adesso bisogna allungarla verso il basso, e i numeri ricominciano uguali, con un trattino davanti. Un pupazzo di carta sale e scende secondo i vostri comandi: tre gradi in più, sei in meno, fino a passare lo zero. Ogni volta si legge ad alta voce in due modi, «meno quattro» e «quattro sotto zero».',
      note: {
        mistake: 'Dice che −12 °C è più caldo di −5 °C perché dodici è maggiore di cinque: sulla colonnina però sta più in basso.',
        words: '«Più in basso, più freddo.» «Da meno quattro a zero sono quattro gradi.»',
        watch: 'Il termometro resta visibile per tutta la lezione: la regola al rovescio si capisce guardandolo, non ripetendola. Con i numeri negativi qui non si fanno operazioni, si contano i gradini. Vecchi termometri di vetro in classe non servono, basta il disegno.',
      },
    },
    // ---------- Le frazioni (settimane 28-29)
    '3:partition-equal-areas': {
      title: 'Parti uguali o no?',
      objective: 'L’alunno decide se una figura è divisa in parti uguali e spiega come l’ha controllato.',
      routine: 'Foglietti rettangolari uguali, tre per bambino. Divideteli in quattro parti uguali, ogni volta in un modo diverso. C’è chi fa quattro strisce, chi una croce, chi due pieghe che nessuno aveva previsto. Ritagliate le parti di due foglietti diversi e mettetele a confronto: hanno un’altra forma, ma occupano lo stesso spazio? Con le forbici si può controllare. Poi tu mostri una torta tagliata male, e la classe decide se qualcuno ha il diritto di lamentarsi.',
      note: {
        mistake: 'Conta le parti e non guarda se sono uguali: tre pezzi, e per lui sono tre terzi, anche se quello in mezzo è il doppio.',
        words: '«Quante parti? Sono tutte uguali?» «Uguali di spazio, non per forza di forma.»',
        watch: 'La consegna scrive UGUALI in maiuscolo, perché tutto il foglio sta in quella parola. Un triangolo o un cerchio divisi con righe parallele ingannano anche gli adulti: lasciali per ultimi. Si può ritagliare una seconda copia e sovrapporre i pezzi.',
      },
    },
    '3:fraction-unit-build': {
      title: 'Do un nome alla frazione: numeratore e denominatore',
      objective: 'L’alunno scrive e colora una frazione e spiega che cosa dicono il numero sotto e il numero sopra.',
      routine: 'Una striscia piegata in otto parti. Coloratene una. Ha bisogno di un nome: un ottavo, perché ce ne vogliono otto uguali per fare la striscia. Coloratene un’altra, e un’altra ancora, e dite i nomi in fila: un ottavo, due ottavi, tre ottavi, come se fossero mele. Solo ora si scrive. Sotto sta il nome della famiglia, sopra quante ne ho prese. Il giorno dopo si parte dalla scrittura: tu mostri 5/6, e ogni banco piega, conta, colora.',
      note: {
        mistake: 'Confronta la parte colorata con quella bianca: tre colorate e cinque bianche diventano 3/5, ma le parti in tutto sono otto.',
        words: '«In quante parti uguali è diviso l’intero?» «Quante ne prendo?» «Cinque sesti.»',
        watch: 'Un foglio chiede il nome, l’altro di colorare, e il secondo mostra chi ha capito davvero. Le parole numeratore e denominatore si usano, ma conta di più saper dire che cosa fa ciascuno. Nei giorni seguenti fai leggere le frazioni sempre come parole intere.',
      },
    },
    '3:whole-from-unit': {
      title: 'Trovo l’intero',
      objective: 'L’alunno ricostruisce l’intero quando conosce una sua parte.',
      routine: 'Hai in mano un pezzetto di carta azzurra. «Questo è un quarto di una striscia che ho perso.» La classe la deve ricostruire, e può solo ricalcare il pezzetto. Uno, due, tre, quattro, e la striscia è tornata. Provate con un altro pezzo della stessa lunghezza, ma questa volta è un terzo: la striscia viene più corta. Strano, il pezzo era uguale. Lasciate le due strisce alla lavagna, una sopra l’altra, e chiedete a due bambini di spiegare il mistero.',
      note: {
        mistake: 'Cerca la barra che somiglia di più, oppure la più lunga di tutte, e non conta quante volte il pezzo ci deve entrare.',
        words: '«Un quarto: me ne servono quattro uguali.» «Quante volte ci sta?»',
        watch: 'Il foglio parte da un pezzo e mostra alcune barre: si controlla segnando con la matita quante volte il pezzo entra. La versione più difficile dà due o tre parti insieme, e prima bisogna trovarne una. Chiedi il disegno, non la regola.',
      },
    },
    '3:fraction-of-set': {
      title: 'La frazione di un gruppo',
      objective: 'L’alunno divide un gruppo di oggetti in parti uguali e trova quanti oggetti sono una sua frazione.',
      routine: 'Ventiquattro bottoni e quattro piattini di carta. «Un quarto dei bottoni ha due buchi.» Quanti sono, non lo sa ancora nessuno, ma il quattro di un quarto dice quanti piattini riempire. Sei per piatto. E tre quarti? Tre piattini, senza ricominciare. Smontate e fatelo con i terzi, e poi con gli ottavi: gli stessi ventiquattro bottoni, sempre altri gruppi. A ogni giro un banco diverso sistema i piattini e un altro scrive la frase completa alla lavagna.',
      note: {
        mistake: 'Per un quarto prende quattro bottoni: il numero sotto gli dice quanti prenderne, mentre dice in quanti gruppi dividerli.',
        words: '«In quanti gruppi uguali?» «Quanti in un gruppo?» «Tre quarti: tre gruppi.»',
        watch: 'Prima si cerchia un gruppo sul foglio e poi si scrive quanti sono: nella fretta si salta il disegno. È una divisione travestita, e prima o poi qualcuno lo dirà da solo. Quando succede, fermati e fai ripetere la frase a un compagno.',
      },
    },
    '3:fraction-number-line': {
      title: 'Le frazioni sulla linea da 0 a 1',
      objective: 'L’alunno legge una frazione sulla linea dei numeri contando gli spazi uguali tra 0 e 1.',
      routine: 'Uno spago teso sopra una fila di banchi, vicino al muro, con lo 0 e l’1 alle due estremità. Un bambino mette una molletta a metà, e tutti sono d’accordo. Un altro cerca un quarto, e si scopre che conviene dividere ancora a metà. Aggiungete due quarti, che finisce sopra la prima molletta, e tre quarti. Lo spago mostra che le frazioni sono numeri, con il loro posto. Le mollette poi si tolgono, e si ricomincia con i quinti, che a metà non si trovano.',
      note: {
        mistake: 'Conta le tacche, compresa quella dello zero, e chiama la prima frazione due quinti: si contano gli spazi, non le linee.',
        words: '«In quanti spazi è divisa?» «Quanti passi da zero?» «Un quarto, due quarti, tre quarti, e poi uno.»',
        watch: 'Lo spago non sta mai dove si cammina, e si smonta subito dopo. Nel foglio con i punti si scrive la frazione, nell’altro la si cerchia tra tre. Chi si confonde disegna un archetto sopra ogni spazio e li numera.',
      },
    },
    '3:compare-fractions': {
      title: 'Quale frazione è più grande?',
      objective: 'L’alunno confronta due frazioni con lo stesso denominatore o lo stesso numeratore e spiega la scelta con un disegno.',
      routine: 'Preferisci un terzo o un sesto di questa focaccia? La focaccia è una striscia di carta. Ognuno scrive la sua scelta in segreto, poi si piega e si guarda. Sei è più grande di tre, e il pezzo è più piccolo: fatelo raccontare a chi ha cambiato idea, non a chi aveva indovinato. Seconda partita, due quinti contro quattro quinti, e lì quasi nessuno sbaglia. Alla fine scrivete due frasi vostre, una per ogni partita, sul cartellone delle frazioni.',
      note: {
        mistake: 'Dice che 1/8 è più di 1/5, perché otto è più di cinque: più sono quelli che dividono, più piccolo è il pezzo.',
        words: '«Stessi pezzi: conto quanti.» «Stesso numero di pezzi: guardo quanto sono grandi.»',
        watch: 'Le due barre del foglio sono lunghe uguali, e solo per questo si possono confrontare: fallo dire a qualcuno. In una coppia i numeri sono tutti e due diversi, e decidono gli occhi. Non introdurre ancora trucchi con le moltiplicazioni incrociate.',
      },
    },
    '3:equivalent-fractions': {
      title: 'Frazioni gemelle: stessa parte, nome diverso',
      objective: 'L’alunno riconosce con un disegno quando due frazioni indicano la stessa parte dell’intero.',
      routine: 'Piegate una striscia a metà e colorate mezza striscia. Un mezzo. Ora ripiegatela e fate un’altra piega: la parte colorata non si è mossa, ma le parti sono quattro e quelle colorate due. Ancora una piega, quattro ottavi. Il colore è sempre lo stesso. È la stessa parte, con un nome nuovo a ogni piega. Il giorno seguente costruite insieme un muro di strisce, intero, mezzi, terzi, quarti, sesti, ottavi, e con un righello in verticale cercate tutte le frazioni gemelle.',
      note: {
        mistake: 'Pensa che 4/8 sia più grande di 1/2, perché ha numeri più grandi. Il colore sulla striscia, però, arriva nello stesso punto.',
        words: '«Stessa parte, pezzi più piccoli.» «Due quarti sono un mezzo.»',
        watch: 'Nei due fogli si collega un’immagine a una frazione scritta in un altro modo, perciò prima si dà il nome all’immagine; uno basta per un giorno. Il muro di strisce resta appeso: è la risposta pronta a metà delle domande delle prossime settimane.',
      },
    },
    // ---------- Decimi, virgola, euro (settimane 30-31)
    '3:tenths-and-decimals': {
      title: 'I decimi: 3/10 e 0,3',
      objective: 'L’alunno scrive i decimi come frazione e come numero con la virgola e li legge sulla linea da 0 a 1.',
      routine: 'Una striscia lunga come il banco, divisa in dieci. Colorate quattro parti: quattro decimi, e fin qui niente di nuovo. C’è però un altro modo di scriverlo, che tutti hanno già visto sulle bilance e sui cronometri. 0,4. Prima della virgola gli interi, e qui non ce n’è nessuno; dopo la virgola i decimi. Allineate due strisce e colorate ancora: dopo nove decimi arriva l’intero, e poi si va avanti, uno virgola uno, uno virgola due. Un altro giorno la stessa striscia diventa la linea dei numeri.',
      note: {
        mistake: 'Dopo 0,9 scrive 0,10. Conta bene fino a dieci, ma dieci decimi sono un intero, e si scrive 1.',
        words: '«Zero interi e quattro decimi.» «Dieci decimi fanno uno.»',
        watch: 'In Italia la virgola, non il punto: il punto separa le migliaia. Sulle calcolatrici invece il punto c’è, e va detto se qualcuno lo nota. Leggete sempre in due modi, «zero virgola quattro» e «quattro decimi». Per la prova serve soltanto questo.',
      },
    },
    '3:comma-notation-money-length': {
      title: 'La virgola nei prezzi e nelle lunghezze',
      objective: 'L’alunno scrive e legge con la virgola prezzi e lunghezze e spiega che cosa indicano le cifre dopo la virgola.',
      routine: 'Raccogli alcuni volantini del supermercato. A coppie si ritagliano cinque prezzi e si dispongono dal più basso al più alto, leggendoli come alla cassa: «quattro euro e venti». La virgola separa gli euro dai centesimi. Poi tre euro e sette centesimi: come si scrive? Sulla lavagna compariranno 3,7 e 3,07, e con le monete finte si vede subito quale dei due è giusto. Nella seconda lezione il metro prende il posto dell’euro, e i centimetri quello dei centesimi.',
      note: {
        mistake: 'Scrive 3,7 € per tre euro e sette centesimi. Il 7 finisce nel posto dei decimi e vale settanta centesimi: lì doveva andare uno zero.',
        words: '«Quanti centesimi? Servono due cifre.» «Un metro e sette centimetri: uno virgola zero sette.»',
        watch: 'L’ultimo esercizio chiede quale numero può andare bene, e fa ridere: lascia che ridano, è buon senso numerico. Nel foglio l’altezza è quella di un bambino qualsiasi; non misurare né confrontare gli alunni: meglio la cattedra, la porta, una fila di libri.',
      },
    },
    '3:add-subtract-prices': {
      title: 'Prezzi in colonna: virgola sotto virgola',
      objective: 'L’alunno somma e sottrae prezzi in colonna incolonnando la virgola e calcola il resto.',
      routine: 'Due scontrini della stessa spesa, compilati a due casse diverse. A una cassa bisognava sommare 12,40 e 3,20: tutto spinto a destra, ed è andata bene; all’altra 12,40 e 3,2, e anche lì tutto a destra. La classe cerca chi sbaglia e perché. Da qui la regola, detta da loro: la virgola sta sotto la virgola, e dove manca una cifra si può mettere uno zero. Un’altra mattina si apre il negozio, con cartellini, monete finte e uno scontrino da riempire in colonna.',
      note: {
        mistake: 'Somma bene, ma dimentica la virgola nel risultato: 15,60 diventa 1560. Con quel prezzo ci si compra un motorino, non due libri.',
        words: '«Virgola sotto virgola.» «Dieci centesimi e altri dieci…» «Può costare così tanto?»',
        watch: 'I prezzi del foglio finiscono tutti con 0 o con 5, perciò i calcoli restano puliti. Il resto si può trovare anche contando in avanti fino alla banconota, come fa chi sta alla cassa, ed è un ottimo controllo. Una stima all’inizio evita quasi tutti gli errori di virgola.',
      },
    },
    '3:estimate-by-rounding#bastano-i-soldi-arrotondo-agli-euro': {
      title: 'Bastano i soldi? Arrotondo agli euro',
      objective: 'L’alunno arrotonda i prezzi all’euro intero, stima una spesa e decide se i soldi bastano.',
      routine: 'Siete davanti allo scaffale con una banconota da 20 e nessuna penna. Dal cestino tira fuori tu i cartellini uno alla volta: 6,90, 4,05, 7,80. La classe tiene il conto con le dita, sette, undici, diciannove, e a ogni cartellino decide se si può ancora prendere qualcosa. Diciannove è molto vicino a venti. Meglio fermarsi o rischiare? Qualcuno proporrà di arrotondare sempre in su, per stare tranquilli. Provatelo, e confrontate con il conto preciso fatto alla fine.',
      note: {
        mistake: 'Guarda solo la cifra prima della virgola: 6,90 diventa 6. Tre prezzi così, e alla cassa mancano quasi tre euro.',
        words: '«Quasi sette euro.» «Circa diciannove.» «Stimo un po’ di più, così sono sicuro o sicura.»',
        watch: 'L’ultima domanda del foglio non ha un numero come risposta, e merita due minuti di discussione. Lavora con prezzi di negozi inventati e non con la spesa di famiglia. Chi calcola tutto preciso non sbaglia, ma oggi si chiede la strada breve.',
      },
    },
    '3:quantity-and-price': {
      title: 'Costo di uno, costo di tanti',
      objective: 'L’alunno trova il costo di un oggetto dividendo e il costo di più oggetti moltiplicando.',
      routine: 'Cinque quaderni costano 15 euro: dal cartolaio c’è scritto così, e a te ne serve uno. Disegnate i cinque quaderni in fila e spartite i quindici euro sotto di loro. Tre ciascuno. Adesso si può comprare qualunque numero di quaderni, due, sette, dieci. Scrivete al centro della lavagna «uno» dentro un cerchio, con una freccia che arriva e si chiama «diviso» e una che parte e si chiama «per». Ogni banco inventa un cartello da negozio e lo passa a quello dietro.',
      note: {
        mistake: 'Per sapere quanto costano sette quaderni moltiplica 15 per 7: ha usato il prezzo di cinque come se fosse il prezzo di uno.',
        words: '«Prima trovo quanto costa uno.» «Da tanti a uno divido, da uno a tanti moltiplico.»',
        watch: 'Le parole costo unitario e costo totale sono sul foglio: collegale al cerchio e alle frecce. Se qualcuno salta il passaggio per uno, e raddoppia o triplica, controlla con lui che funzioni e poi lodalo.',
      },
    },
    '3:savings-plans-decisions': {
      title: 'Spesa, guadagno, risparmio: il mio piano',
      objective: 'L’alunno distingue spesa, ricavo, guadagno e risparmio e completa un semplice piano di entrate e uscite.',
      routine: 'La classe di una storia organizza un mercatino di biscotti. Spende 18 euro per gli ingredienti e ne incassa 45. Sono ricchi? Metà della classe dice 45, metà no, e da questa discussione nascono le parole: la spesa, il ricavo, e quello che resta, il guadagno. Recitate la cassa del mercatino con due barattoli, uno per ciò che entra e uno per ciò che esce. Poi la decisione: i 27 euro servono per una gita a teatro che ne costa 60, e si cerca un piano.',
      note: {
        mistake: 'Chiama guadagno tutto quello che è entrato nel barattolo. I 18 euro degli ingredienti, però, erano già usciti.',
        words: '«È entrato o è uscito?» «Guadagno: ricavo meno spesa.» «Quanto manca?»',
        watch: 'Il foglio parla di paghetta: è quella di un bambino inventato, e nessuno racconta la propria. L’ultima risposta è libera, e quasi ogni proposta va bene se i conti la sostengono.',
      },
    },
  },
};

'use strict';
/** Note per l'insegnante, matematica in classe seconda: orologio e calendario, euro, percorsi (1 gennaio 2027). Scritte in italiano, non tradotte. */
module.exports = {
  loc: 'it',
  points: {
    // ---------- L’orologio e il calendario (settimane 30-31)
    '1:time-set-hands#disegno-le-lancette-i-quarti-d': {
      title: 'Disegno le lancette: i quarti d’ora',
      objective: 'L’alunno disegna le due lancette per i quarti d’ora e mette quella corta nel punto giusto tra due numeri.',
      routine: 'Un cerchio di carta piegato due volte: quattro spicchi, quattro quarti. Aprilo e scrivi i numeri dell’orologio sulle pieghe, 12, 3, 6 e 9. La lancetta lunga che arriva al 3 ha percorso un quarto del giro, quindici minuti. E la corta, intanto, è rimasta ferma? Con un orologio vero, girando la rotella sul retro, si vede che cammina anche lei, adagio. Poi ognuno sistema le lancette sul proprio disco per le 2:15 e per le 9:45, e il vicino controlla.',
      note: {
        mistake: 'Alle 9:45 disegna la corta esattamente sul 9. Manca poco alle dieci, e quella lancetta dovrebbe esserci quasi arrivata.',
        words: '«La lunga conta i minuti.» «La corta è tra due numeri: quali?»',
        watch: 'Prima la lunga, che sta su un numero preciso, poi la corta. Le lancette si disegnano partendo dal centro, una lunga e una corta sul serio: se sono uguali l’orologio non si legge. Nella versione facile la lunga è già stampata e si pensa soltanto all’altra.',
      },
    },
    '2:time-5-min-quarter': {
      title: 'Le tre e un quarto, le tre meno un quarto',
      objective: 'L’alunno legge i quarti d’ora su un orologio a lancette e li collega all’ora scritta in cifre.',
      routine: 'Un’ora si può dire in tanti modi, e in casa di ognuno se ne usa uno. Mostra le 12:15 e raccogli quello che viene: dodici e un quarto, dodici e quindici, mezzogiorno e un quarto. Tutto giusto. Poi porta la lunga sul 9: dodici e tre quarti, dodici e quarantacinque, l’una meno un quarto. Questa è la più strana, perché nomina un’ora che non è ancora arrivata. Il secondo giorno si gioca a tre: uno dice, uno muove le lancette, uno scrive le cifre, e si ruota.',
      note: {
        mistake: 'Quando sente «meno un quarto» cerca l’ora che ha sentito e aggiunge i quarantacinque: la lunga va al posto giusto, la corta finisce un’ora troppo avanti. Quel «meno» gli scivola via. Con il dito che torna indietro dal 12 al 9 si ritrova.',
        words: '«Quanto manca all’una?» «E un quarto: già passato. Meno un quarto: deve ancora passare.»',
        watch: 'La scheda chiede di cerchiare l’ora scritta in cifre, e tra le scelte c’è sempre quella con le due lancette scambiate: fate leggere prima la corta. Qualche famiglia dice «e quindici» e mai «e un quarto», e non è un errore.',
      },
    },
    '1:time-set-hands#di-cinque-in-cinque-minuti': {
      title: 'Di cinque in cinque minuti',
      objective: 'L’alunno mette la lancetta lunga sui minuti contando di cinque in cinque.',
      routine: 'La tabellina del 5 torna utile. In palestra o in corridoio, dodici bambini in cerchio con i numeri dell’orologio davanti ai piedi, e uno in mezzo con il braccio teso: il braccio si ferma sul 4, e la classe conta, cinque, dieci, quindici, venti. Chi sta sul 4 gira il suo cartello e dietro c’è scritto 20. Dopo un giro completo ogni numero ha due nomi, uno per le ore e uno per i minuti. Mettete le lancette sulle 7:10, poi sulle 10:35, e guardate dove va a finire la corta.',
      note: {
        mistake: 'Legge il numero indicato dalla lunga così com’è: lancetta sul 7, sette minuti.',
        words: '«Conta a salti da cinque, partendo dal dodici.» «Sul sette: trentacinque.»',
        watch: 'Scrivere i minuti intorno all’orologio, fuori dal cerchio, è un aiuto onesto, e la scheda facile li porta già. Quando i minuti superano il trenta la corta è più vicina all’ora dopo. Non importa che il disegno sia perfetto, importa tra quali due numeri si trova.',
      },
    },
    '2:time-5-min-quarter#che-ora-e': {
      title: 'Che ora è?',
      objective: 'L’alunno legge l’ora su un orologio a lancette con precisione di cinque minuti.',
      routine: 'Per tutta la giornata, quando meno se lo aspettano, qualcuno chiede: «Che ora è?». Si guarda l’orologio dell’aula, si risponde, si scrive in un angolo della lavagna. Alla fine della giornata l’angolo è pieno e la racconta tutta. Nell’ora di matematica si parla di chi scrive 16:20 e di chi dice le quattro e venti: dopo mezzogiorno gli orologi digitali continuano a contare, tredici, quattordici, quindici. Provate a tradurre qualche orario del treno.',
      note: {
        mistake: 'Scambia le lancette e legge le due e un quarto al posto delle tre e dieci. I due orologi, messi vicini, sembrano uno solo.',
        words: '«Prima la corta: che ora è passata?» «Poi la lunga.»',
        watch: 'Chi scambia le lancette colori la corta di rosso per una settimana. Le tre scelte sulla scheda sono fatte per ingannare, e si legge l’orologio prima di guardarle. Bambini che a casa hanno soltanto orologi digitali ce ne sono molti, e qui si parte da zero senza commenti.',
      },
    },
    '2:calendar': {
      title: 'Leggo il calendario',
      objective: 'L’alunno trova su un calendario il giorno della settimana, conta quante volte capita e legge una data.',
      routine: 'Appendi la pagina di questo mese, e vicino quella del mese prossimo. Il mese finisce a metà di una riga, e quello dopo comincia proprio lì sotto, come se qualcuno avesse strappato il foglio. Chi se n’era accorto? Una colonna è sempre lo stesso giorno: fate scorrere il dito dall’alto in basso sui mercoledì e contateli. Ogni gruppo prepara due domande per gli altri, una con «che giorno è» e una con «quanti», e le risposte si cercano soltanto sul foglio appeso.',
      note: {
        mistake: 'Conta i giorni della settimana saltando le colonne vuote dell’inizio, e mette il primo del mese sempre di lunedì.',
        words: '«Riga: una settimana.» «Colonna: sempre lo stesso giorno.» «Che data è?»',
        watch: 'Le due schede si assomigliano, una può bastare. Su una c’è un disegno in una casella: la risposta è il numero di quel giorno. Compleanni e feste si segnano se fanno piacere a chi li festeggia, e nessuno è obbligato a raccontare la sua. Chi va spedito trovi quanti giorni hanno i due mesi messi insieme.',
      },
    },
    '2:calendar#trovo-la-data-e-conto-i': {
      title: 'Trovo la data e conto i giorni',
      objective: 'L’alunno conta i giorni tra due date e trova la data di una o due settimane dopo.',
      routine: 'Tra quanti giorni finisce la scuola? Le risposte vanno da «tre» a «mille». Si prende il calendario vero, si cancella il giorno di oggi, che è già cominciato, e si conta un salto per ogni notte. Poi una scorciatoia: una settimana dopo sta una riga più in basso, nella stessa colonna, e per due settimane basta scendere ancora. Le coppie pensano a una data e danno indizi: «è di giovedì, viene dopo il 12 e prima del 20».',
      note: {
        mistake: 'Nel contare i giorni comincia dal giorno di partenza, e gliene viene sempre uno di troppo. È naturale: con le dita ha sempre fatto così. Un salto disegnato tra una casella e l’altra lo convince.',
        words: '«Quante notti?» «Una settimana dopo: stesso giorno, sette in più.»',
        watch: 'Oggi vale zero, domani vale uno: dillo prima di cominciare e scrivilo in un angolo. Le domande sono poche: si risponde con un numero o con il nome di un giorno. Se una settimana non ci sta nel mese, si continua sulla pagina dopo.',
      },
    },
    '3:elapsed-duration#quanto-dura-dall-inizio-alla-fine': {
      title: 'Quanto dura? Dall’inizio alla fine',
      objective: 'L’alunno calcola quanti minuti passano tra due orari, fermandosi all’ora intera.',
      routine: 'Chiudete gli occhi, e alzate la mano quando secondo voi è passato un minuto. C’è chi la alza dopo dieci secondi e chi non la alza più. Un minuto è lungo. E una merenda, una partita, un viaggio? Scrivi 18:35 e 19:20, l’inizio e la fine di un allenamento, e disegna una linea tra i due. Alle 19:00 ci si ferma a riposare: venticinque minuti prima, venti dopo. Nella seconda lezione le coppie scelgono un orario d’autobus e calcolano quanto si sta seduti.',
      note: {
        mistake: 'Fa la sottrazione come con i numeri: 1920 meno 1835, oppure 20 meno 35, e si blocca. Le ore hanno sessanta minuti, e le colonne di decine e unità qui non aiutano.',
        words: '«Quanto manca all’ora intera?» «E poi quanti ancora?»',
        watch: 'La fermata all’ora intera è la stessa idea della fermata sulla decina, e la classe di solito lo riconosce. Nei problemi si chiede a volte la durata, a volte l’arrivo: cerchiate la domanda. Gli orari del pomeriggio sono scritti come in stazione, 14:20 e non 2:20.',
      },
    },
    // ---------- Euro e centesimi (settimane 32-33)
    '2:shopping-money': {
      title: 'Pago il prezzo esatto',
      objective: 'L’alunno sceglie le monete per pagare esattamente un prezzo in centesimi.',
      routine: 'Un cartellino, 36 cent, e una scatola di monete finte. Pagare, ma senza resto: il cassiere non ha spiccioli. Una bambina parte dalla moneta più grande che ci sta dentro, un bambino rovescia tutto quello che ha da 1 e da 2 e comincia a contare. Arrivano tutti e due. Chi ha usato meno monete? Scrivete i due modi alla lavagna, come addizioni, e cercatene un terzo. Nella seconda parte due prezzi insieme: prima si sommano, poi si paga.',
      note: {
        mistake: 'Prende le monete giuste e va avanti a contare anche dopo essere arrivato, perché sul foglio ne restano altre. Le cose stampate, pensa, vanno usate tutte.',
        words: '«A quanto sono arrivato?» «La più grande che ci sta.» «Ecco, il prezzo esatto.»',
        watch: 'Ogni insieme di monete che dà il prezzo va bene. Le monete da 1 e da 2 centesimi valgono ancora, anche se in negozio si vedono poco e spesso si arrotonda. Chi si perde scriva accanto a ogni moneta il totale fin lì. Sulla scheda «cent» è la parola stampata sulle monete.',
      },
    },
    '2:shopping-money#il-borsellino-euro-e-centesimi': {
      title: 'Il borsellino: euro e centesimi',
      objective: 'L’alunno conta separatamente euro e centesimi e confronta due borsellini.',
      routine: 'Rovescia un borsellino finto: una banconota da 5, una moneta da 1, tre monete da 10 centesimi. Due ciotole, EURO e CENTESIMI, e prima di contare si smista. È il passaggio che quasi tutti saltano. Le ciotole poi si leggono una alla volta, sei euro e trenta centesimi. Ogni gruppo prepara il suo borsellino e lo passa a destra. Alla fine i borsellini si mettono in fila sulla cattedra, dalla cifra più piccola alla più grande, e vince chi ne trova due con la stessa cifra.',
      note: {
        mistake: 'Mette tutto insieme: cinque, uno, dieci, dieci, dieci, trentasei. Trentasei che cosa? Non lo sa nemmeno lui.',
        words: '«È un euro o sono centesimi?» «Prima gli euro.» «Cento centesimi: un euro.»',
        watch: 'Le monete da 1 e 2 euro hanno due colori, quelle da 10, 20 e 50 centesimi sono tutte dorate: il colore aiuta a smistare. Quando i centesimi arrivano a cento si cambiano con un euro. I borsellini sono sempre finti, e di quelli di casa non si parla.',
      },
    },
    '2:price-with-a-comma': {
      title: 'Il prezzo con la virgola: 2,05 €',
      objective: 'L’alunno legge e scrive un prezzo con la virgola e sa che dopo la virgola ci sono i centesimi.',
      routine: 'Un volantino del supermercato per gruppo, senza guardare di quale. Cercate un prezzo senza virgola: non c’è quasi mai. Che cosa fa quella virgola? Separa due mondi, a sinistra gli euro interi, a destra i centesimi. Scrivi 1,90 € e 1,09 €, e chiedi quale compreresti volendo spendere meno. La differenza sta tutta nel posto dello zero. Nella seconda lezione si gioca alla cassa: il commesso dice il prezzo, il cliente lo scrive, e si controlla prima di pagare.',
      note: {
        mistake: 'Tre euro e sette centesimi lo scrive 3,7 €. Il sette c’è, la virgola c’è, e per lui non manca niente. Chi legge, però, pensa a settanta.',
        words: '«Dopo la virgola sempre due cifre.» «Sette centesimi: zero sette.»',
        watch: 'Per i prezzi sotto l’euro si scrive zero prima della virgola. Alla cassa si dice «uno e novanta», e va bene così. Ritagliate e ordinate qualche prezzo vero, dal più basso: ne nascono discussioni utili. Niente calcoli in colonna con la virgola, quelli arrivano più avanti negli anni.',
      },
    },
    '2:shopping-money#quanto-resto-bastano-i-soldi': {
      title: 'Quanto resto? Bastano i soldi?',
      objective: 'L’alunno decide se i soldi bastano per due acquisti e calcola il resto.',
      routine: 'La bancarella dei libri usati, prezzi da pochi centesimi a un euro. Un giornalino costa 65 centesimi, il cliente dà una moneta da 1 euro. Il venditore conta in avanti mettendo le monete sul banco: settanta, ottanta, cento. Quanto ha dato di resto? Si guarda il banco e si somma. Domani la domanda cambia: due cose mi piacciono, e in tasca ho 80 centesimi. Prima di arrivare alla cassa devo sapere se bastano, e per questo una stima è già sufficiente.',
      note: {
        mistake: 'Il resto lo chiede sempre, anche quando ha pagato giusto. In negozio si danno soldi e se ne ricevono indietro: l’ha visto fare mille volte. Il resto zero non gli sembra un resto.',
        words: '«Conta dal prezzo fino a quello che hai dato.» «Basta? Avanza? Manca?»',
        watch: 'In una scheda la risposta è doppia, sì o no e poi il totale: le due cose vanno controllate una con l’altra. Chi preferisce la sottrazione la faccia. Cambiate spesso venditore e cliente, e a chi ha bisogno di più tempo date un cliente che non ha fretta.',
      },
    },
    '2:shopping-money#pago-con-le-banconote-e-controllo': {
      title: 'Pago con le banconote e controllo il resto',
      objective: 'L’alunno paga con una banconota, calcola il resto e lo controlla con un’addizione.',
      routine: 'Cinque banconote finte in mano: 5, 10, 20, 50, 100. Mostra l’etichetta di uno zaino, 34 €. Quale banconota dai? La più piccola che basta, ed è una domanda che si fa prima di ogni calcolo. Poi il resto, contando in avanti: sei per arrivare a quaranta, dieci per arrivare a cinquanta. Alla fine la prova che fa ogni buon cassiere: spesa più resto deve fare la banconota. Chi trova un resto sbagliato, preparato da te, lo dimostra con quella somma.',
      note: {
        mistake: 'Sbaglia la decina del resto: da 34 a 50 risponde 26. Ha completato le unità e ha tolto le decine come se le unità non avessero chiesto niente.',
        words: '«Quale banconota basta?» «Spesa e resto insieme: cinquanta?»',
        watch: 'Ogni resto si può dare con pezzi diversi, ma quando la scheda ne chiede due si cercano proprio quelli. I prezzi sono quelli di un negozio normale, e non occorre parlare di che cosa è caro. Le banconote da 200 esistono, e quasi nessuno in classe ne avrà mai vista una.',
      },
    },
    '2:convert-money-time-units': {
      title: '100 centesimi e 60 minuti: due cambi diversi',
      objective: 'L’alunno cambia euro in centesimi e ore in minuti senza confondere le due regole.',
      routine: 'Due sportelli aperti sulla cattedra. Al primo si danno 100 centesimi e si riceve un euro; al secondo servono 60 minuti per avere un’ora. Un alunno per sportello, con un cartello, e la fila dei clienti che arriva con i bigliettini: 1 € e 15 centesimi, 1 ora e 25 minuti. Chi sbaglia sportello viene rimandato indietro con gentilezza. La seconda volta i clienti arrivano con 130: centesimi o minuti? Da quella parola dipende tutto il conto.',
      note: {
        mistake: 'Usa il cento anche per le ore: 1 ora e 25 minuti diventano 125 minuti. È la regola che funziona ovunque, decine, metri, euro, e il tempo è il primo a tradirla.',
        words: '«Il cento dei soldi, il sessanta dell’orologio.» «Quanti in un’ora?»',
        watch: 'Fai scrivere in cima al foglio le due regole prima di cominciare. Per i minuti si va per addizione, sessanta e poi il resto; per due ore, sessanta e sessanta. Gli ultimi confronti si risolvono cambiando prima una delle due parti. Se un giorno fila liscio, il giorno dopo mescola le righe.',
      },
    },
    // ---------- Percorsi, mappe e coordinate (settimana 34)
    '2:routes-on-a-plan': {
      title: 'Il percorso sulla mappa: lo faccio e lo racconto',
      objective: 'L’alunno segue un percorso su una mappa a quadretti e lo descrive con «vai avanti» e «gira».',
      routine: 'In cortile, all’ombra, una mappa di gesso grande come una stanza: la fontana, la scuola, la farmacia. Una bambina sta alla partenza, guarda in avanti e aspetta ordini. «Vai avanti di tre quadretti. Gira a destra.» Girare vuol dire restare nel quadretto e cambiare direzione, e molti qui scoprono che la destra di chi cammina non è sempre la loro. Chi guida può mettersi dietro e girare con lei. Poi si rientra, e sul foglio cammina il dito.',
      note: {
        mistake: 'Quando il percorso va verso il basso del foglio dice destra invece di sinistra. Guarda dal proprio banco, non dal posto di chi sta camminando.',
        words: '«Da che parte stai guardando?» «Giri, e poi cammini.» «Quanti quadretti?»',
        watch: 'Girare il foglio insieme al percorso è permesso e consigliato. Si contano i passi, non il quadretto di partenza. Una graffetta o un tappo con una punta disegnata fa da viaggiatore e ricorda dove guarda.',
      },
    },
    '2:program-a-path': {
      title: 'Scrivo un programma per il robot',
      objective: 'L’alunno scrive i comandi in ordine, uno per riga, e prova se il robot arriva.',
      routine: 'Un robot fa quello che legge e mai quello che intendevi. Per dimostrarlo leggi ad alta voce il programma scritto da un gruppo, «avanti, gira, avanti», e fermati subito: avanti di quanto? Gira da che parte? Si riscrive, un comando per riga, finché non restano dubbi. Ogni gruppo consegna il proprio programma a un altro, che lo esegue con una pedina sui quadretti senza poter chiedere niente. Arriva? Se non arriva, tocca a chi ha scritto.',
      note: {
        mistake: 'Mette insieme la curva e il passo: scrive «gira a destra» e pensa che il robot sia già nel quadretto accanto. Poi il programma finisce sempre un passo prima.',
        words: '«Un comando per riga.» «Avanti di quanto?» «Provalo con la pedina.»',
        watch: 'Programmi diversi possono portare allo stesso oggetto, e sono tutti giusti se il robot arriva. Chi scrive con fatica usi le frecce. Non servono computer né robot veri, e se la scuola ne ha uno, usatelo dopo la carta.',
      },
    },
    '1:map-key#correggo-il-programma-di-frecce': {
      title: 'Correggo il programma di frecce',
      objective: 'L’alunno segue un programma di frecce, trova quella sbagliata e la corregge.',
      routine: 'Nel linguaggio di chi programma un errore si chiama bug, cioè insetto; in italiano si dice anche baco. Ne nascondi uno tu: sei frecce alla lavagna, e la pedina che dovrebbe arrivare alla stella finisce contro il muro. Quale freccia l’ha mandata fuori strada? Si segue dall’inizio, una alla volta, dicendo ad alta voce dove si è. La caccia finisce quando la pedina arriva, non quando qualcuno crede di avere capito. Poi le coppie nascondono un baco nel programma dei vicini.',
      note: {
        mistake: 'Cambia l’ultima freccia, perché è lì che si accorge dell’errore. Lo sbaglio vero sta due passi prima.',
        words: '«Fin qui va bene?» «Torna indietro di una.» «Correggi e riprova.»',
        watch: 'Ogni freccia è un passo, e qui non si gira: la freccia dice da che parte si va. Un puntino leggero in ogni quadretto attraversato mostra dove il percorso devia. Se una correzione diversa dalla tua porta alla stella, è buona.',
      },
    },
    '2:grid-coordinates': {
      title: 'Le coordinate sulla griglia',
      objective: 'L’alunno trova una casella con una lettera e un numero e colora le caselle indicate.',
      routine: 'Battaglia navale, chi la conosce? Una griglia grande alla lavagna, lettere in alto, numeri di lato, e tu hai nascosto una barca. «A1?» Acqua. «C3?» Acqua. Chi chiama deve indicare con il braccio prima la colonna e poi la riga, e il dito scende dalla lettera e incontra il numero. Affondata la barca, si prende la scheda e si colora una casella dopo l’altra: il disegno compare piano piano, e nessuno lo svela in anticipo.',
      note: {
        mistake: 'Parte dal numero e dalla lettera insieme, ma segue una riga sola. Colora la casella accanto, e il disegno viene con un dente in meno.',
        words: '«Lettera: quale colonna?» «Numero: quale riga?»',
        watch: 'Una croce piccola su ogni casella già cercata nell’elenco evita di ricominciare. Conviene finire un colore e poi passare all’altro. È l’ultima settimana, e la scheda può andare a casa come gioco dell’estate. Chi vuole ne inventa una per un compagno.',
      },
    },
  },
};

'use strict';
/** Note per l'insegnante, matematica in classe prima: i numeri fino a 100 e il calcolo entro il 100 (31 dicembre 2026). Scritte in italiano, non tradotte. */
module.exports = {
  loc: 'it',
  points: {
    // ---------- I numeri fino a 100 (settimane 30-31)
    '1:hundreds-chart': {
      title: 'La tavola del cento',
      objective: 'L’alunno trova i numeri che mancano nella tavola del 100 guardando la riga e la colonna.',
      routine: 'Cento foglietti da scrivere, venticinque bambini, quattro numeri a testa. Come facciamo a non dimenticarne nessuno? La classe si organizza e i foglietti si attaccano sul muro, dieci per riga. Quando la tavola è intera fate un passo indietro e guardatela da lontano: che cosa si ripete? C’è chi vede le colonne che finiscono con la stessa cifra e chi le righe che cominciano uguali. Il giorno dopo cinque foglietti sono spariti. Quali? E come fai a saperlo senza contare da uno?',
      note: {
        mistake: 'Per riempire un vuoto ricomincia da 1 e recita fino a lì. La tavola per lui è una filastrocca scritta lunga, e non una casa in cui si può entrare da qualunque porta.',
        words: '«Che cosa c’è sopra? E sotto?» «Questa riga comincia con 61 e finisce con 70.»',
        watch: 'Parti dalla tavola fino a 50 e passa al 100 il secondo giorno. Chi scambia le cifre dica prima il numero a voce, poi lo cerchi. Lascia il cartellone appeso fino a giugno: domani serve già.',
      },
    },
    '1:tens-and-ones#conto-per-decine-10-20-30': {
      title: 'Conto per decine: 10, 20, 30',
      objective: 'L’alunno conta a decine intere fino a 90 e scrive quante decine formano il numero.',
      routine: 'I mazzetti di gennaio sono ancora nella scatola. Quante cannucce abbiamo in tutto? Uno comincia da 1, e la classe geme. «Dieci, venti, trenta…» Ogni volta che si dice un numero un mazzetto si sposta, e la voce non può andare più veloce della mano. Fermatevi all’improvviso: siamo a quaranta, quanti mazzetti sono sul tavolo? E se li rimettiamo dentro, uno alla volta, come si conta? Poi una domanda sola per pensare: quanti mazzetti ci vogliono per arrivare a cento?',
      note: {
        mistake: 'Dice «trenta» e scrive 3: ha contato tre mazzetti e il numero gli basta. Oppure li conta come unità, uno, due, tre, e si ferma lì.',
        words: '«Tre decine, trenta.» «Quante cannucce ci sono in questo mazzetto?»',
        watch: 'La scheda chiede due numeri: prima le decine, poi il numero intero. Fai dire entrambi ad alta voce. Chi confonde sessanta e settanta ascolti l’inizio, sei e sette. E contare a decine partendo da 5? Provatelo una volta insieme e guardate che cosa non cambia.',
      },
    },
    '1:tens-and-ones#decine-e-unita': {
      title: 'Decine e unità',
      objective: 'L’alunno legge un numero di due cifre dalle decine e dalle unità e lo costruisce con i blocchi.',
      routine: 'Gioco della banca: a coppie si tira un dado e si prendono tante unità quante ne dice. Appena se ne hanno dieci si va in banca a cambiarle con una barra. Dopo dieci lanci, chi ha il numero più grande? Non chi ha più pezzi sul banco, e su questo si litiga volentieri. Il giorno dopo si lavora al contrario. Scrivi un numero alla lavagna e ognuno lo costruisce, poi scrivi accanto lo stesso numero con le cifre scambiate: chi pensava fosse lo stesso numero lo vede crescere sotto le mani.',
      note: {
        mistake: '47 e 74 gli sembrano quasi uguali, tanto le cifre sono quelle. Prende sette barre dove ne servono quattro. Che il mucchio sia molto più grande, non lo nota.',
        words: '«La cifra a sinistra conta le barre.» «Quante decine? Quante unità sciolte?»',
        watch: 'Le barre si toccano prima di disegnarle. Quando cerchiano i blocchi giusti, fai contare a voce le barre e poi i cubetti, sempre in quest’ordine. A chi ha finito chiedi il numero più grande e il più piccolo che si può fare con due cifre scelte da lui.',
      },
    },
    '1:number-words#venti-trenta-quaranta-i-numeri-in': {
      title: 'Venti, trenta, quaranta: i numeri in parole',
      objective: 'L’alunno legge in lettere le decine fino a 100 e gli altri numeri fino a 50.',
      routine: 'Due mazzi di cartellini: in uno venti, trenta, quaranta e cinquanta, nell’altro uno, due, tre e così via. Un bambino per mazzo, si avvicinano e leggono insieme: quaranta-sette, trenta-cinque. Con uno e otto succede qualcosa di strano: ventuno, trentotto. Dove è finita la lettera? Bisogna piegare il bordo del primo cartellino perché suoni bene. Lasciate che la classe provi con tutti i mazzi e dica quando una lettera deve sparire. Poi si gioca a chi legge più in fretta quello che tu mostri.',
      note: {
        mistake: 'Legge «sessanta» dove c’è scritto «settanta», perché le due parole cominciano e finiscono allo stesso modo. La parte in mezzo la salta.',
        words: '«Quale numero senti all’inizio?» «Ventuno, senza la i.»',
        watch: 'La scheda chiede di leggere e cerchiare, non di scrivere: scrivere questi numeri in lettere è un lavoro di seconda. Accanto a chi impara l’italiano metti la tavola del cento. Qual è il numero con il nome più lungo fino a 50? Discutetene, le lettere si contano.',
      },
    },
    '1:one-ten-more-less': {
      title: '1 in più, 10 in più',
      objective: 'L’alunno trova il numero con 1 o con 10 in più o in meno e spiega quale cifra cambia.',
      routine: 'La tavola del cento sul pavimento, con il gesso, e un bambino sopra. «Uno in più»: un passo di lato. «Dieci in più»: un passo in giù, soltanto uno! Perché così pochi passi per un salto così grande? Fatelo provare a tanti, e intanto gli altri scrivono dove si trova. Poi fermate qualcuno sul bordo, sul 40. Uno in più, dove va? Deve tornare indietro all’inizio della riga dopo, come quando si legge.',
      note: {
        mistake: 'Per dieci in più conta dieci caselle a dito e arriva quasi sempre a quella sbagliata. Che basti scendere di una riga gli sembra troppo facile per essere vero.',
        words: '«Quale cifra è cambiata?» «Le unità dormono, si muove la decina.»',
        watch: 'Il punto delicato è 1 in più quando si passa alla decina dopo: fermatevi lì con i mazzetti in mano. Chi è incerto usa la tavola anche durante la scheda, è uno strumento e non un aiutino. Questa regola servirà la settimana prossima per aggiungere e togliere decine.',
      },
    },
    '1:skip-counting': {
      title: 'Conto a salti di 2 e di 5',
      objective: 'L’alunno conta a salti di 2 e di 5 in avanti e completa una sequenza partendo anche da un numero qualsiasi.',
      routine: 'Quante mani ci sono in questa fila? Si alzano in due per volta e la classe conta: due, quattro, sei. E le dita? Ogni bambino mostra una mano sola, aperta: cinque, dieci, quindici. Provate con venti bambini in piedi e scrivete l’ultimo numero. Poi colorate sulla tavola del cento tutti i numeri detti con le mani, e con un altro colore quelli detti con le dita. Che disegno viene fuori? E perché certe caselle hanno due colori?',
      note: {
        mistake: 'Quando la sequenza comincia da un numero che non conosce, torna alla sua filastrocca: dopo 26 dice 2, 4, 6. Sa recitare i salti ma non farli.',
        words: '«Di quanto salto ogni volta?» «Controlla tra due numeri vicini.»',
        watch: 'Prima di scrivere fai dire la regola, e fai controllare almeno due coppie di numeri. Chi si perde nei salti di 5 guardi la tavola: due colonne, sempre le stesse. Nelle schede difficili non si parte da un multiplo, per esempio da 13 o da 31, e il disegno diventa un altro.',
      },
    },
    '1:compare-order-two-digit#qual-e-il-numero-maggiore': {
      title: 'Qual è il numero maggiore?',
      objective: 'L’alunno confronta due numeri fino a 100 guardando prima le decine, usa <, > e =, e ne mette in ordine tre.',
      routine: 'Il gioco del cartellino coperto. Due bambini hanno un numero di due cifre e scoprono solo quella a destra: nove e due. Chi vince? La classe scommette, e poi si scopre l’altra cifra: 19 e 42. Accidenti! Da quale parte conviene guardare per prima? Rifate il gioco scoprendo le decine, e quasi sempre la partita finisce subito. Quasi, perché se le decine sono uguali bisogna aspettare. Per ultimo si mettono in fila tre bambini, dal più piccolo al più grande.',
      note: {
        mistake: '«19 è più grande, perché ha il nove.» Guarda la cifra più alta che vede. Il posto in cui sta non gli dice niente.',
        words: '«Chi ha più decine?» «Sono uguali? Allora guardo le unità.» «Si legge: è minore di.»',
        watch: 'Il segno si legge sempre, da sinistra a destra: chi lo sa disegnare ma non leggere lo sceglie a caso. Con tre numeri fai trovare prima il più piccolo, poi il più grande, e quello di mezzo resta solo.',
      },
    },
    // ---------- Calcolo entro il 100 (settimana 32)
    '1:mental-math-to-100': {
      title: 'Aggiungo e tolgo decine',
      objective: 'L’alunno aggiunge o toglie decine intere a un numero entro il 100 e dice perché le unità restano uguali.',
      routine: 'Sul tavolo tre barre e cinque cubetti. Aggiungi due barre senza toccare i cubetti e chiedi il numero nuovo. E se ne togli quattro? Fatelo più volte, veloci, con la classe che risponde in coro, e intanto un bambino scrive soltanto le cifre: il 5 non si muove mai. Alla fine le barre si nascondono sotto un panno: tu dici «ne aggiungo tre», loro vedono solo la tua mano. Chi ha bisogno di sbirciare può farlo.',
      note: {
        mistake: 'Aggiunge la decina alle unità: 35 + 20 gli fa 37. Legge 20 come due, perché nella barra vede due cose che si aggiungono.',
        words: '«Venti sono due decine.» «Che cosa resta com’era?»',
        watch: 'La scheda principale mescola il più e il meno, quindi fai leggere il segno ad alta voce. Per chi ha ancora bisogno di vedere c’è quella più facile, dove si toglie soltanto, e le barre si possono barrare. A voce si può andare anche più lontano: 12, 32, 52…',
      },
    },
    '1:mental-math-to-100#aggiungo-e-tolgo-unita': {
      title: 'Aggiungo e tolgo unità',
      objective: 'L’alunno aggiunge o toglie unità a un numero di due cifre quando la decina non cambia, partendo da un’operazione che conosce già.',
      routine: 'Scrivi 3 + 4 e chiedi il risultato. Troppo facile! Scrivi sotto 13 + 4, poi 63 + 4, poi 93 + 4. Dopo la terza qualcuno ride, perché ha capito. È lo stesso gioco delle ombre di febbraio, soltanto che adesso la decina può essere qualsiasi. Fate inventare alla classe la prossima fila, con un meno, e controllate alla fine che la decina sia davvero rimasta ferma. Quand’è che non resterebbe ferma? Lasciatela in sospeso per un quarto d’ora: la risposta arriva sulla linea vuota.',
      note: {
        mistake: 'Tratta il numero come se le cifre fossero due numeri separati e aggiunge dalla parte sbagliata: 63 + 4 diventa 103. Non sa più quale cifra dice le unità.',
        words: '«Quale operazione piccola c’è dentro?» «Chi si muove adesso?»',
        watch: 'Fai sottolineare le unità prima di calcolare: è un gesto da poco e toglie molti errori. Chi conta ancora in avanti a uno a uno può farlo, ma chiedigli dopo se vede la somma piccola.',
      },
    },
    '1:open-number-line': {
      title: 'Salti sulla linea dei numeri vuota',
      objective: 'L’alunno disegna su una linea senza numeri i salti che ha fatto per arrivare al risultato.',
      routine: 'Nella stessa ora, dopo la scheda con le unità: alla lavagna una riga nuda, senza un solo numero. Protestano: così non serve a niente! Mettici il 9, dove vuoi, e chiedi di aggiungere 8. «Io faccio 1, arrivo a 10, poi 7.» Disegni due archi, uno corto e uno più lungo, e scrivi i numeri solo dove ci si ferma. Una compagna ha fatto otto salti piccoli, un altro uno solo. Tutti e tre i disegni sono giusti, e si legge benissimo come ha pensato ciascuno. Ed ecco quando la decina non resta ferma.',
      note: {
        mistake: 'Vuole prima scrivere tutti i numeri da 0 in poi, ben distanziati, e finisce lo spazio. Crede che la linea sia un righello, mentre qui è un appunto.',
        words: '«Dove ti fermi?» «Scrivi sopra l’arco quanto hai saltato.»',
        watch: 'Se l’ora finisce prima, la scheda si completa domani, nei primi minuti. Non correggere le distanze: è uno schizzo e deve restare veloce. Chi non sa quale salto fare rilegga la strada passando dal 10. La scheda più difficile arriva a numeri come 80 − 29, che in prima non si chiedono a tutti: proponila a due o tre bambini, e in coppia.',
      },
    },
    '1:mental-math-to-100#aggiungo-9-piu-10-meno-1': {
      title: 'Aggiungo 9: più 10, meno 1',
      objective: 'L’alunno aggiunge 9 a mente saltando avanti di 10 e tornando indietro di 1.',
      routine: 'Chi conosce il gioco della settimana scorsa, sulla tavola di gesso, sa già dove andare. Un bambino è sul 43 e deve fare nove passi: ci vuole un po’, e gli altri contano ad alta voce. Arriva sul 52. Un altro parte dallo stesso posto, scende di una riga e fa un passetto indietro. È sul 52 anche lui, ma ci ha messo due mosse! Provate da altri tre numeri e poi raccontate la regola con parole vostre: qualcuno la dirà meglio del libro.',
      note: {
        mistake: 'Fa il salto di 10 e poi ne aggiunge ancora uno, perché l’operazione ha il più e gli sembra che debba andare sempre avanti.',
        words: '«Ho aggiunto troppo o troppo poco?» «Dieci, meno quello di troppo.»',
        watch: 'La domanda «troppo o troppo poco?» vale più della regola imparata a memoria. Nel quadrato piccolo si può scrivere il numero di passaggio, e chi non ne ha bisogno lo lascia vuoto. Chi è avanti chieda a sé stesso come si potrebbe aggiungere 8.',
      },
    },
    '1:mental-math-to-100#tolgo-da-una-decina-intera-50': {
      title: 'Tolgo da una decina intera: 50 − 6',
      objective: 'L’alunno toglie un numero di una cifra da una decina intera aprendo una decina e usando gli amici del 10.',
      routine: 'Tre mazzetti chiusi, nessuna cannuccia sciolta. Il vicino ne chiede 2. Come fai a dargliele? Bisogna togliere un elastico, non c’è altro modo. Adesso di là ce ne sono due, di qua otto sciolte e due mazzetti ancora chiusi: 30 − 2 = 28. Rifatelo con altri numeri, e ogni volta prima di aprire dite quante ne resteranno sciolte. Lo sanno, sono gli amici del 10. Alla fine provate senza cannucce, a occhi chiusi, immaginando l’elastico che si apre.',
      note: {
        mistake: 'Trova le unità giuste ma lascia la decina com’era e scrive 38, perché il mazzetto che ha aperto nella testa lo conta ancora tra quelli interi.',
        words: '«Quanti mazzetti sono rimasti chiusi?» «Qual è l’amico del 2?»',
        watch: 'Una stima toglie l’errore: dopo aver tolto qualcosa si può avere più di prima? Se gli amici del 10 non arrivano subito, appendi di nuovo il cartellone di ottobre. Con questa lezione finisce il calcolo di prima; in seconda si passerà la decina anche partendo da 43.',
      },
    },
  },
};

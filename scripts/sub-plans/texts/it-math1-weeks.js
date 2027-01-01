'use strict';
/**
 * Italian substitute lessons (lezioni di supplenza), matematica, classe prima: the texts by worksheet type for the lessons of the weeks (it-units-math-1, 2026-12-31). Every text is true of ALL pages of its type
 * (easier, basic, harder): no answer and no picture of one page. Until January the substitute reads everything aloud. She or he is spoken to as «tu»; « … » is what is said to the class. The types of the three
 * lessons for any day stand in it-math1any-weeks.js.
 */
const T = {}, add = (point, type, say, first, stuck) => { ((T[point] = T[point] || { byType: {} }).byType)[type] = { say, first, stuck }; };

// --- contare, confrontare, la fila dei numeri
add('K:conservation', 'K-445',
  '«In ogni riquadro ci sono due gruppi. Contate il primo e scrivete il numero, poi contate il secondo. Sono lo stesso numero? Cerchiate il segno di spunta. Se non lo sono, cerchiate la croce.»',
  'Metti sulla cattedra cinque gessetti vicini vicini e, sotto, cinque gessetti lontani tra loro. «Dove ce ne sono di più?» Molti diranno: dove la fila è lunga. Contateli insieme, poi avvicinate quelli lontani.',
  'Con la punta della matita si fa un segno leggero su ogni figura già contata. Così nessuna resta fuori e nessuna si conta due volte.');
add('K:one-more-one-less', 'K-443',
  '«Contate le figure. Nel riquadro vuoto fate quello che dice l’etichetta e poi scrivete quante sono adesso. Il disegno può essere semplicissimo.»',
  'Chiama davanti quattro bambini. La classe li conta. Ne arriva un altro: quanti sono? Poi uno torna al posto: e adesso? Prima di cominciare leggi ad alta voce l’etichetta della prima riga.',
  'Chi ricomincia sempre da uno può coprire le figure con la mano e dire: «Qui sono sei, e una in più…». Va bene anche contare di nuovo tutto.');
add('K:count-forward-missing', 'K-019',
  '«I numeri sono in fila, ma qualcuno è sparito. Leggete la striscia con il dito, piano. Dove c’è un buco, scrivete il numero che manca.»',
  'Scrivi alla lavagna 4, 5, 6, 7, poi cancella il 6. Leggete la fila a voce alta: al posto vuoto tutti battono le mani, e poi dicono il numero.',
  'Si riparte dall’inizio della striscia e si conta a voce bassa fino al buco. La linea dei numeri appesa in classe si può guardare quanto si vuole.');
add('1:number-line-placement', 'G1-274',
  '«Questa è la linea dei numeri da 0 a 10. Tra una tacca e l’altra c’è un salto di uno. Su quale numero sta la freccia? Scrivetelo nella casella.»',
  'Disegna alla lavagna una linea con undici tacche e scrivi solo lo 0 e il 10. Un bambino mette il dito su una tacca. Tutti contano i salti partendo da zero: non le tacche, i salti!',
  'Chi trova sempre un numero di troppo sta contando anche la tacca dello zero. Appoggiate insieme il dito sullo zero, dite «zero» e saltate.');
add('1:number-line-placement', 'G1-275',
  '«La linea va da 0 a 20, ma i numeri scritti sono pochi. Partite dal numero più vicino alla freccia e contate le tacche una per una.»',
  'Alla lavagna fai una linea con ventuno tacche e scrivi 0, 10 e 20. Indica la seconda tacca dopo il 10 e poi quella subito prima del 20. Da dove conviene partire, ogni volta?',
  'Se si perde il conto, si scrive piccolo piccolo un numero sotto ogni tacca, dal 10 in avanti. Dopo due frecce di solito non serve più.');
add('1:count-on-back-hops', 'G1-118',
  '«Mettete il dito sul puntino: è il primo numero. Contate i salti disegnati e guardate dove finisce l’ultimo. Quel numero è il risultato.»',
  'Traccia alla lavagna una linea fino a 20 e metti un puntino sul 9. Un bambino disegna quattro salti, un altro scrive l’operazione che ha visto. Il punto di partenza non è un salto.',
  'Se al risultato manca uno, forse il puntino è stato contato come primo salto. Il dito resta fermo sul puntino e si comincia a dire «uno» quando si muove.');
add('1:hundreds-chart', 'G1-129',
  '«Nella tavola del cento alcuni numeri si sono nascosti. Guardate la riga e guardate la colonna: tutte e due aiutano a trovarli. Poi scriveteli.»',
  'Leggete insieme la terza riga della tavola, poi scendete lungo la colonna del 5. «Che cosa cambia andando a destra? E scendendo?» Lascia che siano i bambini a dirlo.',
  'Si copre con il dito la casella e si guardano le vicine: quella prima, quella dopo, quella sopra. Con due vicine il numero si trova sempre.');
add('1:number-words', 'G1-223',
  '«Leggete il numero e dite il suo nome a bassa voce. Sotto ci sono tre parole: leggetele tutte, poi cerchiate quella giusta.»',
  'Scrivi alla lavagna 6 e 16 e, sotto, le parole «sedici» e «sei» in ordine sparso. La classe le legge con te e le unisce ai numeri. In che cosa si assomigliano? Dove cambiano?',
  'Dite il numero piano, sillaba per sillaba, e cercate la parola che comincia con lo stesso suono. Poi si legge fino in fondo, perché due parole possono cominciare uguali.');
add('1:odd-even-pairs', 'G1-370',
  '«Cerchiate le figure a due a due. Contate i cerchi e scrivete quante coppie sono. Ne avanza una? Allora è dispari. Non ne avanza nessuna? Allora è pari.»',
  'Chiama davanti sette bambini e chiedi loro di mettersi a coppie. Che cosa succede? Prova con otto. Scrivi 7 e 8 alla lavagna e, accanto, le parole che la classe ha trovato.',
  'Prima si uniscono le figure che stanno una sopra l’altra. Quando non si riesce più a fare una coppia, si guarda se qualcuna è rimasta sola.');
// --- in ordine
add('1:ordinal-numbers', 'G1-315',
  '«La fila comincia dalla bandierina. Alcuni posti hanno già il loro numero, altri no. Contate dalla bandierina: primo, secondo, terzo… e scrivete quelli che mancano, con il pallino in alto.»',
  'Metti cinque astucci in fila e appoggia un foglio arrotolato davanti al primo: è la bandierina. Un bambino tocca il quarto, un altro scrive 4º alla lavagna. Quel pallino in alto si legge «quarto».',
  'Il dito parte dalla bandierina e tocca una figura per ogni parola: primo, secondo, terzo. I numeri già scritti dicono se il conto torna.');
add('K:ordinal-position', 'K-336',
  '«Attenzione: la bandierina non sta sempre dalla stessa parte! Cercatela, e da lì contate i posti. Poi fate sulla figura il segno che vedete nel gettone.»',
  'Cinque bambini in fila, tu con un foglio in mano a un capo: «Chi è il secondo?» Vai all’altro capo e ripeti la domanda. Adesso è un altro! Leggi poi insieme alla classe i gettoni della prima fila.',
  'Una freccetta disegnata sopra la fila, dalla bandierina in avanti, ricorda da che parte si conta.');
// --- numeri che stanno insieme
add('K:number-bonds-k', 'K-635',
  '«Il numero nel cerchio dice quanti sono in tutto. Qualcuno si vede, gli altri sono sotto il bicchiere. Quanti si sono nascosti? Scrivetelo nella casella.»',
  'Mostra sette tappi, o sette gessetti. Tutti chiudono gli occhi e tu ne copri tre con un foglio. «Ne vedo quattro. Quanti sono sotto?» Alza il foglio solo quando almeno due bambini hanno spiegato la loro idea.',
  'Con le dita: si alza il numero del cerchio e si abbassano quelle che si vedono sul foglio. Le dita rimaste su sono i nascosti.');
add('1:number-walls', 'G1-266',
  '«In una piramide ogni mattone sta sopra altri due e vale quanto loro due insieme. Cominciate da due mattoni vicini di cui sapete già i numeri.»',
  'Disegna una piramide piccola: sotto 3 e 5, sopra un mattone vuoto. Che cosa ci scrivo? Poi disegnane una con 2 sotto e 6 sopra: quale mattone manca, e come lo trovo?',
  'Si coprono con le mani tutti i mattoni tranne tre: due vicini e quello che ci sta sopra. Tre alla volta bastano.');
add('K:teen-numbers', 'K-634',
  '«In alto c’è il numero intero, sotto ci sono le sue due parti. Una parte la vedete già. Quale numero manca nel cerchio tratteggiato?»',
  'Dieci bambini si alzano, poi altri tre: tredici. Scrivi 13 in un cerchio grande e, sotto, 10 e 3. Cancella il 3: come lo ritrovate senza far alzare nessuno?',
  'Sul quaderno si disegnano due file da cinque quadretti e poi si va avanti a contare, un quadretto alla volta, fino al numero in alto. I quadretti in più sono la parte che manca.');
add('1:make-10', 'G1-427',
  '«Per arrivare in fondo si cammina solo sulle pietre che fanno 10. Prima di mettere il piede calcolate. Se non fa 10, si cerca un’altra pietra vicina.»',
  'Ripassate gli amici del 10 con le mani: tu mostri alcune dita, la classe dice quante ne mancano. Poi trovate insieme la partenza e la prima pietra buona.',
  'Chi si perde segna con un puntino tutte le pietre che fanno 10 e solo dopo traccia la strada.');
// --- più e meno
add('1:write-the-equation', 'G1-444',
  '«Guardate il disegno: che cosa succede? Se due gruppi si mettono insieme si scrive più. Se qualcosa è barrato si scrive meno. Completate tutta l’operazione.»',
  'Disegna alla lavagna otto palline e barrane due. La classe racconta la storia: quante erano, quante se ne vanno, quante restano. Solo alla fine un bambino scrive i tre numeri.',
  'Un dito su ogni casella: «Qui va quanti erano. Qui quanti ne tolgo. Qui quanti restano». Con il più si dice: «Questi, e questi, e tutti insieme».');
add('1:add-within-10-models', 'G1-673',
  '«Oggi c’è un ospite speciale: lo zero. Si può aggiungere zero, si può togliere zero, e qualche volta il risultato è proprio zero. Leggo io, voi seguite con il dito.»',
  'Tieni in mano cinque matite. «Ne aggiungo zero: quante sono? Ne tolgo zero: e adesso? Le tolgo tutte?» Dopo ogni gesto scrivete insieme l’operazione. Chi ha un foglio diverso ascolta da te la sua indicazione, quella accanto alla stella.',
  'Si fa con i gessetti: quelli che ci sono, quelli che arrivano, quelli che vanno via. Se non arriva nessuno, il numero resta com’era.');
add('K:take-away', 'K-451',
  '«Contate prima tutti i puntini: è il primo numero. Quelli barrati se ne sono andati. Quanti ne restano?»',
  'Disegna una griglia di dieci caselle con otto puntini. Barrane tre. La fila di sopra è piena, quindi sono cinque senza contare: chi lo ha visto? Scrivi 8 − 3 e il risultato.',
  'I puntini rimasti si toccano uno per uno, saltando le croci. Poi si controlla: quelli rimasti e quelli barrati, insieme, fanno il primo numero.');
add('1:fluency-within-20', 'G1-214',
  '«Tante piccole operazioni. Guardate bene il segno: più o meno? Cominciate da quelle che sapete già e lasciate per ultime le altre. Non è una gara.»',
  'Scrivi alla lavagna 7 + 1 e 7 − 1. Che cosa hanno di uguale? Chi le sa a mente racconta come fa, chi usa le dita fa vedere come le usa.',
  'Ogni bambino sceglie un aiuto: le dita, la linea dei numeri o dei trattini sul quaderno. Se sbaglia il segno, lo ripassa con la matita prima di calcolare.');
add('1:missing-number-equations', 'G1-218',
  '«Qui il risultato c’è già, ma manca un altro numero. Quale? Provate con le dita. Poi leggete tutta l’operazione: funziona?»',
  'Copri con la mano un numero di 5 + 3 = 8. «Cinque e quanti fanno otto?» Poi copri il primo numero: la domanda cambia, ma i tre numeri sono sempre gli stessi.',
  'Leggere a parole aiuta: «Quattro e… quanti fanno sei?» Si alzano quattro dita e si va avanti fino a sei. Le dita nuove sono la risposta.');
add('1:missing-number-equations', 'G1-215',
  '«In ogni operazione manca qualcosa: a volte in mezzo, a volte all’inizio, a volte il risultato. Prima guardate che cosa manca. Poi calcolate e rileggete tutto.»',
  'Scrivi 6 + ▢ = 13. Raccogli due modi per trovarlo: contare da 6 in avanti oppure pensare a 13 − 6. Poi scrivi ▢ − 5 = 7 e chiedi: il numero nascosto sarà più grande o più piccolo di 7?',
  'Si scrive un numero a matita e si prova. È troppo? È poco? Dopo due prove il numero giusto è vicino.');
add('1:fact-families', 'G1-219',
  '«Sul tetto abitano tre numeri. Con quei tre, e nessun altro, si completano le quattro operazioni della casa. Qual è il più grande dei tre?»',
  'Disegna un tetto con 1, 6 e 7. Due bambini vanno alla lavagna: uno scrive le operazioni con il più, l’altro quelle con il meno. La classe controlla che ci siano solo i numeri del tetto.',
  'Le operazioni con il meno partono dal numero più grande: si può cerchiarlo sul tetto. Se esce un numero nuovo, si torna indietro e si guarda il segno.');
add('1:fact-families', 'G1-562',
  '«Contate i due gruppi e scrivete il risultato. Poi scambiate i numeri. Bisogna calcolare di nuovo, oppure lo sapete già?»',
  'Tieni quattro matite in una mano e otto nell’altra. Quante sono? Incrocia le braccia: adesso le otto sono dall’altra parte. Quante sono? Fai dire alla classe perché.',
  'Si gira il foglio al contrario: gli stessi disegni, in un altro ordine. Ne è arrivato qualcuno? Ne è andato via qualcuno?');
add('1:fluency-within-20', 'G1-216',
  '«Sono tutte addizioni. Guardate i numeri: c’è un doppio? C’è un amico del 10? C’è il 10 già pronto? Scegliete la strada che vi piace e scrivete il risultato.»',
  'Scrivi 8 + 6 alla lavagna e lascia un momento di silenzio. Tre bambini raccontano come hanno fatto. Scrivi le tre strade una sotto l’altra: arrivano tutte a 14.',
  'Dal numero più grande si va avanti contando l’altro sulle dita. Se il risultato non torna, si prova a fermarsi al 10: quanti ne restano ancora?');
add('1:doubles-halves', 'G1-287',
  '«Un gruppo è disegnato due volte. Quanti sono in un gruppo? E in tutti e due? Scrivete il doppio.»',
  'Mostra quattro dita e chiedi a un bambino di fare come te. «Io quattro, tu quattro: insieme?» Ripeti con cinque e con uno. Ogni volta la classe dice: «Il doppio di… è…».',
  'Si conta il primo gruppo, si scrive il numero e da lì si va avanti a contare il secondo. Oppure si fa con le mani di due bambini.');
add('1:doubles-halves', 'G1-286',
  '«Sopra ogni riquadro c’è una parola: doppio o metà? Per il doppio si prende il gruppo due volte. Per la metà si divide in due parti uguali. Poi si scrive il numero.»',
  'Scrivi alla lavagna le due parole. Prendi otto gessetti: due bambini se li dividono, uno a te e uno a me, finché sono finiti. Quattro è la metà di otto. E il doppio di quattro?',
  'La metà si trova barrando le figure a coppie, una di qua e una di là. Per il doppio basta contare due volte lo stesso gruppo.');
add('1:doubles-halves', 'G1-271',
  '«Qui le figure non ci sono: ci pensate voi, con la testa o con dei puntini. Leggete se si cerca il doppio o la metà e scrivete i numeri.»',
  'Di’ un numero, per esempio 9. Chi è seduto vicino alla finestra pensa al doppio, gli altri controllano con le dita di due bambini. Poi di’ 18 e chiedi la metà: che cosa scoprite?',
  'I puntini si disegnano in due file uguali. Per il doppio si contano tutti, per la metà se ne conta una sola.');
add('1:add-three-addends', 'G1-445',
  '«Tre numeri da sommare. Non si è obbligati ad andare in ordine! Prima cercate due amici del 10, poi aggiungete quello che resta.»',
  'Scrivi 6 + 9 + 4. Chi vede due amici? Unisci 6 e 4 con un arco e scrivi 10. Poi 10 + 9. E se cominciassimo da 6 + 9? Il risultato è lo stesso, la strada è più lunga.',
  'Si cerchiano i due numeri che fanno 10 e si barra il terzo quando è stato aggiunto. Se non si vedono, si prova con le dita: quanti mancano al primo per arrivare a 10?');
add('1:mental-math-to-100', 'G1-558',
  '«Guardate il segno: le decine si aggiungono o si tolgono? Guardate bene quante sono, e che cosa resta com’era.»',
  'Scrivi 54 + 20. A quante decine arriva il 5? E il 4, che cosa fa? Prova poi con 54 − 20. I bambini lo dicono a parole: «Cinquantaquattro, sessantaquattro, settantaquattro».',
  'Sulla tavola del cento ogni decina è un passo in giù o in su, sempre nella stessa colonna. Il dito cammina, la voce conta.');
// --- piccole storie
add('1:word-problems', 'G1-240',
  '«Ascoltate la prima storia: la leggo due volte. Che cosa succede? Arriva qualcuno, o qualcuno va via? Guardate le figure e scrivete la risposta.»',
  'Racconta: «Sul muretto ci sono 5 gatti. 3 saltano giù.» Quattro o cinque bambini la recitano davanti alla lavagna. Poi scrivete insieme l’operazione. Leggi tu ad alta voce anche le storie del foglio.',
  'Si racconta la storia con parole proprie, senza numeri. Dopo si toccano le figure: quelle barrate sono andate via.');
add('1:word-problems', 'G1-567',
  '«In queste storie sapete quanti sono in tutto e quanti sono in una parte. L’altra parte è il mistero. Scrivete i due numeri nella barra, e un punto di domanda dove non sapete.»',
  'Disegna una barra lunga con scritto 12 e, sotto, una parte con 5 e una vuota. «Dodici bambini in palestra, cinque hanno la palla. Gli altri?» Un bambino mette il punto di domanda al posto giusto.',
  'Prima si cerca la frase con «in tutto»: quel numero va nella barra lunga. Chi preferisce può disegnare tanti puntini e coprire quelli che conosce.');
// --- figure, spazio, disegni sui quadretti
add('K:draw-shapes', 'K-372',
  '«Sopra ogni riquadro c’è il nome di una figura: ve lo leggo io. Unite i puntini con linee dritte e disegnatela. Dove c’è già una linea spessa, si continua da lì.»',
  'Metti alla lavagna quattro puntini e chiedi come si fa un quadrato. Un bambino traccia i lati, la classe li conta. La figura è finita quando la linea torna al punto di partenza.',
  'Prima si segnano gli angoli con un puntino più grosso, poi si uniscono. Se un lato è storto, si riparte dal puntino e non dalla metà.');
add('1:shape-attributes', 'G1-381',
  '«Leggo il nome della prima fila. Cerchiate tutte le figure che lo meritano davvero: possono essere storte, piccole o girate. Attenzione a quelle che ci somigliano soltanto!»',
  'Disegna un triangolo con la punta in basso e una figura con un lato curvo. «Quale dei due è un triangolo? Da che cosa lo capite?» Contate i lati dritti e gli angoli.',
  'Il dito passa sul bordo: è tutto dritto? È chiuso? Quanti lati? Se anche una sola risposta non va bene, quella figura non si cerchia.');
add('1:open-closed-lines', 'G1-187',
  '«Un recinto è una linea chiusa: chi è dentro non può uscire. Guardate, contate e scrivete. Se trovate un’apertura, chiudetela con la matita.»',
  'Con una corda, o con delle matite in fila, fai un recinto sulla cattedra e metti dentro due gomme. Togli una matita: adesso le gomme possono uscire? Chi ha un foglio diverso dagli altri ascolta da te la sua indicazione, quella accanto alla stella.',
  'Il dito gira lungo la linea senza staccarsi. Se torna dove era partito, la linea è chiusa. Se trova un buco, è aperta.');
add('1:position-words-in-pictures', 'G1-989',
  '«Guardate il disegno e dite dove si trova ogni cosa. Leggo io la prima frase, voi cerchiate le parole giuste. Destra e sinistra sono le vostre, mentre guardate il foglio.»',
  'Tutti alzano la mano destra, poi la sinistra. Metti una penna sopra un libro, poi sotto, poi a destra: la classe dice dov’è. Chi ha un foglio diverso ascolta da te la sua indicazione, quella accanto alla stella.',
  'Un puntino a matita sul margine destro del foglio ricorda qual è la destra. Poi si dice la frase con tutte e due le parole e si sente quale è vera.');
add('K:grid-copy', 'K-502',
  '«Lo stesso disegno, ma grande il doppio. Contate i quadretti colorati di ogni fila e colorate gli stessi nella quadrettatura grande.»',
  'Alla lavagna fai una griglia piccola con tre quadretti colorati e, accanto, la stessa griglia più grande. Un bambino dice dove sono i quadretti: seconda fila, primo e secondo. Tu li colori.',
  'Si lavora una fila alla volta e si coprono le altre con un righello. La fila finita si segna con una crocetta sul bordo.');
add('K:grid-copy', 'K-286',
  '«A sinistra c’è un disegno fatto di quadretti. A destra la griglia è vuota. Fila per fila, colorate gli stessi quadretti.»',
  'Prendete la prima fila tutti insieme: quanti quadretti sono vuoti all’inizio? E poi quanti sono colorati? Contare anche i vuoti è il trucco di questa pagina.',
  'Un righello sotto la fila fa vedere una riga sola. Se il disegno si sposta di lato, si ricontano i quadretti vuoti all’inizio.');
add('1:measure-length-units', 'G1-139',
  '«Sotto ogni oggetto ci sono dei quadretti. Contate quelli che l’oggetto copre, da un capo all’altro, e scrivete il numero.»',
  'Appoggia una penna sulla quadrettatura di un quaderno e chiedi dove comincia e dove finisce. Contate i quadretti in mezzo. E se la penna fosse spostata un po’ più in là, sarebbe più lunga?',
  'Due lineette a matita, una all’inizio e una alla fine dell’oggetto. Si contano solo i quadretti che stanno tra le due.');
add('1:compare-weights', 'G1-911',
  '«La bilancia parla: il piatto che scende porta la cosa più pesante. Guardate ogni disegno e chiedetevi chi è sceso. Poi scrivete quello che dice la vostra indicazione.»',
  'Un bambino fa la bilancia: braccia aperte, un libro su una mano, una gomma sull’altra. Quale braccio scende? Leggi poi l’indicazione accanto alla stella: chi ha un foglio diverso ha la sua.',
  'Si racconta ogni bilancia con una frase sola: «Questo pesa più di quello». Le frasi si mettono poi in fila, dalla cosa più leggera.');
// --- grafici, mesi, orologio
add('1:picture-graphs-sort-count', 'G1-146',
  '«Nella striscia le figure sono mescolate. Contate un tipo alla volta e scrivete quante sono nella tabella, accanto alla loro figura.»',
  'Metti insieme sulla cattedra penne, gomme e matite. Come facciamo a contarle senza sbagliare? Un’idea buona: si tocca solo un tipo alla volta e si fa un segno per ognuna.',
  'Ogni figura contata riceve un piccolo segno, diverso per ogni tipo. Alla fine non deve restare nessuna figura senza segno.');
add('1:bar-graphs', 'G1-143',
  '«Ogni colonna sta sopra una figura. Guardate dove finisce la colonna, andate con il dito fino ai numeri a sinistra e scrivete il numero.»',
  'Disegna alla lavagna tre colonne alte 3, 5 e 1, con i numeri a lato. Un bambino appoggia il righello sulla cima di una colonna, un altro legge il numero.',
  'Il righello si appoggia in cima alla colonna, bello dritto, e si legge a sinistra. Oppure si contano gli spazi dal basso, uno per uno.');
add('1:days-months-seasons', 'G1-321',
  '«Al centro c’è un mese. Quale viene prima? Quale viene dopo? Ditevi la filastrocca dei mesi a bassa voce e scrivete i due nomi.»',
  'Recitate insieme i dodici mesi, un passo sul posto per ogni mese. Poi fermatevi a giugno: chi c’era prima, chi arriva dopo? Dopo dicembre si ricomincia: arriva gennaio.',
  'I nomi si possono copiare dal calendario della classe. Chi si blocca parte sempre da gennaio e conta sulle dita fino al mese del foglio.');
add('1:time-read', 'G1-148',
  '«La lancetta lunga è in alto, sul 12: sono ore in punto. Guardate dove punta quella corta e cerchiate l’ora. Il numero prima dei due punti dice le ore.»',
  'Disegna un orologio che segna le sei. Quale lancetta guardo per prima? Scrivi accanto 6:00 e 6:30 e spiega: i due zeri vogliono dire «in punto».',
  'La lancetta lunga si copre con un dito. Resta la corta: quale numero tocca? Quello si cerca tra le risposte.');
// --- con l’occhio e con la matita
add('K:same-different-visual', 'K-039',
  '«In ogni fila una figura non è come le altre. Guardatele tutte, una dopo l’altra, e cerchiate quella diversa.»',
  'Disegna alla lavagna cinque cerchietti: uno ha un puntino dentro. Chi lo trova alza la mano senza dire niente. Poi un bambino spiega che cosa ha di diverso.',
  'Il dito va da una figura alla successiva: «Uguale… uguale… uguale… questa no». La prima fila si può fare a voce alta in due.');
add('K:shadow-closure', 'K-057',
  '«Ogni figura ha perso la sua ombra. L’ombra è tutta nera, si vede solo il contorno. Tirate una linea da ogni figura alla sua.»',
  'Tieni una mano davanti alla parete o davanti a un foglio bianco, con una luce dietro se c’è. Si vedono le dita, ma non le unghie. Che cosa resta di una cosa, nella sua ombra?',
  'Si sceglie un particolare che sporge, come una punta o una coda, e lo si cerca tra le ombre. Prima il dito, poi la matita.');
add('K:spot-the-difference', 'K-399',
  '«Due disegni quasi uguali: in quello di sotto manca qualcosa. Cerchiate il posto vuoto e fate una crocetta per ogni cosa trovata. Le caselle vi dicono quante sono.»',
  'Metti in fila cinque cose sulla cattedra. La classe le guarda e chiude gli occhi, tu ne togli una. Che cosa manca? Chi lo sa racconta dov’era.',
  'Si guarda un pezzetto alla volta: prima in alto a sinistra, poi in alto a destra, poi sotto. Con la mano si copre il resto del disegno.');
add('1:find-the-differences', 'G1-413',
  '«Nessuno vi dice quante sono le differenze: dovete scoprirlo voi. Cerchiatele nel disegno di sotto e alla fine scrivete il numero.»',
  'Alla lavagna fai due faccine quasi uguali: la seconda ha un cappello e non ha le sopracciglia. La classe trova le differenze. Siamo sicuri di averle tutte? Come si controlla?',
  'Il foglio si divide a metà con una linea leggera e si cerca prima da una parte. Un cerchio per ogni differenza, così alla fine si contano i cerchi.');
add('1:find-the-differences', 'G1-415',
  '«Il secondo disegno è come davanti a uno specchio: quello che era a destra è a sinistra, e va bene così. Cerchiate solo quello che è davvero cambiato.»',
  'Mettiti di fronte a un bambino: «Fai come lo specchio». Alza la tua mano destra: quale alza lui? Poi piegate un foglio e aprite: i due lati si guardano.',
  'Si parte dalla riga in mezzo e ci si allontana piano piano, un po’ di qua e un po’ di là. Alla fine il foglio si piega sulla riga e si tiene alto verso la luce, restando al proprio posto.');
add('1:logic-picture-clues', 'G1-349',
  '«Leggiamo un indizio alla volta. Figura barrata: quel bambino non ce l’ha. Figura cerchiata: ce l’ha. Segnate nella griglia, poi cerchiate le risposte.»',
  'Nascondi in tre scatole, o sotto tre fogli, un gesso, una gomma e una matita. «Nella prima non c’è il gesso. Nella seconda c’è la gomma.» Fai una griglia alla lavagna e riempitela insieme. Leggi tu i nomi dei bambini.',
  'Quando un bambino ha la sua figura, nella stessa colonna gli altri ricevono una croce: quella figura non è più libera. Così resta un posto solo.');
add('K:dot-to-dot-sequence', 'K-294',
  '«Partite dal punto arancione, l’1. Una linea dritta fino al 2, poi al 3, e avanti così fino al 10. Che cosa viene fuori?»',
  'Contate insieme fino a 10 indicando i numeri della striscia in fondo al foglio. Poi tutti mettono la matita sull’1 e aspettano il via.',
  'Prima di tirare la linea il dito va a cercare il numero dopo. Trovato? Allora parte la matita.');
add('K:dot-to-dot-sequence', 'K-295',
  '«Questo disegno comincia da 11. Cercate il punto arancione e unite i numeri uno dopo l’altro fino a 20.»',
  'Leggete ad alta voce la striscia in fondo: undici, dodici, tredici… Fermatevi a sedici e chiedete chi viene dopo. Poi si parte.',
  'Ogni numero raggiunto si barra nella striscia. Il primo che non è barrato è quello da cercare nel disegno.');
add('K:before-after-back', 'K-308',
  '«Conto alla rovescia! Si parte da 10 e si torna indietro fino a 1. Unite i numeri: 10, 9, 8… Il resto del disegno c’è già.»',
  'Contate insieme all’indietro, prima piano e poi più svelti. All’1 tutti saltano in piedi. Poi seduti: la matita sul 10.',
  'La striscia in fondo è già in ordine: si legge da sinistra e si barra un numero alla volta.');
add('1:count-on-back-hops', 'G1-294',
  '«Si parte da 20 e si torna a casa: 19, 18, 17… Unite i puntini uno alla volta. Il disegno appare solo alla fine.»',
  'Dal posto: un bambino dice «venti», il vicino «diciannove», e avanti all’indietro. Chi si blocca chiede al compagno. Poi cercate tutti il punto arancione.',
  'Nella striscia sotto il disegno i numeri sono già all’indietro. Si barra quello appena trovato e si legge quello che segue.');
add('1:skip-counting', 'G1-285',
  '«Qui si salta: 2, 4, 6… sempre due in più. Partite dal punto arancione e unite solo questi numeri, fino all’ultimo della striscia.»',
  'Contate da 1 a 12: i numeri dispari sottovoce, i pari forte. Adesso solo quelli forti. Sono i numeri del disegno.',
  'Tra un numero e l’altro si dice in silenzio quello che si salta: «quattro, (cinque), sei». Anche la striscia in fondo al foglio aiuta.');
add('K:mazes', 'K-405',
  '«Guardate dove si parte e dove si arriva. Prima cammina il dito, poi la matita. Se la strada è chiusa, si torna indietro: succede a tutti.»',
  'Disegna alla lavagna una strada con un bivio e una parte chiusa. Un bambino la percorre con il dito e la classe dice: «Avanti!» oppure «Torna indietro!»',
  'La parte chiusa si segna con una piccola croce: di lì non si passa più. Poi si riparte dall’ultimo bivio.');
add('K:mazes', 'K-406',
  '«La strada è larga: la matita può camminare in mezzo. Si va piano e senza toccare i bordi. Prima, però, si prova con il dito.»',
  'Tutti disegnano nell’aria una strada con una curva a destra e una a sinistra. Poi cercate insieme la partenza e l’arrivo, senza dire da che parte si passa.',
  'La matita si può fermare e riposare in ogni curva. Se finisce fuori, non si cancella: si riparte da lì.');
add('1:mazes', 'G1-420',
  '«Un labirinto più grande del solito. Guardatelo tutto prima di cominciare. Da dove si entra? Dove si vuole arrivare? Poi cercate la strada con il dito.»',
  'Chiedi alla classe che cosa si può fare quando una strada è chiusa. Raccogli due idee, per esempio tornare all’ultimo bivio oppure partire dall’arrivo. Ognuno sceglie la sua.',
  'Dall’arrivo le strade sono spesso di meno: si prova al contrario. Quando i due pezzi si incontrano, la strada è trovata.');
// what is true of one page only: this copy has subtractions and nothing else
T['1:mental-math-to-100'].byPage = { 'calcolo-mentale-g1558-2': {
  say: '«Oggi si tolgono le decine. Guardate bene quante decine se ne vanno e che cosa resta com’era.»',
  first: 'Scrivi 54 − 20. A quante decine arriva il 5? E il 4, che cosa fa? I bambini lo dicono a parole: «Cinquantaquattro, quarantaquattro, trentaquattro».',
  stuck: 'Sulla tavola del cento ogni decina che se ne va è un passo in su, sempre nella stessa colonna. Il dito cammina, la voce conta.' } };
module.exports = { loc: 'it', points: T };

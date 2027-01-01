'use strict';
/**
 * Italian substitute lessons (lezioni di supplenza), italiano, classe prima: the texts by worksheet type (it-units-lit-1, 2027-01-01). Every text is written and checked against the copies the packs hold: a type that stands in one pack
 * speaks of that copy (G1-710-3, G1-725-3, G1-581-3, K-307-2, G1-059-2, G1-061-3, G1-245-4); no answer and no picture of a page is given away. Until January the substitute reads everything aloud; on the board stand only letters the class has learned (capitals until January). She or he is spoken to as «tu»; « … » is what is said to the class.
 * The types of the 5 anni and of mathematics keep their texts (it-litk-weeks.js, it-math1-weeks.js); five of them speak to the sezione there and have a text for the class here (byPack).
 */
const points = {}, add = (point, type, say, first, stuck) => { const P = (points[point] = points[point] || {}); ((P.byType = P.byType || {}))[type] = { say, first, stuck }; };

// --- lettere e sillabe in stampato maiuscolo
add('1:letter-sound-intro', 'G1-710',
  '«La bocca sa già tutto: dite il nome della figura, piano, e tenete lunga la vocale con cui comincia. Quella si cerchia. In fondo al foglio le scrivete, grandi e con calma.»',
  'Scrivi alla lavagna le cinque vocali. Tu apri la bocca senza voce, la classe indovina quale stai dicendo e la indica. Poi dite insieme i nomi delle prime figure.',
  'Allunga tu quella vocale e fai guardare le tue labbra. L’alunno fa la stessa bocca e la ritrova sul foglio.');
add('1:letter-sound-intro', 'G1-714',
  '«Le consonanti di oggi le conoscete. Da sole fanno poca strada: appena arriva una vocale si parte. Leggete con il dito sotto, una sillaba alla volta.»',
  'Due alunni vengono davanti: uno è la M, l’altro è una vocale. Si avvicinano piano e la classe allunga il suono finché si toccano. Cambia la vocale, poi cambia la consonante.',
  'Torna alla riga delle sillabe in alto sul foglio. Si legge quella, due volte, e solo dopo si guarda la figura.');
add('K:word-picture-match', 'G1-713',
  '«Guardate le figure e leggete le parole fino in fondo. Certe si somigliano tanto: cambia una lettera, ma ogni lettera conta. Scegliete soltanto quando siete sicuri.»',
  'Scrivi alla lavagna LINO e LINA, una sotto l’altra. Dove sono diverse? Leggetele insieme e mettete un dito sotto la lettera che cambia. Poi fate uguale con la prima figura.',
  'L’alunno legge una parola alla volta e dopo ognuna guarda la figura: «È lei?» Quelle che non vanno bene si coprono con la gomma.');
add('1:letter-sound-intro', 'G1-716',
  '«La S soffia e la N canta nel naso. Dite le figure a voce bassa e ascoltate dove sono questi due suoni. Quando leggete una parola non correte: arrivateci in fondo.»',
  'Di’ alcune sillabe con la S e con la N. Per la S tutti fanno strisciare una mano sul banco, per la N toccano il naso. Poi le sillabe le dice un alunno.',
  'Copri la parola con un foglietto e scoprila una sillaba alla volta. La voce va avanti soltanto quando si vede.');
add('1:letter-sound-intro', 'G1-719',
  '«La R gira come un motorino, la V fa tremare le labbra. Dite sempre la parola prima di leggerla o di scriverla: la voce vi aiuta a non perdere pezzi.»',
  'Un giro di voci: ognuno dice una sillaba con la R e la passa a chi vuole. Chi non riesce ancora a far girare la R la dice come gli viene, e va bene. Poi scrivi alla lavagna VERO e leggetelo insieme.',
  'L’alunno dice il suono e soltanto dopo scrive la lettera, una alla volta. Se ne salta una, rileggete la parola con il dito.');
add('1:letter-sound-intro', 'G1-720',
  '«La P e la T sono due scoppi: se mettete la mano davanti alla bocca li sentite. Cercateli nei nomi delle figure, poi guardate le lettere: sono proprio loro.»',
  'Un foglietto sottile davanti alle labbra: dite «pa», «ta», «ma». Con quali il foglietto si muove? Scrivi alla lavagna TAPIRO e leggetelo battendo una mano per sillaba.',
  'Dite il nome della figura spezzato, come chi parla in una galleria. L’alunno ripete il primo pezzo, lo ritrova tra le sillabe in alto sul foglio e poi va avanti.');
add('1:letter-sound-intro', 'G1-724',
  '«Dite ogni nome due volte: la prima normale, la seconda lunga lunga. Così i pezzi si separano e sapete da quale cominciare.»',
  'Scrivi FA e DA alla lavagna, lontane tra loro. Di’ dieci parole, per esempio «favola», «dama», «famiglia», «davanti». La classe indica ogni volta la sillaba da cui comincia la parola.',
  'Mano sulla gola: con una delle due lettere la gola trema, con l’altra passa solo aria. Con la mano lì si riprova la figura.');
add('1:letter-sound-intro', 'G1-725',
  '«Questa volta servono orecchie e matita insieme. Prima si ascolta, poi si guarda bene, e soltanto dopo la matita si muove.»',
  'Leggi ad alta voce la riga delle sillabe in alto, poi chiedi a un alunno di farti da maestro: lui indica, tu leggi. Sbaglia una volta apposta e vedi chi se ne accorge.',
  'Ripeti la sillaba due volte, breve, guardando l’alunno. Poi lui la ridice e cerca nelle righe in alto: in quale sta quella lettera?');
add('1:letter-sound-intro', 'G1-051',
  '«Oggi torna un suono che avete già imparato, e che si fa scrivere a modo suo. Dite il nome della figura, ascoltatelo e guardate bene quali lettere ci vogliono.»',
  'Di’ il nome di una cosa che si vede in classe e mangiati un pezzo: «…vagna». Che cosa manca? La classe lo rimette a posto. Fatelo con altre due cose.',
  'Cercate sul foglio una parola già scritta con lo stesso suono e leggetela insieme. Quel pezzetto l’alunno lo guarda, lo dice e lo riporta al suo posto.');
add('1:letter-sound-intro', 'G1-052',
  '«Le risposte di oggi stanno nel testo, non nella testa. Leggete una volta tutto, piano. Poi leggete la domanda e tornate a cercare la riga.»',
  'Leggete insieme il titolo: di chi parlerà la storia? Poi un alunno legge la prima frase, un altro la seconda, e gli altri seguono con il dito. Chi non vuole leggere a voce alta segue e basta.',
  'L’alunno legge una frase, tu leggi quella dopo. Arrivati in fondo, rileggi la domanda e chiedi: «In quale frase lo dice?»');
add('1:sound-dictation', 'G1-163',
  '«Oggi vi detto io. Dico ogni pezzo due volte: la prima si ascolta con la matita posata, la seconda si scrive. Chi ha un dubbio lascia lo spazio vuoto e ci torniamo.»',
  'Prova senza foglio: di’ una parola corta, tutti la ripetono e contano i suoni sulle dita, poi la scrivono nell’aria. Solo adesso cominci con quello che c’è nella pagina «Per l’insegnante».',
  'Ripeti la parola guardando l’alunno, lenta ma intera. Lui la dice a voce bassa mentre scrive, un suono per ogni lettera. Alla fine rileggete insieme.');
add('1:similar-sounds', 'G1-699',
  '«Certe lettere si somigliano quando si sentono. Le orecchie da sole possono sbagliare, quindi fatevi aiutare dalla gola: trema o non trema?»',
  'Tutti con una mano sulla gola: «vvv», «fff». Che cosa cambia? E con la bocca chiusa: «mmm». Poi provate i primi suoni del foglio nello stesso modo, prima di prendere la matita.',
  'Dite il nome della figura in tutti e due i modi, quello giusto e quello sbagliato. Quale parola esiste? Quella lettera si cerchia.');
add('K:letter-identification', 'G1-726',
  '«Tre lettere fanno confusione perché sono quasi la stessa figura girata. Prima di decidere guardate due cose: dov’è la pancia e dove va l’asta.»',
  'Pugni chiusi e pollici in su: le nocche si toccano e nasce un letto. La mano sinistra è la b, la destra è la d. Disegna il letto alla lavagna e lascialo lì per tutta l’ora.',
  'L’alunno ripassa la lettera con il dito e dice: «prima l’asta, poi la pancia» oppure il contrario. I due pugni sul banco aiutano a controllare.');

// --- suoni difficili, doppie, gruppi
add('1:letters-that-change-sound', 'G1-056',
  '«La C e la G cambiano voce secondo chi sta dopo. Guardate sempre la seconda lettera e poi leggete: è un suono duro o un suono dolce?»',
  'Scrivi alla lavagna CA, CI, CHI, GO, GE, GHE. Chi sente un suono duro batte il pugno piano sul banco, chi lo sente dolce apre la mano. Poi chiedi: «Da che cosa si capiva?»',
  'L’alunno copre la prima lettera e dice che cosa vede dopo. Se c’è una H, il suono resta duro. Poi scopre e legge tutto.');
add('1:dictation', 'G1-053',
  '«Ascoltate tutta la parola, ditela a bassa voce, scrivetela e rileggetela. Alla fine ognuno sarà il correttore di sé stesso.»',
  'Il testo da dettare è nella pagina «Per l’insegnante». Prima di cominciare fai la prova con una parola sola alla lavagna: la scrivono due alunni, uno da una parte e uno dall’altra, e la classe confronta.',
  'Di’ la parola a sillabe, una alla volta, e aspetta. Se manca ancora una lettera, chiedi che cosa sente lì in mezzo, senza dirgli quale lettera è.');
add('1:first-double-consonants', 'G1-806',
  '«Su una consonante doppia la voce si appoggia un momento, come chi prende la rincorsa. Dite la parola e ascoltate se succede. Poi prendete la matita.»',
  'In piedi: di’ dei nomi, alcuni con la doppia e alcuni senza, come «nonna», «nave», «rosso», «viso». Dove la sentono, tutti fanno un saltello sul posto.',
  'Dite la parola tirando in fuori i due pugni, come un elastico, proprio dove la voce si ferma. Se l’elastico non si tira, lì c’è una lettera sola.');
add('1:blends-start', 'G1-715',
  '«Ci sono parole che partono con due o tre consonanti di corsa. Si sentono tutte, anche se sono veloci. Non lasciatene indietro nessuna.»',
  'Di’ «fff…» e aggiungi «…rrr», poi «…ittata». Chi indovina la parola? Rifallo con «sss… ppp… ecchio». Poi guardate insieme la prima figura e ditene il nome al rallentatore.',
  'Un dito per ogni consonante dell’inizio. Quante ne senti? Se sul foglio ce n’è una di meno o una diversa, le dita se ne accorgono.');
add('1:word-families-syllable-reading', 'G1-334',
  '«Le parole sono già fatte a pezzi: leggete un pezzo, poi l’altro, e alla fine ditele tutte d’un fiato. In alto c’è il disegno con il suo numero: quale va bene?»',
  'Scrivi alla lavagna «ca-mi-no». Un alunno legge lento come una tartaruga, un altro la dice alla velocità di sempre. Poi provate con un nome della classe.',
  'Con due dita si fa una finestrella che lascia vedere una sillaba sola. Arrivato in fondo, l’alunno ripete la parola senza guardare e cerca il disegno.');

// --- copiare, frasi
add('K:word-sentence-tracing', 'K-315',
  '«Qui si copia in maiuscolo. La parola sta lì davanti: guardatela bene, ditela piano e riscrivetela. Chi sa già leggerla la legge, gli altri la chiedono a me.»',
  'Scrivi una parola alla lavagna, per esempio SALE, e mostra che cosa fai: guardo, dico, scrivo, controllo. Poi ne scrivi un’altra con una lettera sbagliata: la classe fa da correttore.',
  'L’alunno tiene un dito della mano libera sulla lettera che sta copiando e lo sposta quando l’ha scritta. Così non perde il posto.');
add('1:copy-words-and-sentences', 'G1-054',
  '«Il corsivo ama la calma. Prima si legge, poi si scrive e alla fine si confronta con il modello, parola per parola. Meglio una riga fatta bene che tre di corsa.»',
  'Prima la mano: pugni stretti e dita aperte, cinque volte. Poi un’onda lunga nell’aria, senza staccare. Scrivi alla lavagna due parole in corsivo e fai vedere dove la matita si alza e dove no.',
  'Si copia una parola per volta. Chi non ricorda come si unisce una lettera la cerca sull’alfabetiere della classe e la ripassa con il dito. Chi si stanca finisce la riga e posa la matita.');
add('K:capital-letter', 'G1-718',
  '«Ogni frase ha una porta per entrare e una per uscire: la lettera grande e il punto. Cercatele. Se ne manca una, tocca a voi.»',
  'Scrivi alla lavagna «il mare è blu» e guarda la classe come se fosse tutto a posto. Chi protesta viene a sistemare. Poi leggi due frasi attaccate e chiedi dove riprendere fiato.',
  'Leggi tu ad alta voce, e l’alunno alza la mano quando la voce si ferma. Lì c’è il punto, e subito dopo si ricomincia in grande.');
add('1:unscramble-sentence', 'G1-249',
  '«Le parole si sono mescolate. Cercate chi fa qualcosa, poi che cosa fa. La lettera grande vi aiuta a partire, il segno vi dice dove si finisce.»',
  'Dai a cinque alunni un foglietto con una parola ciascuno: «Il», «nonno», «legge», «un», «libro.» Si mettono in fila davanti e la classe li sposta finché la frase si capisce.',
  'L’alunno numera le parole con la matita prima di scriverle, poi legge nell’ordine dei numeri. Se suona male, si cambia soltanto un numero.');
add('K:articles', 'K-307',
  '«Ogni nome ha la sua parolina davanti. Dite il nome della figura con tutte e scegliete. Poi controllate come comincia la parola: a volte servono le prime due lettere.»',
  'Indica alcune cose dell’aula. La classe risponde con la parolina e il nome insieme: «la porta», «lo zaino», «l’armadio». Poi prova a dirne una sbagliata e aspetta le risate.',
  'Di’ tu il nome con due paroline diverse e lascia scegliere. Chi sta imparando l’italiano ripete ad alta voce la coppia giusta, tutta intera.');
add('1:accents', 'G1-059',
  '«Un segno piccolo cambia tutto: è l’accento. Leggete fino in fondo e chiedetevi: questa parola unisce due cose o dice com’è una cosa?»',
  'Mani che si stringono per la «e» che unisce, mano che sale per la «è» con l’accento. Di’ sei frasi e guarda le mani. Poi cominciate il foglio insieme.',
  'Prova a mettere «era» al posto della parola: «La minestra era salata». Se la frase funziona ancora, ci vuole l’accento. Se non funziona, la parola unisce.');
add('1:to-be-and-to-have', 'G1-062',
  '«Il verbo avere cambia con la persona, e quattro volte comincia con una H che non si sente. Leggete prima la tabella, poi copritela e provate.»',
  'Gioco degli oggetti: un alunno alza un astuccio e dice «Io ho un astuccio», lo passa e dice «Tu hai un astuccio». Poi due insieme: «Noi abbiamo…». Le forme con la H le scrivi tu alla lavagna.',
  'Trasforma la persona in un gesto: io, la mano sul petto; tu, la mano verso il compagno; loro, la mano lontana. Dopo il gesto, la forma arriva quasi da sola.');
add('1:who-does-the-action', 'G1-061',
  '«Chi fa che cosa? In italiano lo dice la coda del verbo. La persona e la coda devono andare d’accordo: controllate sempre tutte e due.»',
  'Fai qualcosa davanti a tutti, per esempio camminare. «Io cammino.» Un alunno lo fa con te: «Noi camminiamo.» Poi lo fa lui da solo e la classe glielo dice: «Tu cammini.»',
  'Leggi la frase con due code diverse. Quale si dice davvero? L’alunno la ripete tutta intera e poi guarda la fine del verbo.');

// --- storie, testi, parole
add('K:story-questions', 'G1-687',
  '«Adesso si sta comodi e si ascolta: la storia la leggo io. Le matite riposano fino alla fine. Poi la rileggo, e allora lavoriamo sul foglio.»',
  'La storia sta nella pagina «Per l’insegnante». Leggi il titolo e chiedi che tempo farà là dentro. Dopo la prima lettura ognuno dice al vicino una cosa che si ricorda.',
  'Rileggi solo il pezzetto che serve, non tutta la storia. L’alunno appoggia il dito sulla figura e racconta a modo suo che cosa è successo lì.');
add('1:story-sequencing', 'G1-400',
  '«Queste storie non hanno parole, e l’ultima vignetta è nascosta. Guardate che cosa cambia da una all’altra: come andranno avanti?»',
  'Soffia in un sacchetto di carta una volta, due volte, tre volte, e fermati. Che cosa succederà adesso? E che cosa invece non può succedere? Con lo stesso ragionamento guardate la prima storia.',
  'L’alunno racconta le vignette con il dito, una frase ciascuna. Arrivato al punto di domanda, continua la frase a voce e poi cerca il disegno che la racconta.');
add('1:story-sequencing', 'G1-401',
  '«Sappiamo come comincia e sappiamo come finisce. Quello che è successo in mezzo lo disegnate voi. Bastano poche linee, purché si capisca.»',
  'Racconta: «Uno scoiattolo vede una ghianda in cima a un ramo. Alla fine la mangia seduto per terra.» Che cosa sarà successo in mezzo? Raccogli tre risposte diverse, tutte buone.',
  'Prima delle matite, le parole: «All’inizio… Poi… Alla fine…». L’alunno dice la frase di mezzo e disegna soltanto quella.');
add('1:retell-and-lesson', 'G1-581',
  '«Una favola è una storia corta, e alla fine ci lascia un pensiero. Oggi c’è un contadino con una gallina speciale. Ve la leggo due volte. Poi cerchiamo insieme quel pensiero.»',
  'La favola sta nella pagina «Per l’insegnante». Leggila con due voci diverse. Alla fine non spiegare niente: chiedi che cosa avrebbero fatto loro.',
  'Chiedi chi alla fine è contento e chi no, e perché. Dalla risposta al pensiero della favola il passo è corto.');
add('1:story-key-details', 'G1-739',
  '«Le righe sono numerate: servono per ritrovare le cose. Leggete fino in fondo senza fermarvi, poi passate alle domande. La risposta ha sempre una riga.»',
  'Leggete il testo a turno, una riga per uno, chi vuole. Poi fai una domanda facile e chiedi solo il numero della riga in cui sta scritto.',
  'Dividi il testo in due con una linea di matita. L’alunno legge la prima parte e risponde alle domande che può, poi passa alla seconda.');
add('1:info-text-key-details', 'G1-745',
  '«Questo testo non racconta una storia: spiega. Leggetelo come chi vuole scoprire qualcosa, e con la matita segnate piano dove trovate una risposta.»',
  'Scrivi alla lavagna il nome dell’animale e tre domande: dove vive, che cosa mangia, che cosa fa. Che cosa sappiamo già? Dopo la lettura si controlla chi aveva ragione.',
  'Leggi tu la domanda e una frase sola del testo. «La risposta è qui dentro?» Se non c’è, passate alla frase dopo.');
add('1:text-features', 'G1-746',
  '«Nei libri che spiegano, anche quello che sta intorno al testo parla: il titolo in alto, la riga sotto la figura. Oggi guardiamo proprio quello.»',
  'Apri un libro della classe e copri il titolo di una pagina con una mano. La classe guarda la figura, ascolta una frase e propone un titolo. Poi scoprite quello vero.',
  'Per il titolo chiedi: «Va bene per tutto o solo per un pezzetto?» Per la riga sotto la figura: «Parla proprio di quello che si vede qui?»');
add('1:repeated-reading', 'G1-786',
  '«Lo stesso testo, tre volte, e ogni volta viene meglio. La prima per capire, la seconda per non inciampare, la terza come se qualcuno vi ascoltasse alla radio.»',
  'Leggi tu le prime righe in due modi: prima come un robot, poi con la voce viva. Che cosa è cambiato? Poi tutti insieme, sottovoce, la prima frase.',
  'Leggete in coppia, tu e l’alunno, con la tua voce un po’ più bassa. Alla terza volta la tua voce sparisce e resta la sua.');
add('1:read-and-follow', 'G1-409',
  '«Prima si legge tutta la frase, poi si prendono i pastelli. Dice quale figura, quante e di che colore: se vi manca una di queste tre cose, tornate a leggere.»',
  'Scrivi alla lavagna una consegna e fatela tutti in silenzio: «Alza due dita». Poi un’altra: «Tocca il banco con un gomito». Chi non è sicuro guarda la frase, non il vicino.',
  'L’alunno sottolinea il numero con una riga e il colore con il pastello giusto. Poi cerca la figura e conta prima di colorare.');
add('1:opposites', 'G1-337',
  '«Attenzione alle trappole: due parole che stanno bene insieme non sono per forza contrarie. Noi cerchiamo quella che dice proprio l’opposto.»',
  'Con il corpo: «Quando dico su, voi…». Andate avanti con aperto, grande, davanti. Poi a voce: «Il contrario di sporco? E di presto?»',
  'Metti la parola in una frase piccola e poi girala: «La strada non è stretta, è…». Chi non conosce una parola la chiede, e tu la fai vedere con le mani.');
add('1:alphabetical-order', 'G1-245',
  '«Le parole vogliono mettersi in fila come nel vocabolario. Comanda la prima lettera. La striscia in alto vi dice chi passa prima.»',
  'Recitate l’alfabeto seguendolo sul foglio con il dito. Poi vengono davanti tre alunni con iniziali diverse e si mettono in ordine con il loro nome. La classe controlla.',
  'Si cerchia la prima lettera di ogni parola e si cerca quella sulla striscia, cominciando dalla A. La prima che si incontra riceve il numero 1.');

// --- guardare e trovare la strada
add('1:picture-sudoku', 'G1-471',
  '«Ogni animale ha un numero, scritto in alto. In ogni riga, in ogni colonna e in ogni riquadro ci deve essere una volta sola. Cominciate dove manca poco.»',
  'Disegna alla lavagna una riga di quattro caselle con dentro 1, 3 e 4 e una vuota. Chi manca? E se il numero che manca fosse già in quella colonna? Allora si guarda da un’altra parte.',
  'L’alunno dice i numeri da 1 a 4 e tocca quelli che nella riga ci sono già. Quello che non ha toccato è il candidato.');
add('1:mazes', 'G1-424',
  '«Non basta arrivare: lungo la strada bisogna raccogliere tutto quello che c’è, e sulla stessa strada non si passa due volte. Prima il dito, poi la matita.»',
  'Guardate insieme che cosa c’è da raccogliere e contatelo. I cerchi sul foglio servono a non dimenticare niente: uno per ogni cosa raccolta.',
  'Con la matita leggera si fa un puntino su ogni cosa da prendere. Poi si uniscono i puntini, cercando un giro che non si incrocia.');
add('1:mazes', 'G1-425',
  '«Su certe strade c’è un pericolo: di lì non si passa. Guardate bene prima di partire, e scegliete una strada tranquilla.»',
  'Leggi ad alta voce che cosa bisogna evitare. La classe cerca con gli occhi dove si trova e lo indica. Poi ognuno comincia dalla partenza con il dito.',
  'Le strade con un pericolo si chiudono con una piccola croce. Su quelle che restano si prova una alla volta.');
add('1:find-the-differences', 'G1-412',
  '«Ci sono due coppie di disegni. Per ogni coppia guardate sopra e sotto, trovate che cosa è cambiato e fate una crocetta per ogni differenza.»',
  'Due alunni si mettono uno di fronte all’altro. La classe li guarda e chiude gli occhi, loro scambiano una cosa sola, per esempio un astuccio. Che cosa è cambiato?',
  'Si sceglie una cosa nel disegno di sopra e si cerca nello stesso posto sotto. È uguale? Allora si passa a quella accanto, senza saltare qua e là.');
add('1:find-the-differences', 'G1-414',
  '«Trovate le differenze e cerchiatele. Poi leggete le parole sotto: segnate solo quelle delle cose che sono cambiate. Alcune parole stanno lì per confondervi.»',
  'Metti sulla cattedra un libro, una gomma e una penna. La classe chiude gli occhi e tu ne sposti una. Scrivi alla lavagna i tre nomi: quale si segna?',
  'L’alunno dice ad alta voce il nome della cosa cambiata e ne cerca la prima sillaba tra le parole. Se una parola è difficile, la leggete insieme.');

// --- types whose own text speaks to the sezione or does not fit the copy of these packs: here for the lessons of the class
const { T, SPARE, LESSONS } = require('../lists/sub-pool.it-lit-1.js');
const packs = (type) => T.filter(([, a, b], i) => [a, b, ...SPARE[i]].some((x) => x.split('@')[0] === type)).map(([w]) => 'itita1-settimana-' + w).concat(Object.entries(LESSONS).filter(([, v]) => v.some((x) => x[3] === type)).map(([k]) => 'itita1-' + k));
const mine = (point, type, say, first, stuck) => { const P = (points[point] = points[point] || {}); for (const p of packs(type)) (P.byPack = P.byPack || {})[p] = { say, first, stuck }; };
mine('K:same-or-different-words', 'K-914',
  '«Vi dico due parole. Qualche volta sono gemelle, qualche volta cambia solo il primo suono. Se serve, chiedetemi di ripeterle.»',
  'Provate con i pollici: «bocca – bocca», «bocca – rocca». Ripeti la seconda coppia lentamente. Dove è cambiata la parola?',
  'Ripeti la coppia più piano, con un foglio davanti alla bocca. Il bambino ridice le due parole, poi decide.');
mine('K:retell-beginning-middle-end', 'K-941',
  '«Vi racconto una fiaba con tre fratellini e un lupo che soffia forte. Poi le figure vanno messe in ordine come nella storia.»',
  'Racconta la fiaba con le voci, con i fogli ancora girati. Tutti soffiano con il lupo. Poi girate il foglio: quale figura viene per prima?',
  'Il bambino racconta con il dito sulla figura: «Prima… e poi…». Al posto dei numeri vanno bene i puntini.');
mine('K:predict-and-find-clues', 'K-940',
  '«Facciamo i detective. Vi leggo come comincia e poi tre modi di andare avanti. Uno solo segue gli indizi.»',
  'Vai verso la porta con la mano tesa: che cosa farò? «Come lo sapete?» Poi leggi il primo inizio e le tre continuazioni, tenendo su un dito, due dita, tre dita.',
  'Rileggi l’inizio e chiedi che cosa si sa già. Poi rileggi una continuazione alla volta: «Può succedere?» Il numero lo mostri con le dita.');
mine('K:fact-book-or-story-book', 'K-744',
  '«Vi leggo una frase alla volta. Può stare in un libro che racconta una storia o in un libro che spiega com’è fatto il mondo. Decidete, e poi dite da che cosa l’avete capito.»',
  'Prendi due libri dalla biblioteca di classe, uno per tipo. Leggi una riga di ciascuno senza mostrare la copertina: da quale dei due viene?',
  'Chiedi: «Questo può succedere davvero?» Se l’alunno esita, ripeti la frase con la voce di chi racconta e poi con la voce di chi spiega.');
mine('K:describe-and-say-more', 'K-928',
  '«Un indizio solo non basta: servono tutti. Ascoltateli fino in fondo e poi cercate.»',
  'Pensa a una cosa dell’aula e dai tre indizi, lentamente. Chi crede di averla trovata tiene le mani sotto il banco fino al terzo.',
  'Ripeti gli indizi uno per uno. A ogni indizio l’alunno copre con un dito la figura che non va bene.');
mine('K:long-and-short-words', 'K-904',
  '«Quanti battiti ha questa parola? Dite che cosa vedete, battetelo con le mani e cercate i puntini che vanno bene.»',
  'Battete insieme «re» e «coccodrillo»: una parola cortissima per un signore importante, una lunghissima per un animale. Poi guardate i puntini in alto e fate la prima figura.',
  'L’alunno posa sul banco un gettone, o un pezzetto di carta, per ogni battito. Poi li conta.');
mine('K:syllable-blend-take-away-swap', 'K-912',
  '«Facciamo una magia: togliamo il primo pezzetto a una parola e ne mettiamo un altro. Che parola nasce?»',
  'Di’ «ca-ro», batti i due pezzetti, poi cambia: via «ca», arriva «mu». La dicono tutti insieme. Dopo passate alla prima figura.',
  'Due pugni sul banco, uno per pezzetto. Quando cambia il primo pezzetto si cambia mano, e poi si dicono tutti e due di seguito.');
mine('K:category-sort', 'K-235',
  '«Qui ci sono dei gruppi e tante figure che cercano casa. Dove va questa? Dite sempre anche perché.»',
  'Metti sulla cattedra una matita, una penna e un fazzoletto. Quali stanno insieme? E perché? Poi guardate i gruppi del foglio e collegate la prima figura.',
  'Chiedi a che cosa serve la cosa, o dove vive l’animale. Se le linee si incrociano, si segue la strada con il dito.');

module.exports = { loc: 'it', points };

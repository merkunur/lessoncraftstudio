'use strict';
/**
 * Italian substitute lessons (lezioni di supplenza), scienze, storia, geografia and convivenza, classe prima: the texts by worksheet type (it-units-world-1, 2027-01-01). Every text was written beside the printed text of ALL
 * copies of its type that lie in a pack of this lane (logs/pretable.txt) and is true of each of them: no answer, no picture of one page acted out. Until January the substitute reads everything aloud. She or he is spoken to
 * as «tu», without gender; « … » is what is said to the class. The types of the 5 anni keep their texts (it-worldk-weeks.js); nine of them speak to the sezione there and have a text for the class here (byPack).
 */
const fs = require('fs'), path = require('path'), points = {};
const add = (point, type, say, first, stuck) => { const P = (points[point] = points[point] || {}); (P.byType = P.byType || {})[type] = { say, first, stuck }; };

// ---------- scienze: osservare, autunno
add('1:animal-tracks', 'G1-772',
  '«Chi è passato non c’è più, però ha lasciato un segno. Unite ogni segno a chi l’ha fatto. Nella seconda parte la matita aspetta: prima ascoltate la descrizione fino in fondo.»',
  'Bagna due dita e premile sulla lavagna. Che cosa resta? Poi premi il pugno chiuso, e la classe dice da quale parte della mano viene. Un segno racconta la forma di chi l’ha lasciato.',
  'Il bambino parte dal segno che conosce già e lascia per ultimo quello difficile. Nelle impronte conta le dita a una a una, con la punta della matita.');
add('1:tree-leaves-fruits', 'G1-764',
  '«Una foglia e un frutto possono venire dallo stesso albero. Guardate la forma, guardate il bordo, poi tirate la linea. Gli indovinelli ve li leggo io, due volte.»',
  'Disegna alla lavagna tre foglie inventate: una con il bordo liscio, una a onde, una con i dentini. I bambini ripassano i bordi nell’aria con il dito e dicono in che cosa sono diversi.',
  'Si comincia dai frutti che il bambino ha già mangiato o raccolto. Le coppie che non conosce le mette insieme con chi gli siede accanto.');
add('1:tree-parts', 'G1-754',
  '«Ogni parte dell’albero ha una lettera. Trovate la parte, guardate la lettera, scrivetela accanto alla parola. Poi vi leggo tre indovinelli.»',
  'Disegna una casetta alla lavagna e scrivi A sul tetto, B sulla porta, C sulla finestra. «Quale lettera è la porta?» Fai tre domande così: adesso la classe sa come funziona il foglio.',
  'Leggi tu la parola. Il dito del bambino cammina sull’albero dalla terra verso la cima e si ferma a ogni lettera: «Questa parte come si chiama?»');
add('1:five-senses', 'G1-358',
  '«Guardate il disegno e pensate di averlo davvero davanti. Con quale parte del corpo lo scoprite meglio? Cerchiate quella.»',
  'Tutti chiudono gli occhi. Tu fai tintinnare le chiavi, poi sfreghi un foglio. «Come ve ne siete accorti?» Ripeti con le orecchie tappate e gli occhi aperti: che cosa è cambiato?',
  'Chiedi: «Se non potessi toccarlo, te ne accorgeresti lo stesso? E a occhi chiusi?» Chi sceglie un altro senso e sa spiegare perché ha ragionato bene: scrivi la sua idea sul retro.');
// --- il corpo
add('1:signals-of-my-body', 'G1-189',
  '«Il corpo parla senza voce. Io leggo che cosa sente il bambino, voi guardate le figure e unite con quello che lo fa stare meglio.»',
  'Cammina zoppicando fino alla finestra, poi togli un sassolino immaginario dalla scarpa. «Come l’avete capito? Che cosa ho fatto dopo?» Due bambini inventano un altro segnale senza parole.',
  'Il bambino rifà con il viso l’espressione della figura. Poi si chiede: «Che cosa gli serve adesso?» Nessuno deve raccontare come sta lui.');
add('1:joints-and-bones', 'G1-065',
  '«Dove il corpo si piega c’è un’articolazione. Cercatela su di voi, poi nella figura, e copiate la sua lettera. Le ultime tre frasi le leggo io e voi le finite.»',
  'Tutti prendono la matita dal banco tenendo le dita dritte come bastoncini. Poi la riprendono come al solito. In quanti punti si piega un dito? Si conta piano, toccandoli.',
  'Il bambino tocca la parte sul proprio corpo e la muove. La figura gli sta di fronte o gira la testa? Si guarda soltanto a che altezza si trova quel punto.');
add('1:temperature-log', 'G1-073',
  '«La colonnina rossa sale e si ferma. Guardate dove finisce, leggete la linea e scrivete i gradi. Poi pensate a quando si mettono i vestiti delle figure.»',
  'Disegna alla lavagna un pezzo di termometro: 0, 5 e 10, con una lineetta per ogni grado. Colora fino a due lineette dopo il 5. Un bambino viene a contare, e tutti seguono.',
  'Un foglio appoggiato all’altezza dove finisce il rosso aiuta a trovare la linea. Da lì si scende al numero scritto più vicino e si conta in su.');
// --- i materiali, galleggia o affonda
add('1:sink-float', 'G1-204',
  '«Non sappiamo ancora come va a finire: pensiamo. Questa cosa, sull’acqua, resta a galla o va giù? Tirate la linea dove dite voi.»',
  'Alza un tappo di penna e poi una gomma per cancellare: chi pensa che galleggi tiene le mani in alto, chi pensa che affondi le mette sotto il banco. Se in aula c’è una bacinella, fate la prova. Se non c’è, l’idea aspetta.',
  'Chiedi da dove viene l’idea: «Hai mai visto una cosa così nell’acqua?» Anche chi non è sicuro tira la linea: la si può controllare un altro giorno.');
add('1:raw-material-to-object', 'G1-077',
  '«Le cose che usiamo prima erano altro. Qui ci sono due storie, ognuna in quattro figure. Mettetele in ordine con i numeri, poi fate il disegno.»',
  'Racconta mescolando: «Mangio il panino, compro il pane, lo taglio, ci metto il formaggio». La classe protesta e lo racconta bene. Le parole che servono sono «prima», «poi», «alla fine».',
  'Si cerca la figura della cosa finita e le si dà il numero più grande. Poi si cerca da dove comincia la storia. In mezzo ne restano soltanto due.');
add('1:hinge-lock-zipper', 'G1-013',
  '«Per ogni cosa c’è un gesto: qualche volta si preme, qualche volta si gira, qualche volta si tira. Provatelo con la mano e mettete la X.»',
  'Fai i tre gesti nell’aria e dai loro il nome. Poi indica la penna a scatto e la porta dell’aula: quale gesto ci vuole? Forse più di uno. Un bambino va a provare e racconta.',
  'La mano fa finta di usare la cosa della figura, senza fretta. Poi si guarda la mano: che cosa ha fatto?');
add('1:materials-recycling', 'G1-364',
  '«Di che cosa è fatta? Nel riquadro ci sono cinque parole: leggiamole insieme. Ne scrivete una su ogni riga, e la stessa parola può servire due volte.»',
  'Bussa con le nocche sulla cattedra, sul vetro della finestra e su un quaderno. A occhi chiusi si riconoscono? Ogni materiale ha una voce sua. Poi leggete a turno le parole del riquadro.',
  'Chiedi: «Se cade per terra, si rompe, si ammacca, si piega o non succede niente?» Chi scrive con fatica copia soltanto le prime tre lettere e dice il resto.');
add('1:sort-by-property', 'G1-898',
  '«Liscio o ruvido? Io leggo il nome della cosa, voi pensate a che cosa sentirebbero le dita e cerchiate. Sotto disegnate tre cose vostre e mettetele in ordine.»',
  'Ogni bambino prende un foglio di carta usata, lo accarezza, lo accartoccia e lo riapre. Com’è adesso? La stessa carta può cambiare: lo dice la mano, non l’occhio.',
  'Se la figura non basta, si cerca in aula una cosa simile e si tocca a occhi chiusi, piano, avanti e indietro.');
// --- gli uccelli, il tempo, la luce del giorno
add('1:migrating-birds', 'G1-952',
  '«In autunno certi uccelli fanno un viaggio lunghissimo e altri restano. Vi leggo un nome alla volta: voi cerchiate. Alla fine mettiamo in ordine il viaggio della rondine.»',
  'Chi resta tocca il banco, chi parte apre le braccia. Di’: «D’inverno trovo ancora le bacche». Poi: «Mangio solo insetti che volano, e adesso non ce ne sono più». Che cosa fa la classe, ogni volta?',
  'Racconta al bambino che cosa mangia l’uccello, se lo sai. Se nessuno lo sa, si lascia un punto di domanda: è una bella cosa da cercare con l’insegnante di classe.');
add('1:winter-birds', 'G1-957',
  '«Sembra facile, ma alla mangiatoia c’è confusione. Contate un uccello alla volta e colorate una casella per ciascuno. I nomi li leggiamo insieme.»',
  'Disegna alla lavagna, mescolati, cerchi, croci e triangoli: una decina in tutto. Accanto fai tre file di caselle. I bambini ti dicono quante colorarne in ogni fila.',
  'Il bambino mette un puntino su ogni uccello già contato. Finisce una specie e soltanto dopo comincia quella successiva.');
add('1:weather', 'G1-363',
  '«In alto c’è il tempo di cinque giorni. Leggete la domanda, cercate la figura, guardate quale giorno ha sopra e cerchiatelo.»',
  'Disegna alla lavagna tre caselle con «lunedì», «martedì» e «mercoledì» e metti in una un ombrello. Chiedi: «In quale giorno esco con l’ombrello?» Un bambino arriva alla parola con il dito.',
  'Si copre la fila delle domande che non servono ancora. Il dito va dalla figura del tempo al nome del giorno, e poi cerca lo stesso nome sotto la domanda.');
add('1:weather-through-the-seasons', 'G1-162',
  '«Borgo Pino è un paese inventato, e ogni mese ha il suo cielo. Io leggo il mese, voi cercate la figura. Dopo, i quattro mesi vanno messi in fila.»',
  'Guardate fuori dalla finestra per un minuto senza parlare. Poi ognuno dice una parola sul cielo di adesso, e tu ne scrivi cinque alla lavagna. In quale altro mese potrebbe essere così?',
  'Per mettere in fila i mesi si recitano tutti, da gennaio, alzando un dito quando arriva uno di quelli del foglio.');
add('1:daylight-hours', 'G1-637',
  '«Una casella è un’ora. Un giorno intero ne ha ventiquattro: un po’ sono di luce, un po’ di buio. Leggo io quante di luce, voi contate e colorate.»',
  'Disegna una striscia di sei caselle e di’: «Qui le ore di luce sono due». Un bambino le segna con una crocetta, un altro conta quelle rimaste. Gialle le prime, blu le altre: anche sul foglio si fa così.',
  'Prima di colorare si conta con la matita e si mette un puntino nell’ultima casella di luce. Da lì in poi si cambia colore.');
// --- il cielo, i suoni, la luce
add('1:sun-earth-moon', 'G1-378',
  '«Ogni frase parla di uno soltanto: il Sole, la Terra o la Luna. Leggetela bene e mettete il segno.»',
  'Scrivi i tre nomi alla lavagna. «Su quale siamo seduti adesso? Quale si vede di giorno? E quale certe notti?» Un bambino per volta risponde e dice come lo sa.',
  'Si rilegge la frase tre volte, mettendo ogni volta un nome diverso al posto di «questo astro». Quale frase suona vera? Una riga può anche restare vuota fino al ritorno dell’insegnante.');
add('1:vibrations-make-sound', 'G1-626',
  '«Quando c’è un suono, qualcosa trema. Cercate che cosa trema in ogni figura. Poi leggete le quattro frasi: in quel momento si sente qualcosa?»',
  'Appoggia un righello in modo che sporga dalla cattedra. Con una mano lo tieni fermo, con l’altra pizzichi la punta. Che cosa si vede? Che cosa si sente? E quando si ferma?',
  'Il bambino fa finta di suonare. Che cosa toccano le dita, o che cosa si muove? Per le frasi del numero 2 immagina la scena e ascolta nella sua testa.');
add('1:light-through-materials', 'G1-630',
  '«La luce arriva davanti a una cosa. Passa tutta, passa un po’ o si ferma? Mettete la X. Poi finite le due frasi con le parole del foglio.»',
  'Accendi la luce del telefono, mai verso gli occhi, e mettici davanti una pagina di quaderno, poi la tua mano. Che cosa arriva sul muro? Tre bambini, dal posto, ti dicono quale cosa del loro astuccio provare.',
  'Si pensa di guardare il compagno attraverso quella cosa: lo vedo bene, vedo una macchia o non vedo niente?');
add('1:shadows-near-far', 'G2-689',
  '«Il giocattolo sta fermo, è la torcia che si sposta. Guardate quanto è lontana e cercate l’ombra che le sta bene.»',
  'Chiudete un po’ le tende. Con le mani fai un uccello davanti alla luce e cerca la sua ombra sul muro. Chi riesce a farne una con due orecchie lunghe, come un coniglio? L’ombra c’è perché la luce trova un ostacolo.',
  'Una torcia, un astuccio, il muro: il bambino sposta la torcia e guarda che cosa fa l’ombra. Poi torna al foglio. Senza torcia va bene la luce del telefono.');
add('1:shadow-through-day', 'G1-634',
  '«Un giorno intero, tre momenti. Metteteli in ordine, poi dite com’è l’ombra ogni volta. In fondo c’è il posto per la vostra.»',
  'In piedi al proprio posto, rivolti verso la luce: con il braccio indicate dov’è il sole quando entrate a scuola e dov’è quando si va a pranzo. Nessuno guarda il sole con gli occhi, basta ricordare da che parte arriva la luce.',
  'Metti una matita dritta sul banco e usa la luce del telefono come sole, prima bassa e poi alta. Il bambino guarda l’ombra e sceglie la parola.');
// --- gli animali, le piante
add('1:habitats-needs', 'G1-202',
  '«Dove vive, dove trova da mangiare, dove si riposa? Guardate un animale alla volta e portatelo nel suo posto con una linea.»',
  'Sul posto, prima si cammina e poi si nuota con le braccia. Che cosa si muove nel primo caso, e nel secondo? Gli animali hanno zampe o pinne: guardarle bene è già un indizio.',
  'Si guarda il corpo: ci sono zampe per camminare? Poi si chiede: «Se lo mettessi qui, starebbe bene?»');
add('1:dog-cat-body-language', 'G1-768',
  '«Il cane e il gatto parlano con la coda, con le orecchie, con tutto il corpo. Leggete la frase e decidete: mi fermo, oppure mi avvicino insieme a un adulto.»',
  'Mostra con le spalle e con le mani una persona spaventata, poi una tranquilla. La classe indovina senza che tu dica una parola. «Che cosa avete guardato?»',
  'Il bambino copia con il corpo l’animale della frase. «Adesso ti piacerebbe se qualcuno ti toccasse?» E ricorda a tutti: un animale si accarezza solo se l’adulto che è con lui ha detto di sì.');
add('1:animal-parents', 'G1-638',
  '«Ogni animale cresce i suoi piccoli a modo suo. Leggete le frasi e cercate di chi parlano. Poi ci sono due parole da scrivere e un disegno.»',
  'Chiedi di che cosa ha bisogno un animale appena nato. Scrivi le risposte alla lavagna con un disegnino: caldo, cibo, un posto sicuro. Chi glielo dà? Non è uguale per tutti.',
  'Si toglie prima la frase di cui il bambino è sicuro. Con quelle che restano si guarda il corpo dell’animale: può farlo davvero?');
add('1:spring-flowers', 'G1-765',
  '«Quattro fiori e quattro nomi. Leggete il nome, cercate il fiore e unite. Sotto mancano tre colori: li trovate fra le parole.»',
  'Disegna alla lavagna un fiore con il gesso bianco, piano, e la classe dice i nomi delle parti che conosce. «Che cosa gli manca per sapere come si chiama?»',
  'Leggi insieme al bambino il pezzetto con cui comincia il nome. Poi guardate se uno dei fiori l’ha già visto in un prato o in un vaso.');
add('1:life-cycles', 'G1-377',
  '«L’uovo ha già il suo numero. Chi esce dall’uovo, e poi che cosa diventa? Scrivete i numeri e, in fondo, pensate a come la storia ricomincia.»',
  'Chiedi che cosa viene dopo domenica. E poi? E dopo la notte? Certe storie, quando finiscono, sono di nuovo al principio. Tracciate nell’aria un grande anello.',
  'Il bambino racconta a voce bassa: «C’era un uovo, e poi…». A ogni «e poi» indica una figura, e solo dopo scrive.');
add('1:living-nonliving-or-made-by-living', 'G1-072',
  '«Tre gruppi: chi è vivo, chi non lo è, e le cose che qualcuno di vivo ha fatto. Leggete i nomi, pensateci e mettete la X.»',
  'Disegna un nido alla lavagna. «Il nido mangia? Cresce? Allora è vivo? E chi l’ha fatto?» Lasciali discutere: per una cosa così serve un gruppo in più.',
  'Tre domande, sempre le stesse: nasce? Mangia? Cresce? Se la risposta è no, ne resta una: l’ha fatta un animale o una pianta?');
add('1:animal-classes-coverings', 'G1-205',
  '«Un animale si riconosce anche dal vestito che non si toglie mai. Guardate com’è coperto e portatelo nel gruppo giusto.»',
  'Mostra tre gesti: accarezzare, soffiare, far scivolare il dito. Quale gesto va bene per il pelo, quale per una piuma, quale per le squame? Poi guardate i vostri capelli e la vostra pelle.',
  'Si guarda il corpo da vicino, non la faccia. Ci sono ali? Sembra morbido o sembra fatto di tante tegole piccole?');
// --- la salute
add('1:healthy-habits', 'G1-752',
  '«Lavarsi i denti ha un ordine, come una ricetta. Leggete le quattro frasi e numeratele. Poi ci sono una domanda e due frasi da finire.»',
  'Racconta come ti metti una scarpa: «Faccio il fiocco, infilo il piede, cerco la scarpa». Funziona così? I bambini ti correggono e tu scrivi 1, 2, 3 accanto alle tue parole.',
  'Il bambino fa i gesti con uno spazzolino invisibile e si ferma a ogni passo. Poi cerca la frase che dice quello che ha appena fatto.');
add('1:food-groups', 'G1-207',
  '«I cibi hanno delle famiglie, e a tavola servono tutte. Guardate che cosa c’è nel disegno e portatelo dalla sua famiglia.»',
  'Leggete i quattro nomi. Due li usate ogni giorno, due vanno spiegati: i cereali sono i chicchi e quello che si fa con la farina; i cibi con molte proteine aiutano il corpo a crescere. Per ogni famiglia la classe trova un cibo.',
  'Chiedi da dove viene: da un albero, da un orto, da una spiga, da un animale? Qui non si parla di che cosa piace o di che cosa mangia ciascuno.');
add('1:plant-parts', 'G1-376',
  '«Ogni numero ha una linea che arriva a una parte della pianta. Seguitela fino in fondo, trovate la parola nel riquadro e scrivetela accanto allo stesso numero.»',
  'Leggete le sei parole battendo le sillabe. Poi disegna alla lavagna un ombrello con due linee numerate, 1 al manico e 2 alla punta, e fai trovare le due parole: così si legge un disegno con i numeri.',
  'Il dito parte dal numero e non si stacca finché non arriva dentro al cerchietto. La parola usata si segna con un puntino, così ne restano meno.');

// ---------- storia
add('1:before-after-same-time', 'G1-092',
  '«Mentre io parlo, voi ascoltate: due cose nello stesso momento. Leggo io che cosa succede, voi unite le figure che vanno insieme. Poi dite se due azioni si possono fare tutte e due.»',
  'Metà classe tamburella con le dita, l’altra metà guarda fuori e conta quello che passa. Tutti insieme, finché dici basta. «Che cosa facevano loro mentre voi contavate?»',
  'Se si può provare, si prova. Se non si può, il bambino chiude gli occhi e si immagina mentre fa le due cose: qualcosa lo ferma?');
add('1:many-kinds-of-calendars', 'G1-085',
  '«Due giorni si sono nascosti dietro una lettera. Quali sono? Poi vi leggo due domande su ieri e su domani.»',
  'Scrivi alla lavagna il giorno di oggi. Un bambino scrive, o detta, quello di ieri e un altro quello di domani. Poi cancella tutto: stasera, a mezzanotte, che cosa succede a queste tre parole?',
  'Si dicono i giorni a partire da lunedì, toccando una casella per ogni nome. Dove la voce arriva e la casella è coperta, quello è il giorno nascosto.');
add('1:tools-that-measure-time', 'G1-091',
  '«C’è chi dura un attimo e chi dura mesi. Vi leggo i nomi, poi mettete in fila dal più breve al più lungo. Poi pensate con che cosa si può misurare.»',
  'Tutti a occhi chiusi: quando pensate che sia passato mezzo minuto, alzate la mano senza far rumore. Tu guardi l’orologio. È sembrato tanto o poco? Per saperlo serve uno strumento.',
  'Si prendono due figure soltanto e si chiede: «Mentre succede questa, quante volte ci starebbe l’altra?» Poi se ne aggiunge una terza.');
add('1:time-comes-back-time-goes-on', 'G1-090',
  '«Certe cose tornano sempre, altre succedono una volta e poi restano nei ricordi. Vi leggo i nomi: per ognuno cerchiate la ruota oppure la linea.»',
  'Con il dito nell’aria: un giro per le cose che tornano, una riga lunga per quelle che non tornano. Prova con «la merenda» e con «il giorno in cui hanno costruito la nostra scuola».',
  'Chiedi: «Ce ne sarà un altro uguale?» Il bambino risponde prima con il gesto e poi con la matita.');
add('1:cause-and-effect-in-time', 'G1-191',
  '«Ogni volta ci sono due figure: una è la causa, l’altra viene dopo. Cerchiate quella che è successa per prima. Alla fine disegnate voi come continua.»',
  'Lascia scivolare un quaderno dalla cattedra. «Il quaderno è per terra: che cosa è successo un attimo prima? E adesso che cosa succede?» Fai dire la risposta con «perché».',
  'Il bambino racconta le due figure in un ordine e poi nell’altro. Quale dei due racconti sta in piedi?');
add('1:school-play-long-ago', 'G1-658',
  '«Immaginate una scuola di tanto tempo fa. Questa cosa c’era già? Mettete la X. In fondo contate quelle di una volta.»',
  'Con un pennino invisibile si scrive il proprio nome sul banco: si intinge, si scrive piano, si intinge di nuovo, e attenti alle macchie! Poi si riprende la matita di oggi. Che cosa cambia?',
  'Chiedi: «Un bambino di cento anni fa saprebbe che cos’è?» Se la figura non si capisce, leggi tu il nome e spiega a che cosa serve.');
add('1:home-hundred-years-ago', 'G1-022',
  '«Qui c’è una casa di cento anni fa. Le cose erano diverse, i lavori da fare erano gli stessi. Unite quelle che servono alla stessa cosa. L’ultima domanda ve la leggo io.»',
  'Spegni la luce e chiedi che cosa, in quest’aula, smette di funzionare se manca la corrente. E che cosa si può fare lo stesso? Poi riaccendi e guardate il foglio.',
  'Il bambino fa il gesto del lavoro: lavare, stirare, far luce. Poi cerca dall’altra parte la cosa per cui farebbe lo stesso lavoro.');
add('1:inventions-changed-family-life', 'G1-847',
  '«Tre storie vere, tre persone che hanno avuto un’idea. Ascoltate che cosa ha inventato ciascuno, poi unite.»',
  'Leggi ad alta voce, due volte, le tre storie della pagina «Per l’insegnante». La prima volta si ascolta con le braccia sul banco. La seconda volta il dito si posa sul nome di chi è il protagonista.',
  'Rileggi soltanto la storia di quella persona e fermati prima dell’ultima parola. Il bambino la finisce, poi cerca la figura.');

// ---------- geografia
add('K:places-on-the-school-map', 'G1-084',
  '«Questa scuola è vista dall’alto, come se non avesse il tetto. Io leggo la strada, il vostro dito entra e cammina. Dove siete arrivati?»',
  'Tutti in piedi, rivolti alla lavagna: mano destra, mano sinistra. Poi aprite la porta e, dalla soglia, guardate insieme il corridoio. Contate le porte da una parte sola: quante sono prima di arrivare in fondo?',
  'Il foglio si gira finché l’ingresso è dalla parte del bambino. Si contano le porte di un lato solo, e il dito si ferma a ogni porta.');
add('1:where-in-the-classroom', 'G1-852',
  '«Vi leggo dove sono quattro cose di quest’aula. Ognuna ha una lettera: scrivetela nella casella giusta della pianta.»',
  'Seduti verso la lavagna: «Che cosa c’è a destra della cattedra? E in fondo all’aula? Chi è vicino alla finestra?» Poi guardate la pianta e cercate per prima la cattedra.',
  'Il foglio si mette come l’aula, con la cattedra verso la lavagna. Rileggi una frase sola e fai indicare prima il posto, poi la casella.');
add('1:my-way-to-school-map', 'G1-777',
  '«Una freccia dice da che parte si va. Mettetevi nei panni di chi cammina e segnate con una X. Le tre parole in alto ve le leggo io.»',
  'Chiama un bambino davanti, di spalle alla classe. Tu dici «destra» e lui gira, tu dici «dritto» e lui fa un passo. Poi comanda la classe. Perché è più facile quando si guarda dalla stessa parte?',
  'Il bambino si alza, si mette girato come la figura e cammina di un passo. Da quale mano è andato?');
add('1:road-signs', 'G1-759',
  '«I segnali parlano senza voce e valgono per tutti. Unite ogni segnale a quello che dice. Poi ce n’è uno che ha perso il colore.»',
  'Inventate insieme due gesti muti: uno per «fermi», uno per «silenzio». Provateli mentre tutti camminano sul posto. Funzionano anche senza una parola: così fa un segnale.',
  'Leggi una frase alla volta. Il bambino guarda che cosa è disegnato dentro il segnale e di che colore è il bordo, poi decide.');
add('1:be-seen-in-the-dark', 'G1-758',
  '«Quando è ancora buio, chi guida deve vederci da lontano. Quanto si vede questa cosa? Bene, così così o male: mettete la X.»',
  'Abbassate le tapparelle o chiudete le tende e stringete un po’ gli occhi. Quale maglietta dell’aula si vede ancora? Quale sparisce? Poi leggi che cosa vogliono dire le tre parole del foglio.',
  'Si rilegge la spiegazione in alto. Poi la domanda è una sola: «Se una luce ci arriva sopra, che cosa fa questa cosa?»');
add('1:map-key', 'G1-379',
  '«Una mappa parla con i simboli, e la legenda dice che cosa significano. Cercate un simbolo alla volta, contate e scrivete il numero.»',
  'Inventate tre simboli per la nostra aula: uno per i banchi, uno per la porta, uno per la finestra. Disegnali alla lavagna in un riquadro. Perché servono a chi non è mai stato qui?',
  'Un puntino su ogni simbolo già contato. Poi si controlla girando intorno alla mappa nell’altro senso: viene lo stesso numero?');
add('1:work-fits-land', 'G1-660',
  '«Certi lavori hanno bisogno di un posto preciso. Dove si fa questo? Mettete la X sotto il paesaggio. Alla fine dite quale vorreste provare.»',
  'Traccia alla lavagna quattro linee: una a onde, una con le punte alte, una con le gobbe dolci, una dritta. Di quali paesaggi si tratta? I bambini danno il nome, tu lo scrivi sotto.',
  'Si cerca nella frase una parola che fa vedere il posto: la barca, la neve, i filari. Che cosa c’è intorno a chi lavora?');
add('1:seasons-where-i-live', 'G1-089',
  '«È febbraio per tutti e due, ma abitano lontano. Leggete chi sono, poi decidete di chi parla ogni frase.»',
  'Chiedi: «Se adesso telefonassimo a una scuola dall’altra parte d’Italia, vedrebbero lo stesso cielo?» Ognuno dice perché sì o perché no. Poi un bambino legge ad alta voce le prime righe del foglio.',
  'Si torna alle righe in alto e si rilegge soltanto quello che si sa del bambino o della bambina. La frase va d’accordo con il suo paesaggio?');
add('1:explore-the-neighbourhood', 'G1-778',
  '«Una strada di Borgo Pino, un paese inventato. Prima si conta, poi si pensa: questa cosa c’era in natura o l’hanno fatta le persone?»',
  'Ognuno resta al suo posto e guarda fuori. Si contano tre cose: le automobili ferme, i lampioni, le antenne. I numeri vanno alla lavagna. C’è qualcosa, là fuori, che nessuno ha costruito?',
  'Si conta da sinistra a destra, coprendo con la mano il pezzo di strada già guardato.');
add('1:our-town-places', 'G1-959',
  '«Di che cosa ho bisogno, e dove vado? Leggete la frase e unitela al posto giusto.»',
  'Di’ con aria preoccupata: «Mi si è rotta una scarpa». Dove vado? E se voglio tagliarmi i capelli? Poi un bambino inventa un bisogno e la classe trova il posto.',
  'Chiedi chi lavora in quel posto e che cosa fa tutto il giorno. Poi rileggi la frase: quella persona può aiutare?');
add('1:city-suburb-town', 'G2-679',
  '«Dove lo trovate di solito? In città, in paese o in tutti e due? Attenti alla parola “di solito”: qualche volta succede anche altro.»',
  'Chiedi che cosa si vede uscendo da questa scuola e scrivi cinque cose alla lavagna. Ci sarebbero anche in un posto molto più grande? E in uno molto più piccolo? Nessuno dei due è migliore.',
  'Si pensa a quante persone ci vivono e a quanto spazio c’è. Una cosa che serve a tutti, dove la metteresti?');
add('1:flag-and-national-symbols', 'G1-028',
  '«Ogni Paese ha la sua bandiera, e tutte valgono uguale. Trovate quella d’Italia, poi scegliete i colori e metteteli al posto giusto nelle frasi.»',
  'Piega un foglio in tre parti uguali, in piedi, e aprilo: quante strisce? Molte bandiere sono fatte così. Il lato dell’asta è quello dove la stoffa è attaccata al bastone. I colori li cercate sul foglio.',
  'Se davanti alla scuola c’è una bandiera e si vede dal posto, la guardate da lì. Altrimenti il dito parte dall’asta e si sposta di una striscia alla volta.');
add('1:italy-first-map', 'G1-196',
  '«Sulla carta ci sono dei numeri, e ogni numero è una città. Leggete i nomi, guardate le figure e scrivete il numero nella casella.»',
  'Con il braccio disegnate nell’aria la forma dell’Italia, dalle montagne fino alla punta dello stivale. Che cosa c’è intorno, da tre parti? Se in aula c’è una carta grande, due bambini vengono a trovare Roma.',
  'Si copre la carta e si legge soltanto il nome della città accanto alla figura. Poi lo si cerca.');

// ---------- cittadinanza, feste
add('1:rights-and-duties-at-school', 'G1-081',
  '«Un diritto è di tutti, e perché sia di tutti ognuno fa una piccola parte. Vi leggo i diritti: voi cercate il gesto che li aiuta.»',
  'Alla fontanella sto bevendo e dietro di me c’è la fila. Ho diritto di bere, certo. Che cosa posso fare perché beva anche chi viene dopo? Due bambini lo fanno vedere.',
  'Chiedi: «Se nessuno facesse questo gesto, chi resterebbe senza che cosa?» La frase si legge due volte, con le stesse parole.');
add('1:rules-in-places', 'G1-653',
  '«La stessa scuola, tanti posti. In ognuno ci si comporta un po’ diversamente. Vi leggo le frasi: unitele al posto.»',
  'Di’ «Passami la palla!» prima sottovoce e poi a voce piena. Dove va bene la prima voce, dove la seconda? I bambini nominano i posti della vostra scuola, e qualcuno dirà anche perché.',
  'Il bambino immagina di aprire quella porta. Chi c’è dentro? Che cosa stanno facendo? Che cosa li disturberebbe?');
add('1:good-citizen', 'G1-654',
  '«Un cartellone degli incarichi si legge in due direzioni: i giorni in alto, i lavori di lato. Vi leggo la domanda e voi cercate la casella.»',
  'Fai alla lavagna una tabella piccola: due giorni in alto, due lavori a sinistra, quattro nomi inventati. «Chi chiude la porta martedì?» Un dito scende, un dito va di lato. Dove si incontrano?',
  'Due dita: una sul giorno, una sul disegno dell’incarico. Si muovono insieme finché si toccano. Il nome si può confrontare lettera per lettera.');
add('1:leaders-jobs', 'G1-655',
  '«A scuola e in paese c’è chi decide, e ognuno decide cose diverse. Leggete la frase e segnate a chi tocca.»',
  'Chiedi chi sceglie il colore per il vostro disegno, e chi sceglie dove va il semaforo. Non è la stessa persona! Scrivi alla lavagna «classe», «scuola», «paese»: tre cerchi, uno dentro l’altro.',
  'Chiedi fin dove arriva questa decisione: riguarda noi, riguarda tutte le classi o riguarda tutto il paese?');
add('1:caring-for-places', 'G1-661',
  '«Un posto di tutti si usa e si cura. Leggete che cosa fa il bambino e segnate quale delle due. Poi finite le frasi.»',
  'Prendi un libro dell’aula e leggine una riga. Poi raddrizza un angolo piegato e rimettilo al suo posto. Sono due cose diverse: che cosa mi è servito, che cosa è servito al libro?',
  'Si pensa al posto com’era prima e com’è dopo. È rimasto uguale, o sta un po’ meglio grazie a qualcuno?');
add('1:carnival-masks', 'G1-192',
  '«Le maschere del teatro si presentano da sole. Ascoltate che cosa dicono del loro vestito e cercate chi sta parlando. Poi disegnate quella che vi piace.»',
  'Parla come se fossi una cosa: «Ho quattro gambe e nessuno mi ha mai vista correre». Chi sono? Un bambino fa parlare la lavagna, un altro la porta. Poi leggi la prima frase con una voce da teatro.',
  'Si coprono le frasi e il bambino racconta che cosa vede: la testa, il vestito, che cosa c’è in mano. Dopo rileggi le frasi una per una. Chi non ama travestirsi lo dice, e va bene.');

// ---------- types of the 5 anni whose text speaks to the sezione: here for the class, for the packs of this lane only
/** the packs of this lane in which a type stands, read from the lessons as they are built (build-it-weeks.js runs before the texts are laid on) */
const DEFS = [path.join(__dirname, '../../..'), process.cwd()].map((r) => r + '/frontend/content/sub-plans/defs/it.json').find((f) => fs.existsSync(f));
const LANE = DEFS ? JSON.parse(fs.readFileSync(DEFS, 'utf8')).packs.filter((x) => /^its(ci|to)1-/.test(x.id)) : [];
const mine = (type, say, first, stuck) => { for (const x of LANE) for (const b of x.blocks) if (b.type === type) { const P = (points[b.point] = points[b.point] || {}); (P.byPack = P.byPack || {})[x.id] = { say, first, stuck }; } };
const K = (n) => 'K-' + n; // the names stay out of quotes: it-worldk-weeks.js reads them
mine(K('003'),
  '«Questo burattino ha perso braccia e gambe. Ritagliatele, provatele al loro posto, e solo alla fine prendete la colla.»',
  'In piedi accanto al banco: dove comincia il braccio? E la gamba? Ognuno li muove piano, per trovare il punto in cui sono attaccati. Le forbici con la punta tonda si distribuiscono dopo.',
  'Il bambino muove il proprio braccio e guarda da dove parte. Poi appoggia il pezzo sul foglio senza incollarlo. Ritagliare intorno al pezzo, anche storto, basta.');
mine(K('099'),
  '«La linea dritta vuol dire liscio, la linea a zigzag vuol dire ruvido. Vi leggo le domande, voi colorate un cerchio per riga.»',
  'Passate la mano sul banco, sulla suola della scarpa, sul muro. Piano, avanti e indietro. Che cosa sentono le dita? Poi il dito ripassa i due segni in alto sul foglio.',
  'Si cerca in aula qualcosa che al tatto somigli alla figura e si tocca a occhi chiusi. Rileggi la domanda solo dopo.');
mine(K('214'),
  '«C’era già in natura, oppure l’ha fatta qualcuno? Guardate una figura alla volta e tirate la linea.»',
  'Leggi le due parole scritte sui gruppi. Poi guardate fuori: il cielo chi l’ha fatto? E il marciapiede? Alzate un dito per la prima parola, due dita per la seconda.',
  'La domanda che aiuta: «Esiste un posto dove la fabbricano, oppure cresce, cade, scorre, sta lì da sempre?»');
mine(K('054'),
  '«Se mi metto questa cosa davanti agli occhi, vedo ancora che cosa c’è dietro? Ve la nomino io, voi colorate il cerchio sotto l’occhio giusto.»',
  'Nascondi una mano dietro un quaderno e alza alcune dita. «Quante sono?» Nessuno può dirlo. L’occhio aperto del foglio vuol dire «si vede», l’occhio chiuso «non si vede».',
  'Se nell’aula c’è una cosa simile, il bambino ci guarda attraverso. Se non c’è, pensa di metterla davanti al libro: le figure si vedrebbero ancora?');
mine(K('973'),
  '«Sotto un sasso o su una foglia vive gente minuscola. Con che cosa si muove? Guardate bene sotto il corpo.»',
  'Quante gambe hanno due bambini insieme? E tre? Tre si mettono in fila e camminano senza staccarsi: che fatica andare d’accordo! Certi animaletti lo fanno tutto il giorno.',
  'Un puntino su ogni zampa già contata, così nessuna si conta due volte. Se zampe non ce ne sono, è una risposta anche quella.');
mine(K('703'),
  '«La stessa cosa può scaldarsi oppure restare fresca. Cercate nella figura dov’è il sole, poi colorate il cerchio.»',
  'Chiedi: in estate, a ricreazione, dove vi fermate a riposare? Com’è lì il muro, se lo toccate? E il muro dall’altra parte del cortile? Poi leggi la prima riga.',
  'Il dito scende dal sole verso la cosa. Arriva fin lì, o incontra qualcosa che lo ferma?');
mine(K('305'),
  '«Sofia cambia casa e prepara gli scatoloni. Ascoltate la sua storia. Poi decidiamo che cosa può partire con lei.»',
  'Leggi la storia della pagina per l’insegnante, piano, una volta sola. Poi guardate l’aula: se cambiassimo aula domani, che cosa porteremmo via e che cosa resterebbe qui? Nessuno deve raccontare di casa sua.',
  'Chiedi: «Si può prendere in braccio e portare fuori dalla porta?» Il bambino fa il gesto, poi cerchia.');
mine(K('183'),
  '«C’è un tesoro nascosto, e per trovarlo abbiamo soltanto le parole. Io leggo la strada, una tappa alla volta, e la vostra matita la disegna.»',
  'Nascondi un gessetto mentre la classe tiene gli occhi chiusi. Poi di’ dov’è con due tappe: «Vai fino alla lavagna, poi cerca sotto la cattedra». Chi lo trova lo nasconde di nuovo. Dopo leggi la strada del foglio.',
  'Ripeti una tappa sola e aspetta che il dito ci arrivi. La linea può essere storta: conta che passi da tutti i posti.');
mine(K('377'),
  '«Le stesse cose, guardate dall’alto, sembrano altre. Siete uccelli: che cosa vedete là sotto?»',
  'Metti per terra una borraccia o un portamatite. I bambini guardano da seduti e poi in piedi, con la testa proprio sopra. Che cosa è sparito? Che cosa si vede adesso? Si continua sul foglio.',
  'Chiedi com’è il bordo della cosa, guardata da sopra: tondo, lungo, quadrato? Poi cercate quella forma.');
mine(K('976'),
  '«Una cosa rotta non è per forza da buttare. Guardate che cosa le è successo: che cosa ci vuole?»',
  'Fai cadere una pila di gomme e astucci: si è rotta per sempre? Chiedi come si rimette insieme e fatelo. Poi leggi la prima riga e guardate che cosa si è rotto.',
  'Chiedi che cosa manca alla cosa della figura, oppure che cosa si è aperto. Poi il bambino fa il gesto di chi la aggiusta: che cosa tiene in mano?');
mine(K('089'),
  '«Ascoltate bene le parole che dicono dove: il foglio è tutto qui.»',
  'Due bambini in piedi e tu li sposti con le parole: uno accanto all’altro, uno più in là, uno tra due. Gli altri controllano. Poi leggi la prima domanda e guardate la figura per intero.',
  'Rifate la figura con tre astucci sul banco e rileggi la domanda guardando gli astucci.');
mine(K('786'),
  '«Prima di aiutare si guarda di che cosa ha bisogno l’altro. Ascoltate che cosa è successo.»',
  'Cerca di spostare senza aiuto un tavolo. «Chi mi dà una mano?» Chiedi anche: «Come la vuoi, la mano?» Poi leggi la prima riga e guardate la figura.',
  'Il bambino dice prima qual è il guaio. Poi: «Che cosa vorresti tu, al suo posto?»');
mine(K('885'),
  '«Immaginiamo di riempire tutto fino all’orlo. Leggo io le domande, una per riga: ascoltate fino alla fine, e solo dopo cercate con gli occhi.»',
  'Mostra un tappo e una borraccia. Quanti tappi per riempirla? Dite un numero grande, senza contare.',
  'Chiedi: «Se verso questo in quello, trabocca o c’è ancora posto?» Il bambino lo fa vedere con le mani.');
mine(K('994'),
  '«I pompieri stanno per partire. Che cosa devono avere con sé? E che cosa possono lasciare in caserma?»',
  'Suona la sirena con la voce: «Nii-noo!» Tutti in piedi, pronti sul posto, e poi fermi al tuo segnale. «Che cosa c’è da fare, quando arriviamo?» Raccogli due idee. Poi dite i nomi delle figure e leggi la domanda.',
  'Per ogni figura: «Con questa che cosa farebbero?» Se il bambino non trova nessun uso, la figura resta in caserma.');
mine(K('301'),
  '«Ci sono guai che capitano e guai che qualcuno ha voluto. Io leggo che cosa è successo, voi cerchiate la faccia.»',
  'Urta la sedia mentre cammini guardando fuori, e poi spingila guardandola. Che cosa c’è di diverso? E dopo, in tutti e due i casi, che cosa si può fare? Spiega le due facce in alto.',
  'Chiedi: «Dove guardava? Che cosa voleva?» Si parla soltanto dei bambini del foglio.');
mine(K('991'),
  '«Se ci si veste nell’ordine sbagliato si ride, ma non si esce. Che cosa si mette per primo?»',
  'Vestiti per finta nell’ordine sbagliato e fatti correggere. Poi i bambini mimano come si vestono, un capo alla volta, e dicono che cosa stanno facendo. Leggi la consegna.',
  'Chiedi: «Questo può stare sotto quest’altro?» Le figure ritagliate si mettono in fila sul tavolo, e la colla arriva soltanto alla fine.');
mine(K('748'),
  '«Ogni lavoro vuole la cosa giusta. Guardate che cosa bisogna fare e scegliete.»',
  'Prova a fare un lavoro con la cosa sbagliata: disegnare con una gomma, spazzare con un libro. Lascia che i bambini ti fermino. Che cosa ti serviva? Poi dite i nomi delle figure e leggi la prima riga.',
  'Il bambino fa il gesto con le mani vuote. Guardate le dita: che cosa tengono?');
add('K:make-shade', 'K-704',
  '«Il sole scalda e il ghiaccio si scioglie. Quale riparo lo tiene intero più a lungo? Oggi colorate che cosa pensate voi.»',
  'Chiedi che cosa si fa a mezzogiorno, in estate, quando la panchina scotta. Poi leggi i nomi dei ripari del foglio, uno alla volta, e ogni bambino dice la sua idea a chi gli siede vicino. Non si dice ancora chi ha ragione.',
  'Il bambino pensa di stare lui sotto quel riparo, al sole. Starebbe fresco? L’idea si può anche cambiare: la prova si fa fuori, con il ghiaccio vero, quando c’è il sole.');

module.exports = { loc: 'it', points };

'use strict';
/**
 * Italian substitute lessons (lezioni di supplenza), matematica, classe terza: the texts by worksheet type (it-units-math-3, 2027-01-01) for the lessons of the 34 weeks and of the three lessons for any day. Every text is
 * true of ALL pages of its type (easier, basic, harder): no answer and no picture of one page. The children read by themselves; the substitute reads one direction aloud. She or he is spoken to as «tu»; « … » is what is
 * said to the class. The types the classes before have as well stand in it-math1-weeks.js, it-math1any-weeks.js, it-math2-weeks.js, it-lit1-weeks.js and it-lit2-weeks.js.
 */
const T = {}, add = (point, type, say, first, stuck) => { ((T[point] = T[point] || { byType: {} }).byType)[type] = { say, first, stuck }; };

// --- per cominciare: logica, regole, macchine
add('3:latin-square-sudoku', 'G3-471',
  '«Ogni figura del sudoku ha una lettera, da A a F. Potete disegnare la figura oppure scrivere solo la lettera: è più veloce e vale lo stesso. In ogni riga, in ogni colonna e in ogni riquadro ci stanno tutte e sei.»',
  'Scrivi alla lavagna A, C, D, E, F in una fila di sei caselle. Quale lettera manca? Poi chiedi: «E se mancano due lettere, che cosa guardo per decidere?» Qualcuno arriverà alla colonna, qualcun altro al riquadro.',
  'Si cerca la riga o il riquadro con più figure già al loro posto. Si dicono piano le sei lettere e si tocca ogni figura: quella che non si trova è la prima da scrivere.');
add('3:latin-square-sudoku', 'G3-348',
  '«Il riquadro grande è diviso in riquadri più piccoli. In ogni fila, in ogni colonna e in ogni riquadro ogni immagine compare una volta sola. Cominciate dove le caselle vuote sono poche.»',
  'Disegna sei caselle in fila e mettici cerchio, stella, cuore, luna e quadrato. La sesta è un triangolo che nessuno vede ancora: come si capisce che manca proprio lui? La classe lo spiega, poi ogni bambino cerca sul foglio la fila più facile.',
  'Con un foglietto si coprono le file che non servono. Ne resta una: quali immagini ci sono già? Un’immagine alla volta, con il dito che controlla anche la colonna.');
add('3:arithmetic-patterns', 'G3-326',
  '«In ogni fila i numeri seguono una regola, ma qualcuno è sparito. Trovate la regola tra due numeri vicini, controllatela anche più avanti e solo dopo scrivete.»',
  'Scrivi 15, 20, 25, ▢, 35. Di quanto si sale ogni volta? Adesso scrivi 40, ▢, ▢, 55: qui due vicini non ci sono, e la classe deve provare. Raccogli due idee e verificatele insieme.',
  'Servono due numeri scritti uno accanto all’altro. La differenza tra i due si scrive sopra, con una freccia: è il passo per tutta la fila.');
add('3:arithmetic-patterns', 'G3-327',
  '«Queste file scendono, sempre dello stesso passo. Cercate prima di quanto, poi riempite i posti vuoti. Alla fine rileggete la fila al contrario: deve salire con lo stesso passo.»',
  'Scrivi 52, 48, 44, ▢. Chiedi quanto si perde a ogni passo e come si può saperlo anche se nella fila manca il secondo numero. Poi la classe inventa una fila che scende e ne nasconde un pezzo.',
  'Se manca il numero dopo, si toglie il passo. Se manca il numero prima, si torna indietro e il passo si aggiunge.');
add('3:input-output', 'G3-328',
  '«Ogni macchina fa sempre la stessa cosa a tutti i numeri che entrano. A volte manca quello che esce, a volte quello che entra: guardate da che parte sta il posto vuoto.»',
  'Tu sei una macchina che aggiunge 6. Un bambino dice un numero e tu rispondi. Poi fai uscire 20: quale numero era entrato? La classe racconta come è tornata indietro.',
  'Se il posto vuoto è prima della freccia, si fa l’operazione contraria. Poi si controlla facendo passare il numero nella macchina.');
add('3:parity-of-sums', 'G3-386',
  '«Oggi nessuno calcola la somma. Vi basta la cifra sottolineata di ogni numero: dice se il numero è pari o dispari. La tabella in alto dice che cosa succede quando li mettete insieme.»',
  'Chiedi a cinque bambini di mettersi a coppie, restando al posto e indicandosi: uno resta senza compagno. E con altri tre bambini, chi resta solo trova qualcuno? Così si vede che cosa succede con due gruppi dispari.',
  'Sopra ogni numero si scrive una p o una d, guardando solo l’ultima cifra. Poi si cerca la stessa coppia di lettere nella tabella.');
add('3:magic-squares', 'G3-472',
  '«La griglia è divisa in gabbie. Il numerino nell’angolo dice quanto fanno insieme i numeri della gabbia. Si usano solo 1, 2, 3 e 4, e nessuno si ripete nella stessa riga o nella stessa colonna.»',
  'Disegna una gabbia di due caselle nella stessa riga, con il numerino 5. Quali numeri possono starci? Ci sono due modi: scrivili tutti e due. Che cosa aiuta a scegliere? I numeri che ci sono già nella colonna.',
  'Le gabbie di una casella sola dicono già il loro numero. Poi vengono quelle con una somma piccolissima o grandissima: lì c’è quasi sempre una possibilità sola.');
add('3:logic-grids', 'G3-379',
  '«Ogni bambino della scheda ha due cose, una per gruppo. Gli indizi le collegano. Mettete una spunta dove è sì e una croce dove è no: ogni sì porta con sé qualche no.»',
  'Inventa tre nomi, tre animali e tre colori. Di’: «Chi ha il gatto ha anche il rosso. Il gatto è di Bea.» Che cosa si sa adesso di Bea? E degli altri due? Un bambino riempie una piccola griglia alla lavagna.',
  'Prima gli indizi che dicono un sì. Dopo ogni spunta si riempiono di croci la riga e la colonna. Poi si rilegge l’indizio che unisce le due cose.');
add('3:two-attribute-sort', 'G3-353',
  '«Ogni immagine ha un numero. Scrivete il numero nel posto giusto: nel cerchio di sinistra, in quello di destra, al centro se vanno bene tutte e due le cose, fuori se non va bene nessuna delle due.»',
  'Disegna due cerchi che in mezzo si sovrappongono: a sinistra «scrive», a destra «è rosso». Dove va una matita rossa? E una penna blu? E una gomma bianca? Ogni volta la classe fa due domande, una per cerchio.',
  'Due domande per ogni immagine: «È la cosa scritta a sinistra?» e «È grande?» Sì e sì vuol dire centro, no e no vuol dire fuori.');

// --- calcolo in colonna e a mente
add('2:two-step-word-problems', 'G2-511',
  '«Ogni problema ha due passi. Leggete fino in fondo prima di scrivere. Il risultato del primo calcolo serve per il secondo: non perdetelo per strada.»',
  'Racconta: «Nel cortile ci sono 40 foglie. Il vento ne porta via 15 e poi ne arrivano altre 20.» Due bambini mimano il vento. Quante cose succedono? In quale ordine? La classe dice i due calcoli.',
  'Una sbarretta nel testo divide la prima cosa che succede dalla seconda. Si lavora solo sulla prima, e poi si volta pagina nella storia.');
add('3:column-regrouping', 'G3-361',
  '«Sono addizioni con numeri di tre cifre. Si parte dalle unità, a destra. Quando una colonna arriva a dieci o lo supera, il riporto va sopra la colonna accanto.»',
  'Alla lavagna vanno in colonna 158 e 224. Un bambino fa le unità e dice dove mette il riporto, un altro fa le decine, un terzo le centinaia. Alla fine chiedi: il totale è vicino a quello che vi aspettavate?',
  'Le colonne che non servono si coprono con una striscia di carta. Il riporto si scrive subito, piccolo, prima di passare alla colonna dopo.');
add('3:two-step-word-problems', 'G3-485',
  '«I numeri sono grandi, ma le storie sono semplici: prima succede una cosa, poi un’altra. Fate il primo calcolo in colonna, scrivete il risultato e usatelo per il secondo.»',
  'Disegna un magazzino con 300 scatole. Arriva un camion e ne scarica 150, poi un altro ne porta via 80. La classe decide se ogni volta il numero cresce o cala, prima ancora di calcolare.',
  'Accanto a ogni frase si disegna una freccia: in su se le cose aumentano, in giù se diminuiscono. La freccia dice quale operazione fare.');
add('3:written-multiplication', 'G3-989',
  '«Si moltiplica una cifra alla volta, cominciando dalle unità. Il riporto si scrive e si aggiunge dopo avere moltiplicato, non prima. Poi si passa a quello che c’è sotto.»',
  'Scrivi in colonna 93 × 4. Un bambino fa 4 × 3 e dice che cosa scrive e che cosa riporta. Il secondo passo lo fa la classe a voce alta. Che cosa succede se qualcuno dimentica il riporto? Provate e confrontate.',
  'La tabellina che serve si scrive a lato, tutta. Dopo ogni moltiplicazione si chiede: «C’era un riporto che aspetta?»');
add('3:written-division', 'G3-254',
  '«Nella divisione si comincia da sinistra, dalla cifra che vale di più. Dividere, moltiplicare, sottrarre, abbassare la cifra dopo: i quattro passi tornano sempre nello stesso ordine.»',
  'Alla lavagna si calcola insieme 74 : 3. Quattro bambini, quattro compiti: uno divide, uno moltiplica, uno sottrae, uno abbassa la cifra. Alla fine il resto è più piccolo del divisore? Se no, c’è da tornare indietro.',
  'La tabellina del divisore scritta in alto aiuta molto. Un puntino sotto la cifra già usata dice da dove si riparte.');
add('3:divide-in-steps', 'G3-637',
  '«Un numero grande si divide meglio a pezzi. Il primo pezzo è una decina intera o più decine, facili da dividere. Poi si divide quello che resta e si sommano i due risultati.»',
  'Hai 65 figurine per 5 bambini inventati. Comincia dando 10 figurine a ognuno: quante ne hai usate? Quante restano da dividere? La classe finisce il lavoro e dice i due pezzi.',
  'Come primo pezzo va bene il divisore per dieci. Quello che avanza è il secondo pezzo, e di solito sta nella tabellina.');
add('3:add-subtract-prices', 'G3-181',
  '«Con i prezzi si calcola in colonna come sempre, ma la virgola sta sotto la virgola. Poi controllate: due cifre dopo la virgola, perché i centesimi sono due.»',
  'Scrivi 12,20 e 3,50 uno sotto l’altro, ma storti. Che cosa non va? Un bambino li riscrive bene. Solo adesso si può sottrarre. Dove va la virgola nel risultato?',
  'Prima si mettono le virgole, una sotto l’altra, poi le cifre intorno. Il calcolo comincia dai centesimi, tutto a destra.');

// --- moltiplicazione, divisione, problemi
add('3:muldiv-word-problems', 'G3-371',
  '«Ogni problema parla di gruppi tutti uguali. Cercate due numeri: quanti sono i gruppi e quante cose ci sono in un gruppo. Il disegno vi aiuta a controllare.»',
  'Di’: «Sul davanzale ci sono 5 vasi e in ogni vaso 4 tulipani.» Un bambino disegna i vasi, un altro i fiori nel primo. Serve disegnarli tutti? La classe dice la moltiplicazione e il totale.',
  'Si disegna un cerchio per ogni gruppo e si scrive dentro il numero, senza disegnare tutte le cose. Poi si legge: tante volte quel numero.');
add('3:muldiv-word-problems', 'G3-372',
  '«Qui si distribuisce in parti uguali. I riquadri vuoti sono i posti in cui mettere le cose: una per ciascuno, poi un altro giro, finché sono finite.»',
  'Prendi 15 pezzetti di carta e tre fogli. Li distribuisci uno alla volta e a metà lavoro ti fermi: la classe può già dire quanti saranno su ogni foglio? Come fa a saperlo?',
  'Si fa un puntino in ogni riquadro, sempre nello stesso ordine, e si conta ad alta voce fino al totale. Poi si contano i puntini di un riquadro solo.');
add('3:muldiv-word-problems', 'G3-376',
  '«I tre problemi sembrano simili, ma non chiedono la stessa cosa. Prima di calcolare dite piano: so quanto c’è in tutto, oppure è proprio quello che devo trovare?»',
  'Racconta due storie: «Ho 5 buste con 6 cartoline in ognuna» e «Ho 45 cartoline da mettere in 5 buste, lo stesso numero in ogni busta». In quale si moltiplica? In quale si divide? Chi sa dire da che cosa l’ha capito?',
  'Il totale si sottolinea, se c’è. Se nel testo il totale c’è già, si divide. Se bisogna trovarlo, si moltiplica.');
add('3:two-step-word-problems', 'G3-486',
  '«Ogni problema ha due calcoli, e uno dei due è una moltiplicazione o una divisione. Il primo risultato entra nel secondo calcolo. Alla fine rileggete la domanda: avete risposto proprio a quella?»',
  'Di’: «In palestra ci sono 3 ceste con 9 palline ciascuna. 7 palline sono sgonfie.» La classe inventa la domanda e dice i due calcoli nell’ordine giusto. Si può cominciare dal secondo?',
  'Si copre la seconda parte del testo con la mano e si risolve solo l’inizio. Poi si scopre il resto e si va avanti dal numero trovato.');
add('3:commutative', 'G3-314',
  '«In ogni esercizio ci sono due schieramenti con le stesse figure, uno girato. Scrivete le due moltiplicazioni e confrontate i risultati.»',
  'Disegna tre file da 8 puntini. Poi gira il foglio, o la testa: adesso quante file si vedono e quanti puntini ci sono in ognuna? È cambiato il totale? La classe dice le due moltiplicazioni.',
  'Prima si contano le file, poi le figure in una fila. Trovato un risultato, si prova a dire l’altro senza contare di nuovo.');
add('3:mult-div-relationship', 'G3-312',
  '«Nella moltiplicazione manca un numero. Il totale c’è, e anche uno dei due fattori. Lo schieramento vi fa vedere quello che manca.»',
  'Scrivi ▢ × 8 = 72 e chiedi: «Quante volte l’8 per arrivare a 72?» Qualcuno prova con la tabellina, qualcuno con una divisione. Mettete le due strade una accanto all’altra.',
  'Si dice la tabellina del numero che si conosce, un dito per volta, e ci si ferma al totale. Le dita alzate sono il fattore mancante.');
add('3:division-remainder', 'G3-381',
  '«In queste divisioni avanza sempre qualcosa. Scrivete il risultato e poi, dopo la r, il resto. Il resto è sempre più piccolo del numero per cui dividete.»',
  'Scrivi 23 : 6. Qual è il numero della tabellina del 6 che arriva più vicino a 23 senza superarlo? Che cosa resta? Poi qualcuno propone un resto troppo grande e la classe spiega perché non va bene.',
  'La tabellina del divisore, scritta in fila, è la strada più sicura: ci si ferma appena prima del numero da dividere. Quello che manca per arrivarci è il resto.');

// --- numeri
add('3:rounding', 'G3-388',
  '«Un numero sta sempre tra due centinaia intere. Guardate la cifra delle decine: fino al 4 si torna indietro, dal 5 in poi si va avanti.»',
  'Disegna una linea con 300 da una parte e 400 dall’altra. Dove sta 362? È più vicino a 300 o a 400? E 318? Dopo due numeri la classe dice la regola con parole sue.',
  'Prima si scrivono ai lati le due centinaia vicine. Poi si cerca a quale delle due il numero è più vicino.');
add('3:rounding', 'G3-391',
  '«Ogni numero si arrotonda due volte, sempre partendo da quello scritto a sinistra: prima alla decina, poi al centinaio. Non arrotondate il numero già arrotondato.»',
  'Scrivi 248. Alla decina diventa 250. E al centinaio? Qualcuno dirà 300, perché parte da 250. Che cosa è successo? Tornate al numero di partenza e decidete di nuovo.',
  'Per la decina si guarda l’ultima cifra, per il centinaio quella in mezzo. Un cerchietto intorno alla cifra che decide evita di confonderle.');
add('3:estimate-by-rounding', 'G3-389',
  '«Non serve il risultato esatto. Arrotondate alla decina tutti e due i numeri, scriveteli nelle caselle e sommate quelli: con le decine intere si fa a mente.»',
  'Chiedi: «Ci bastano 100 sedie per 37 bambini di una classe e 54 di un’altra?» Chi risponde senza fare il calcolo esatto? Arrotondate insieme i due numeri e sommateli.',
  'Un numero alla volta. Dove finisce, con una cifra piccola o con una grande? Una freccia a sinistra o a destra dice verso quale decina si va.');
add('3:compare-order-to-10000', 'G3-172',
  '«Nei numeri con le migliaia si confronta da sinistra: prima la cifra delle migliaia, poi quella delle centinaia. Ci si ferma alla prima che è diversa.»',
  'Scrivi 5.780 e 5.708. Chi è più grande? Quale cifra ha deciso? Poi chiedi un numero che sta tra i due. Ce n’è uno solo?',
  'I numeri si scrivono uno sotto l’altro, punto sotto punto. Le cifre uguali si coprono con un dito, partendo da sinistra.');
add('2:calendar', 'G2-296',
  '«Ognuno ha un mese davanti a sé e quattro domande. Ogni colonna è un giorno della settimana: leggete prima la colonna, poi la riga.»',
  'Di che mese siamo e che giorno è oggi? Scrivilo alla lavagna insieme al nome del giorno. Che numero avrà lo stesso giorno tra una settimana? Chi ha un altro modo per trovarlo?',
  'Un dito sul numero, un dito che sale fino al nome del giorno. Per contare quante volte c’è un giorno, si scende lungo la sua colonna.');
add('2:calendar', 'G2-298',
  '«Oggi il calendario si legge per colonne. Cercate il giorno della settimana in alto e scendete. L’ultima riga del mese può fermarsi a metà: guardate bene dove finisce.»',
  'Di’ insieme alla classe i giorni della settimana partendo da giovedì. Poi chiedi: se il primo del mese è un martedì, che giorno è il due? E l’otto? Come si fa senza contare tutto?',
  'La prima e l’ultima casella del mese si segnano con un puntino. Da lì si sale con il dito fino al nome del giorno.');

// --- figure, perimetro, area
add('3:classify-quadrilaterals', 'G3-340',
  '«Una sola domanda per ogni figura: è un rettangolo? Guardate gli angoli. Se sono tutti e quattro retti, la risposta è sì, anche quando i lati sono tutti uguali.»',
  'Disegna tre figure con quattro lati: una con gli angoli retti, una storta, una a forma di aquilone. Con l’angolo di un foglio la classe le controlla. Quale entra nella scatola dei rettangoli?',
  'L’angolo di un foglietto si appoggia su ogni angolo della figura. Se anche uno solo non combacia, la linea va all’altra scatola.');
add('3:right-angles', 'G3-341',
  '«Cercate gli angoli retti, quelli uguali all’angolo di un foglio. In una figura possono essercene tanti, pochi o nessuno. Cerchiate solo quelli.»',
  'Apri piano la copertina di un libro e fermati tre volte. Quando forma un angolo retto? La classe dice «stop». Poi controllate con l’angolo di un foglio: avevate visto bene?',
  'Il foglietto si gira insieme alla figura: un angolo retto resta retto anche se è inclinato. Si controlla un vertice alla volta, in ordine.');
add('3:perimeter', 'G3-337',
  '«Il perimetro è la strada tutto intorno alla figura. Partite da un angolo, fate il giro e fermatevi quando siete di nuovo lì. Quello che sta dentro non conta.»',
  'Con un dito percorri il bordo della cattedra o di un quaderno, lato per lato. Quanti lati sono? Qual era il punto di partenza, e come si capisce che il giro è finito?',
  'Un segno sul punto di partenza. Poi un lato alla volta: la lunghezza si scrive accanto al lato, e alla fine si somma tutto.');
add('3:area-model', 'G3-488',
  '«L’area dice quanto spazio c’è dentro. Si moltiplicano le lunghezze dei due lati. Guardate bene se il rettangolo è in centimetri o in metri. Chi trova un punto interrogativo parte dall’area.»',
  'Disegna un rettangolo di 7 quadretti per 3. Qualcuno li conta uno per uno, qualcuno usa le file. Chi arriva prima, e perché il risultato è lo stesso?',
  'I quadretti si possono immaginare: una fila lungo il primo lato, e tante file quante ne dice il secondo lato.');

// --- misure, tempo
add('3:convert-and-order-quantities', 'G3-176',
  '«Metri, decimetri, centimetri, millimetri: la stessa lunghezza si può dire in più modi. Prima di confrontare due misure, scrivetele con la stessa unità.»',
  'Indica la lavagna e chiedi: «Facciamo finta che sia larga due metri e mezzo. Quanti centimetri sono?» Poi: «E 7 decimetri?» Un bambino scrive alla lavagna le quattro unità in ordine, dalla più grande alla più piccola.',
  'Ogni passo verso un’unità più piccola è una moltiplicazione per dieci. Un passo verso una più grande è una divisione per dieci.');
add('3:kilometres-and-metres', 'G3-639',
  '«Un chilometro sono mille metri. Quando le distanze sono scritte in due modi diversi, portatele prima tutte in metri, poi confrontate e calcolate.»',
  'Chiedi: «3 km e mezzo: quanti metri sono?» Poi scrivi 3 km 50 m. È la stessa distanza? Dove si nasconde lo zero? La classe spiega la differenza.',
  'Il numero in metri si divide con una sbarretta: le migliaia sono i chilometri, le ultime tre cifre sono i metri.');
add('3:time-to-minute', 'G3-354',
  '«Su ogni orologio la lancetta corta dice l’ora e quella lunga i minuti. Contate i minuti di cinque in cinque, e poi a uno a uno. Le ore scritte sotto si somigliano: guardatele tutte prima di scegliere.»',
  'Disegna un orologio con le 9:20 e poi sposta la lancetta lunga di tre tacche. Che ora è adesso? E la lancetta corta è rimasta ferma proprio sul nove?',
  'Prima la lancetta corta: quale numero ha già passato? Poi la lunga: da dodici in giù si contano cinque minuti per ogni numero, e uno per ogni tacca.');
add('3:time-12-24', 'G3-355',
  '«La stessa ora si può dire in due modi. Di mattina i numeri sono uguali. Dopo mezzogiorno, nel formato a 24 ore, si aggiunge dodici. Cerchiate l’ora che dice la stessa cosa.»',
  'Chiedi: «Alle 17:15 siamo di mattina o di pomeriggio?» Poi: «Come lo direste a voce?» Un bambino sceglie un’ora del pomeriggio e la classe la dice nell’altro modo.',
  'Se il primo numero è più grande di dodici, si toglie dodici. Poi si guarda se c’è scritto di mattina, del pomeriggio o di sera.');

// --- frazioni
add('3:fraction-unit-build', 'G3-315',
  '«Ogni figura è divisa in parti uguali. Contate prima tutte le parti e scrivete il numero sotto la linea. Poi contate quelle colorate e scrivetele sopra.»',
  'Piega un foglio in otto parti uguali, aprilo e fai una crocetta su tre. Quante sono tutte le parti? Quante hanno la crocetta? Un bambino scrive la frazione, un altro dice quella delle parti rimaste vuote.',
  'Con la matita si fa un puntino su ogni parte, anche su quelle colorate: è il numero che va sotto. Le parti bianche da sole non bastano.');
add('3:fraction-of-set', 'G3-320',
  '«Davanti a voi ci sono dei gruppi di immagini. La frazione dice in quante parti uguali dividerli e quante parti prenderne. Cerchiate quelle e scrivete quante immagini sono.»',
  'Disegna 15 puntini e chiedi un quinto. Quanti gruppi bisogna fare? Quanti puntini ci sono in un gruppo? E se invece voglio un terzo, il gruppo è più grande o più piccolo?',
  'Il numero sotto la linea dice quanti gruppi fare. Si distribuiscono le immagini con tante linee leggere, e poi si cerchia un gruppo.');
module.exports = { loc: 'it', points: T };

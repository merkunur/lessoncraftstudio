'use strict';
/**
 * Italian substitute lessons (lezioni di supplenza), matematica, classe seconda: the texts by worksheet type (it-units-math-2, 2027-01-01) for the lessons of the 34 weeks and of the three lessons for any day. Every text is
 * true of ALL pages of its type (easier, basic, harder): no answer and no picture of one page. The children read by themselves; the substitute reads one direction aloud. She or he is spoken to as «tu»; « … » is what is
 * said to the class. The types classe prima and the 5-year-olds have as well stand in it-math1-weeks.js, it-math1any-weeks.js, it-lit1-weeks.js and it-mathk-weeks.js.
 */
const T = {}, add = (point, type, say, first, stuck) => { ((T[point] = T[point] || { byType: {} }).byType)[type] = { say, first, stuck }; };

// --- per cominciare: logica, doppi, simmetria
add('1:doubles-halves', 'G1-451',
  '«Ecco due macchine. Nella prima entra un numero ed esce il doppio, nella seconda esce la metà. Seguite la freccia e guardate bene da che parte sta il riquadro vuoto.»',
  'Fai la macchina con le mani: un bambino ti dice «dieci», tu giri una manovella immaginaria e rispondi «venti». Che macchina sei? Poi diventi quella della metà, ed esce «dieci». Quale numero era entrato?',
  'Quando manca il numero che entra, si torna indietro lungo la freccia: per il doppio si cerca la metà, per la metà si cerca il doppio.');
add('1:secret-code', 'G1-540',
  '«Oggi siete agenti segreti. In alto c’è la chiave: sopra le lettere, sotto i numeri. Cercate un numero, trovate la sua lettera e scrivetela nella casella.»',
  'Alla lavagna vanno i numeri 3, 1, 17, 1. Un gruppo cerca il primo, un gruppo il secondo… Che parola esce? Adesso a rovescio: con quali numeri si scrive «sì»?',
  'Un righello appoggiato sotto la chiave tiene il segno. Conviene scrivere subito ogni lettera, prima di cercare la seguente.');
add('2:find-differences', 'G2-389',
  '«I due disegni sembrano uguali, ma tre cose sono cambiate. Prima cerchiatele. Poi scrivete una frase per ognuna: le parole che servono sono nei due riquadri.»',
  'Mostra due fogli: su uno c’è un sole grande, sull’altro un sole piccolo e una nuvola in più. La classe trova le differenze e prova a dirle con una frase intera: «Nell’immagine 2 il sole…»',
  'Per la frase si prende una parola dal primo riquadro e un pezzo dal secondo. Si legge tutto a bassa voce: se suona bene, si scrive.');
add('2:symmetry-complete', 'G1-432',
  '«Metà del disegno c’è già, l’altra metà è solo tratteggiata. Ripassatela con calma. Alla fine le due parti devono essere come due ali della stessa farfalla.»',
  'Piega un foglio, ritaglia o strappa mezzo cuore lungo la piega e aprilo piano. Che cosa si vede? Dov’è la linea che divide le due parti? Chi trova in aula un’altra cosa fatta così?',
  'Si gira il foglio finché la mano sta comoda e si fanno tratti corti, uno dopo l’altro. Una linea un po’ storta va benissimo.');
add('2:flat-or-solid', 'G2-244',
  '«Alcune figure sono piatte come un foglio, altre si potrebbero prendere in mano. Tirate una linea da ogni figura al suo riquadro: a sinistra le figure piane, a destra i solidi.»',
  'Tieni in mano un libro e un foglio. Quale dei due ha uno spessore? Passa il dito sulla copertina: questa è una figura piana, il libro intero è un solido. La classe ne cerca altre due coppie con gli occhi.',
  '«Potrei metterci dentro qualcosa?» Se sì, è un solido. Aiutano anche le ombre e le linee che si vedono dietro.');
add('2:find-the-sorting-rule', 'G2-214',
  '«Qualcuno ha messo in ordine e non ha detto come. Guardate che cosa hanno in comune le cose dello stesso gruppo. La regola deve andare bene per tutte, non solo per la prima.»',
  'Gioca una volta alla lavagna: a sinistra 12, 50 e 8, a destra 13, 51 e 7. Qual è la regola? Raccogli due proposte e provatele su ogni numero, anche sull’ultimo.',
  'Si prende una regola e si chiede a ogni elemento, uno per uno: «Vale anche per te?» Al primo no, la regola si cambia.');
add('2:logic-grid', 'G2-345',
  '«La griglia è già completa: la spunta vuol dire sì, la croce vuol dire no. Leggete una frase, cercate nella griglia e decidete se è vera o falsa.»',
  'Fai una griglia con due nomi inventati e due frutti e metti tu le spunte e le croci. Di’ una frase vera e una falsa. Come si controlla? Un dito scende dal disegno, l’altro parte dal nome: si incontrano in una casella.',
  'Attenzione alla parolina «non»: cambia tutto. Prima si legge la frase senza, poi con.');
// --- calcolo a mente
add('1:fluency-within-20', 'G1-561',
  '«In ogni riquadro ci sono due calcoli: uno piccolo e uno grande. Fate prima quello piccolo, che è facile. Vi serve subito per quello sotto.»',
  '5 + 2, e sotto 15 + 2. Che cosa è rimasto uguale? Che cosa è arrivato in più? La classe spiega, tu aggiungi solo la parola: «una decina». Lo stesso vale per 8 − 6 e 18 − 6.',
  'Si copre con il dito la decina del numero grande. Il calcolo che resta è quello di sopra.');
add('1:mental-math-to-100', 'G2-504',
  '«Spezzate i numeri: le decine con le decine, le unità con le unità. Poi mettete insieme i due risultati. I posti da riempire vi fanno vedere la strada.»',
  'Scrivi 34 e 25 uno accanto all’altro. Un bambino sottolinea le decine, un altro fa un puntino sotto le unità. Quante decine in tutto? Quante unità? E adesso insieme?',
  'Un cerchio intorno alle decine e una riga sotto le unità: si vede subito quali numeri vanno sommati per primi.');
add('1:mental-math-to-100', 'G1-557',
  '«Il primo salto arriva alla decina che viene dopo. Con il secondo salto fate quello che resta. La linea sotto al calcolo vi fa vedere dove siete.»',
  'Partiamo da 58 e aggiungiamo 5. Quanto manca alla decina? Due. E di quel 5 quanto resta ancora? Un bambino fa i due salti nell’aria mentre la classe dice i numeri.',
  'Si scrive sopra il secondo numero in quali due parti si divide. La prima parte è sempre quella che completa la decina.');
add('1:mental-math-to-100', 'G1-446',
  '«Qui si calcola solo con la testa. Prima di scrivere chiedetevi: cambiano le decine, le unità o tutte e due? Ogni strada va bene, se sapete raccontarla.»',
  'Di’ 62 + 30. Mano aperta se cambiano le decine, un dito se cambiano le unità. Poi di’ 38 + 5: che cosa succede questa volta? Due bambini raccontano come hanno fatto.',
  'Quando si passa la decina, ci si ferma un momento sul numero tondo e poi si va avanti. Va bene anche scriverlo piccolo accanto.');
add('1:open-number-line', 'G2-500',
  '«La linea è vuota perché la riempite voi. Mettete a sinistra il primo numero e poi saltate in avanti. Salti grandi o piccoli: decidete voi.»',
  'Disegna una linea senza numeri e parti da 36. Dobbiamo aggiungere 23. Chi vuole fare un salto da venti? Chi due da dieci? Disegna tutte e due le strade, una sopra e una sotto: dove arrivano?',
  'Si comincia con salti da dieci, che sono i più comodi, e si scrive il numero a ogni arrivo. Le unità vengono alla fine.');
add('1:open-number-line', 'G2-501',
  '«Adesso si torna indietro. Mettete il numero di partenza a destra, in fondo alla linea, e saltate verso sinistra. Dove vi fermate c’è il risultato.»',
  '58 − 24: il numero grande va a destra. Un bambino fa camminare la mano all’indietro di dieci, poi ancora di dieci, poi di quattro, e la classe dice dove si trova.',
  'Se il salto delle unità passa sotto la decina, si divide in due: uno fino alla decina e uno per il resto.');
// --- in colonna
add('2:column-method', 'G2-255',
  '«Ogni numero sta nella sua colonna. Si parte da destra, dalle unità, poi si passa alle decine. Una cifra per casella.»',
  'Scrivi 32 + 46 in riga e chiedi a un bambino di metterlo in colonna. Che cosa deve stare sotto che cosa? Calcolate insieme e poi guardate: il risultato è vicino a quello che vi aspettavate?',
  'Un foglietto copre la colonna delle decine finché le unità non sono pronte. Poi si sposta.');
add('2:column-method', 'G2-256',
  '«Sono sottrazioni: dal numero di sopra si toglie quello di sotto. Cominciate dalle unità. Se avete finito, controllate con l’addizione.»',
  'Mettete in colonna 97 − 54 e fai dire alla classe che cosa si toglie da che cosa. Poi la prova: se al risultato aggiungiamo 54, torniamo al 97?',
  'Si dice sottovoce «ho…, tolgo…, restano…», una colonna alla volta. Le dita si possono usare.');
add('3:column-regrouping', 'G3-360',
  '«A volte le unità di sopra non bastano. Allora si prende una decina: si cancella, se ne scrive una in meno e le unità diventano dieci di più. Guardate ogni volta se serve.»',
  'Calcolate insieme 62 − 35. Da 2 posso togliere 5? No. Un bambino racconta che cosa succede alle sei decine, e tu lo scrivi sopra, piccolo. La classe dice «cambio» oppure «prestito»: chiedi quale parola usano di solito.',
  'Prima di calcolare si guarda solo la colonna delle unità: il numero di sopra è più piccolo? Allora si prepara subito il cambio, e poi si toglie.');
add('1:column-addition-with-a-carry', 'G1-923',
  '«Sommate le unità. Se arrivate a dieci o più, scrivete le unità che avanzano e portate la decina nella colonna accanto: c’è un posto apposta in alto.»',
  '26 + 37 alla lavagna, in colonna. Sei più sette: quanto fa, e dove lo scrivo tutto? Lascia che la classe ti corregga quando fai finta di dimenticare la decina in più.',
  'La decina riportata si scrive subito, prima di fare qualsiasi altra cosa. Poi la si cerchia, così nella somma delle decine nessuno la perde.');
// --- problemi
add('2:two-step-word-problems', 'G2-506',
  '«Leggete la storia due volte. Che cosa sapete? Che cosa volete sapere? Se sul foglio la domanda c’è già, sottolineatela; se manca, la inventate voi. Poi vengono l’operazione e la risposta.»',
  'Racconta: «Nel prato ci sono 43 margherite e 25 papaveri.» Fermati. Quali domande si possono fare? Scrivine due. Per la prima serve il più, per la seconda il meno: come mai?',
  'Si prova a raccontare la storia senza numeri. Qualcosa arriva, qualcosa va via, o si confrontano due gruppi? Da lì viene il segno.');
add('2:two-step-word-problems', 'G2-510',
  '«In queste storie sapete come va a finire. Dovete scoprire com’era prima, o che cosa è successo in mezzo. Mettete un punto interrogativo al posto del numero che non sapete.»',
  'Nascondi qualche gessetto in una scatola. Aggiungine quattro davanti a tutti, poi apri e contate: sono nove. Quanti erano all’inizio? Chi lo sa spieghi come è tornato indietro.',
  'Il disegno delle barre aiuta: la barra lunga è il tutto. Se il numero che manca è una parte, si toglie; se manca il tutto, si aggiunge.');
add('2:two-step-word-problems', 'G2-512',
  '«Ci sono due scatole e se ne confronta il contenuto. La barra più lunga è della scatola che ne ha di più. Il pezzo tratteggiato è la differenza.»',
  'Apri due astucci sulla cattedra: in uno metti otto matite, nell’altro cinque. Quante in più nel primo? Mettetele a coppie e contate quelle senza compagna. Disegna le due barre, una sotto l’altra.',
  'Attenti: di quale scatola si parla? «In più» non vuol dire sempre addizione: prima si guardano le barre, poi si sceglie il segno.');
// --- i numeri
add('1:skip-counting', 'G1-123',
  '«Si conta saltando: a ogni passo dieci in più. Guardate che cosa cambia da un numero all’altro e che cosa resta fermo. Poi riempite i posti vuoti.»',
  'La classe conta a saltelli con la voce: «quattro, quattordici, ventiquattro…» fino a dove riesce. Poi tu salti un numero apposta. Chi se ne accorge?',
  'Due numeri vicini bastano. Si guarda quello che c’è prima del posto vuoto e si aggiunge una decina sola.');
add('1:one-ten-more-less', 'G1-131',
  '«In mezzo c’è il numero. A sinistra scrivete quello che viene subito prima, a destra quello che viene subito dopo.»',
  'Di’ 26: chi sta a sinistra risponde con il vicino più piccolo, chi sta a destra con il vicino più grande. Provate anche con un numero tondo, per esempio 60. Perché lì bisogna pensare di più?',
  'Contare piano in avanti partendo da due numeri prima: il vicino si incontra lungo la strada.');
add('1:number-words', 'G1-210',
  '«Leggete il numero in cifre, poi le parole vicino. Una sola è quella giusta. Leggete ogni parola fino in fondo, perché molte cominciano nello stesso modo.»',
  'Di’ «trentacinque» e «cinquantatré». Quale comincia con il tre? Scrivi tutti e due i numeri in cifre e in lettere. Sono fatti con le stesse cifre: che cosa è cambiato?',
  'La parola si divide in due con una lineetta: prima le decine, poi le unità. Ogni pezzo si confronta con la sua cifra.');
add('2:odd-even', 'G2-352',
  '«Per sapere se un numero è pari o dispari basta l’ultima cifra, quella delle unità. Le decine non contano. Segnate il cerchio sotto la parola giusta.»',
  'Chiedi un numero qualsiasi sotto il cento. Chi pensa che sia pari si alza, chi pensa dispari resta seduto. Scrivetelo e guardate l’ultima cifra. Rifatelo con altri tre numeri, sempre più in fretta.',
  'Si copre la cifra delle decine e si guarda solo l’altra. Si può dividere in due gruppi uguali senza che avanzi niente?');
add('2:odd-even', 'G2-218',
  '«Oggi si va a caccia. Le prede sono solo i numeri dispari: guardate l’ultima cifra e cerchiateli. I numeri pari restano liberi.»',
  'Di’ piano 82, 51, 90, 47, 36: la classe batte le mani quando sente un numero dispari. Il 47 comincia con un 4, che è pari. Perché allora è dispari?',
  'Una riga alla volta, con il dito. Accanto al foglio ci si scrive 1, 3, 5, 7, 9: sono le ultime cifre da cercare.');
add('2:number-line-not-from-zero', 'G2-305',
  '«Guardate da dove comincia la linea: non da zero! Ogni tacca vale uno. Partite dal numero scritto che sta prima della freccia e contate in avanti.»',
  'Disegna un pezzo di linea che va da 70 a 90 e scrivi solo 70, 80 e 90. Punta una freccia tre tacche dopo l’80. Che numero è? E conviene partire dal 70 o dall’80?',
  'Il numero di partenza si dice, ma non si conta come salto. Il dito si muove e solo allora si va avanti di uno.');
add('2:number-line-not-from-zero', 'G2-395',
  '«Qui i salti non sono sempre da uno. Scoprite voi quanto vale un salto guardando due numeri già scritti. Poi completate la linea.»',
  'Linea con cinque tacche: alla prima scrivi 150, alla terza 160. Quanto vale un salto? Qualcuno dirà dieci. Provate: 150, 160, 170… torna con il disegno? E con cinque?',
  'Si contano i salti tra due numeri scritti, non le tacche. Poi si prova un valore e si controlla se si arriva giusti.');
add('2:hundreds-chart-moves', 'G2-321',
  '«Le frecce sono passi sulla tavola del cento. Giù: dieci in più. Su: dieci in meno. A destra uno in più, a sinistra uno in meno. Scrivete il numero a cui arrivate.»',
  'Partenza 52. La classe chiude gli occhi e tu dici: destra, destra, giù. Dove siete? Chi è arrivato a 64 racconta il viaggio. E per tornare a casa che strada si fa?',
  'Un passo per volta: dopo ogni freccia si scrive piccolo il numero. Le ultime frecce sono più facili se non si tiene tutto a mente.');
add('2:expanded-form-digit-value', 'G2-401',
  '«A volte avete i pezzi e dovete comporre il numero. A volte avete il numero e dovete scomporlo. Pensate a quanto vale ogni cifra.»',
  'Tre bambini davanti alla lavagna: uno è 600, uno è 30, uno è 5. Messi insieme, che numero sono? Se il 30 torna al posto, che numero resta? E perché non scriviamo 65?',
  'Si dice il numero lentamente ad alta voce: si sentono i pezzi uno dopo l’altro. Poi se ne scrive uno per riquadro.');
add('2:hundred-more-less', 'G2-226',
  '«Cento in meno, cento in più: cambia soltanto la cifra delle centinaia. Le altre due restano com’erano.»',
  'Scrivi 325. Un bambino cancella una cifra sola e fa diventare il numero più grande di cento. Poi un altro lo fa diventare più piccolo di cento rispetto all’inizio. Quali cifre non avete toccato?',
  'Un dito copre decine e unità. Si conta con la prima cifra: una in meno, una in più. Poi si scopre e si ricopia il resto.');
add('2:skip-count-3-4', 'G2-207',
  '«Contate saltando di tre in tre. Certe file non cominciano da zero: guardate i numeri che ci sono e andate avanti con lo stesso passo.»',
  'Uno, due, TRE: sui primi due numeri si sussurra, sul terzo si batte piano il banco. Continuate fin dove riuscite. Quali numeri sono stati battuti?',
  'Tre dita: a ogni dito uno in più, e il numero del terzo dito si scrive. Poi si ricomincia da lì.');
// --- figure, dati, misure
add('2:2d-attributes', 'G2-241',
  '«Contate i lati di ogni figura e tirate una linea fino al suo numero. Non importa se la figura è grande, piccola o girata.»',
  'Disegna un rettangolo lungo e stretto, poi uno storto. Segna un trattino su ogni lato mentre la classe conta. Girata, la figura cambia numero di lati?',
  'Si mette un puntino sul lato da cui si parte e si gira intorno con la matita. Quando si torna al puntino ci si ferma.');
add('2:symmetry-line', 'G2-247',
  '«Immaginate di piegare il disegno lungo la linea tratteggiata. Le due parti si coprono esattamente? Allora cerchiate la spunta. Se no, la croce.»',
  'Prendi un foglio e piegalo una volta a metà e una volta storto, da un angolo verso un punto qualsiasi. Quando si coprono i due pezzi? Scrivi le parole «asse di simmetria» sotto il foglio piegato bene.',
  'Due dita partono dalla linea, una di qua e una di là, e si allontanano insieme. Incontrano le stesse cose?');
add('2:bar-graphs', 'G2-237',
  '«Ogni colonna dice un numero: seguitela fino in cima e leggete a sinistra. Sotto ci sono due domande fatte con le immagini, una con il più e una con il meno.»',
  'Fai un grafico con due colonne sulla lavagna, alte 5 e 2, e chiamale «sole» e «pioggia». Quanti giorni insieme? Quanti giorni di sole in più? Un bambino mostra con la mano come si legge l’altezza.',
  'Un foglio appoggiato sulla cima della colonna fa da righello: si vede bene a quale numero arriva. Poi lo si scrive sotto l’immagine.');
add('2:scaled-pictograph', 'G2-238',
  '«Attenzione: qui ogni immagine vale due. Se ne vedete una, sono due. Scrivete per ogni fila quanti sono davvero.»',
  'Tre crocette alla lavagna e sotto la scritta «1 crocetta = 2 libri». Quanti libri sono? C’è chi dirà tre. Chi sa spiegare perché non basta contare le crocette?',
  'Si tocca ogni immagine e si conta a due a due: due, quattro, sei…');
add('2:measure-with-ruler', 'G2-235',
  '«Ogni oggetto comincia dallo zero. Andate con il dito fino alla sua fine, scendete dritti sul righello e leggete il numero.»',
  'Appoggia una matita su un righello vero, con la punta sullo zero, e falla leggere a due bambini. Poi spostala un po’ più avanti: va ancora bene leggere il numero alla fine?',
  'Si tira una linea leggera dalla fine dell’oggetto fino al righello. Dove tocca, lì si legge.');
add('2:time-5-min-quarter', 'G2-249',
  '«Sotto ogni orologio ci sono tre ore: una sola è quella che segnano le lancette. Decidete prima voi che ora è, e solo dopo cercatela tra le tre.»',
  'Disegna alla lavagna un orologio che segna le 8:40. La lancetta corta è più vicina al 9: allora sono già le nove? La lunga sta sull’8: quanti minuti sono, contando a cinque a cinque dal 12?',
  'Si legge per prima la lancetta corta, e vale il numero che ha già passato. Poi con la punta della matita si parte dal 12 e si conta: cinque, dieci, quindici…');
// --- gruppi uguali
add('2:equal-groups-times', 'G2-209',
  '«In ogni gruppo c’è lo stesso numero di cose. Guardate un gruppo, contate, e poi aggiungete lo stesso numero per ogni altro gruppo. Alla fine scrivete il totale.»',
  'Sette quadretti in riga, tre volte, alla lavagna. Chi sa dire quanti sono senza contarli uno alla volta? Scrivete 7 + 7 + 7 e dite piano i passi: sette, quattordici, ventuno.',
  'Si scrive il numero sotto ogni gruppo prima di fare l’addizione. Un gruppo già aggiunto riceve un segno di spunta.');
add('2:equal-groups-times', 'G2-210',
  '«Prima contate i gruppi, poi quante cose ci sono in un gruppo. Il segno per li mette insieme. Nel riquadro scrivete quante sono in tutto.»',
  'Sei bambini mostrano ciascuno due dita. Quanti gruppi? Quante dita per gruppo? Scrivi 2 + 2 + 2 + 2 + 2 + 2 e accanto 6 × 2, e leggetelo insieme: «sei volte due».',
  'I gruppi si contano sfiorando il cerchio, non le cose dentro. Poi si sommano i gruppi a uno a uno.');
add('2:arrays', 'G2-211',
  '«Le figure sono schierate in righe e colonne. Le righe vanno da sinistra a destra, le colonne dall’alto in basso. Quante in tutto? Non serve contarle una per una.»',
  'Disegna due righe da sei puntini. Qualcuno indica una riga, qualcuno una colonna. 2 × 6: dov’è il 2, dov’è il 6? Giriamo la testa di lato: che cosa diventa?',
  'Si copre tutto tranne la prima riga e la si conta. Poi si scopre una riga per volta aggiungendo sempre lo stesso numero.');
add('2:share-and-group', 'G2-216',
  '«C’è un mucchio da dividere in parti uguali. Ogni contenitore ne riceve lo stesso numero. Scrivete quanti ne toccano a uno solo.»',
  'Otto gessetti e due bambini: uno a te, uno a me, finché la mano è vuota. Ne hanno ricevuti lo stesso numero? Scrivi 8 : 2 e fai dire alla classe che cosa vuol dire l’8 e che cosa il 2.',
  'Si tira una linea da ogni figura al contenitore, a turno: primo, secondo, primo, secondo. Ogni figura usata si barra.');
add('2:share-and-group', 'G2-217',
  '«Qui i gruppi sono già fatti. Sapete quanti sono in tutto e quanti ce ne sono in ogni gruppo. Manca una cosa sola: quanti sono i gruppi?»',
  'Dodici bambini alzano una mano e tu li raggruppi a sei a sei indicandoli. Quanti gruppi sono venuti? Scrivete 12 : 6. Questa volta che cosa racconta il secondo numero?',
  'Ogni cerchio tratteggiato è un gruppo. Si contano i cerchi e poi si controlla: gruppi per quanti ce ne sono dentro, torna il totale?');
add('3:division-sharing', 'G3-309',
  '«Dividete tutto in parti uguali: non deve avanzare niente. Potete disegnare, oppure chiedere aiuto alle tabelline.»',
  'Di’ 10 : 5. Quale tabellina risponde? «Cinque per quanto fa dieci?» Fate la prova con dieci fogli e cinque bambini: dopo quanti giri la pila è finita?',
  'Si danno una cosa a testa, poi un’altra a testa, e si tiene il conto dei giri. Il numero dei giri è la risposta.');
// --- per finire: strade e puntini
add('2:skip-count-5-10-100', 'G2-392',
  '«Per attraversare si conta di cinque in cinque, fino a cento. Cercate ogni volta il numero che viene dopo: è sempre lì vicino. Un numero sbagliato porta fuori strada.»',
  'Contate insieme di cinque in cinque aprendo una mano a ogni numero. Con quali cifre finiscono tutti? Poi trovate la partenza sul foglio e il primo passo.',
  'Prima si cerchiano i numeri nell’ordine, a matita leggera, e solo dopo si disegna la strada. Il prossimo numero è «cinque in più».');
add('2:skip-count-5-10-100', 'G2-304',
  '«Unite i puntini contando di cinque in cinque. Partite dal 5 e fate linee dritte da un puntino all’altro. Alla fine il disegno è completo.»',
  'Una metà della classe dice 5, 15, 25…, l’altra risponde 10, 20, 30… Piano, poi un po’ più svelti. Dove si trova il 5 sul foglio? Mettete lì la punta della matita.',
  'Prima di tirare la linea si cerca con gli occhi il puntino e lo si tocca. Se il numero non si trova, di solito è dall’altra parte della figura.');
add('2:skip-count-5-10-100', 'G2-314',
  '«Questa volta si va di dieci in dieci. Partite dal 10 e unite i puntini nell’ordine giusto, con linee dritte.»',
  'Contate per decine battendo i piedi sotto il banco, da 10 a 100. Poi al contrario, senza battere. E dopo il cento, chi sa dire il numero che viene se si continua?',
  'Ogni puntino già usato riceve un segno piccolo. Così si vede quali numeri mancano ancora.');
add('2:add-sub-within-100-practice', 'G2-393',
  '«Partite con un numero. A ogni cartello il numero cambia: c’è scritto quanto aggiungere o togliere. Una sola strada arriva al numero del traguardo.»',
  'Sei un numero che cammina: parti da 40 e la classe ti dà gli ordini, +10, −1, −10, +5. A ogni ordine fai un passo e tutti dicono chi sei diventato. Dove sei arrivato?',
  'Si scrive il nuovo numero nella casella prima di andare avanti. Se alla fine non torna, si riprende dall’ultimo bivio, non da capo.');
// the copies of these weeks ask the example of the text of classe prima: another example for these lessons only
const pack = (point, ids, say, first, stuck) => { const P = (T[point] = T[point] || { byType: {} }); P.byPack = P.byPack || {}; for (const id of ids) P.byPack[id] = { say, first, stuck }; };
pack('1:fluency-within-20', ['itmat2-settimana-1'],
  '«Solo addizioni, e ogni addizione ha la sua scorciatoia: un doppio, un amico del 10, un 10 già pronto. Trovatela, calcolate e scrivete il risultato.»',
  'Parti da 8 + 7. Un minuto per pensare, senza alzare la mano. Poi tre bambini raccontano tre strade diverse, e tu le scrivi una accanto all’altra: arrivano tutte a 15.',
  'Si tiene in testa il numero più grande e si aggiunge l’altro un pezzo per volta. Il 10 è un buon posto per fermarsi.');
pack('1:fluency-within-20', ['itmat2-settimana-5'],
  '«Sono addizioni che conoscete già. Oggi provate a farle senza dita: per ognuna pensate prima a come la volete fare, poi scrivete.»',
  'Scrivi 4 + 8. Si può girare? Si può passare dal 10? Se l’8 fosse un 10, quanto farebbe? Ogni gruppo di banchi prova una di queste vie e la racconta agli altri: il 12 deve uscire sempre.',
  'Girare l’addizione la rende spesso più facile: si parte dal numero maggiore. Chi si blocca salta un riquadro e ci torna dopo.');
pack('1:missing-number-equations', ['itmat2-settimana-6'],
  '«In ogni calcolo è sparito un numero. Può mancare davanti, in mezzo o alla fine: guardate bene dove, prima di contare. Poi rileggete tutto per vedere se torna.»',
  'Scrivi 3 + ▢ = 11 e poi ▢ − 4 = 6. In quale dei due il numero nascosto è più grande di tutti gli altri? Fate la prova mettendolo al suo posto.',
  'Una linea da 0 a 20 sul quaderno aiuta: si segnano i due numeri che si conoscono e si contano i passi tra l’uno e l’altro.');
pack('1:add-three-addends', ['itmat2-settimana-4'],
  '«Tre numeri, un solo risultato. Cercate prima i due che stanno bene insieme, poi aggiungete il terzo. L’ordine lo scegliete voi.»',
  '4 + 8 + 6: quali due fanno 10? Collegali con un arco. Resta l’8, e il conto è finito. Chi ha cominciato dai primi due arriva allo stesso numero, solo con più fatica.',
  'Si cerchiano i due numeri che fanno 10 e si barra il terzo quando è stato aggiunto. Se non si vedono, conviene partire dal più grande.');
pack('1:find-the-differences', ['itmat2-settimana-31', 'itmat2-settimana-34'],
  '«Il disegno di sotto è rovesciato, come se ci fosse uno specchio in mezzo: destra e sinistra si scambiano, e questo non è un errore. Cercate solo le cose che sono cambiate davvero.»',
  'Alza il braccio destro e chiedi alla classe di fare lo specchio, restando al banco. Quale braccio si alza? Poi disegna alla lavagna una freccia che guarda la porta: com’è la sua immagine allo specchio?',
  'Si parte dalla riga in mezzo e ci si allontana piano piano, un po’ di qua e un po’ di là. Alla fine il foglio si piega sulla riga e si tiene alto verso la luce, restando al proprio posto.');
module.exports = { loc: 'it', points: T };

'use strict';
/**
 * Italian substitute lessons (attività di supplenza), numeri, spazio e forme, 5 anni: the texts by worksheet type (it-units-math-k, 2026-12-31). Every text is true of ALL pages of its type (easier, basic, harder): no answer, no number and
 * no picture of one page. The children do not read: the substitute reads everything aloud. She or he is spoken to as «tu»; « … » is what is said to the group. Which packs: sub-pool.it-math-k.js.
 */
const fs = require('fs'), path = require('path');
const T = {}, add = (point, type, say, first, stuck) => { if (T[type]) throw new Error('twice ' + type); T[type] = [point, { say, first, stuck }]; };

// --- dove, quanto grande, quanto lungo
add('K:grows-along', 'K-131',
  '«C’è un adulto, c’è un bambino o una bambina, c’è una bambola, e ognuno ha le sue cose. Di chi sono? Guardate la grandezza, non il colore.»',
  'Metti sul tappeto un guantino della bambola e un guanto tuo. A chi vanno? Provali per scherzo al contrario: come si vede che non va?',
  'Metti due dita larghe quanto la figura e portale sulle altre: è più grande, più piccola, giusta? Si parla sempre delle cose, mai dei bambini.');
add('K:compare-with-a-strip', 'K-164',
  '«Queste code sono di stoffa, per i travestimenti. Partono tutte dalla stessa linea. Ascoltate bene: qualche volta cerco la più lunga e qualche volta un’altra.»',
  'Stendi due nastri, prima storti e poi con i capi pari. Quale arriva più lontano? Poi un dito percorre la prima coda del foglio.',
  'Un filo appoggiato sulla coda ne prende la misura. Portalo sulla coda vicina: avanza o manca?');
add('K:build-by-steps', 'K-106',
  '«Una casa di cubi non nasce tutta in una volta. Guardate i pezzi: che cosa hanno messo per primo e che cosa per ultimo?»',
  'Ritaglia prima tu le tre figure di ogni scheda. In cerchio costruisci una torre di tre mattoncini di colori diversi, senza parlare, poi smontala: quale avevi messo per primo? E quale per ultimo? Ora i bambini mettono in fila le figure e le incollano.',
  'Dite insieme che cosa c’è in ciascuna figura: dove i pezzi sono meno? Chi vuole ritagliare da sé usa le forbici a punta tonda, a un solo tavolo, quello dove ti siedi tu.');
add('K:what-is-in-the-wrong-place', 'K-140',
  '«In questo armadio qualcuno ha riordinato in fretta. Cercate quello che non sta dove dovrebbe e ditemi perché.»',
  'Metti un foulard nella scatola dei pastelli e aspetta che qualcuno protesti. Come se ne sono accorti? Poi si guarda il primo ripiano.',
  'Tocca le cose una per una e di’ il nome ad alta voce. Il dito si ferma quando il nome suona strano.');
add('K:plan-count-measure', 'K-781',
  '«Gli orsetti fanno festa e la tavola è pronta… oppure no? Guardate se ognuno ha la sua parte.»',
  'Quattro bambini seduti e qualche piatto di plastica: basta per tutti? Si distribuiscono e si vede. Poi il primo gruppo di orsetti.',
  'Un dito sull’orsetto e uno sulla sua cosa, poi l’orsetto dopo. Chi resta con un dito solo ti ha dato la risposta.');

// --- quanti, di più, di meno
add('K:count-and-mark', 'K-772',
  '«Alla fattoria si contano gli animali, e nessuno va contato due volte. Come facciamo a ricordarci quali abbiamo già contato?»',
  'Tre bambini fanno le rane. Contali toccando una spalla: chi è contato si siede. Lo stesso si fa sul foglio, con un segno di matita.',
  'Il bambino copre con un tappo grande ogni animale contato. Quando non ne resta nessuno scoperto, il numero detto per ultimo è quello giusto.');
add('K:move-and-count', 'K-088',
  '«Oggi il dado comanda e il corpo ubbidisce. Prima contate i puntini, poi fate la mossa tante volte quanti sono. Alla fine colorate altrettante caselle.»',
  'In piedi, con spazio intorno. Mostra tre dita: tre passi sul posto, contati insieme. Se sul foglio il dado è vuoto, si tira un dado grande; se non c’è, i puntini li mostri tu con le dita.',
  'Fate la mossa insieme, lentamente, e a ogni mossa si colora subito una casella. Chi non salta batte le mani: vale lo stesso. Il numero lo scrive chi ne ha voglia.');
add('K:compare-groups', 'K-641',
  '«Le due file fanno coppia: una figura di qua e una di là. Finite le coppie, guardate se qualcuno è rimasto solo.»',
  'Metti sette cucchiai vicini e quattro bicchieri molto larghi, lontani tra loro: quale fila è più lunga? E quale ne ha di più? Provate a fare le coppie.',
  'Una linea alla volta, partendo dal bordo del foglio. Chi ha già la compagna si copre con un dito.');
add('K:check-more-fewer-same', 'K-128',
  '«L’inverno è pieno di cose che vanno a due a due. Tirate le linee finché si può. Poi vi faccio la domanda.»',
  'Disponi quattro fogli davanti a due bambini. Ce n’è uno per ciascuno? Che cosa avanza? Poi la prima coppia si unisce insieme.',
  'Rileggi la domanda da capo dopo che le linee ci sono tutte. Il bambino ti mostra chi è rimasto senza linea.');
add('K:fair-shares', 'K-130',
  '«È ora di merenda e i biscotti si dividono: uno a te, uno a me. Alla fine controlliamo se i piatti ne hanno lo stesso numero.»',
  'Dieci mattoncini e due pupazzi: distribuiscili uno per volta e lascia che i bambini dicano a chi tocca. E se tu ne dessi due al primo?',
  'Il bambino fa la stessa cosa con i mattoncini veri, su due fogli bianchi, e solo dopo prende la matita.');

// --- forme e ritmi
add('K:faces-of-solids', 'K-822',
  '«Le cose lasciano un’impronta, come le scarpe nella neve. Quale cosa e quale forma vanno insieme? Ascoltate prima la domanda.»',
  'Appoggia un rotolo di nastro adesivo su un foglio e gira intorno con la matita. Sollevalo: che cosa è rimasto? Prima di guardare si indovina.',
  'Fai toccare la base di una cosa vera e seguirne il bordo con un dito. Il dito ha trovato delle punte?');
add('K:count-sides', 'K-075',
  '«Ogni forma ha i suoi lati. Percorreteli uno per uno e contate. Il numero lo scrivete o lo dite a me: vanno bene tutti e due i modi.»',
  'Con un nastro o con quattro matite fai una figura per terra. Un bambino cammina o indica lungo i lati, gli altri contano.',
  'Un puntino sul primo lato fa da partenza. Quando il dito torna al puntino, ci si ferma.');
// --- parole dello spazio e della grandezza, per chiudere
add('K:position-words', 'K-066',
  '«Qui i mezzi di trasporto stanno su tre file: una su, una in mezzo, una giù. Oggi ci interessa soltanto quella di mezzo.»',
  'Tre bambini fanno il condominio: uno in piedi, uno in ginocchio, uno seduto. Chi abita in mezzo? Poi il dito scorre lungo la fila di mezzo del foglio.',
  'Due strisce di carta coprono la fila su e quella giù. Quello che si vede è da cerchiare.');
add('K:position-words', 'K-065',
  '«Una linea divide il foglio in due stanze. A noi serve la stanza di sinistra: cerchiate tutta la frutta che ci abita.»',
  'Tutti dalla stessa parte, con gli occhi verso di te: si alza la mano sinistra e si saluta. Legate un nastro al polso, così si ricorda. Poi quella mano si appoggia sul foglio, dalla sua parte.',
  'Il bambino mette la mano con il nastro sul foglio e guarda da che parte della linea è finita.');
add('K:compare-size-extremes', 'K-040',
  '«In questo parcheggio ci sono mezzi grandi e mezzi piccoli. Cerchiate i grandi, i piccoli possono dormire.»',
  'Due scatole, una grande e una piccola, e qualcuno mostra con le braccia quale è quale. Poi cercate sul foglio il primo mezzo grande.',
  'Confrontate due figure vicine: quale occupa più posto? Si cerchia quella e si passa alle due dopo.');
add('K:mirror-image', 'K-108',
  '«Le farfalle hanno un’ala di qua e una di là. Guardatele bene: sono uguali, come davanti allo specchio, oppure no?»',
  'Metti le mani una accanto all’altra, con i pollici che si toccano. Sono due ali uguali? Adesso piega un dito: che cosa cambia?',
  'Copri un’ala con un foglio. Il bambino dice che cosa vede sull’altra: il colore, i disegni. Poi il foglio si sposta.');
add('P:nature-pattern-mat', 'K-154',
  '«Qualcuno ha messo in fila le cose del bosco con un ordine preciso. Ditelo ad alta voce, come una canzone, e sentirete che cosa viene dopo.»',
  'Due pezzi, sempre gli stessi: matita, gomma, matita, gomma. Dilli battendo il tempo e fermati. Chi continua? Poi la prima fila del foglio.',
  'Ripetete la fila dall’inizio, sempre dalla prima figura. Un dito cammina sotto mentre la voce dice i nomi.');
add('K:patterns-around-us', 'K-182',
  '«Nelle cose di tutti i giorni si nasconde qualcosa che torna sempre uguale. Trovatelo con gli occhi e ditelo con la voce.»',
  'Cerca nella stanza una coperta a righe, una tenda, un pavimento. Leggete insieme quello che si ripete, puntandolo con il dito.',
  'Il bambino dice i colori uno dopo l’altro, piano. Dove la voce inciampa, lì conviene guardare meglio.');

add('K:whole-and-half', 'K-087',
  '«Metà vuol dire due parti uguali. Se una parte è più grande dell’altra, non è metà: guardatele bene.»',
  'Piega un foglio a caso e poi piegalo di nuovo, bordo contro bordo. In quale dei due modi le parti sono uguali? Come si può controllare?',
  'Il bambino ricalca una parte con il dito e poi l’altra: hanno la stessa forma e la stessa grandezza?');

// --- numeri scritti (dalla settimana 19)
add('K:numbers-around-us', 'K-955',
  '«I numeri abitano dappertutto: sul telecomando, sulle pagine dei libri, sulla bilancia. Che cosa ci vogliono dire quelli del foglio?»',
  'Ognuno cerca un numero nella stanza e lo indica. A che cosa serve? Poi guardate la prima figura e dite che cos’è.',
  'Copri i numeri vicini e lasciane vedere uno solo. Il bambino lo segue con il dito e lo cerca sul filo dei numeri.');
add('K:zero', 'K-129',
  '«Contate quello che c’è. Qualche volta non c’è proprio niente, e anche per il niente esiste un numero.»',
  'Chiudi tre bottoni grandi in una scatola e toglili uno per volta. A ogni bottone chiedi quanti ne restano. E alla fine?',
  'Il bambino mette sul tavolo quello che vede sul foglio con dei mattoncini. Se il tavolo resta vuoto, il numero è lo zero.');
add('K:numeral-formation', 'K-467',
  '«Prima si conta e poi si ripassa il numero, piano, come se la matita camminasse su un sentiero.»',
  'Scrivi un grande due nell’aria, con tutto il braccio, e fallo rifare. Da dove parte? Poi si contano le figure della prima riga.',
  'Il numero si segue due volte con il dito prima di prendere la matita. Un tratto storto si lascia dov’è.');
add('K:count-forward-missing', 'K-019',
  '«La fila dei numeri ha dei buchi. Contate dall’inizio ad alta voce: quando la voce arriva a un posto vuoto, sapete chi ci abitava.»',
  'Contate insieme fino a dieci e lascia fuori un numero apposta. Ti correggono? Scrivi quello che mancava in grande su un foglio.',
  'Il filo dei numeri della sezione è un aiuto permesso. Se scrivere è faticoso, il bambino lo dice e tu fai i puntini da ripassare.');
add('K:find-the-change', 'K-161',
  '«Ci sono un prima e un dopo. Che cosa è successo nel frattempo? È arrivato qualcuno o è andato via qualcuno?»',
  'Tre cucchiai sul tavolo, occhi chiusi, e ne aggiungi tre. Che cosa è cambiato, e di quanto? Poi si guarda la prima riga: com’era e com’è.',
  'Fate le coppie: una cosa di prima con una cosa di dopo, unite con il dito. Quello che avanza è la risposta.');
add('K:one-more-one-less', 'K-443',
  '«Contate le figure. Su questo foglio ne arriva sempre una. Disegnatela: quante sono adesso?»',
  'Otto dita alzate, e se ne alza ancora uno. Quante sono? Si vede succedere; dopo si legge il primo cartellino.',
  'Leggi tu il cartellino e fallo diventare una storia: «Ne arriva una». Il bambino disegna, poi riconta.');
add('K:explain-how-i-solved', 'K-821',
  '«Vi leggo una storia due volte. La prima si ascolta e basta. Alla seconda contate come volete: con le dita, con i bottoni, con un disegno.»',
  'Racconta: «Sul davanzale due piccioni. Ne arriva un altro». Quanti? Tre bambini dicono come hanno fatto, ognuno a modo suo.',
  'La storia si recita: un pupazzo per ogni cosa che arriva o va via. Poi il bambino sceglie il disegno che somiglia al suo modo di contare.');
add('K:dot-to-dot-sequence', 'K-294',
  '«Dal punto arancione parte una strada di numeri. Un puntino alla volta, e alla fine si vede che cosa era nascosto.»',
  'Dite i numeri insieme fino a dieci. Un dito sul punto di partenza: dov’è il due? E poi? I primi tre si uniscono in coro.',
  'Il bambino dice a voce alta il numero che cerca e lo trova prima con il dito. Solo dopo si muove la matita.');

// --- misurare, il tempo, i dati
add('K:estimate-with-hands-and-feet', 'K-180',
  '«Si può misurare anche senza metro, con le mani e con i piedi. Prima provate a indovinare, poi contate.»',
  'Quante mani è lungo questo scaffale? Raccogli tre idee, poi le mani si mettono una dietro l’altra, senza buchi. Quante erano?',
  'Ritaglia una strisciolina lunga quanto la mano o il piede del foglio e falla camminare senza buchi, da un capo all’altro. A ogni passo della striscia si dice un numero.');
add('K:weigh-with-a-balance', 'K-135',
  '«La bilancia ha due piatti e non dice bugie: quello con la cosa più pesante va giù. Ascoltate quale cosa vi chiedo.»',
  'Allarga le braccia e fai la bilancia: in una mano una borsa piena, nell’altra una piuma. Da che parte ti pieghi? Poi si guarda la prima bilancia.',
  'Il bambino fa la bilancia con le braccia e si piega come nella figura. La mano che scende tiene la cosa più pesante.');
add('K:pour-and-compare', 'K-134',
  '«L’acqua cambia bicchiere. È diventata di più o è rimasta la stessa? Guardate se qualcuno ne ha aggiunta.»',
  'Su un vassoio, con poca acqua e bicchieri di plastica, travasa da un bicchiere basso a uno stretto. È di più? Rimettila nel primo bicchiere e guardate. Poi asciuga e porta via tutto.',
  'Raccontate la figura con «prima» e «poi». È arrivata altra acqua? Se no, è sempre quella. Se il bambino dice «di più», non correggere: rifate la prova.');
add('K:which-holds-more', 'K-885',
  '«Immaginiamo di riempire tutto fino all’orlo. Ascoltate la domanda fino alla fine, e solo dopo cercate con gli occhi.»',
  'Mostra un vasetto dello yogurt e una bottiglia di plastica. Quanti vasetti per riempirla? Se puoi, prova con poca acqua sopra il lavandino.',
  'Chiedi: «Se verso questo in quello, trabocca o c’è ancora posto?» Il bambino lo fa vedere con le mani.');
add('K:my-day', 'K-886',
  '«La giornata comincia quando ci svegliamo e finisce quando dormiamo. Ascoltate che cosa succede e pensate a quando.»',
  'Fate la giornata con il corpo: ci si stira, si mangia, si gioca, si sbadiglia. In che momento del giorno siamo adesso?',
  'Guardate il cielo: dov’è il sole? Chiedi che cosa viene prima e che cosa dopo. Non tutti fanno le stesse cose alla stessa ora: se il bambino spiega bene, ascoltalo.');
add('K:how-long-does-it-take', 'K-138',
  '«Certe cose finiscono in un attimo, altre durano a lungo. Ascoltate bene se vi chiedo quella che dura di più o quella che dura di meno.»',
  'Uno batte le mani una volta, un altro gira intorno al tappeto. Chi ha finito prima? Che cosa è durato di più? Poi la prima domanda.',
  'Il bambino fa finta di fare tutte e due le cose, e tu conti piano. Per quale hai contato di più?');
add('K:make-a-picture-graph', 'K-823',
  '«Qualcuno ha raccolto tante cose durante una passeggiata. Che cosa hanno raccolto di più? Le colonne lo raccontano, se ogni casella vale una cosa sola.»',
  'Fate una colonna vera: tre libri in fila e accanto cinque mattoncini, che partono dalla stessa linea. Dove ce ne sono di più? Come si vede?',
  'Una cosa alla volta: un segno sopra, e la sua casella. Per confrontare, appoggia un foglio in cima a una colonna: quale lo supera? Quale resta sotto?');
add('K:simple-calendar', 'K-137',
  '«I giorni camminano in fila e lunedì è il primo. Cercate oggi e poi contate, un salto per ogni notte.»',
  'Dite insieme i sette giorni battendo sulle ginocchia. Che giorno è oggi? E domani? Mettete il dito su quello del foglio.',
  'Il dito parte da oggi e fa un salto: «una notte». Oggi non si conta. Leggi tu i nomi dei giorni, tutte le volte che serve.');

// --- guardare e pensare
add('K:what-is-missing', 'K-768',
  '«Guardate bene tutte le cose e provate a tenerle a mente. Poi qualcuna sparisce: quale?»',
  'Gioca una volta dal vero: tre cose sotto un fazzoletto, una esce di nascosto. Chi manca? Poi una metà del foglio resta coperta mentre si guarda l’altra.',
  'Dite i nomi in fila due volte, come una conta. La seconda volta il bambino controlla se ogni nome c’è ancora.');
add('K:category-odd-one-out', 'K-043',
  '«In ogni fila qualcuno è capitato nel gruppo sbagliato. Chi non c’entra? Diteci anche il perché.»',
  'Tre pennelli e un cucchiaio sul tavolo. Quale porteresti via? Chi ha un’altra idea la spiega. Dopo si guarda la prima fila.',
  'Chiedi che cosa hanno in comune due figure vicine. Poi il bambino passa alla terza e alla quarta: vale anche per loro?');
add('K:grid-copy', 'K-502',
  '«Il disegno piccolo vuole diventare grande. I quadretti sono gli stessi, solo più larghi: colorate una fila, poi quella dopo.»',
  'Contate insieme la prima fila del disegno piccolo: quanti vuoti, quanti pieni? Poi il dito trova lo stesso posto nella griglia grande.',
  'Un foglio piegato copre le file che vengono dopo, sul piccolo e sul grande. Si scopre una fila per volta.');
add('K:arrow-code-paths', 'K-958',
  '«L’ape legge le frecce e si muove di una casella alla volta. Il vostro dito è l’ape.»',
  'In piedi: di’ «avanti, a destra, avanti» e fate un passo per ogni parola. Poi il dito sull’ape e la prima freccia, tutti insieme.',
  'Dopo ogni passo il bambino copre la freccia già usata. Se la destra e la sinistra si confondono, basta guardare da che parte va la punta.');
add('K:mazes', 'K-406',
  '«C’è una strada larga e qualcuno deve arrivare in fondo. Prima cammina il dito, poi la matita.»',
  'Trovate insieme la partenza e l’arrivo. Poi tutti fanno il viaggio nell’aria.',
  'La matita si può fermare a ogni curva. Se esce di strada, si riprende da lì.');
add('K:mazes', 'K-405',
  '«Qualche strada è chiusa. Se il dito trova un muro, torna indietro e prova da un’altra parte.»',
  'Il dito va avanti fino al primo incrocio. Da che parte si potrebbe andare? Provatene una insieme.',
  'Una crocetta piccola sulla strada chiusa ricorda che di lì non si passa.');
add('K:mazes', 'K-413',
  '«Nel prato qualcuno ha fame, e la cosa buona sta dall’altra parte. Trovategli la strada e coloratela tutta.»',
  'Prima il viaggio si fa con il dito, senza pastelli. Poi ognuno sceglie il colore della strada.',
  'Puntini di matita lungo la strada giusta, poi si colora da un puntino all’altro.');
add('K:mazes', 'K-411',
  '«Il trenino segue i numeri: a ogni incrocio va dove c’è quello che viene dopo.»',
  'Contate insieme ad alta voce e cercate i primi tre numeri della strada. Il dito fa il treno.',
  'Dite il numero a cui siete arrivati e quello che segue. Il filo dei numeri appeso in sezione aiuta.');
add('K:dot-to-dot-sequence', 'K-285',
  '«Un disegno si è nascosto tra i puntini. Seguite i numeri in ordine, dal punto arancione, finché ne avete voglia.»',
  'Leggete insieme i primi cinque numeri e uniteli con il dito. Che cosa potrebbe diventare?',
  'Dopo il dieci i numeri si leggono in due. Una pausa va bene: il disegno aspetta.');
add('K:before-after-back', 'K-308',
  '«Questa volta i numeri scendono, come per il lancio di un razzo. Si comincia dal dieci.»',
  'Contate all’indietro insieme, prima forte e poi piano. Il dito trova il dieci e il numero che viene dopo, scendendo.',
  'Dieci dita alzate, e a ogni numero se ne chiude uno: quelle che restano dicono dove andare.');
add('K:ordinal-position', 'K-320',
  '«Tutti in fila dietro la bandierina: lì c’è il primo. Contate i posti e fate il segno che vedete sul gettone.»',
  'Quattro bambini in fila. Chi è il primo? E il terzo? Poi cercate la bandierina sul foglio: da lì si comincia sempre.',
  'Il dito parte dalla bandierina e a ogni figura la voce dice «primo, secondo, terzo». Quando arriva al posto giusto si ferma.');
add('K:ordinal-position', 'K-336',
  '«Attenzione alla bandierina: può stare da una parte o dall’altra. Il primo posto è quello accanto a lei.»',
  'Una fila di quattro sedie e un fazzoletto come bandierina. Chi è il secondo? Sposta il fazzoletto dall’altra parte e chiedi di nuovo.',
  'Prima di contare il bambino mette un dito sulla bandierina e dice da che parte si va.');
add('K:count-how-many', 'K-027',
  '«Le figure stanno in fila, ordinate come le uova nella scatola. Contatele tutte senza saltarne una.»',
  'Metti sei mattoncini su due righe e contateli insieme: una riga, poi quella sotto. Dove si comincia? Dove si finisce?',
  'Una striscia di carta sotto la riga che si sta contando. Il numero si dice, e tu lo scrivi per chi lo vuole ricopiare.');
add('K:scene-search', 'K-059',
  '«Nel riquadro c’è una figura. Le sue gemelle si sono nascoste in mezzo alle altre: quante ne trovate?»',
  'Mostra un pastello rosso. Dove sono gli altri rossi nella stanza? Poi si guarda bene la figura del riquadro e si cerca la prima gemella.',
  'Si cerca una riga per volta, da un lato all’altro, con il dito che non salta.');
add('K:matrix-logic', 'K-068',
  '«A ogni fila manca un pezzo. Guardate che cosa hanno in comune le figure e scegliete chi può entrare nel posto vuoto.»',
  'Due tazze e un posto libero sul tavolo, accanto una tazza e un libro. Che cosa ci va? Perché?',
  'Di’ i nomi della fila e fermati davanti al vuoto. Il bambino prova ogni pezzo con la voce.');
add('K:how-to-draw', 'K-396',
  '«Un disegno si può fare a pezzi: prima la forma grande, poi quello che manca. Il vostro non deve essere uguale al mio.»',
  'Guardate i passi in ordine e trovate insieme che cosa c’è di nuovo in ciascuno. Il primo lo fate nell’aria.',
  'Si guarda un passo soltanto e gli altri si coprono. Chi si stanca si ferma: anche un disegno a metà si può raccontare.');
add('K:spot-the-difference', 'K-395',
  '«Due disegni quasi uguali. Cinque cose però sono cambiate: cercatele senza fretta, anche in due.»',
  'Arrotola una manica mentre i bambini chiudono gli occhi. Che cosa è cambiato? Poi si cerca la prima differenza insieme.',
  'Una cosa per volta: il bambino nomina una cosa del primo disegno e la cerca nel secondo. C’è? È la stessa?');
add('K:spot-the-difference', 'K-397',
  '«Sotto è cambiato qualcosa di grande. Guardate sopra, guardate sotto, e cerchiate dove i disegni non vanno d’accordo.»',
  'Tre cose sul tavolo; i bambini chiudono gli occhi e tu ne giri una. Quale? Poi si guarda il foglio per un minuto, senza matita.',
  'Un foglio bianco copre metà di tutti e due i disegni. Si confronta quello che resta, poi il foglio si sposta.');
add('K:spot-the-difference', 'K-399',
  '«Nel disegno di sotto sono rimasti dei posti vuoti. Che cosa c’era lì? Cercate e cerchiate.»',
  'Una fila di quattro cose sul tappeto e una se ne va: resta il buco. Chi c’era? Poi il primo posto vuoto si cerca insieme.',
  'Il dito tocca una cosa sopra e poi lo stesso posto sotto. Se il dito cade nel vuoto, ecco un posto da cerchiare.');
add('K:spot-the-difference', 'K-400',
  '«Le figure stanno a due a due e sembrano gemelle, ma in ogni coppia c’è una cosa sola che cambia.»',
  'Disegna su un foglio grande due case uguali e a una dimentica la porta. Che cosa manca? Poi la prima coppia.',
  'Si guarda prima in alto, poi in mezzo, poi in basso, sulle due figure insieme.');
add('K:spot-the-difference', 'K-061',
  '«Queste due immagini erano uguali. Poi qualcuno ha cambiato qualcosa a destra: scopritelo.»',
  'Cambia posto a due cose sul tavolo mentre tutti si girano. Chi se ne accorge? Poi si guarda l’immagine a sinistra, con calma.',
  'Conta con il bambino le cose di sinistra e quelle di destra, una per una, con il dito.');
add('K:same-different-visual', 'K-062',
  '«Si somigliano tutte, ma due sono proprio identiche. Trovate le gemelle.»',
  'Tre matite: due uguali e una diversa. Quali sono le gemelle? Che cosa avete guardato per saperlo?',
  'Il bambino sceglie una figura e la porta con il dito vicino alle altre: uguale? Se no, ne sceglie un’altra.');
add('K:same-different-visual', 'K-039',
  '«Ogni fila ha il suo intruso. Guardate tutte le figure e cerchiate quella che non è come le altre.»',
  'Quattro mattoncini in piedi e uno sdraiato. Chi è diverso? Poi la prima fila del foglio, in silenzio finché tutti hanno guardato.',
  'Il dito passa piano: «uguale, uguale…» e si ferma quando la parola non è più vera.');
add('K:shadow-closure', 'K-057',
  '«Le cose hanno perso la loro ombra. Guardate i contorni e riportate ogni ombra al posto giusto.»',
  'Metti la mano davanti a una finestra: che cosa si vede dell’ombra e che cosa no? Poi cercate insieme l’ombra della prima figura.',
  'Una cosa speciale per volta: una punta, un manico, un buco. Quella si riconosce anche nell’ombra.');

/** the packs of this subject in which a type stands: sub-pool.it-math-k.js */
const { T: WEEKS, SPARE, LESSONS } = require(fs.existsSync(path.join(__dirname, 'sub-pool.it-math-k.js')) ? './sub-pool.it-math-k.js' : '../lists/sub-pool.it-math-k.js');
const packs = (type) => WEEKS.filter(([, a, b], i) => [a, b, ...SPARE[i]].includes(type)).map(([w]) => 'itmatk-settimana-' + w).concat(Object.entries(LESSONS).filter(([, v]) => v.some((x) => x[3] === type)).map(([k]) => 'itmatk-' + k));
/** the other Italian text files: a type that one of them names stays theirs (byType), and here the text stands for my packs alone (byPack); it-litk-weeks.js does the same towards these packs */
const others = fs.readdirSync(__dirname).filter((f) => /^it-.*-weeks\.js$/.test(f) && f !== path.basename(__filename) && !/^it-worldk-weeks/.test(f)).map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8')), names = (type) => others.some((s) => s.includes("'" + type + "'"));
const points = {};
for (const [type, [point, text]] of Object.entries(T)) { const mine = packs(type); if (!mine.length) continue; const P = (points[point] = points[point] || {});
  if (!names(type)) (P.byType = P.byType || {})[type] = text; else for (const p of mine) (P.byPack = P.byPack || {})[p] = text; }
module.exports = { loc: 'it', points };
Object.defineProperty(module.exports, 'ALL', { value: T, enumerable: false });

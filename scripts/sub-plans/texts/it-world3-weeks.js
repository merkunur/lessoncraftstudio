'use strict';
/**
 * Italian substitute lessons (lezioni di supplenza), scienze, storia, geografia and educazione civica, classe terza: the texts by worksheet type (it-units-world-3, 2027-01-01). Every text was written beside the printed text of ALL copies
 * of its type that lie in a pack of this lane and is true of each of them. No answer, no picture and no word of a page is given away. The substitute is spoken to as «tu», without gender; « … » is what is said to the class. The types of
 * classe prima keep their texts; six of them read aloud to children who cannot read yet and have a text for this class here.
 */
const points = {}, add = (point, type, say, first, stuck) => { const P = (points[point] = points[point] || {}); (P.byType = P.byType || {})[type] = { say, first, stuck }; };
/** a type that has a text of a lower class: its text for one pack of classe terza */
const byPack = (pack, point, type, say, first, stuck) => { const P = (points[point] = points[point] || {}), B = (P.byPack = P.byPack || {}); if (B[pack]) throw new Error(pack + ' ' + point + ' twice'); B[pack] = { say, first, stuck }; };

add('1:feel-nature', 'G2-081',
  '«Ioana ha scritto una pagina di taccuino. Leggetela bene, poi scrivete la vostra, dal vostro posto: che cosa vedete, sentite, toccate adesso?»',
  'Mezzo minuto senza parole. Tu ascolti insieme a loro. Poi ognuno dice un suono che prima non aveva notato: il termosifone, una penna, i passi nel corridoio. Da quel suono comincia la pagina.',
  'Per la prima parte si rilegge soltanto la riga che serve. Per la propria pagina si sceglie una cosa piccola e vicina, anche una matita, e la si descrive in tre parole.');
add('3:from-seed-to-fruit', 'G3-126',
  '«Una ciliegia tagliata a metà ha quattro parti da trovare. Scrivete le lettere, poi le parole che mancano. Nessuno ha bisogno di assaggiarla.»',
  'Disegna un cerchio con dentro un cerchio più piccolo e chiedi che frutto potrebbe essere. Pesca? Oliva? Che cosa c’è sempre proprio in mezzo, e perché sta così nascosto?',
  'Si va da fuori verso dentro, come se si sbucciasse piano. Quello che si toglie per primo sta all’esterno, quello che può diventare un albero sta nel punto più protetto.');
add('2:plant-parts', 'G2-364',
  '«Ogni parte della pianta ha un lavoro. Leggete i lavori uno per uno, cercate chi li fa e scrivete il numero della sua etichetta.»',
  'La classe diventa una pianta: i piedi sono sotto terra, il corpo tiene su, le mani si aprono. Chi beve? Chi sta dritto? Fate il gesto, senza dire il nome della parte.',
  'L’alunno si chiede se quel lavoro si fa al buio o alla luce, in basso o in alto. Poi cerca il numero più vicino a quel punto.');
add('3:graph-a-growing-plant', 'G3-127',
  '«Un fagiolo, sei settimane, sei misure. Nel grafico mancano due punti: metteteli al posto giusto e unite tutto. Poi guardate la linea e rispondete.»',
  'Con il braccio fai vedere una pianta che cresce: prima niente, poi piano, poi in fretta, poi quasi ferma. La classe ti imita. Quale linea avrebbe lasciato, la tua mano, sulla lavagna?',
  'Due dita: una parte dalla settimana e sale, l’altra parte dai centimetri e va di lato. Dove si toccano si fa il punto. Il pezzo più ripido è quello in cui cresce di più.');
add('2:woodlouse-choice', 'G2-066',
  '«Due prove con i porcellini di terra, e i numeri da mettere in tabella. Contate bene, poi rispondete. Oggi gli animali sono soltanto sulla carta.»',
  'Dividi la lavagna in due, una metà «asciutto» e una «umido». Chi pensa che i porcellini preferiscano la prima alza una mano, chi la seconda due. Scrivi i voti: alla fine si confrontano con la pagina.',
  'Si conta con la matita, segnando ogni animale con un puntino leggero. Per le due prove insieme si sommano le caselle della stessa riga.');
add('3:identify-meadow-plants', 'G3-213',
  '«Tre piante e una chiave di domande. Partite sempre dalla prima, rispondete sì o no e andate dove vi manda. Il nome arriva da solo.»',
  'Scegli di nascosto un quaderno dell’aula e fai tre domande da sì o no che portino proprio a quello: è a righe? È grande? Chi lo trova prepara tre domande nuove.',
  'Il dito resta sulla domanda finché la risposta è sicura. Se alla fine i petali o le foglie non corrispondono, si torna all’ultima domanda, non all’inizio.');
add('2:sink-float', 'G2-382',
  '«La stessa plastilina può finire in alto o in basso: dipende dalla forma. Colorate i cerchi, cercate che cosa galleggia e disegnate la vostra barchetta.»',
  'Un foglio aperto e uno appallottolato: lasciali cadere insieme. Pesano uguale, eppure… Nell’acqua, secondo voi, che cosa potrebbe cambiare con la forma? Si raccolgono idee e si guarda la pagina.',
  'L’alunno disegna con il dito il bordo di ogni forma: c’è un posto dove l’acqua resterebbe fuori? Poi cerca lo stesso fra gli oggetti di acciaio.');
add('3:migration-hibernation-dormancy', 'G3-924',
  '«Quando arriva il freddo ognuno ha il suo piano. Unite ogni essere vivente al suo modo di passare l’inverno, poi completate le frasi.»',
  'Tre gesti: braccia aperte, testa sulle mani, passi sul posto. Partire, dormire, restare. Nomina una cicogna, un pipistrello, una lepre, e lascia che si discuta quando i gesti sono diversi.',
  'La domanda che aiuta è: che cosa mangia? Se in gennaio quel cibo non c’è, restano poche soluzioni. Una linea dubbia si fa leggera.');
add('3:forest-food-web', 'G3-713',
  '«Nel bosco tutti sono legati da frecce. Ne mancano tre: leggete le frasi e disegnatele. La freccia parte da chi è mangiato.»',
  'Prendi un gomitolo immaginario e lancialo dalla quercia al bruco, dal bruco all’uccellino. Chi lo riceve dice il suo nome e a chi lo passa. Dopo quattro lanci che forma ha il filo?',
  'Ogni frase si legge mettendo un dito su chi è mangiato e uno su chi mangia. La freccia va dal primo dito al secondo, mai al contrario.');
add('3:life-by-the-sea', 'G3-225',
  '«Lo scoglio ha tre piani, come una casa, e non tutti possono abitare dappertutto. Scrivete le lettere, poi decidete dove vive ogni animale.»',
  'Tieni un libro in piedi: questo è lo scoglio. La tua mano è l’onda, che sale e scende. Dove resta sempre asciutto? Dove sempre bagnato? E in mezzo, come si vive?',
  'Si pensa a che cosa succede quando l’onda se ne va: chi ha un guscio che si chiude o che si attacca può aspettare, chi è morbido no.');
add('3:why-the-seasons-change', 'G3-082',
  '«Due Terre intorno allo stesso Sole. Guardate bene da che parte pende la N: l’Italia sta in quella metà. Poi scrivete lettere e parole.»',
  'Una penna inclinata nella mano è l’asse della Terra. Cammina intorno alla cattedra senza cambiare la sua inclinazione. Quando la punta guarda verso il centro? E quando dall’altra parte?',
  'L’alunno mette il dito sulla N e si chiede se pende verso il Sole o dalla parte opposta. Verso il Sole fa più caldo: da lì si parte.');
add('3:people-in-space-timeline', 'G3-220',
  '«Dal primo volo nello spazio a oggi, su una linea divisa in pezzi di dieci anni. Mettete le lettere al posto giusto e fate i conti.»',
  'Conta all’indietro da cinque, e al via tutti restano seduti ma staccano i piedi da terra. Quanti anni fa qualcuno è partito davvero per la prima volta? Si raccolgono tre ipotesi e si scrivono.',
  'Dell’anno si guardano prima le tre cifre a sinistra: dicono in quale pezzo della linea entrare. Nei conti si arriva alla decina e poi si salta di dieci.');
add('2:old-photo-questions', 'G2-625',
  '«Una foto di classe del 1955. Alcune cose si vedono, altre le pensiamo noi. Leggete le frasi e separatele. Poi tocca alle vostre due.»',
  'Guarda l’aula e di’: «C’è una giacca sulla sedia». Poi: «Qualcuno ha avuto caldo». Quale delle due può controllarla chiunque? La classe prova con altre due frasi, su quello che ha davanti.',
  'Per ogni frase si cerca un punto della foto da toccare con il dito. Se il dito non sa dove andare, quella frase l’ha fatta la testa.');
add('2:my-mental-map', 'G2-034',
  '«Nella testa abbiamo già una mappa di questa scuola. Leggete che cos’è, poi disegnate a memoria la strada dal cancello all’aula.»',
  'Occhi chiusi, mani ferme: con la mente entrate dal cancello e camminate. Quante porte? Quante scale? Chi vuole dice una cosa incontrata per strada. Il controllo camminando lo farà un altro giorno l’insegnante di classe.',
  'Si disegna prima il cancello in un angolo e l’aula in quello opposto. In mezzo si aggiunge solo quello che si ricorda, anche se resta un buco.');
add('3:primary-secondary', 'G3-735',
  '«Un oggetto, uno scritto, un’immagine, una voce: il passato parla in quattro modi. Scrivete il tipo di ogni fonte e poi guardate la moneta.»',
  'Di’ una frase a bassa voce, mostra la copertina di un libro, appoggia un righello. Se fra cento anni qualcuno li trovasse, che cosa saprebbe di oggi? E la tua voce, come potrebbe arrivargli?',
  'L’alunno si chiede che cosa farebbe con quella fonte: la tocco, la leggo, la guardo, la ascolto? Il verbo porta al nome.');
add('3:stone-age', 'G3-734',
  '«Due periodi, quattro confronti. Le parole giuste stanno sopra la tabella: ognuna ha un posto solo. Alla fine cercate che cosa è rimasto uguale.»',
  'Metà classe si alza e fa due passi sul posto, l’altra metà si siede comoda. Chi si sposta sempre e chi resta: come cambierebbe la casa? E il cibo? Ogni metà dice la sua idea.',
  'Si legge la parola e si chiede: la farei se domani dovessi partire? Poi si guarda che cosa c’è già scritto nella casella accanto.');
add('2:anthem-of-italy', 'G2-301',
  '«L’inno è una poesia di quasi duecento anni fa, e certe parole sono rimaste là. Unitele a quelle di oggi, poi tornate alla strofa.»',
  'Di’ in modo antico una cosa semplice: «Porgimi la penna». Che cosa ho chiesto? La classe traduce, poi inventa un’altra frase all’antica. Leggi tu la strofa, una volta, senza cantare.',
  'Si sostituisce la parola di oggi dentro il verso: la frase ha ancora senso? Quelle riconosciute subito si uniscono per prime, e ne restano meno.');
add('2:famous-buildings', 'G2-901',
  '«Questi edifici una volta lavoravano. Chi macinava, chi proteggeva? Unite ogni edificio al suo compito, poi date una nuova vita al vecchio mulino.»',
  'Disegna quattro linee: un muro alto, una torre, un arco, una ruota. Solo quattro segni. Che mestiere poteva avere un edificio con quella forma? Ogni idea vuole un perché.',
  'Il nome dell’edificio spesso contiene un indizio, e anche la sua forma. Per l’ultima domanda ogni uso va bene, purché ci siano un posto e delle persone.');
add('3:map-types', 'G3-888',
  '«I colori di una carta parlano, ma non dicono quello che sembra. Prima scoprite che cosa indicano, poi scegliete la carta adatta.»',
  'Chiedi dov’è, su una carta, il colore del mare. E l’erba, di che colore sarebbe? Se allora il verde non vuol dire prato, che cosa potrebbe dire? Le ipotesi restano alla lavagna.',
  'Si cerca un colore per volta e si guarda dove sta: vicino al mare, in alto, in mezzo? Per la seconda parte si chiede che cosa vuole sapere la persona.');
add('3:italy-peninsula-and-islands', 'G3-271',
  '«L’Italia ha dei vicini di casa. Trovate le loro lettere sulla carta, poi rispondete e unite. I nomi scritti sulla carta aiutano.»',
  'Stendi un braccio: la spalla è a nord, la mano nel mare. Chi può avvicinarsi a piedi, e da quale parte? Gli altri tre lati, che cosa toccano?',
  'Il dito parte dal mare di sinistra e sale lungo il confine, senza saltare. A ogni vicino che incontra si ferma e legge la lettera.');
add('2:republic-day-2-june', 'G2-421',
  '«Un giorno del 1946 gli italiani hanno scelto. Leggete la storia e mettete in ordine le quattro frasi.»',
  'Una scatola, una fessura, una persona alla volta: mima come si vota, senza parlare. Perché si piega il foglio? Perché non si guarda quello degli altri? Poi si legge che cosa si votava quel giorno.',
  'Di ogni frase si cerca la parola «prima» o «poi» che il testo suggerisce. Un fatto deve essere finito perché un altro cominci: quale non può mancare all’inizio?');
add('3:timeline-decades', 'G3-733',
  '«I secoli hanno un trucco: bisogna aggiungere uno. Leggete l’esempio con calma, poi mettete gli anni sulla linea. In fondo ci sono due conti.»',
  'Chi ha compiuto otto anni è nel nono anno della sua vita. Strano? Con i secoli succede lo stesso. Fate la prova: chi ha appena compiuto nove anni, in quale anno della vita cammina?',
  'Si coprono le ultime due cifre dell’anno, si legge quello che resta e si aggiunge uno. Il numero romano si cerca sulla linea, non a memoria.');
add('3:who-made-a-source', 'G3-861',
  '«Una festa del 1908, raccontata da tre fonti inventate. Chi le ha fatte, e perché? Leggete tutto prima di unire.»',
  'Racconta la stessa ricreazione due volte: prima come chi ha vinto una partita, poi come chi ha dovuto raccogliere i palloni. È la stessa? Chi mente? Forse nessuno.',
  'Per ogni fonte due domande a matita: chi parla? A chi? La risposta sta nelle prime o nelle ultime parole.');
add('3:timeline-thousands-of-years', 'G3-232',
  '«Prima di Cristo e dopo Cristo: la linea ha un centro. Mettete ogni data nel suo pezzo, poi numerate dalla più lontana da noi.»',
  'Immagina una scala che scende in cantina: meno uno, meno due, meno tre. Chi è più in basso, chi sta al meno due o al meno otto? Con gli anni a.C. si fa lo stesso ragionamento.',
  'Prima si guarda la sigla, poi il numero. Le date con a.C. vanno tutte a sinistra; fra loro, il numero più grande è il più lontano.');
add('2:constitution-for-children', 'G2-420',
  '«La Costituzione è la legge più importante, e qui ce ne sono quattro articoli in parole semplici. Leggete le scene e trovate di quale parlano.»',
  'Di’: «Chi ha le scarpe con i lacci non può entrare». Aspetta le proteste. Che cosa non va? Chi lo dice, che non si può? Da qualche parte sta scritto, e oggi lo si cerca.',
  'La scena si riassume in una parola: uguali, natura, pace, scuola. Poi si cerca l’articolo che parla della stessa cosa.');
add('2:habitats-adaptations', 'G2-380',
  '«Ogni animale ha un attrezzo che nessun altro possiede. Leggete le frasi e cercate di chi parlano: attenzione, uno degli animali resta senza frase.»',
  'Alza la mano aperta, poi chiudi le dita bene unite. Con quale delle due sposteresti più acqua? Provate nell’aria, piano. Un corpo è fatto per un posto: oggi lo si scopre leggendo.',
  'L’alunno copre i disegni e si chiede che cosa fa quel corpo: aspira, salta, spinge, scava? Poi li scopre e cerca chi potrebbe farlo.');
add('1:draw-what-you-observe', 'G2-076',
  '«Chi disegna dal vero guarda due volte e disegna una. Prima trovate le parti della piantina, poi fate il vostro disegno e scrivete i nomi.»',
  'Traccia alla lavagna un bastoncino con due foglie uguali e una riga sotto. Che cosa manca, a questa pianta inventata? Chi la corregge aggiunge un pezzo e dice dove sta, sopra o sotto la terra.',
  'Si parte dal basso: che cosa c’è sotto, che cosa porta su l’acqua, che cosa si apre alla luce? Un pezzo per volta, con il dito fermo sul disegno.');
add('3:changes-of-state', 'G3-719',
  '«L’acqua cambia aspetto molte volte al giorno, e ogni volta succede qualcosa al calore. Leggete bene le frasi: il calore arriva o se ne va?»',
  'Strofina forte le mani per dieci secondi e appoggiale alle guance: calore che arriva. Adesso stacca le mani: calore che se ne va. Ripetete i due gesti mentre tu dici «la minestra sta sul fuoco», «il tè si raffredda nella tazza», «la mano tocca la neve», e discutete di quello che non torna.',
  'L’alunno si immagina accanto alla cosa della frase. Ci vorrebbe un fornello o un frigorifero per farla succedere? La risposta indica la strada del calore.');
add('3:skeleton-muscles', 'G3-215',
  '«Sotto la pelle c’è un’impalcatura, e ogni pezzo ha il suo lavoro. Unite ogni osso al compito giusto, poi completate le frasi che seguono.»',
  'Tutti seduti dritti: con due dita cercate sul vostro corpo un osso duro, poi un punto morbido, poi un posto dove ci si piega. Quanti posti che si piegano trovate in un braccio solo?',
  'L’osso si cerca sul proprio corpo, con la mano. Che cosa c’è lì vicino da proteggere, o da portare? Chi resta in dubbio lascia la linea per ultima.');
add('2:with-or-without-electricity', 'G2-072',
  '«Lo stesso lavoro si può fare con una macchina o con le mani. Cercate le coppie e tirate le linee. Le due domande in fondo si fanno da soli.»',
  'Mima un lavoro di casa senza dire niente, prima con le braccia e poi premendo un bottone immaginario. Che lavoro era? Un alunno ne sceglie un altro e lo mima nei due modi.',
  'L’alunno finisce la frase «Serve per…» davanti a un oggetto, poi cerca dall’altra parte chi finirebbe la frase allo stesso modo.');
add('3:energy-sources', 'G3-725',
  '«Alcune fonti di energia tornano da sole, altre un giorno saranno finite. Mettete le X, poi contate le caselle del disegno: sono numeri di esempio.»',
  'Disegna alla lavagna un secchio sotto una fontana e una bottiglia chiusa. Tutti bevono da tutti e due. Quale si riempie ancora? E quale, prima o poi, resta vuota?',
  'La domanda è una: fra cento anni ci sarà ancora, anche se oggi la usiamo? Per il conto delle caselle conviene andare di dieci in dieci.');
add('3:how-a-device-works', 'G3-428',
  '«Una torcia sembra una cosa sola, invece è una squadra. Unite ogni parte al suo lavoro. Sotto c’è un’altra macchina: il campanello.»',
  'Schiaccia con il dito un pulsante invisibile e chiedi alla classe di fare il suono, finché non lo lasci. Che cosa succede dentro, mentre il dito è giù? Si ascoltano tre idee, senza correggerle.',
  'Si immagina di togliere quella parte: che cosa non funzionerebbe più? Se la torcia resta buia o illumina male, c’è già un indizio.');
add('3:mixing-substances', 'G3-024',
  '«Alcune cose nell’acqua spariscono alla vista, altre si vedono ancora. Mettete le X, poi le parole nelle frasi. Oggi si ragiona, non si mescola.»',
  'Racconta di un bicchiere d’acqua in cui cade un sassolino, e poi di uno in cui cade un pizzico di sale. Con le mani, fate vedere che cosa fa ciascuno. Dove sta la differenza?',
  'L’alunno pensa a quando mescola con il cucchiaio: dopo un minuto ne troverebbe ancora i pezzi? Se non ha mai provato, mette un punto di domanda a matita.');
add('3:separate-a-mixture', 'G3-025',
  '«Tre cose mescolate in un barattolo, e una classe che le vuole separate. I passi ci sono tutti, ma in disordine. Numerateli, poi finite il testo.»',
  'Lascia cadere sulla cattedra una gomma, due graffette e un foglietto. Come li separeresti senza usare le dita? Ogni idea vale, anche la più strana, se funziona davvero.',
  'Si cerca il primo passo: che cosa va fatto finché è tutto asciutto? Poi si chiede, dopo ogni passo, che cosa è rimasto insieme e che cosa no.');
add('1:five-senses', 'G1-357',
  '«Cinque sensi, e ogni disegno ha bisogno di uno più degli altri. Guardate, scegliete, tirate la linea fino alla casella.»',
  'Chiudi gli occhi e di’ tre cose di quest’aula che riconosci lo stesso. Adesso tocca a loro, in silenzio: poi si racconta quale senso ha lavorato di più.',
  'L’alunno finge di avere la cosa davanti a sé. Che cosa farebbe per primo: guardarla, toccarla, assaggiarla? Una linea sola per disegno.');
add('3:weather-data', 'G3-864',
  '«Una settimana di temperature, scritta in tabella. Alcune colonne del grafico mancano: disegnatele con il righello. Poi due conti.»',
  'Alza e abbassa la mano davanti alla lavagna, come una colonnina: «Lunedì… martedì…». La classe dice solo «più» o «meno». Dopo cinque giorni, chi sa raccontare com’è andata?',
  'Si cerca prima il numero a sinistra, poi si cammina con il dito fino al giorno giusto. Solo dopo si prende la matita. Per i conti basta la tabella.');
add('3:drinking-water', 'G3-067',
  '«Prima del rubinetto l’acqua ha già incontrato molte persone e molti posti. Unite ogni luogo al suo lavoro e completate le frasi.»',
  'Apri un rubinetto immaginario e fai il rumore. Da dove arriva? E prima? Ogni alunno torna indietro di un passo, finché qualcuno arriva alla montagna o sotto terra.',
  'Conviene chiedersi se in quel posto l’acqua è ancora da bere o è già stata usata. Dopo questa divisione restano poche linee.');
add('3:water-pollution', 'G3-886',
  '«Il lavandino non è un cestino. Per ogni cosa decidete: può andare giù con l’acqua, sì o no? Poi le parole che mancano.»',
  'Disegna un lavandino e una riga che scende, scende, e finisce in un fiume con un pesce. Chi arriva dall’altra parte del tubo? Ogni gruppo gli presta la voce per una frase.',
  'L’alunno immagina il pesce in fondo al tubo: quella cosa, per lui, sarebbe un guaio? Se non sa che cos’è, chiede al compagno che cosa contiene.');
add('3:weather-forecast-online', 'G3-904',
  '«È sabato e bisogna decidere. Leggete bene le ore e i simboli, poi scegliete che cosa conviene fare. Attenzione ai posti sicuri.»',
  'Tamburella con le dita sulla cattedra, prima piano e poi forte, e fermati. Che tempo era? Fatelo tutti insieme, con un tuono finale battuto una volta sola. Dove vorreste essere, in quel momento?',
  'Il dito va sull’ora della domanda e scende fino al simbolo. Per i posti si chiede: sono al coperto e lontano da quello che sta in alto?');
add('3:climate-is-changing', 'G3-166',
  '«Questa è la storia vera di un ghiacciaio italiano. Leggete con calma: le date e i numeri servono dopo, per mettere in ordine e per il conto.»',
  'Fai un passo di un metro davanti alla lavagna. Il ghiacciaio della pagina si è ritirato di più di mille passi così. Da quest’aula, dove arrivereste? Ognuno prova a indovinare un posto.',
  'Si torna al testo e si sottolinea ogni anno che si incontra. Per l’ordine basta guardare quanto è grande il ghiaccio; per il conto si scrivono i due numeri in colonna.');
add('3:same-volume-new-shape', 'G3-124',
  '«L’acqua cambia casa, ma resta tutta? Leggete che cosa fa la classe della pagina con la caraffa, scrivete i numeri e decidete che cosa cambia.»',
  'Prendi un foglio e arrotolalo stretto, poi largo. È cambiato il foglio? E la forma? Ognuno lo ripete con una striscia di carta e lo racconta al vicino.',
  'Nel racconto c’è scritto quanta acqua viene versata: un po’ o tutta? L’alunno cerca la parola e la sottolinea. Da lì si risponde a tutto il resto.');
add('3:life-in-the-soil', 'G3-121',
  '«Con una chiave non si indovina, si risponde. Partite dall’alto, sì o no, e seguite la riga fino alla lettera. Poi ricominciate con un altro animale.»',
  'Pensa un oggetto dell’aula e rispondi soltanto sì o no. Dopo quante domande lo trovano? Le domande che ne eliminano metà sono le migliori: fatele notare.',
  'Un animale per volta, con il dito che non salta nessuna domanda. Se due risposte sembrano buone, si riguarda il disegno e si contano le zampe.');
add('3:fossils', 'G3-600',
  '«Un pesce di moltissimo tempo fa è diventato di pietra, e qualcuno l’ha trovato. Le frasi raccontano come, ma sono mescolate. Poi leggete di Bolca.»',
  'Premi il pollice su una gomma, poi sul dorso della mano: dopo un po’ il segno sparisce. Quando, invece, un segno resta per sempre? Raccogli tre risposte senza dire se sono giuste.',
  'Il pesce era vivo: quella è la prima scena da cercare. L’ultima ha dentro una persona. Le altre tre stanno in mezzo e una prepara l’altra.');
add('3:finnish-rocks', 'G3-164',
  '«Una roccia si riconosce dalle prove, non dal nome. Leggete la tabella riga per riga e poi scoprite chi sta parlando.»',
  'Descrivi un oggetto dell’aula soltanto con tre prove: è duro, non rotola, fa rumore se cade. Chi lo trova prepara tre prove per la classe. Senza nominare il colore è più difficile.',
  'L’alunno mette un righello sotto la riga della tabella. Ogni frase contiene due indizi: si controlla il primo, si scartano le rocce sbagliate, e si passa al secondo.');
add('3:slow-fast-earth-changes', 'G3-922',
  '«La Terra non sta mai ferma, ma ha due velocità. Segnate se il cambiamento è lento o improvviso, poi completate le frasi.»',
  'Muovi la mano lentissima lungo la lavagna, tanto che quasi non si vede, e poi fai uno schiocco. Due modi di cambiare. Chi ne conosce uno per il primo gesto e uno per il secondo?',
  'Si immagina una persona che guarda: le basterebbe un minuto per accorgersene, o dovrebbero guardare anche i suoi nipoti?');
add('3:water-rises-when-immersed', 'G3-255',
  '«Quanto posto occupa un sasso? L’acqua lo dice. Leggete i numeri prima e dopo, calcolate la differenza e rispondete.»',
  'Chiedi a due alunni vicini di stringersi, e fai sedere accanto a loro, per finta, un gigante. Che cosa succede a chi c’era già? L’acqua fa la stessa cosa, ma può andare da una parte sola: quale?',
  'Il conto si fa riga per riga: dal numero più grande si toglie duecento. Chi scrive la somma si chiede se il sasso può essere più grande della caraffa.');
add('3:lungs-and-breathing', 'G3-023',
  '«Dentro e fuori, tutto il giorno, anche di notte. Decidete per ogni frase se l’aria entra o esce. Poi guardate il modello con la bottiglia.»',
  'Mani sulle costole, ai lati. Un respiro normale, senza gare: che cosa fanno le mani? Un altro. Adesso lo racconta chi ha chiuso gli occhi.',
  'L’alunno ripete il gesto della frase, piano, una volta sola, e ascolta se l’aria va o viene. Per il modello si cerca che cosa si gonfia.');
add('3:way-of-the-food', 'G3-217',
  '«Un boccone parte e comincia un viaggio lungo metri. Unite ogni tappa a quello che succede, poi finite le frasi.»',
  'Disegna alla lavagna una linea con quattro fermate, come quella di un autobus, senza nomi. Il passeggero è un pezzo di mela. Alla prima fermata che cosa gli succede? Le altre le scoprono loro.',
  'Si comincia da quello che si è già visto davvero, con uno specchio. Le altre tappe si mettono in fila, dall’alto verso il basso.');
add('3:magnet-poles', 'G3-722',
  '«Due calamite si cercano o si scansano: dipende da quali estremità avete vicine. Leggete le coppie, mettete le X e completate la regola.»',
  'Le tue mani sono due calamite: il palmo è un polo, il dorso è l’altro. Mostrale a due a due e chiedi alla classe di fare il gesto, insieme o lontane. Nessuno sa ancora se ha ragione.',
  'L’alunno scrive N e S su due pezzetti di carta e li avvicina come dice la frase. I due segni sono uguali o no?');
add('3:dynamometer', 'G3-256',
  '«La stessa scatola, cinque modi di spostarla. L’elastico dice quanta forza serve. Leggete la tabella, disegnate le colonne, rispondete.»',
  'Spingi un quaderno sul banco con un dito, poi sollevalo con lo stesso dito. Provate tutti. Quale dei due è più faticoso? Nella tabella ci sono i numeri di una classe che l’ha misurato.',
  'Prima di colorare si fa un puntino all’altezza giusta, colonna per colonna. Le risposte stanno tutte nel grafico finito: più basso, più facile.');
add('3:friction', 'G3-583',
  '«Una macchinina, quattro superfici, sempre la stessa rampa. Disegnate le colonne della prova con il righello e fate i conti.»',
  'Fai scivolare una gomma sul banco con una spinta leggera, poi su un foglio di quaderno. Dove si ferma prima? Ognuno prova sul suo banco e confronta con il vicino.',
  'Il righello va messo sul numero della scala e portato fino alla colonna. Per il conto si cercano le due superfici nominate e si sottrae.');
add('3:uses-of-the-forest', 'G3-049',
  '«Il bosco ci dà molto più del legno per il fuoco. Unite ogni albero a quello che se ne fa, completate e rispondete.»',
  'Batti sul banco, sulla porta dell’armadio, su una matita. Da dove vengono? Chi trova nell’aula una cosa nata in un bosco che nessuno ha ancora detto?',
  'Si pensa a com’è fatto l’oggetto: deve essere leggero, robusto, morbido, o deve suonare bene? Le linee sicure si tirano per prime.');
add('2:who-does-what-in-town', 'G2-757',
  '«In municipio ogni ufficio sta a un piano diverso. Leggete la tabella dell’ingresso e mandate ogni persona al posto giusto.»',
  'La cattedra è l’ingresso del municipio. Un alunno, dal suo posto, dice: «Mi serve un certificato». Tu rispondi male apposta: «Vada in cucina!» Chi sa dove mandarlo davvero?',
  'L’alunno sottolinea nella frase la cosa che serve e la cerca nell’ultima colonna della tabella. Il piano sta sulla stessa riga.');
add('1:media-in-my-day', 'G1-958',
  '«Il pomeriggio di Emma è diviso in caselle di mezz’ora. Colorate secondo i tre colori, contate e rispondete. Poi un pomeriggio inventato e bello.»',
  'Mezz’ora è lunga o corta? Dipende. Nominate una cosa che in mezz’ora finisce subito e una che non finisce mai. Nessuno racconta quanto sta davanti a uno schermo: oggi si parla di Emma.',
  'Prima si fa un puntino colorato accanto a ogni parola, poi si colora. Per contare, ogni casella già presa riceve un segno piccolo.');
add('3:bronze-age-rock-carvings', 'G3-233',
  '«Migliaia di anni fa non si comprava il colore: si cercava. Leggete come facevano, unite e poi osservate bene le due figure.»',
  'Ripassa con la matita un angolo di foglio fino a renderlo scuro, e strofina con il dito. Ecco polvere che colora. Con che cosa potevano farlo, senza matite? Tre idee alla lavagna.',
  'Nel testo si sottolinea con un colore ogni materiale. Per le figure si segue il contorno con il dito: è una linea, una macchia, uno spruzzo?');
add('3:finnish-rock-paintings', 'G3-188',
  '«Le persone della Valcamonica hanno lasciato figure sulla roccia, non parole. Leggete il testo e scoprite che cosa raccontano.»',
  'Disegna tre segni semplicissimi alla lavagna: un cerchio, una linea che ondeggia, un omino. Che cosa può raccontare chi li ha fatti? Ogni gruppo ne ricava una storia diversa, e nessuna si può controllare.',
  'Della figura si dice prima soltanto quello che si vede: quante ruote, quanti uomini, che cosa tengono in mano. Poi si cerca la frase che parla della stessa cosa.');
add('3:child-labour-law', 'G3-079',
  '«Una volta i bambini lavoravano anche in fabbrica. Due leggi hanno cominciato a cambiare le cose. Leggete, scrivete gli anni, rispondete.»',
  'Scrivi alla lavagna «9» e poi «12». Sono due età. Chi ha meno della prima, chi sta in mezzo? La classe guarda i due numeri, e tu leggi il testo ad alta voce, piano, una volta.',
  'L’età del bambino si confronta con quella della legge in vigore in quell’anno: è più piccolo o più grande? Per il conto si parte dall’anno e si sale fino al numero tondo.');
add('3:museum-and-archive', 'G3-417',
  '«Tre persone si occupano del passato, in tre posti diversi. Leggete il testo e riempite la tabella con le sue parole.»',
  'Appoggia sulla cattedra un foglio strappato in quattro. Uno lo trova, uno lo rimette insieme, uno lo conserva. Sono lavori diversi? Che cosa servirebbe a ciascuno?',
  'Una riga della tabella per volta: si cerca il nome nel testo e si legge solo la frase che comincia con quel nome.');
add('3:first-humans', 'G3-230',
  '«Prima di noi ci sono stati altri gruppi umani. Il testo dice chi è arrivato per primo. Leggete i numeri con calma: sono enormi.»',
  'Fai partire il tempo dalla porta: laggiù, due milioni e mezzo di anni fa. La cattedra è oggi. I nostri nonni, dove stanno? Tanto vicini alla cattedra che non si vedono.',
  'Si cerchiano nel testo i nomi dei gruppi e, accanto, il tempo. Chi ha il numero di anni più grande è il più lontano da noi.');
add('3:ice-melts-first-people-north', 'G3-231',
  '«Un gruppo nomade cambia posto con le stagioni. La mappa mostra dove va e che cosa trova. Leggetela come un calendario e rispondete.»',
  'Con due dita cammina sul bordo della cattedra e fermati quattro volte. Perché dovrei ripartire? Ogni fila trova un motivo che non sia «per noia». Poi si guarda la mappa.',
  'Il dito segue le frecce stagione per stagione e legge ad alta voce, piano, che cosa c’è da mangiare. La risposta sta sempre accanto al posto.');
add('3:kinds-of-writing', 'G3-258',
  '«Tre popoli, tre modi di scrivere. Leggete il breve testo e mettete ogni notizia nella sua casella della tabella.»',
  'Traccia alla lavagna un segno che vuol dire «sole», poi la lettera S. Con il primo dici una cosa sola. E con il secondo, quante parole puoi cominciare? Contatene dieci.',
  'Il testo ha una frase per ogni popolo: si cerca il nome, si resta su quella frase e si riempie la riga intera prima di passare alla prossima.');
add('3:inventions', 'G3-736',
  '«Cinque idee che hanno cambiato la vita, sparse su una linea lunghissima. Mettete ogni lettera al suo posto. Dopo ci sono due calcoli e una domanda.»',
  'Apri un quaderno e comincia a copiare una parola, lentamente, sbuffando. Per un libro intero quanto ci vorrebbe? La classe prova a indovinare: giorni, mesi? C’era chi lo faceva per mestiere.',
  'Chi ha più anni sta più lontano da oggi. Si ordinano prima i numeri su un foglietto, dal più grande, e solo dopo si scrivono le lettere.');
add('3:peoples-of-the-sea', 'G3-270',
  '«Si parte per mare. Tracciate la rotta fra i porti della carta, poi leggete che cosa trasporta la nave di Tiro e cerchiate.»',
  'Soffia piano sul palmo della mano: questo è il vento, e la nave parte. Che cosa caricheresti, se nel porto di arrivo non ci fossero alberi? E che cosa vorresti riportare indietro?',
  'Per la rotta si trovano prima i tre nomi e si mette un puntino su ognuno. Per la seconda parte si rilegge il testo: è una cosa caricata alla partenza o portata al ritorno?');
add('3:history-in-media', 'G3-418',
  '«Una scena di un film inventato, piena di sorprese. Per ogni cosa decidete se è vera o inventata. Poi c’è una cosa che nessuno può sapere: perché?»',
  'Con aria seria di’: «Ieri un uomo delle caverne è venuto a comprare il pane». Chi alza la mano? Come fate a sapere che non è vero? Chiedi la prova, non la risposta.',
  'Certe cose non lasciano tracce, e allora resta il dubbio. Per le altre si chiede se allora esisteva già, e chi potrebbe averlo trovato scavando.');
add('3:otzi-and-first-metals', 'G3-132',
  '«Un uomo di più di cinquemila anni fa, e le cose che aveva con sé. Ogni oggetto racconta qualcosa: leggete il testo e unite.»',
  'Posa sulla cattedra tre cose qualunque, per esempio una chiave, un fazzoletto, una penna. Che cosa si capisce di chi le porta? E che cosa, invece, si può soltanto immaginare?',
  'L’alunno finisce la frase: «Se aveva questo, allora sapeva…». Poi cerca fra le risposte quella che dice la stessa cosa con altre parole.');
add('3:childrens-rights', 'G3-708',
  '«I diritti dei bambini hanno un numero, come le stanze. Leggete le storie e scrivete quale articolo serve a ognuna.»',
  'Di’: «Vorrei un cavallo». Poi: «Ho bisogno di un medico». Quale dei due deve essere garantito a tutti? La classe ne aggiunge uno per parte, pensando a bambini di qualunque Paese.',
  'Si cerca nella storia che cosa manca a quel bambino o a quella bambina. Poi si scorre la tabella finché la parola ritorna.');
add('3:map-scale', 'G3-729',
  '«Sulla carta i metri diventano centimetri. Con la scala tornate alle misure vere: leggete bene a quanto corrisponde un centimetro.»',
  'Allarga pollice e indice di un centimetro, circa: sulla carta è questo. Adesso un passo lungo: nella realtà è quest’altro. Quanti passi è larga l’aula? E sulla carta, allora, quanto spazio occupa?',
  'Si contano i centimetri uno per uno e per ognuno si dice ad alta voce «un metro». Per il contrario si parte dai metri e si torna ai centimetri.');
add('3:first-farmers', 'G3-131',
  '«Seminare ha cambiato tutto, una cosa dopo l’altra. Leggete il testo, poi unite ogni causa al suo effetto.»',
  'Comincia tu: «Piove, quindi…». Un alunno finisce, e il suo finale diventa il nuovo inizio. Dopo cinque passaggi dove siete arrivati? Ogni «quindi» deve stare in piedi.',
  'L’alunno legge la causa, dice «quindi» e prova tutte le fini, una alla volta, sottovoce. Quella che suona strana non è la sua.');
add('3:continents-oceans', 'G3-396',
  '«Il mondo intero su una pagina, e ogni numero ha un nome. Trovate prima la terra, poi l’acqua, e scrivete.»',
  'Con le mani fai una palla grande: la Terra. Dove mettiamo il ghiaccio? E l’Italia, sopra o sotto la metà? Ognuno la cerca sulla pagina e ci mette un dito.',
  'Si parte dall’Europa, che conosciamo, e si va verso i vicini: che cosa c’è a sud? E a est? Gli oceani si trovano dopo, fra un continente e l’altro.');
add('3:hunebedden', 'G3-068',
  '«Questa è la Sardegna, con tre torri molto antiche. Leggete la carta e poi mettete in ordine tre fatti lontanissimi fra loro.»',
  'Con cinque gomme prova a fare una torre senza colla, mentre la classe ti dà consigli. Perché sta su? Gli abitanti antichi della Sardegna ci sono riusciti con pietre enormi, senza cemento.',
  'Per le distanze si misura a occhio con due dita aperte, da un punto all’altro. Per l’ordine, il fatto con più anni sta più indietro nel tempo.');
add('3:why-people-write', 'G3-257',
  '«La scrittura non è nata in un giorno. Mettete in ordine i passi, dal primo oggetto fino ai segni, e poi unite.»',
  'Fai cadere quattro gomme in un astuccio e chiudilo. Fra un mese, chi saprà quante erano senza aprirlo? Che cosa si potrebbe lasciare fuori, per ricordarselo?',
  'Si cerca che cosa c’era quando nessuno disegnava ancora. Poi ogni passo semplifica quello di prima: dal più lento al più rapido.');
add('2:family-relationships', 'G2-362',
  '«Otto indovinelli sulla famiglia di Luca. Luca è inventato, e la sua famiglia pure. La stessa parola può servire più di una volta.»',
  'Alla lavagna scrivi «Luca» in basso e due righe che salgono. Chi sta lassù? E accanto? La classe aiuta a mettere le parole, sempre per Luca: di casa nostra, oggi, non si parla.',
  'L’indovinello si legge al contrario, dall’ultimo nome al primo, e a ogni «di» si fa un passo sullo schema. Dove ci si ferma c’è la risposta.');
add('3:twenty-regions-of-italy', 'G3-272',
  '«Otto regioni senza nome e otto città. Scrivete il numero di ogni regione, poi unite ciascuna al suo capoluogo.»',
  'Di’ una città e chiedi: «È una regione?» Poi il contrario. Dopo tre giri, chi spiega la differenza a chi si è confuso? Una contiene l’altra, come l’astuccio contiene la penna.',
  'Sulla carta alcune città sono già scritte vicino alla loro regione: si trovano quelle e si segue il numero. Le isole sono le più facili da riconoscere.');
add('3:landmarks-nature-and-technique', 'G3-205',
  '«Cinque luoghi italiani che tutto il mondo vuole proteggere. Cercateli sulla carta con il loro numero e scrivete in quale regione stanno.»',
  'Se potessi salvare un solo luogo d’Italia, quale? Un minuto per pensarci, poi a coppie. Chi ha detto un posto lontano? Chi un posto che si raggiunge a piedi?',
  'Il numero del luogo si cerca prima sulla carta. Poi si guarda quale nome di regione è scritto più vicino.');
add('2:choose-the-medium', 'G2-422',
  '«Un messaggio in disordine e uno a cui manca qualcosa. Mettete a posto il primo, scoprite che cosa manca nel secondo e riscrivetelo in modo gentile.»',
  'Avvicina la mano all’orecchio come un telefono: «Alle sei. Ciao». E riaggancia. Chi era? Che cosa devo fare, alle sei? La classe elenca che cosa avrebbe voluto sapere.',
  'L’alunno finge di ricevere il messaggio: capisce chi scrive? Capisce quando? Ogni domanda senza risposta indica un pezzo che manca.');
add('3:grid-map', 'G3-616',
  '«Una pianta della città divisa in caselle. Ogni posto ha una lettera e un numero, sempre in quest’ordine. Trovateli e scrivete.»',
  'Le file dei banchi sono numeri, le colonne lettere. Chiama «B, due» e chi sta lì alza la mano. Dopo quattro chiamate le fa un alunno. Chi ha risposto per sbaglio aiuta a capire perché.',
  'Un dito scende dalla lettera, l’altro parte dal numero, e si incontrano nella casella. Prima si scrive la lettera, subito, per non scambiarle.');
add('3:ways-to-decide', 'G3-709',
  '«Le votazioni sono finite: adesso si apre la scatola e si conta. Contate le schede, completate il verbale e controllate il totale.»',
  'Piega un foglietto in quattro e mostralo chiuso. Chi sa che cosa c’è scritto? Nessuno, e va bene così. Perché, secondo voi, chi conta lo apre davanti a tutti?',
  'Ogni scheda contata riceve un segno, così nessuna si conta due volte. Il totale dei voti, con bianche e nulle, deve tornare con il numero delle schede.');
add('3:symbols-homeland-community', 'G3-273',
  '«Uno stemma racconta una città con un disegno. Guardate bene i segni, uniteli e cercate che cosa vogliono dire.»',
  'Alla lavagna traccia uno scudo vuoto. Se fosse lo stemma di questa scuola, che cosa ci metterebbe la classe? Due segni al massimo, e ognuno con un perché.',
  'Spesso il nome della città, o una storia antica, è nascosto nel disegno. Si dice ad alta voce che cosa si vede, e poi si rileggono le scelte.');
add('3:neighbours-and-europe', 'G3-073',
  '«Quattro Paesi toccano l’Italia, e ognuno ha la sua capitale. Unitele. Poi trovate la direzione, partendo da Milano.»',
  'Con il braccio indica il nord dell’aula, dove vuoi tu, e fai dire gli altri tre punti. Il tuo banco è Milano. Chi abita alla tua destra? Chi davanti?',
  'Il dito sta su Milano e guarda la freccia della carta. Poi si sposta piano verso la capitale: sta andando in su, di lato, o tutte e due le cose?');
add('3:craft-to-factory', 'G3-427',
  '«Una scarpa può nascere in una bottega o in una fabbrica. Decidete di chi parla ogni frase, poi mettete in ordine il lavoro.»',
  'Fai finta di cucire una suola, lentissimo, e poi di premere un bottone a ritmo, sempre lo stesso gesto. Chi dei due sa fare la scarpa intera? Chi ne fa di più in un giorno?',
  'Nella frase si cerca un indizio: poche o tante, uguali o su misura, una persona o molte? Per l’ordine si pensa che cosa deve già esserci.');
add('3:jobs-for-everyone', 'G3-429',
  '«I nomi dei mestieri cambiano quando a farli è una donna o un uomo. Scrivete l’altra forma. Alcuni nomi, invece, restano uguali.»',
  'Di’ «il giardiniere» e la classe risponde con l’altra forma. Poi «il panettiere», poi «la scrittrice». Dove le voci si confondono, fermati: è lì che la lingua sta cambiando.',
  'Si mette davanti «una donna che…» oppure «un uomo che…» e si prova ad alta voce. Spesso la fine della parola è la stessa di altre già conosciute.');
for (const pack of ["itsci3-settimana-2","itsci3-settimana-9","itsci3-settimana-23"]) byPack(pack, '1:materials-recycling', 'G1-364',
  '«Di che cosa è fatta? Nel riquadro ci sono cinque parole: leggiamole insieme. Ne scrivete una su ogni riga, e la stessa parola può servire due volte.»',
  'Bussa con le nocche sulla cattedra, sull’armadio e su un quaderno. A occhi chiusi si riconoscono? Ogni materiale ha una voce sua. Poi leggete a turno le parole del riquadro.',
  'Chiedi: «Se cade per terra, si rompe, si ammacca, si piega o non succede niente?» Chi scrive con fatica copia soltanto le prime tre lettere e dice il resto.');

module.exports = { loc: 'it', points };

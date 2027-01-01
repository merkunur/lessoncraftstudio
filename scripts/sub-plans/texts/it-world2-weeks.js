'use strict';
/**
 * Italian substitute lessons (lezioni di supplenza), scienze, storia, geografia and educazione civica, classe seconda: the texts by worksheet type (it-units-world-2, 2027-01-01). Every text was written beside the printed text of ALL copies
 * of its type that lie in a pack of this lane and is true of each of them. No answer, no picture and no word of a page is given away. The substitute is spoken to as «tu», without gender; « … » is what is said to the class. The types of
 * classe prima keep their texts; six of them read aloud to children who cannot read yet and have a text for this class here.
 */
const points = {}, add = (point, type, say, first, stuck) => { const P = (points[point] = points[point] || {}); (P.byType = P.byType || {})[type] = { say, first, stuck }; };
/** a type that has a text of classe prima: its text for one pack of classe seconda */
const byPack = (pack, point, type, say, first, stuck) => { const P = (points[point] = points[point] || {}), B = (P.byPack = P.byPack || {}); if (B[pack]) throw new Error(pack + ' ' + point + ' twice'); B[pack] = { say, first, stuck }; };

add('2:three-soils-and-water', 'G2-283',
  '«Una classe ha versato la stessa acqua su tre suoli. I numeri della prova sono già lì: colorate i quadretti, trovate il più veloce e poi leggete le domande.»',
  'Disegna alla lavagna una fila di dieci quadretti e scrivi 10 ml nel primo. Quanti quadretti servono per 60? E per 100? Chi lo sa viene a colorarli, e la classe conta con lui.',
  'Si copre la tabella con un foglio e si scopre un suolo alla volta. Dieci millilitri, un quadretto: l’alunno conta per dieci con le dita. Più acqua è passata, più quel suolo ha fretta.');
add('2:protect-five-senses', 'G2-884',
  '«Occhi, orecchie, naso, lingua e pelle lavorano tutto il giorno. Leggete che cosa fanno questi bambini: aiuta i sensi o li rovina? Poi scegliete un consiglio per loro.»',
  'Parla pianissimo per tre frasi e poi di’ la quarta con voce normale. Che cosa hanno fatto le orecchie? E il corpo, si è sporto in avanti? I sensi si stancano anche quando non ce ne accorgiamo.',
  'Si trova prima di quale senso parla la frase e lo si tocca con un dito. Poi si immagina che la cosa duri un’ora: come starebbe quell’occhio, o quell’orecchio?');
add('2:evaporation-diary', 'G2-744',
  '«Due bicchieri uguali, uno aperto e uno coperto, guardati per giorni. Leggete i centimetri e fate il conto: quanta acqua manca? Poi ragionate sulle due domande.»',
  'Passa un dito umido sulla lavagna e non dire niente. Tutti fissano la striscia finché non sparisce. Chi l’ha asciugata? Le idee si ascoltano, la spiegazione la cercheranno nella scheda.',
  'L’alunno mette un dito sul primo numero e uno sull’ultimo, sempre dello stesso bicchiere. Di quanto è sceso? Poi fa la stessa cosa con l’altro e confronta.');
add('2:thermometer-celsius', 'G2-902',
  '«Quattro termometri, ma attenzione alle tacche: ogni lineetta ne vale due. Leggete dove si ferma il rosso e scrivete i gradi. Sotto c’è una domanda per confrontarli.»',
  'Contate di due in due da venti fino a trenta, alzando ogni volta una spalla. Poi disegna alla lavagna un pezzetto di scala con quattro lineette fra 10 e 20. Quale numero sta sulla seconda?',
  'Un righello messo di traverso all’altezza del rosso. Si cerca il numero scritto appena sotto e da lì si sale: due, due, due. Il dito si ferma dove si ferma il righello.');
add('2:what-rots', 'G2-023',
  '«Sotto terra il tempo lavora, ma non allo stesso modo per tutti. Nella tabella c’è quello che è rimasto. Leggetela bene e mettete in ordine, poi rispondete.»',
  'Sbriciola fra le dita un ricciolo di matita temperata. Adesso prova con il temperamatite. Che differenza! La classe cerca altre due cose dell’astuccio: una che si rovina e una che resiste.',
  '«Niente», «metà», «tutto»: l’alunno fa vedere ogni parola con le mani, da vicine a lontane. Poi mette in fila le cose guardando soltanto quanto spazio c’è fra le mani.');
add('2:seeds-on-the-move', 'G2-600',
  '«Le piante non hanno gambe, eppure i loro semi vanno lontano. Ogni seme ha il suo modo. Leggete i nomi, pensate a com’è fatto e segnate il viaggio.»',
  'Lascia cadere due striscioline di carta: una tesa, una piegata a elica. Quale resta più tempo in aria? Fatelo ripetere a qualcuno dal posto. La forma cambia il viaggio.',
  'Com’è il seme: leggero, con gli uncini, chiuso in un frutto dolce, grande e galleggiante? Se l’alunno non l’ha mai visto, legge il nome a un compagno e decidono insieme.');
add('2:animal-signs-in-the-forest', 'G2-017',
  '«Gli animali del bosco si nascondono, ma lasciano messaggi. Leggete ogni segno: qualcuno ha mangiato, è passato o abita lì? Poi c’è una storia breve da leggere.»',
  'Racconta quello che vedi sulla cattedra come se fossi un investigatore: «Una tazza vuota, una matita consumata, una briciola. Qui qualcuno…» La classe finisce la frase in tre modi diversi.',
  'L’alunno si chiede che cosa stava facendo l’animale un momento prima. Se stava masticando, se camminava o volava, se tornava a dormire.');
add('2:forest-species-hunt', 'G2-742',
  '«Piante e animali del bosco sono finiti in un solo elenco. Separateli, e guardate anche chi ha le ali. In fondo due indovinelli: leggeteli due volte prima di cerchiare.»',
  'Di’ a bassa voce un nome del bosco. Chi pensa che possa spostarsi da solo muove le dita, chi pensa che resti fermo appoggia le mani sul banco. Fate così con quattro nomi che scegli tu, fuori dalla scheda.',
  'Un nome sconosciuto si tiene per ultimo. Per gli indovinelli si sottolinea una parola sola, quella che descrive, e si prova a disegnarla in piccolo accanto.');
add('2:organs-in-my-body', 'G2-018',
  '«Dentro di noi c’è una squadra che non si ferma mai. Trovate gli organi nella figura e scrivete le lettere. Poi leggete un lavoro e scegliete chi lo fa.»',
  'Due dita sul polso, in silenzio, per mezzo minuto. Chi sente battere qualcosa alza il mento. Poi una mano sulle costole: che cosa si muove quando si respira? Nessuno conta ad alta voce.',
  'Si appoggia la mano sul proprio corpo all’altezza giusta: testa, petto, pancia. In quella zona quanti organi ci sono sul disegno? Ne restano due o tre fra cui scegliere.');
add('2:milk-teeth-and-adult-teeth', 'G2-064',
  '«I denti non fanno tutti lo stesso lavoro: leggete le tre parole in alto, poi decidete chi si impegna di più. Alla fine una storia da mettere in ordine, con i numeri.»',
  'Ognuno mastica un pezzo di pane che non c’è, lentissimo. Dove lo porta la lingua? E prima di mandarlo giù, che cosa succede? Un alunno racconta il viaggio, gli altri lo rifanno.',
  'Le tre parole in alto si rileggono con un gesto: le dita come forbici, la mano che tira, due pugni che schiacciano. Poi si cerca lo stesso gesto nella frase.');
add('2:water-on-earth', 'G1-074',
  '«La stessa acqua può cadere, gelare, scorrere o restare dura per anni. Leggete i nomi e dite com’è in quel momento. Sotto ci sono due scene da indovinare.»',
  'Alza un pugno chiuso e poi una mano aperta con le dita che tremolano. Quale è l’acqua del rubinetto e quale quella del freezer? Poi un alunno racconta un posto con dell’acqua, e la classe risponde con la mano.',
  'Si immagina di metterci sopra un dito: resta fuori o si bagna subito? E se la si versasse in un bicchiere, prenderebbe la sua forma?');
add('2:dissolving', 'G2-691',
  '«Qualcosa va nell’acqua, si mescola, si aspetta un minuto. E poi? Leggete i nomi e pensate a dove la ritrovereste. Le due domande in basso si leggono con calma.»',
  'Chiedi che cosa succede quando si gira il cucchiaino in una tazza di tè zuccherato. Si vede ancora lo zucchero? Si sente? Un alunno fa il gesto, un altro racconta come un telecronista.',
  'Se l’alunno ha visto la cosa vera in cucina, parte da quel ricordo. Altrimenti pensa al peso e ai granelli: starà sotto, starà sopra, o l’occhio non la troverà?');
add('2:water-is-liquid', 'G2-690',
  '«Solido o liquido? Sembra facile finché non si guardano le prove. Leggete le parole, segnate, e poi leggete due piccoli esperimenti che potete fare anche con la testa.»',
  'Sposta la tua borraccia chiusa da un lato all’altro della cattedra. Il contenitore è rimasto uguale: e quello che c’è dentro? Inclinala. La classe descrive con le mani che cosa vede fare all’acqua.',
  'Domanda numero uno: se lo appoggio sul banco, tiene la sua forma? Domanda numero due: se lo verso in un piatto, che cosa fa?');
add('2:wind-is-moving-air', 'G2-071',
  '«Il vento ha un nome che dice da dove arriva, non dove va. Guardate le frecce, completate le frasi e poi cercate i nomi dei venti nel testo.»',
  'Soffia piano sul dorso della tua mano. Da che parte è venuto il soffio? Adesso ognuno soffia sulla propria, prima dal lato del pollice e poi da quello del mignolo. La mano sente da dove arriva.',
  'Il dito va sulla coda della freccia, non sulla punta. Da lì si scivola fino alla lettera più vicina e si dice il suo nome intero.');
add('2:clean-air', 'G2-900',
  '«L’aria non si vede, ma quello che facciamo le cambia la vita. Leggete le azioni: quali la sporcano e quali la aiutano? Poi c’è una domanda per tutti noi.»',
  'Tutti inspirano dal naso contando fino a tre e soffiano fuori contando fino a cinque. Quante volte lo facciamo mentre finisce questa lezione? Ognuno scrive una stima su un foglietto e la tiene per sé.',
  'L’alunno cerca se nella scena c’è qualcosa che brucia o fa fumo. Se non c’è, si chiede chi, in quella scena, sta risparmiando un po’ di fumo agli altri.');
add('2:day-and-night', 'G2-368',
  '«Il Sole illumina sempre una metà della Terra. Nel disegno guardate prima dov’è lui, poi i punti con il numero: lì è giorno o è notte?»',
  'Fai un puntino a matita su una gomma e mettila davanti alla luce del telefono: una parte è chiara, una è scura. Gira la gomma piano. Il puntino passa da una parte all’altra, ma il telefono non si è mosso.',
  'Con la matita si fa un tratto leggero in mezzo alla Terra, dall’alto al basso. Chi sta dalla parte del Sole? Chi gli volta le spalle? Poi si guarda un numero per volta.');
add('2:weather-signs', 'G2-136',
  '«Molto tempo fa la gente guardava il cielo e inventava proverbi. Questa classe ne ha controllato uno per dieci volte. Contate quante volte ha avuto ragione, poi rispondete.»',
  'Nascondi una gomma in una delle due mani, tre volte. Prima di aprirle la classe dice quale. Quante volte ci ha preso? Indovinare spesso non vuol dire indovinare sempre.',
  'Si barra un giorno alla volta mentre lo si conta. Alla fine i due numeri insieme devono fare dieci: se non torna, si ricomincia dal primo giorno.');
add('2:melt-freeze-back', 'G2-596',
  '«Una storia di caldo e di freddo, tutta mescolata. Trovate la prima frase e andate avanti con i numeri. Poi due parole difficili trovano il loro posto.»',
  'Le mani strette intorno a un pezzetto di gomma per un minuto: è ancora uguale? La gomma sì. Chi conosce qualcosa che in mano cambierebbe? Tre esempi alla lavagna, e accanto una freccia verso il caldo.',
  'Si cerca la frase che non può venire dopo nessun’altra. Poi si va avanti chiedendo ogni volta: adesso è duro o è molle? La frase seguente deve andare d’accordo.');
add('2:tool-safety', 'G2-699',
  '«Le forbici non sono pericolose da sole: dipende da come si usano. Leggete che cosa fanno questi bambini e decidete. Poi scegliete la regola che manca.»',
  'Nomina un attrezzo che taglia, uno che stringe e uno che misura. La classe li mima dal posto, piano. Quale usereste soltanto con un adulto accanto, e perché?',
  'Si guarda chi sta vicino a quel bambino. Potrebbe farsi male qualcuno, anche fra dieci minuti? Se la risposta è no, l’attrezzo è stato trattato bene.');
add('2:describe-materials', 'G2-584',
  '«Materiali: qualcuno lascia passare lo sguardo, qualcuno no. Segnate. Poi ci sono tre frasi e tre parole precise da mettere al posto giusto.»',
  'Tieni un foglio di quaderno davanti a una scritta grande, poi una cartellina di plastica. Si legge ancora? E se il foglio sta proprio attaccato alla scritta? Qualcosa cambia, e vale la pena dirlo bene.',
  'L’alunno immagina un amico che fa una smorfia dall’altra parte. La vedrebbe? Per le parole precise prova il gesto: piego, accarezzo, premo.');
add('2:simple-machines', 'G2-746',
  '«Ci sono macchine senza motore che usiamo tutti i giorni. Tre nomi in alto, e sotto delle scene: quale macchina sta lavorando? Segnate e poi rispondete.»',
  'Solleva il bordo di un libro pesante con un dito, poi infila sotto un righello e premi dall’altra parte. Hai faticato di meno? Un alunno descrive quello che è successo, senza cercare ancora il nome.',
  'Che cosa si muove nella scena, e come? Gira, sale lungo una cosa storta, oppure una parte va giù e l’altra va su? Il movimento dice già quasi tutto.');
add('2:battery-or-socket', 'G2-073',
  '«Le cose elettriche mangiano in modi diversi. Chi ha una pila dentro, chi sta attaccato al muro, chi si ricarica? Pensate a quando le usate e segnate.»',
  'Cercate con gli occhi tutte le prese e tutti i fili dell’aula. Nessuno si alza e nessuno tocca. Quanti ne avete trovati? Ci sono anche cose che funzionano senza filo: quali?',
  'Chiedi: «Lo posso portare in giardino mentre funziona? E ogni tanto devo attaccarlo?» Con due sì e no si arriva alla colonna.');
add('2:from-milk-to-cheese', 'G2-123',
  '«Dal secchio alla tavola un formaggio fa molta strada. Le sei fasi sono sparse: leggetele tutte prima di scrivere il numero 1. Poi c’è una parola nuova da scegliere.»',
  'Pulite insieme un tavolo che non c’è: prima si sparecchia, poi si passa la spugna, poi si asciuga. E se si asciugasse prima? Le fasi di un lavoro non si scambiano quasi mai.',
  'Ogni frase contiene una cosa che prima non c’era. Da quale frase viene fuori? Seguendo le cose, e non i numeri, la fila si costruisce da sola.');
add('2:save-water-energy', 'G2-694',
  '«Lorenzo e il suo rubinetto: un po’ di lettura e un po’ di calcolo. Sottolineate i numeri del testo, fate i conti e scoprite che cosa si può risparmiare.»',
  'Contate insieme fino a venti muovendo le dita come uno spazzolino. Quanto durerebbe lavarsi i denti così? Troppo poco! E intanto l’acqua, se nessuno la ferma, dove va?',
  'Un disegnino per ogni minuto, con i litri scritti dentro. Si sommano i disegnini. Per il risparmio si confrontano i due numeri: quanti ne avanzano?');
add('2:materials', 'G2-348',
  '«In ogni riga c’è un intruso. Non guardate il colore o la forma: pensate a che cosa è fatta ogni cosa. Tre vanno insieme, una no.»',
  'Alza tre cose dell’astuccio e una della tua borsa. Tre hanno qualcosa in comune. La classe fa domande, tu rispondi solo sì o no, finché qualcuno capisce qual è la regola.',
  'L’alunno dà un nome al materiale di ogni figura, sottovoce. Quando dice per tre volte la stessa parola, quella che resta è sospetta.');
add('2:avoid-waste', 'G2-693',
  '«Tre merende viste da vicino, anzi dal cestino. Quante cose si buttano dopo averle mangiate? Contate per ogni merenda, scrivete e confrontate. Le bucce non si contano.»',
  'Disegna alla lavagna un cestino vuoto. La classe nomina cose che ci finiscono in una mattina di scuola, e tu fai una crocetta per ognuna. Quali potevano servire ancora una volta?',
  'Si mette un dito su ogni figura: dopo la merenda va buttata, lavata o usata di nuovo? Solo le prime ricevono una crocetta e si contano.');
add('2:meadow-plants', 'G2-696',
  '«Siamo in un prato, ma i fiori non hanno l’etichetta. Ci sono gli indizi: leggeteli e cerchiate il nome. Alla fine una domanda sul prato intero.»',
  'Descrivi una cosa dell’aula come se fosse un fiore: «Ha quattro gambe sottili e un petalo solo, piatto». La classe indovina. Poi lo fa un alunno, sempre con due indizi, mai uno solo.',
  'Nell’indizio ci sono un colore o una forma: si sottolineano. Poi si guarda quale dei tre nomi non può andare, e si toglie.');
add('2:small-animals-in-the-grass', 'G2-743',
  '«Nell’erba camminano, strisciano e corrono animali piccolissimi. Quante zampe hanno? Contatele con la punta della matita e mettete la X nella colonna.»',
  'Le mani diventano animaletti sul banco: con tre dita per mano le zampe sono sei, con quattro sono otto. E con i pugni chiusi? Camminate piano, poi fermatevi tutti insieme.',
  'Si conta un lato solo e si raddoppia. Attenzione alle antenne: stanno sulla testa e non servono per camminare.');
add('2:be-a-pollinator', 'G2-601',
  '«Il polline deve viaggiare da un fiore all’altro. A volte lo porta un insetto, a volte il vento. Leggete la spiegazione in alto, poi decidete per ogni pianta.»',
  'Passa un dito sulla polvere di gesso e poi appoggialo su un quaderno scuro: che cosa è rimasto lì sopra? L’ape fa così, ma lei cerca da mangiare e non se ne accorge.',
  'Colore, profumo, nettare: se la frase ne nomina uno, quel fiore sta chiamando qualcuno. Se non nomina niente di questo, chi resta?');
add('2:plants-light-water', 'G2-903',
  '«Quattro vasi e dieci giorni di attesa. Ogni pianta ha avuto cose diverse. Leggete i segni vicino ai vasi, scrivete sì o no e poi guardate come stanno.»',
  'Disegna alla lavagna un sole e una goccia, poi barrane uno con una croce. Che cosa vuol dire questo cartello? Chi inventa il segno per «un cucchiaio al giorno»? In un esperimento i segni si leggono prima delle piante.',
  'Una riga della tabella per volta, con il resto coperto. Si guarda solo un segno: c’è o è barrato? Soltanto alla fine si alza lo sguardo sulle foglie.');
add('2:animal-senses', 'G2-067',
  '«Gli animali sentono il mondo in modi che noi non abbiamo. Leggete che cosa fanno e scoprite quale senso stanno usando. Poi una domanda su una parola.»',
  'Strofina due fogli sotto la cattedra, dove nessuno vede. Chi ha girato la testa? Una lepre avrebbe girato soltanto le orecchie. Provate a muovere le vostre: a qualcuno riesce appena.',
  'Nella frase c’è una parte del corpo, oppure c’è quello che l’animale riceve: un verso, un movimento, un odore. Si sottolinea e si tocca sul proprio viso la parte che farebbe lo stesso.');
add('2:body-parts-food-water-air', 'G2-857',
  '«Ognuno mangia con quello che ha: un becco, dei denti, una proboscide. Segnate per ogni animale. Poi immaginate che il becco sia un attrezzo: a quale somiglia?»',
  'Prendi una gomma dalla cattedra con due matite, come se fossero bastoncini. E una briciola? E un foglio? Ogni attrezzo va bene per una cosa sola. Due alunni provano dal posto.',
  'Si copre il corpo dell’animale e si guarda soltanto il muso. È duro e a punta, è una bocca che si apre, oppure è un tubo sottile?');
add('2:food-chains', 'G2-698',
  '«Chi mangia chi? La freccia vuol dire “è mangiato da”. In ogni catena manca un animale: cercatelo. Alla fine ne inventate una voi, cominciando da una pianta.»',
  'Alla lavagna: «pane → bambino». Si legge ad alta voce con le parole della freccia. E al contrario, che cosa direbbe? La classe ride, e intanto ha capito da che parte si legge.',
  'Il dito va su chi viene subito prima del posto vuoto: chi lo mangia? Poi su chi viene dopo: e lui, chi potrebbe mangiare? L’animale che manca deve andare bene a tutti e due.');
add('1:repair-school-things', 'G1-190',
  '«Una pagina strappata si può salvare, ma i gesti hanno un ordine. Leggete le quattro frasi e mettete i numeri. Poi guardate le cose in basso: quali lavorano ancora?»',
  'Strappa piano l’angolo di un foglio già usato e chiedi che cosa faresti per prima cosa. Ognuno lo dice al compagno. Lo scotch resta sulla cattedra: la pagina la riparano loro, con i numeri.',
  'L’alunno fa i gesti nell’aria, uno dopo l’altro, con una pagina che non c’è. Per le cose in basso la domanda è una: posso scriverci, cancellarci o misurarci ancora?');
add('1:cup-telephone', 'G1-628',
  '«Due bicchieri e uno spago: così si costruisce un telefono senza batteria. Mettete in ordine le quattro fasi, poi scegliete le parole per le due frasi.»',
  'Appoggia l’orecchio al banco e gratta il legno con un dito, piano, all’altra estremità. Lo sentite? Provate tutti, a coppie: uno gratta, uno ascolta. Il suono ha bisogno di una strada.',
  'Due dita per parte tengono un elastico o una striscia di carta, prima lenti e poi tirati. Poi rilegge la frase e cerca la parola che descrive lo stato dello spago.');
add('1:see-with-light', 'G1-629',
  '«Immaginate una stanza senza finestre. Chi fa luce da solo, e chi aspetta che qualcuno gliela mandi? Guardate le figure e cerchiate sì o no.»',
  'Spegni la luce e fai brillare lo schermo del telefono verso il soffitto. Che cosa si vede meglio, adesso? Copri il telefono con la mano. Dove sono finite le cose che si vedevano?',
  'L’alunno mette la cosa della figura in un armadio chiuso, con la fantasia. Dentro, la vedrebbe ancora? Se due compagni non sono d’accordo, ognuno dice il suo perché.');
add('1:sow-and-plant', 'G1-955',
  '«Un ravanello comincia molto prima del piatto. Qui la sua storia è mescolata: leggete tutte le frasi, poi scrivete i numeri. Sotto mancano tre parole.»',
  'Sul banco vuoto si coltiva per finta: le dita fanno la terra, un pizzico di niente è il seme. Racconta tu i gesti mentre li fanno, ma sbagliane uno apposta. Chi se ne accorge ti corregge.',
  'Si cercano prima i due estremi: come comincia la storia, come finisce. In mezzo restano poche frasi, e per ognuna l’alunno si chiede che cosa deve essere già successo.');
add('1:habitats-needs', 'G1-206',
  '«Che cosa c’è nel piatto di questi animali? Alcuni mangiano soltanto piante, altri mangiano altri animali. Tirate le linee con calma, senza incrociarle troppo.»',
  'Apri e chiudi la mano come una bocca che strappa l’erba, poi come una che afferra. Con quali denti si fa il primo lavoro? E il secondo? Ognuno lo prova con la propria mascella, senza rumore.',
  'Se non si sa che cosa mangia, si guardano la bocca, le zampe e il posto dove vive. Chi resta nel dubbio fa una linea leggera e chiede al compagno.');
add('1:puddle-to-ocean', 'G1-899',
  '«L’acqua ha tanti nomi: cambia se è grande o piccola, se corre o se sta ferma. Guardate le figure, leggete i nomi e unite. Poi finite le due frasi.»',
  'Disegna alla lavagna una linea che serpeggia e un cerchio chiuso. In quale dei due l’acqua viaggia? Chi può indicare con il dito da che parte va? Nell’altro che cosa fa?',
  'L’alunno risponde a due domande davanti a ogni figura: si vede l’altra riva? L’acqua va da qualche parte? Con due risposte i nomi possibili sono già pochi.');
add('1:animal-products', 'G1-751',
  '«Tre regali degli animali, e tante cose che nascono da lì. Da che cosa comincia ognuna? Leggete, unite, e in fondo scrivete la parola che manca.»',
  'Scrivi alla lavagna «maglione». Da dove viene? E prima? E prima ancora? Ogni passo all’indietro è una freccia, finché si arriva a qualcuno con quattro zampe.',
  'La cosa finita si racconta al contrario: com’era prima di essere così? Morbida, liquida, con il guscio? Basta una di queste parole per scegliere la strada.');
add('1:rocks-soil-water-uses', 'G1-875',
  '«Acqua, sassi, terra: li calpestiamo e quasi non li guardiamo. Qui fanno un lavoro. Quale dei tre serve, riga per riga? Mettete la X.»',
  'Chiedi se in quest’aula c’è qualcosa che un tempo stava sotto i piedi. Il muro? Il vetro? Il gesso? Lasciate tre idee alla lavagna con un punto di domanda.',
  'Per ogni riga l’alunno chiude gli occhi e immagina di togliere l’acqua, poi i sassi, poi la terra. Quando la scena non funziona più, ha trovato la casella.');
add('1:body-parts', 'G1-356',
  '«Sulla figura ci sono dei numeri, e ogni numero vuole una parola. Una lettera per casella: se avanzano caselle, la parola è un’altra. Scrivete con calma.»',
  'Dite insieme le parti del corpo partendo dai capelli e scendendo, senza saltarne. A metà strada cambia direzione: si risale! Chi perde il filo riparte dal punto che tocca con la mano.',
  'Si contano le caselle e poi le lettere, battendole sulle dita. Se il nome è più lungo del posto, forse c’è una parola più precisa per quel punto.');
add('1:animal-classes-coverings', 'G1-201',
  '«Mammiferi, uccelli, rettili: tre famiglie grandissime. Guardate com’è fatto ogni animale e tirate la linea fino al suo gruppo.»',
  'Di’ tre indizi, uno alla volta, e lascia silenzio in mezzo: «Ha la pelle coperta di pelo. Beve il latte da piccolo. Ha quattro zampe». Dopo ogni indizio la classe alza un dito se i candidati sono ancora tanti.',
  'Si guarda che cosa copre la pelle. Poi si pensa a come nasce. Non conta dove vive: in acqua, per esempio, ci sono animali di gruppi diversi.');
add('1:landforms-water-weather', 'G1-854',
  '«Quattro paesaggi e quattro nomi. Uniteli. Poi leggete le cose della tabella: dove le trovereste più facilmente?»',
  'Fai un percorso con la mano sul bordo della cattedra: piatto, piatto, poi una salita dolce, poi una ripida. Che cosa stai attraversando? La classe dà un nome a ogni pezzo del viaggio.',
  'L’alunno cerca con il dito la linea più alta del disegno. È diritta, arrotondata o appuntita? Per la tabella si chiede chi lavora lì e su che cosa appoggia i piedi.');
add('1:many-jobs-one-good', 'G1-855',
  '«Prima di arrivare sul tavolo, il pane passa da tante mani. Leggete le cinque frasi, trovate chi comincia e scrivete i numeri. Poi finite le frasi e disegnate.»',
  'Passa un libro dalla prima fila all’ultima: ognuno che lo tocca dice un lavoro che conosce. Quanti lavori ha fatto quel libro in un minuto? Anche una pagnotta viaggia così.',
  'Chiedi che cosa deve avere in mano quella persona per poter lavorare. Chi gliel’ha dato? Quella è la frase che sta prima.');
add('1:map-key', 'G2-505',
  '«Ogni freccia è un passo, ma qualcuno ha scritto male il programma: una freccia porta fuori strada. Seguitele una per una. Cerchiate quella sbagliata e disegnate la freccia giusta.»',
  'Un alunno in piedi accanto al banco è il robot. Alla lavagna ci sono tre frecce, e una lo farebbe andare contro la sedia. La classe la scopre prima che lui parta.',
  'Una gomma fa da robot e cammina sulla griglia. A ogni passo ci si ferma: la stella è ancora raggiungibile? Si guarda anche dalla fine, tornando indietro.');
add('2:continents', 'G2-370',
  '«Sei continenti, sei numeri e un riquadro con i nomi. Cercate prima quello che conoscete meglio. Ogni nome si usa una volta sola.»',
  'Di’ i sei nomi in ordine alfabetico, piano, e poi di nuovo saltandone uno. Quale manca? Il gioco continua con un alunno che salta. Alla fine i nomi li sanno quasi tutti.',
  'Si parte dall’Italia, piccola e lunga nel mare, e si guarda il continente a cui è attaccata. Poi si chiede: che cosa c’è sotto, che cosa c’è a destra, che cosa è coperto di ghiaccio?');
add('1:jobs-earning-money', 'G1-667',
  '«Un mestiere si riconosce anche dai suoi attrezzi. Chi usa che cosa? Unite, poi finite le due frasi in basso.»',
  'Di’ un lavoro ad alta voce e fai il gesto di un altro: «Io sono un pittore», e intanto impasti. La classe ti ferma. Poi lo fa chi vuole, seduto al suo posto.',
  'L’alunno prende in mano l’attrezzo della figura, per finta, e fa una cosa. Che cosa è cambiato dopo? Un muro, un motore, una persona, una cena?');
add('1:shapes-on-dot-paper', 'G1-918',
  '«Qui servono il righello e gli occhi. Le figure sono cominciate: portatele a termine. Poi contate i quadretti dei lati e scrivete i numeri.»',
  'Prova a tracciare alla lavagna una riga dritta a mano libera, e poi una seconda con il bordo di un quaderno. Quale starebbe bene in una finestra? Mostra anche dove si appoggiano le dita per non far scivolare il bordo.',
  'Un puntino sugli angoli, prima di tutto. Poi il righello unisce due puntini alla volta. Per contare si cammina con la matita da una riga all’altra, non sopra le righe.');
add('1:from-globe-to-planisphere', 'G1-098',
  '«Tutta la Terra su un foglio solo. Le lettere stanno sui continenti: trovate quella giusta. Poi due domande, e alla fine un puntino rosso.»',
  'Fai rotolare una pallina di carta sulla cattedra: la Terra è rotonda. Adesso aprila e stendila. Che cosa è successo ai bordi? Una carta del mondo nasce più o meno con lo stesso problema.',
  'L’alunno cerca prima lo stivale, che è minuscolo. Quello che ci sta attorno è il punto di partenza per leggere il resto. Il colore chiaro e quello scuro si guardano insieme: terra o acqua?');
add('1:my-timeline', 'G1-756',
  '«Aisha cresce, ma le sue figure sono in disordine. Scrivete i numeri. Dopo c’è una domanda, e in fondo un disegno: chi preferisce disegna un cucciolo che diventa grande.»',
  'Scrivi alla lavagna «imparare a nuotare», «imparare ad allacciarsi le scarpe», «imparare a camminare». In che ordine succede a quasi tutti? Qualcuno lo farebbe in un altro ordine: è possibile.',
  'In ogni frase c’è un indizio, a volte un numero. Si mettono a posto prima le frasi con l’età. Le altre si infilano chiedendo: lo saprebbe già fare?');
add('1:rights-of-the-child-week', 'G1-043',
  '«Cinque piccole storie, e in ognuna c’è un diritto al lavoro. Leggete la frase, cercate di quale si parla e unite. L’ultima riga si copia in bella grafia.»',
  'Scrivi «gioco» alla lavagna. È un premio o spetta a tutti i bambini? Ognuno decide da solo, alza la mano destra o la sinistra e poi sente i motivi degli altri.',
  'Chiedi che cosa mancherebbe a quel bambino se la storia andasse al contrario. Il nome di quella mancanza assomiglia molto a una delle parole accanto.');
add('1:everyone-can', 'G1-021',
  '«Cinque frasi sui giochi e sulle cose che sappiamo fare. Secondo voi sono vere o false? Cerchiate, poi si parla. L’ultima risposta è solo vostra.»',
  'Metti sulla cattedra una matita rosa, una verde e una nera. «A chi servono?» Aspetta in silenzio. Alla fine qualcuno dirà la cosa più semplice: a chi deve colorare.',
  'La frase si rilegge cambiando il nome del bambino o della bambina con quello di un personaggio inventato. È ancora giusta? Se la risposta cambia, c’è qualcosa di strano nella frase.');
add('2:draw-shapes-on-grid', 'G2-964',
  '«Oggi il disegno obbedisce ai numeri. Leggete le misure, partite dal pallino, contate i quadretti e usate il righello. Poi aggiungete i lati che mancano.»',
  'Detta alla classe una figura a parole: «Vado a destra di tre, scendo di due, torno a sinistra di tre». Le dita la disegnano sul banco. Che cosa serve per chiuderla?',
  'Si segna un puntino ogni volta che si finisce di contare, e solo dopo si tira la riga. Il primo quadretto è quello che parte dal pallino, non quello prima.');
add('1:map-key', 'G1-528',
  '«C’è un tesoro nascosto fra le figure. Partite dalla bandierina, eseguite i passi uno alla volta e cerchiate quello che trovate alla fine.»',
  'In piedi accanto al banco, tutti guardano la lavagna. «Braccio a destra! In alto! A sinistra!» Tu qualche volta indichi il lato opposto per ingannarli: conta la voce, non il tuo braccio.',
  'Dopo ogni istruzione si lascia un segnetto sulla casella d’arrivo. La casella da cui si parte non si conta. Se ci si perde, si torna all’ultimo segnetto.');
add('1:caring-for-places', 'G2-695',
  '«Una classe ha scelto con un voto che cosa mettere in cortile. Ogni segno è un bambino che ha alzato la mano. Contate, scrivete i numeri e scoprite che cosa si farà.»',
  'Conta qualcosa ad alta voce facendo un segno alla lavagna per ogni numero: le luci del soffitto, per esempio. Dopo il quarto segno metti il quinto di traverso. Perché conviene fare così?',
  'I segni si raccolgono a gruppi di cinque con un cerchietto leggero. Poi si conta di cinque in cinque, e quelli rimasti soli si aggiungono alla fine.');
add('2:majority-decides-vote', 'G2-747',
  '«Tre mete per una gita e una classe che ha votato. Colorate le colonne, poi fate i conti. La frase con il punto esclamativo spiega una parola importante: leggetela due volte.»',
  'Proponi due modi di chiudere la porta: piano o pianissimo. Si vota per alzata di mano e si scrivono i due numeri. Basta avere più voti dell’altro? E se le proposte fossero state tre?',
  'Una colonna per volta, dal basso. Per le domande si scrivono i tre numeri in fila e si decide insieme: qui servono tutti, o tutti meno uno?');
add('2:class-agreement', 'G2-614',
  '«In una classe i diritti camminano in coppia con gli impegni. Leggete a sinistra, poi a destra, e unite. In fondo una frase si è intrufolata: non è un diritto per tutti.»',
  'Di’: «Ho diritto al silenzio quando leggo». Che cosa dovrebbe fare chi sta vicino? Scrivi due idee della classe accanto alla frase, con una freccia. Ecco una coppia.',
  'L’alunno pensa a che cosa succederebbe se nessuno rispettasse quell’impegno. Chi perderebbe qualcosa? Il diritto che si romperebbe è quello da unire.');
add('2:map-key-route', 'G2-833',
  '«Martina esce dalla stazione e arriva al parco. La linea mostra dove passa. Seguitela con il dito girando il foglio insieme a lei, e scrivete da che parte svolta.»',
  'Tutti in piedi accanto al banco, rivolti alla lavagna: mezzo giro a destra, poi si guarda. Chi ha davanti il compagno e chi il muro? La destra si è spostata insieme a noi.',
  'Il foglio si gira finché la strada punta lontano dalla pancia. A quel punto la mano con cui si scrive aiuta a dire da che parte si va.');
add('2:cardinal-directions', 'G2-369',
  '«Ogni rosa dei venti ha una sola lettera e una punta arancione, che è sempre il nord. Attenti: qualche volta il nord non sta in alto! Scrivete le tre lettere che mancano.»',
  'Con il braccio teso in avanti di’ «qui è nord». La classe dice le altre tre direzioni girando in tondo come le lancette. Poi il nord lo sceglie un alunno, e si ricomincia da capo.',
  'Si gira il foglio finché la punta arancione sta in alto. Adesso le lettere stanno dove la classe le ha sempre viste. Si scrivono e si rimette dritto il foglio.');
add('2:places-change', 'G2-618',
  '«Borgo Olmo in tre momenti: 1920, 1970 e oggi. Guardate le figure come se fossero finestre. Che cosa è rimasto, che cosa è sparito, che cosa è arrivato?»',
  'Sposta tre cose sulla cattedra mentre la classe tiene la testa sulle braccia. Che cosa c’è ancora, che cosa manca, che cosa è nuovo? Le tre domande servono anche per un paese intero.',
  'Una cosa per volta: il dito la cerca nella prima figura, nella seconda e nella terza. Per ogni figura si fa un segno piccolo, c’è o non c’è, e poi si legge la fila dei segni.');
add('2:natural-cultural-landscape', 'G2-753',
  '«Un paesaggio è pieno di cose: alcune ci sarebbero anche senza di noi, altre no. Trovate le lettere nel disegno, scrivetele e poi cerchiate la parola giusta.»',
  'Chiudi gli occhi e racconta il cortile della scuola come se fossero passati mille anni indietro. Che cosa resta? La classe aggiunge e toglie pezzi. Quello che togliete lo ha fatto qualcuno.',
  'Le due spiegazioni in alto si leggono di nuovo. Poi l’alunno si chiede: «Prima che arrivassero le persone, questo era già qui?»');
add('2:landscapes-of-italy', 'G2-284',
  '«Un paesaggio è un lavoro a quattro mani: un po’ la natura, un po’ le persone. Di chi è ogni cosa dell’elenco? Poi, dal vostro posto, guardate fuori e scrivetene una per parte.»',
  'Alla lavagna una collina fatta con una riga sola. Aggiungi un tetto, poi un cespuglio, poi una strada, e ogni volta chiedi chi ce l’ha messo. L’ultimo pezzo lo sceglie la classe.',
  'Qualcuno ha dovuto costruirla, piantarla in fila o portarla fin lì? Se servivano mani, la colonna è trovata. Se c’era prima delle mani, anche.');
add('2:river-or-tributary', 'G2-096',
  '«Un fiume ha una nascita, tante curve, degli amici che lo raggiungono e una fine. Leggete le quattro spiegazioni, cercate la lettera e poi riconoscete i posti dalle frasi.»',
  'Un gessetto sdraiato disegna alla lavagna una linea che parte sottile e diventa larga. Da quale parte è nato questo fiume? Perché strada facendo ha più acqua? Due idee, poi il foglio.',
  'Il dito scende lungo il fiume dalla montagna al mare, come una barchetta. A ogni lettera si ferma e l’alunno racconta che cosa vede intorno.');
add('2:people-change-the-land', 'G2-886',
  '«Quando le persone cambiano un posto, di solito qualcuno ci guadagna e qualcuno ci perde. Leggete prima gli effetti buoni, poi i cattivi. In fondo c’è un caso da pensare da soli.»',
  'Spegni una fila di luci. Chi è contento? Chi adesso vede peggio? Una sola azione, due effetti diversi. Riaccendi e chiedi un altro esempio preso dall’aula.',
  'Si immagina di essere un riccio, un medico di notte, un contadino. Che cosa dice ciascuno di questa novità? Una delle loro voci assomiglia alla frase del foglio.');
add('2:make-a-timeline', 'G2-912',
  '«Ottant’anni su una linea sola. Fra una tacca e l’altra passano dieci anni. Cercate l’anno di ogni fatto, leggete la lettera che sta lì e scrivetela. La famiglia è inventata.»',
  'Contate di dieci in dieci partendo da 1950: la voce passa da un banco al vicino. A che numero si arriva in fondo alla fila? E quale anno sta a metà fra 1980 e 1990?',
  'L’alunno trova le due tacche fra cui cade l’anno. È vicino alla prima, vicino alla seconda o nel mezzo? Solo allora guarda le lettere.');
add('2:dig-layer-by-layer', 'G2-092',
  '«Chi scava trova il tempo messo a strati. Leggete perché, guardate il disegno e numerate gli oggetti, da quello che sta lì da più anni. Poi due parole completano le frasi.»',
  'Racconta di uno zaino che nessuno vuota mai: lunedì ci cade un foglietto, martedì un tappo, mercoledì una castagna. Che cosa trovi per primo se ci infili la mano? E in fondo? Un archeologo ragiona proprio così.',
  'Il dito scende dall’erba verso il basso e si ferma a ogni oggetto. Poi si rilegge la prima riga del testo e si decide da quale parte comincia il numero 1.');
add('2:past-present-future', 'G2-911',
  '«Il passato non è tutto uguale: c’è quello di ieri e c’è quello di tantissimo tempo fa. Leggete ogni frase e segnate se è vicino o lontano. L’ultima domanda è aperta.»',
  'Le braccia misurano il tempo: mani quasi unite per un minuto fa, braccia spalancate per quando sono nate le montagne. Di’ tu quattro momenti inventati e guarda dove si fermano le mani.',
  'Era già nato qualcuno che possiamo incontrare oggi e che può raccontarlo? Se sì, non può essere così lontano. Se no, l’alunno allarga le braccia.');
add('2:two-accounts', 'G2-624',
  '«La stessa gita, due racconti. Nessuno dei due dice una bugia, eppure non sono uguali. Leggeteli tutti e due e segnate chi racconta che cosa.»',
  'Alza un libro aperto: una metà della classe vede la copertina, l’altra le pagine. Ognuno descrive quello che vede. Avete visto due libri? No, ma i racconti sono diversi.',
  'Due colori: uno per Giulia, uno per Omar. Ogni volta che si trova la frase nel racconto si mette un trattino del suo colore. Alla fine si guardano i trattini.');
add('2:home-in-the-1960s', 'G2-139',
  '«Nel 1960 molte case cambiano: arrivano apparecchi che fanno il lavoro delle braccia. Leggete le prime righe e cercate che cosa ha preso il posto di che cosa.»',
  'In piedi accanto al banco si lava una camicia per finta: bagnare, strofinare, strizzare, stendere. Quante volte bisogna ripetere per una settimana di camicie? Poi si preme un solo pulsante, per finta anche quello.',
  'Quale lavoro si faceva con quella cosa: tenere al fresco, cucinare, far luce, lavare? Si dice il lavoro a voce bassa e poi si cerca chi lo fa oggi.');
add('2:technology-then-now', 'G2-830',
  '«Alcune cose sono sparite, altre sono appena arrivate, e qualcuna non è cambiata quasi per niente. Segnate ieri o oggi, poi trovate quella che ha resistito.»',
  'Disegna alla lavagna un ago e una calcolatrice. Quale avrebbe riconosciuto una bambina di trecento anni fa? Come gliela spieghereste, l’altra cosa, senza usare parole moderne?',
  'Serve la corrente, serve il fuoco o servono le braccia? La risposta non basta sempre, ma restringe il campo. Se un nome è sconosciuto, leggilo tu e spiega a che cosa serviva.');
add('2:money-then-now', 'G2-754',
  '«Un panettiere, un calzolaio e uno scambio che non riesce. Leggete la storia con attenzione: perché è andata male? Poi pensate a che cosa succede quando ci sono le monete.»',
  'Recita tutte e due le parti: «Ti do questa penna, mi dai il tuo quaderno?» «No, mi serve una gomma». Come se ne esce? La classe cerca una soluzione con un terzo personaggio.',
  'Per ogni persona del racconto si scrivono due cose: che cosa ha, che cosa vuole. Le due liste si incontrano da qualche parte?');
add('2:school-hundred-years-ago', 'G2-033',
  '«Una volta non tutti i bambini andavano a scuola. Nel testo ci sono degli anni: cerchiateli. Poi mettete in ordine i quattro momenti, con i numeri.»',
  'Centocinquanta anni fa in una classe ci potevano stare anche cinquanta alunni. Contate i banchi di qui: quanti posti mancherebbero? Dove si siederebbero gli altri? Si ascoltano due idee e poi si legge.',
  'Gli anni si confrontano come numeri qualunque: prima si guardano le prime due cifre, poi le altre. «Oggi» è più avanti di tutti. Poi si cerca la frase che va con ogni anno.');
add('2:safe-by-bus', 'G2-680',
  '«Lo scuolabus: un viaggio in cinque momenti. Mettete in ordine le figure, poi leggete le frasi e decidete se sono vere o false.»',
  'Siediti alla cattedra con un volante che non c’è: sei chi guida. Quali angoli dell’aula non vedi da lì? Un alunno prova dal tuo posto e dice che cosa gli resta nascosto. Uno scuolabus è molto più grande di una cattedra.',
  'In ogni figura si guardano due cose: il pulmino si muove? La strada si vede bene? Chi mette in fila queste due risposte ha messo in fila anche le figure.');
add('2:road-signs', 'G2-361',
  '«I segnali parlano senza parole. Ogni frase va con uno solo: leggetela, guardate la forma e il colore, poi cerchiate.»',
  'Inventate un segnale per l’aula: «Qui si parla piano». Un alunno lo disegna alla lavagna in un cerchio, un altro in un triangolo. Quale fa più pensare a un pericolo? Perché?',
  'Prima la forma: avvisa, vieta, obbliga o informa? Nella frase c’è una parola che dice la stessa cosa. I segnali di un’altra famiglia si possono saltare.');
add('2:birth-of-italy-1861', 'G2-288',
  '«Centosettanta anni fa l’Italia non era ancora un Paese solo. Quattro persone la volevano unita, ognuna a modo suo. Leggete e unite il nome a quello che ha fatto.»',
  'Scrivi quattro pezzi della parola ITALIA sparsi sulla lavagna. Che cosa serve per metterli insieme? Qualcuno che sposta, qualcuno che scrive, qualcuno che convince. I quattro del foglio hanno fatto lavori così.',
  'Chi l’alunno conosce già dalla classe va unito per primo. Per gli altri si cerca nella frase un mestiere: uno combatte, uno scrive, uno discute, uno porta la corona.');
add('1:flag-and-national-symbols', 'G2-083',
  '«L’Italia ha un emblema: si trova sui documenti e sulle targhe degli uffici pubblici. Ogni pezzo vuole dire qualcosa. Leggete le righe in alto e unite i segni al loro significato.»',
  'Se la vostra classe avesse un emblema, che cosa ci mettereste? Tre proposte alla lavagna, ognuna con un perché. Un segno senza un perché è soltanto una decorazione.',
  'Una riga del testo, un segno: l’alunno legge fino al punto e poi cerca la figura. Quando l’ha trovata mette una spunta su quella riga.');
add('2:figures-of-history', 'G2-089',
  '«Un navigatore e una scienziata, a più di quattrocento anni di distanza. Leggete le due storie e decidete di chi parla ogni frase. Poi dite chi vorreste conoscere.»',
  'Scrivi alla lavagna «nave» e «microscopio». Che cosa si riesce a vedere con l’una e con l’altro? Una porta lontano, l’altro porta dentro. Poi un alunno legge ad alta voce le prime due righe.',
  'La parola più strana della frase si cerca nei due testi, scorrendo con il dito. Dove la si ritrova, lì c’è anche la persona.');
add('2:mayor-governor-president', 'G2-822',
  '«Cose che succedono sotto casa e cose che valgono per milioni di persone: chi se ne occupa? Leggete le tre spiegazioni e mettete la X sotto il Comune, la Regione o lo Stato.»',
  'Allarga le braccia un po’, poi di più, poi quanto puoi: paese, regione, Italia intera. La classe lo fa con te, e a ogni misura dice il nome giusto: dove siamo, in quale regione, in quale Paese. Quale dei tre contiene gli altri due?',
  'A quante persone serve quella cosa: a chi abita qui vicino, a chi abita in tante città della zona o a tutto il Paese? Poi si torna alle righe in alto.');
add('2:producers-consumers', 'G2-835',
  '«Ci sono cose che si mettono in una borsa, e ci sono lavori che qualcuno fa per noi. Leggete la regola breve e dite che cosa si compra, ogni volta.»',
  'Fai finta di incartare un libro e di consegnarlo. Poi fai finta di incartare un giro in taxi. Qualcosa non va! La classe spiega perché, e inventa un altro regalo impossibile da impacchettare.',
  'Dopo aver pagato, che cosa resta in mano? Un oggetto oppure una cosa fatta, un viaggio, qualcosa di imparato?');
add('2:ad-detective', 'G2-677',
  '«Una pubblicità vuole farsi notare. Dentro ci sono informazioni che si possono controllare, e frasi che servono soltanto a farci venire voglia. Distinguetele.»',
  'Vendi alla classe la tua matita: «È la matita più felice del mondo!» e poi «È lunga dodici centimetri». Quale delle due frasi si può controllare, e con che cosa?',
  'Per ogni frase si cerca lo strumento: un’etichetta, un calendario, una bilancia. Se nessuno strumento può dire se è vera, l’alunno sa già dove mettere la X.');
add('2:community-laws', 'G2-615',
  '«Una legge protegge qualcosa o qualcuno. Leggete le leggi da una parte, i motivi dall’altra, e unite. Poi due domande sulle leggi dello Stato.»',
  'Di’ una regola al contrario: «In biblioteca si urla». Chi ci perde? Ogni regola sensata ha dietro qualcuno che sta meglio. Prova con altre due, una la inventa la classe.',
  'Dopo ogni legge l’alunno aggiunge a voce la parola «perché» e finisce la frase come gli viene. Poi cerca a destra il motivo che somiglia al suo.');
add('2:government-services', 'G2-617',
  '«Il Comune lavora per chi abita lì: libri, strade, documenti, trasporti. Leggete i problemi e uniteli al servizio che può dare una mano. Alla fine ne inventate uno voi.»',
  'Al telefono, con la mano all’orecchio: «Pronto, Comune? C’è un cane che si è perso in piazza». Chi risponderà? Un alunno fa il centralino e passa la chiamata a un altro.',
  'Nel nome di ogni servizio c’è un indizio: l’alunno lo spiega con parole sue. Se non conosce «anagrafe», digli che è l’ufficio dei nomi e delle date di nascita.');
for (const pack of ["itsci2-early"]) byPack(pack, '1:sort-by-property', 'G1-898',
  '«Liscio o ruvido? Pensate a che cosa sentirebbero le dita e cerchiate. Sotto c’è posto per tre cose vostre: disegnatele e mettetele in ordine.»',
  'Accarezza la cattedra, poi il bordo di un quaderno, poi la stoffa di una manica. Con quale parola lo spiegate a chi non vede? Raccoglietene almeno quattro, tutte diverse.',
  'L’alunno cerca nell’aula una cosa dello stesso materiale e ci passa il dito avanti e indietro, a occhi chiusi. Poi torna alla figura.');
for (const pack of ["itsci2-early","itsci2-settimana-5"]) byPack(pack, '1:migrating-birds', 'G1-952',
  '«In autunno certi uccelli fanno un viaggio lunghissimo e altri restano. Leggete i nomi e cerchiate. Alla fine mettete in ordine il viaggio della rondine.»',
  'Chi resta tocca il banco, chi parte apre le braccia. Di’: «D’inverno trovo ancora le bacche». Poi: «Mangio solo insetti che volano, e adesso non ce ne sono più». Che cosa fa la classe, ogni volta?',
  'Si pensa a che cosa mangia quell’uccello e si chiede: in gennaio, qui, lo troverebbe? Se nessuno lo sa, si mette un punto di domanda a matita.');
for (const pack of ["itsci2-settimana-3","itsci2-settimana-5"]) byPack(pack, '1:tree-leaves-fruits', 'G1-764',
  '«Una foglia e un frutto possono venire dallo stesso albero. Guardate la forma, guardate il bordo, poi unite. Gli indovinelli leggeteli due volte prima di rispondere.»',
  'Disegna alla lavagna una foglia a metà, divisa da una linea. Un alunno disegna l’altra metà. È venuta uguale? Anche le foglie vere non sono mai perfette, però la forma si riconosce.',
  'Il frutto più conosciuto per primo. Per gli altri si guarda quanto è grande e com’è il guscio, e si chiede a chi sta accanto se l’ha mai raccolto.');
for (const pack of ["itsci2-settimana-12"]) byPack(pack, '1:winter-birds', 'G1-957',
  '«Alla mangiatoia c’è confusione. Contate una specie per volta e colorate una casella per ogni uccello. Poi confrontate le file: quale è più lunga?»',
  'Lascia cadere dei fiocchi di carta sulla cattedra e chiedi quanti sono, senza contare. Poi contateli. Quando le cose sono sparse, l’occhio si inganna: come si può fare ordine?',
  'Un puntino su ogni uccello già contato. Finita una specie si cambia colore e si comincia l’altra.');
for (const pack of ["itsto2-settimana-2","itsto2-settimana-7","itsto2-settimana-11","itsto2-settimana-14","itsto2-settimana-24"]) byPack(pack, '1:home-hundred-years-ago', 'G1-022',
  '«Una casa di cento anni fa: le cose erano diverse, i lavori da fare erano gli stessi. Unite quelle che servono alla stessa cosa, poi rispondete alla domanda in fondo.»',
  'Spegni la luce e chiedi che cosa, in quest’aula, smette di funzionare se manca la corrente. E che cosa si può fare lo stesso? Poi riaccendi e guardate il foglio.',
  'L’alunno fa il gesto del lavoro e poi cerca dall’altra parte la cosa per cui farebbe lo stesso gesto, o quasi.');
for (const pack of ["itsto2-settimana-1","itsto2-settimana-3","itsto2-settimana-7","itsto2-settimana-16","itsto2-settimana-26"]) byPack(pack, '1:inventions-changed-family-life', 'G1-847',
  '«Tre persone hanno avuto un’idea che ha cambiato le giornate di tutti. Unite ogni persona alla sua invenzione, poi finite la scheda da soli.»',
  'Leggi ad alta voce, due volte, le tre storie della pagina «Per l’insegnante». La prima volta si ascolta e basta. La seconda volta ognuno segna su un foglietto una parola da ricordare per ogni storia.',
  'Rileggi soltanto una storia e fermati prima dell’ultima parola. L’alunno la finisce, poi cerca la figura.');
for (const pack of ["itsci2-settimana-7"]) byPack(pack, '1:light-through-materials', 'G1-630',
  '«La luce arriva davanti a una cosa. Passa tutta, passa un po’ o si ferma? Mettete la X. Poi finite le due frasi con le parole del foglio.»',
  'Accendi la luce del telefono, rivolta al muro e mai verso gli occhi, e mettici davanti una pagina di quaderno, poi la tua mano. Senza telefono va bene la lampada dell’aula, o la luce del giorno sul banco. Che cosa arriva dall’altra parte? Tre bambini, dal posto, ti dicono quale cosa del loro astuccio provare.',
  'Si pensa di guardare il compagno attraverso quella cosa: lo vedo bene, vedo una macchia o non vedo niente?');
for (const pack of ["itsci2-settimana-5","itsci2-settimana-14","itsci2-settimana-23"]) byPack(pack, '1:shadow-through-day', 'G1-634',
  '«Un giorno intero, tre momenti. Metteteli in ordine, poi dite com’è l’ombra ogni volta. In fondo c’è il posto per la vostra.»',
  'In piedi accanto al banco: con il braccio, dal proprio posto, ognuno indica dov’è il sole quando si entra a scuola e dov’è quando si va a pranzo. Nessuno guarda il sole con gli occhi, basta ricordare da che parte arriva la luce.',
  'Metti una matita dritta sul banco e usa la luce del telefono come sole, prima bassa e poi alta. Il bambino guarda l’ombra e sceglie la parola.');
for (const pack of ["itsto2-late","itsto2-settimana-9"]) byPack(pack, '1:explore-the-neighbourhood', 'G1-778',
  '«Una strada di Borgo Pino, un paese inventato. Prima si conta, poi si pensa: questa cosa c’era in natura o l’hanno fatta le persone?»',
  'Ognuno resta al suo posto e guarda fuori. Scrivi alla lavagna quante se ne vedono: automobili ferme, lampioni, antenne. C’è qualcosa, là fuori, che nessuno ha costruito?',
  'Si conta da sinistra a destra, coprendo con la mano il pezzo di strada già guardato.');
for (const pack of ["itsci2-settimana-28"]) byPack(pack, 'K:make-shade', 'K-704',
  '«Il sole scalda e il ghiaccio si scioglie. Quale riparo lo tiene intero più a lungo? Oggi colorate che cosa pensate voi.»',
  'Chiedi che cosa si fa a mezzogiorno, in estate, quando la panchina scotta. Poi leggi i nomi dei ripari del foglio, uno alla volta, e ogni bambino dice la sua idea a chi gli siede vicino. Non si dice ancora chi ha ragione.',
  'Il bambino pensa di stare lui sotto quel riparo, al sole. Starebbe fresco? L’idea si può anche cambiare: la prova con il ghiaccio vero si fa un altro giorno, con chi insegna di solito.');

module.exports = { loc: 'it', points };

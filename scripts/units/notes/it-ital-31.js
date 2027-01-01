'use strict';
/** Note per l'insegnante, italiano, classe terza: i libri (settimane 1-2), capire un racconto (3-4), i dubbi di ortografia (4-6; 1 gennaio 2027, UI4). Scritte in italiano, non tradotte. */
const AVVISO = 'Se nel parlare un bambino racconta di aver subito del male, ascoltalo con calma e credigli, senza domande insistenti e senza promettere il segreto; scrivi subito le sue parole esatte e lo stesso giorno avvisa per iscritto il dirigente: la scuola ha l’obbligo di segnalare. Non parlarne con la persona indicata e, se i fatti riguardano la famiglia, nemmeno con la famiglia.';
module.exports = {
  loc: 'it',
  points: {
    // ---------- I libri (settimane 1-2)
    '3:choose-a-book': {
      title: 'Scelgo un libro che fa per me',
      objective: 'L’alunno usa titolo, copertina e quarta di copertina per scegliere un libro e sa dire il motivo della scelta.',
      routine: 'Sui banchi uniti ci sono venti libri chiusi. Ne prendi uno e leggi il retro ad alta voce, fermandoti proprio sul più bello. «E poi?» Poi niente: chi l’ha scritto voleva che lo aprissi. Da qui parte la prova dei due minuti: copertina, retro, una pagina in mezzo, e il libro passa a destra. Dopo cinque giri ognuno ha in mano quello che terrebbe. Il secondo giorno si guarda con più malizia: che cosa racconta il retro, e che cosa invece lascia in sospeso apposta?',
      note: {
        mistake: 'Sceglie dal disegno o dal numero di pagine. Alla terza il libro torna nello scaffale senza una parola.',
        words: '«Che cosa non vogliono dirti, qui dietro?» «A chi lo daresti, e perché a lui?»',
        watch: 'Cambiare idea dopo dieci pagine è un diritto del lettore, e va detto il primo giorno. Nel mucchio metti anche fumetti, libri di animali, storie in lingue che si parlano in classe. Chi legge a fatica può scegliere un libro bellissimo e farselo leggere.',
      },
    },
    '3:find-a-book-in-the-library': {
      title: 'Trovo un libro sullo scaffale',
      objective: 'Leggere l’etichetta sul dorso di un libro e metterla in ordine alfabetico, fino alla terza lettera.',
      routine: 'Sei bambini diventano libri: un cartellino sul petto con le prime tre lettere di un cognome, Gri, Bru, Pas, Gre, Pan, Lun. Devono mettersi in fila come su uno scaffale, e gli altri li spostano solo a parole. Con Pas e Pan nasce la lite: le prime due lettere sono uguali, e allora? Allora si va avanti di una. Quando la fila tiene, arriva un libro nuovo e cerca il suo posto. Così anche la scheda diventa facile da immaginare: le etichette sono bambini in fila.',
      note: {
        mistake: 'Si ferma alla prima lettera. Se è la stessa, i libri vanno nell’ordine in cui gli capitano fra le mani.',
        words: '«Fin qui sono uguali. Dove smettono di esserlo?»',
        watch: 'L’alfabeto appeso resta in vista: in terza molti lo recitano, pochi lo sanno a metà strada. Ogni biblioteca ha un suo sistema, e quello della scheda è solo uno: prima di una visita chiedi quale usano lì. L’etichetta porta il cognome, e con i nomi doppi serve il tuo aiuto.',
      },
    },
    '3:chapter-book-log': {
      title: 'Leggo un libro intero: il diario di bordo',
      objective: 'L’alunno legge un libro a tappe e per ogni tappa scrive che cosa è successo, una parola nuova e una previsione.',
      routine: 'Un capitano, la sera, scrive nel giornale di bordo: dove siamo, che cosa è capitato, che tempo farà. Il lettore fa lo stesso. Leggi un capitolo ad alta voce e riempite insieme una riga alla lavagna: il fatto, in dieci parole al massimo; la parola che non conoscevamo; che cosa ci aspettiamo. Poi ognuno apre il proprio libro e divide le pagine in cinque tappe con dei segnalibri di carta. La prima tappa si legge in classe, in silenzio, tu compreso. Le altre riempiono le settimane che vengono.',
      note: {
        mistake: '«È un capitolo interessante». Al posto della notizia c’è un voto. Oppure racconta tutto, battuta per battuta.',
        words: '«Se un amico avesse saltato il capitolo, che cosa dovrebbe assolutamente sapere?»',
        watch: 'Il diario di lettura della seconda continua qui: chi lo ha ancora può incollare la prima pagina nuova dopo l’ultima vecchia. Non correggere l’ortografia in queste righe. Chi è a metà libro e si annoia può cambiarlo, e anche questo si scrive. Per chi fatica, le tappe diventano di tre pagine.',
      },
    },
    '3:prepare-reading-aloud': {
      title: 'Leggo in modo scorrevole ed espressivo',
      objective: 'Preparare la lettura ad alta voce di una pagina: capirla, segnare le pause, scegliere la voce di ogni battuta.',
      routine: '«È tornato lo zio.» Dillo come chi lo aspettava da un mese, poi come chi aveva appena finito di mangiare la sua torta. Stesse parole, due storie. I bambini ne provano una terza. Chi legge bene, infatti, prima decide che cosa sta succedendo e solo dopo apre la bocca. Si lavora a coppie su mezza pagina: la prima lettura è con gli occhi, la seconda con la matita per le pause, la terza con la voce. Chi ascolta dice una cosa sola: dove gli è sembrato di essere lì.',
      note: {
        mistake: 'Corre per arrivare in fondo. In seconda qualcuno gli ha detto che leggere bene vuol dire leggere in fretta.',
        words: '«Chi parla qui, e come sta?» «Dove hai preso fiato?»',
        watch: 'Nessun cronometro. Chi si vergogna legge a te, in un angolo, oppure registra e riascolta da solo. La stessa pagina si legge per tre o quattro giorni: è la ripetizione che scioglie la voce, non il testo nuovo. I segni a matita, una stanghetta e una freccia, bastano a tutti.',
      },
    },
    '3:story-discussion': {
      title: 'Parliamo del libro: che cosa ne penso',
      objective: 'L’alunno dice che cosa pensa di una storia e sostiene la sua idea con una frase del testo.',
      routine: 'Leggi una storia breve in cui qualcuno fa una cosa discutibile e fermati prima della fine. Chi è d’accordo con lui va verso la lavagna, chi non lo è verso gli armadi, chi è indeciso resta in mezzo. Da ogni gruppo arriva una voce sola: «Secondo me… perché nel testo…». Chi si lascia convincere attraversa l’aula, e non è una sconfitta. Poi si torna seduti e si cerca la riga che ha fatto pensare così. Le idee rimangono diverse, e la storia ci guadagna.',
      note: {
        mistake: 'Dice «mi è piaciuto» e si ferma lì. Oppure dà un motivo verissimo, ma preso dalla sua vita e non dalla storia.',
        words: '«Giulio la pensa al contrario: che cosa gli rispondi?»',
        watch: AVVISO + ' Due minuti di silenzio prima di parlare aiutano chi pensa piano. Chi sta imparando l’italiano può indicare la riga e dire solo «qui».',
      },
    },
    '3:read-aloud-to-an-audience': {
      title: 'Leggo ai più piccoli il mio pezzo preferito',
      objective: 'Preparare un piano di lettura per bambini più piccoli, con le voci, le figure e due domande al momento giusto.',
      routine: 'Oggi fai la parte di un bambino di cinque anni, e leggere a te è un disastro: guardi in giro, dici che ti scappa la pipì, vuoi vedere la figura. Un volontario prova lo stesso. La classe annota che cosa ti ha tenuto fermo: la figura mostrata bene, una voce strana, una domanda un attimo prima di girare pagina. Da questo elenco nasce il piano di ogni coppia, uno legge e uno tiene il libro. Il secondo giorno si prova davvero, prima fra di noi e poi, se chi insegna ai più piccoli è d’accordo, da loro.',
      note: {
        mistake: 'Fa la domanda quando la pagina è già girata. La risposta è lì, grande e colorata, e nessuno la cerca più.',
        words: '«Che cosa vedranno, appena giri?» «E se un piccolo risponde una cosa strana, che cosa gli dici?»',
        watch: 'Dieci minuti bastano, e con i piccoli resta sempre un adulto. Scegliete libri con poche parole per pagina. Chi non vuole leggere davanti ad altri può fare i rumori o girare le pagine: anche questo va provato. Il prestito del libro si chiede il giorno prima.',
      },
    },
    // ---------- Capire un racconto (settimane 3-4)
    '3:story-evidence': {
      title: 'È scritto o lo capisco da solo?',
      objective: 'L’alunno distingue un’informazione scritta nel testo da una che si ricava dagli indizi e indica la frase che la prova.',
      routine: 'Entri in aula con l’ombrello che gocciola e non dici niente. Che tempo fa? Lo sanno tutti, eppure nessuno l’ha detto. Ecco un’informazione ricavata. Poi racconta tre righe: «Nives spense la sveglia, si girò dall’altra parte e tirò su la coperta.» Che ore sono, più o meno? Ha voglia di alzarsi? Dove c’è scritto? Chi risponde deve alzare la prova, cioè ripetere le parole esatte. Alla lavagna si aprono due colonne, «lo dice» e «lo capisco», e quando si legge il racconto della scheda le colonne servono ancora.',
      note: {
        mistake: 'Risponde con quello che farebbe lui. La risposta è sensata, ma nel testo non c’è niente che la sostenga.',
        words: '«E se togliessimo quella riga, lo sapresti ancora?»',
        watch: 'A volte gli indizi sono due e vanno messi insieme: dillo, altrimenti chi ne trova uno si ferma. Se una risposta diversa dalla tua ha una prova buona, è buona anche lei. Con i più incerti comincia dalle figure: una tavola apparecchiata per tre racconta moltissimo.',
      },
    },
    '3:characters-actions': {
      title: 'Che cosa prova il protagonista?',
      objective: 'Capire lo stato d’animo di un personaggio da ciò che fa e da ciò che dice, e trovare la parola precisa per dirlo.',
      routine: 'Cammina fino alla cattedra con passi pesanti, appoggia la borsa, sospira, guarda l’orologio. Come mi sento? Qualcuno dirà «triste», e non basta: triste come? Scoraggiato, stanco, preoccupato? La classe costruisce una scala di parole, dalla più debole alla più forte. Poi tocca a loro: uno pesca un biglietto con uno stato d’animo e lo mostra senza aprire bocca, con un gesto soltanto. Nei racconti gli scrittori fanno lo stesso gioco. Non scrivono quasi mai «era felice»: ci mostrano le mani.',
      note: {
        mistake: 'Gira sempre fra tre parole, felice, triste e arrabbiato, e non si chiede quale gesto lo faccia pensare.',
        words: '«Che cosa fa con le mani?» «Cerca una parola più precisa di “male”.»',
        watch: 'Il cartellone con le parole resta appeso, e servirà a tutti quelli che scrivono. Lo stesso gesto può voler dire due cose, e si accettano tutte e due se il resto del racconto le regge. Parliamo di personaggi, non di noi. ' + AVVISO,
      },
    },
    '3:context-clues': {
      title: 'Una parola sconosciuta: indago nel testo',
      objective: 'L’alunno ricava il significato di una parola nuova dalle parole che le stanno intorno e sa dire quale indizio lo ha aiutato.',
      routine: 'Scrivi: «Il cuoco assaggiò la zuppa sgrunfia e bevve subito tre bicchieri d’acqua.» La parola non esiste, eppure la traduzione arriva in un attimo: salatissima! o piccante! Come avete fatto? Gli indizi erano lì, a due passi. Un lettore di terza incontra una parola nuova a ogni pagina, e prima del dizionario ha tre aiuti: il testo che la spiega, una parola contraria, una parola parente. In coppia si inventa una parola finta dentro una frase chiara, e gli altri la smascherano.',
      note: {
        mistake: 'Davanti alla parola sconosciuta si blocca e alza la mano, oppure la salta e alla fine dice che ha capito tutto.',
        words: '«Mettici una parola tua: la frase funziona?» «E dopo, ha ancora senso?» «Dentro questa parola ne vedi una che conosci?»',
        watch: 'Il dizionario viene dopo, per controllare, e nel lavoro di oggi resta chiuso. Chi impara l’italiano incontra molte parole nuove insieme: due a testo sono abbastanza, le altre le dici tu. Non sempre gli indizi bastano, e riconoscerlo è già un buon risultato.',
      },
    },
    '3:central-message': {
      title: 'Argomento e messaggio: che cosa vuole dirci?',
      objective: 'Distinguere l’argomento di una storia, il suo messaggio e un semplice particolare.',
      routine: 'Una bambina semina un nocciolo, lo annaffia due giorni, si stufa e lo dissotterra per vedere se cresce. Di che cosa parla? Di un nocciolo. E che cosa ci lascia in tasca? Le frasi sono tante: «Le cose belle vogliono tempo», «Una pianta non cresce prima se la tiri». Le scrivi tutte e le provi una per una sulla fine della storia, come un vestito. Quella che tira sulle spalle si lascia lì. Intanto qualcuno propone «Aveva un annaffiatoio verde»: anche questo è vero, ma che posto ha?',
      note: {
        mistake: 'Racconta di nuovo la storia dall’inizio. Oppure prende la frase che gli è piaciuta di più e la chiama messaggio.',
        words: '«Come finisce? Allora il tuo messaggio regge?»',
        watch: 'Nessuna storia ha un messaggio solo scritto sotto: conta che la fine lo confermi. Evita le prediche, e lascia che un bambino dica «io non sono d’accordo». Chi trova difficile la parola messaggio risponda a «che cosa hai pensato alla fine?».',
      },
    },
    '3:events-cause-effect': {
      title: 'Perché succede? Causa ed effetto',
      objective: 'L’alunno trova in un testo la causa di un fatto e unisce causa ed effetto con perché, quindi, perciò.',
      routine: 'Sul banco, una fila di tessere del domino. Ne tocchi una. Il primo perché della giornata è già servito: l’ultima cade perché… la penultima cade perché… Torna indietro fino al dito. Adesso la stessa storia con le parole: «Il fornaio non ha sentito la sveglia, quindi…» e ognuno aggiunge una tessera. Alla quinta il paese intero è senza colazione. Con gli stessi due fatti si gira la frase, prima con perché e poi con quindi. Che cosa è cambiato? I fatti no, l’ordine sì.',
      note: {
        mistake: 'Scambia il prima con il perché. Due cose sono successe una dopo l’altra, e per lui la prima ha provocato la seconda.',
        words: '«Se il primo fatto non ci fosse stato, sarebbe successo lo stesso?»',
        watch: 'La causa non sta sempre all’inizio della frase, e proprio lì si cade: fai cercare il senso, non il posto. «Siccome» si incontra leggendo, e basta capirlo. Un fatto può avere due cause insieme. Chi ha bisogno di vedere disegna due riquadri e una freccia.',
      },
    },
    // ---------- I dubbi di ortografia (settimane 4-6)
    '3:spell-common-words': {
      title: 'Parole frequenti che ingannano',
      objective: 'Scrivere senza errori le parole che si usano ogni giorno e che si sbagliano spesso.',
      routine: 'Dettane otto a bruciapelo, senza dire perché: «finalmente, intorno, ottanta, allora…». Nessuno consegna. Ognuno guarda la parola giusta alla lavagna e cerca il punto preciso in cui è scivolato: una lettera di troppo, una che manca, due parole attaccate. Quel punto si colora. È lì che la memoria deve lavorare, non sul resto. Poi il trucco si inventa insieme, e più è sciocco meglio tiene. Domani si rifà il dettato, con le stesse parole mescolate, e si conta quanti punti colorati sono spariti.',
      note: {
        mistake: 'Scrive come parla. E nella lingua di tutti i giorni due parole si fondono e una doppia si perde.',
        words: '«Quale pezzo ti inganna? Solo quello.» «Lo scriveresti così anche da solo, senza la frase?»',
        watch: 'Ognuno ha le sue quattro o cinque, e non sono le stesse del vicino. Nei temi segna con un puntino la riga, non la parola: la cerca lui. Non far scrivere venti volte la stessa parola: tre volte, in tre giorni diversi, resta di più.',
      },
    },
    '2:one-sound-several-spellings#zione-e-gione-cie-e-gie': {
      title: 'Z o ZZ, G o GG, CE o CIE?',
      objective: 'L’alunno scrive con una sola Z e una sola G le parole in -zione e -gione e ricorda le poche parole con CIE e GIE.',
      routine: '«Attenzione!» dici forte, e tutti si fermano. Quante Z avete sentito? Due, tre, qualcuno giura quattro. Quante se ne scrivono? Una, e per tutta la famiglia delle parole che finiscono così. Cerchia la fine della parola e fai costruire una torre: colazione, costruzione, ragione… ogni bambino aggiunge un piano. Il giorno dopo arriva un altro suono furbo: in alcune parole c’è una I che la voce non fa sentire. Non c’è trucco, sono poche, si imparano a memoria. Il gioco è nasconderle e richiamarle.',
      note: {
        mistake: 'Raddoppia, perché la voce raddoppia davvero. Ha ascoltato bene, e proprio per questo sbaglia.',
        words: '«Come finisce? Allora la regola la sai.» «Questa è una di quelle da ricordare?»',
        watch: 'Davanti a -ione la Z è sola, ma in pezzo, pazzo, tazza resta doppia: la regola vale per la fine, non per la lettera. Le parole con la I muta tienile in un riquadro alla parete, e fra queste solo quelle che servono a loro. Igiene può aspettare la quarta.',
      },
    },
    '3:plural-nouns': {
      title: 'I plurali in -cia e -gia',
      objective: 'Scrivere il plurale dei nomi in -cia e -gia guardando la lettera che viene prima.',
      routine: 'Tre parole alla lavagna: socia, fascia, bugia. Voglio i plurali. «Socie o soce?» Ci si divide, e va bene così, perché la voce non aiuta. Allora si guarda. Che cosa c’è subito prima di -cia? Con due gessi, uno per le vocali e uno per le consonanti, la classe colora la lettera vicina, e la regola esce da sola dalla bocca di qualcuno. Ma bugia? Lì la voce batte forte sulla I, e una lettera così non se ne va. Il caso si mette da parte e si riprende il secondo giorno.',
      note: {
        mistake: 'Lascia la I dappertutto perché la vede nel singolare. E poi «fascie» gli sembra più elegante.',
        words: '«Che cosa c’è appena prima?» «Dilla piano: su quale vocale batte?»',
        watch: 'La regola è quella delle scuole, e qualche libro ne segue un’altra: se un bambino se ne accorge, ha ragione di chiedere. Prima della regola ci vuole il singolare, quindi chi non conosce la parola lo deve sentire in una frase. Una figura per ogni parola rara, e ci si capisce. In breve: se prima c’è una vocale la I resta, socie; se c’è una consonante la I cade, fasce; se la voce batte sulla I, la I resta sempre, bugie.',
      },
    },
    '3:homophones#ce-n-e-l-ha-gliel': {
      title: 'Ce n’è, l’ha, gliel’ho: piccole parole difficili',
      objective: 'L’alunno capisce quali parole si nascondono dietro l’apostrofo e scrive ce n’è, l’ha, l’ho nella frase giusta.',
      routine: 'Nel cestino c’è una sola gomma da cancellare. «Chi la vuole?» La passi a Irene. E la gomma? «L’ha Irene.» Scrivilo, poi apri la parola con le mani, come una noce: la, ha. Togliendo la A è rimasto il segno. Ora mostri il tubetto schiacciato: «Di colla ce n’è ancora?» Anche qui si apre, e dentro ci sono tre parole. Due bambini alla volta recitano la scenetta con un altro oggetto. Uno parla, l’altro apre la parola e dice che cosa c’è dentro.',
      note: {
        mistake: '«Lo preso io.» Sente un suono solo e scrive una parola sola, senza accorgersi che il verbo è sparito.',
        words: '«Aprila: quante parole ci trovi?» «Chi ce l’ha? Allora il verbo avere c’è.»',
        watch: 'La prova dell’H in seconda funzionava così: c’è dentro il verbo avere? Vale ancora. «Gliel’ho» si legge e si capisce, scriverlo verrà con calma. Nel parlare di tanti paesi «ci n’è» è normale: qui si impara come si scrive, e nessuno viene corretto mentre racconta.',
      },
    },
    '3:practise-with-a-word-card-file': {
      title: 'Il mio quaderno delle parole difficili',
      objective: 'Preparare una scheda per ogni parola sbagliata, con la trappola, una frase e una parola della stessa famiglia.',
      routine: 'Confessi un tuo errore: per anni hai scritto «aereoporto». Poi hai trovato il punto esatto, hai cercato un parente, aeroplano, e non ti è più successo. Oggi ognuno fa lo stesso. Dai vecchi quaderni escono due parole sbagliate più di una volta, e per ciascuna nasce una scheda: la parola scritta grande, la trappola in rosso, una frase propria, un parente. Il secondo giorno si comincia coprendo: guardo, copro, scrivo, scopro. Tre volte giusta in tre giorni, e la scheda passa in fondo.',
      note: {
        mistake: 'Riempie il quaderno di parole rare e bellissime. Gli errori veri, quelli di ogni giorno, restano fuori.',
        words: '«Dove l’hai sbagliata l’ultima volta?» «La trappola, in tre parole.»',
        watch: 'È un quaderno personale: niente gare a chi ne ha di più, e nessuno legge quello di un altro. Cinque minuti due volte alla settimana, da qui a maggio, rendono più di un’ora al mese. Chi sbaglia molto sceglie tre parole, non trenta.',
      },
    },
    '3:dictation': {
      title: 'Dettato preparato: ascolto le trappole',
      objective: 'L’alunno studia un testo, ne riconosce le parole difficili e poi lo scrive sotto dettatura.',
      routine: 'Un dettato preparato non è una trappola, è un patto: il testo lo vedete prima. Lo leggi due volte, la seconda sbagliando apposta l’intonazione, e ridono. Poi parte la caccia: quali parole potrebbero farvi inciampare? Ognuno le sottolinea e ne dice una, con il motivo: una doppia, un accento, un apostrofo. Domani si piega il foglio e si scrive. Dettando, leggi prima tutta la frase, poi pezzi di quattro o cinque parole, e non torni indietro. Alla fine c’è il tempo per rileggere con la penna verde.',
      note: {
        mistake: 'Sottolinea le parole lunghe. Quelle corte le trascura, e hanno un accento o un apostrofo e sono le più pericolose.',
        words: '«Perché proprio questa?» «Rileggi solo gli apostrofi.» «Adesso al contrario, dall’ultima parola alla prima.»',
        watch: 'Chi è in difficoltà prepara due frasi e scrive quelle. Chi non sente bene si siede vicino a te e ti vede la bocca. Il confronto è con il proprio dettato di prima, e il numero degli errori non si dice ad alta voce: si guarda quale trappola è stata schivata.',
      },
    },
    '3:sentence-dictation': {
      title: 'Dettato di frasi: mi controllo da solo',
      objective: 'Scrivere frasi dettate e rileggerle più volte, cercando ogni volta una cosa sola.',
      routine: 'Scrivi alla lavagna una frase con quattro errori: «sabato ho trovato un ochiale nel acqua del lagho.» Chi li vede tutti al primo colpo? Quasi nessuno. Allora si riprova con un paio di occhiali alla volta: solo maiuscole e punti, poi solo apostrofi e accenti, poi le doppie, infine le H. A ogni giro ne salta fuori uno. È questo il metodo per i prossimi dettati, e anche per i temi: quattro letture corte invece di una lunga e distratta. Dettate le tre frasi, il silenzio del controllo dura cinque minuti veri.',
      note: {
        mistake: 'Rilegge tutto d’un fiato, contento. Peccato che legga quello che voleva scrivere invece di quello che ha scritto.',
        words: '«Adesso hai gli occhiali delle doppie. Il resto non esiste.»',
        watch: 'Una correzione fatta da sé vale più di una riga senza errori: trattala così. Segna in fondo al foglio in quale giro si trova di più, perché dice dove lavorare. Per chi scrive lentamente le frasi diventano due, il controllo resta intero.',
      },
    },
  },
};

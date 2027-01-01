'use strict';
/** Note per l'insegnante, italiano, classe seconda: sillabe, lettura ad alta voce, C G GN GLI SC (settimane 1-6; 1 gennaio 2027, UI3). Scritte in italiano, non tradotte. */
const AVVISO = 'Se nel parlare un bambino racconta di aver subito del male, ascoltalo con calma e credigli, senza domande insistenti e senza promettere il segreto; scrivi subito le sue parole esatte e lo stesso giorno avvisa per iscritto il dirigente: la scuola ha l’obbligo di segnalare. Non parlarne con la persona indicata e, se i fatti riguardano la famiglia, nemmeno con la famiglia.';
module.exports = {
  loc: 'it',
  points: {
    // ---------- Ripartiamo: sillabe e parole lunghe (settimane 1-2)
    '2:tell-an-event-orally': {
      title: 'Racconto un giorno d’estate',
      objective: 'L’alunno racconta a voce un fatto vissuto e fa capire quando e dove è successo, chi c’era e com’è finito.',
      routine: 'Una molletta da bucato sulla cattedra. Che cosa c’entra con la tua estate? La storia dura un minuto, e la classe la ascolta con una mano alzata: cinque dita, cinque domande (quando, dove, chi, che cosa, com’è finita). A ogni risposta sentita si abbassa un dito. Quale è rimasto su? Sul filo delle storie si appendono tre carte e si prova a dire quello che manca fra l’una e l’altra. A coppie, intanto, nascono i primi racconti: una giornata in cortile vale quanto una al mare, e chi preferisce racconta un fatto di ieri. Il secondo giorno si prepara il proprio, con poche parole scritte e tante dette.',
      note: {
        mistake: '«Era bello, siamo stati bene.» Crede che chi ascolta sappia già il resto, perché lui lo vede davanti agli occhi.',
        words: '«Dove eravamo rimasti? Io non c’ero.» «Qual è il dito ancora in su?» «E poi?»',
        watch: 'Non chiedere «dove sei andato in vacanza»: molti sono rimasti a casa e non lo dicono. Chi scrive frasi intere nelle righe della preparazione poi le legge invece di raccontare: fagli cancellare tutto tranne due parole. Chi parla poco racconta prima a un compagno solo, con un oggetto in mano. ' + AVVISO,
      },
    },
    '2:syllable-rules': {
      title: 'Le regole per dividere in sillabe',
      objective: 'Dividere le parole in sillabe sapendo quale regola si usa: consonante sola, doppia, L M N R, S, lettere che restano insieme.',
      routine: 'Due bambini si tengono per mano davanti alla lavagna: sono le due T di «fattoria», e quando la classe batte le mani si lasciano, una di qua e una di là. Altri due arrivano a braccetto, G e N di «pigna», e non si lasciano mai. Con sei o sette parole dette a voce la classe decide: mano nella mano o a braccetto? Ogni regola finisce su una striscia di carta con il suo esempio trovato dai bambini. Il giorno dopo le strisce sono appese e servono davvero: davanti a una parola difficile non si tira a indovinare, si indica la striscia.',
      note: {
        mistake: 'Divide «pas-ta» perché la voce, rallentando, si ferma lì. L’orecchio dice una cosa, la regola della S un’altra.',
        words: '«Queste due si lasciano o restano a braccetto?» «Quale striscia ti ha aiutato?»',
        watch: 'La regola della S è una convenzione: non insistere con «senti bene», perché non si sente. Chi è ancora incerto lavora con la prima striscia e la seconda, che bastano per quasi tutte le parole del quaderno. I nomi dei compagni sono un buon allenamento, ma lascia che ognuno proponga il proprio.',
      },
    },
    '1:syllables-split#sillabe-in-disordine-parole-di-due': {
      title: 'Sillabe in disordine, parole di due o tre',
      objective: 'L’alunno ricompone una parola dalle sue sillabe mescolate e la scrive intera.',
      routine: 'Tre foglietti grandi, TE, PA, TA, dati a tre bambini davanti alla classe: gli altri li spostano con la voce, «tu al primo posto», finché qualcuno legge una parola che esiste. Quante prove sono servite? Con Batti le sillabe si controlla il numero dei colpi. Oggi si fa «Sillabe in disordine»; l’altra scheda, dove le parole vanno nella colonna del due o del tre, è per chi ha finito.',
      note: {
        mistake: 'Scrive le sillabe nell’ordine in cui le trova, perché ogni pezzo letto gli sembra già al suo posto.',
        words: '«Quale pezzo può stare per primo?» «Leggila tutta: esiste?»',
        watch: 'Il nome della figura aiuta: se un’immagine non è chiara dillo tu, qui non si misurano le parole conosciute. Chi si perde ritaglia le sillabe e le muove con le dita. A chi va veloce chiedi di preparare una parola di quattro sillabe per il compagno.',
      },
    },
    '3:hyphenate-at-line-end': {
      title: 'La parola non ci sta: vado a capo',
      objective: 'Andare a capo con una sillaba intera e con il trattino, senza lasciare una lettera sola.',
      routine: 'Incolla sulla lavagna una striscia stretta come un nastro: è la riga del quaderno, e sta finendo. Scrivi «ieri abbiamo visto un pipistr…» e fermati contro il bordo. Dove si poteva spezzare? I bambini propongono, tu provi con il gesso, la classe giudica leggendo solo il pezzo che resta su. Il trattino è un cartello: «continua sotto». Il secondo giorno si apre un vecchio quaderno, il tuo di scuola se lo hai, e si cerca chi ha stretto le lettere fino a farle diventare formiche pur di non andare a capo.',
      note: {
        mistake: 'Stringe le ultime lettere o le fa salire sul margine. Per lui una parola spezzata è una parola rotta.',
        words: '«Che cosa resta su? Si può leggere?» «Il trattino promette: il resto è sotto.»',
        watch: 'Una lettera sola in fondo alla riga non si lascia, anche quando è una sillaba. Andare a capo prima della parola intera va sempre bene: dillo a chi ha paura di sbagliare. Nei quaderni correggi questo punto per due settimane e lascia in pace gli altri, così si vede il progresso.',
      },
    },
    '2:word-monsters': {
      title: 'Parole mostro: le leggo a pezzi',
      objective: 'L’alunno affronta una parola lunga sillaba dopo sillaba e alla fine la dice intera, capendo che cosa vuol dire.',
      routine: 'Chi conosce la parola più lunga? I bambini le dettano e tu le scrivi una sotto l’altra, come una torre capovolta: «cioccolatino», «videochiamata», «supermercato»… Un foglio copre tutto tranne il primo pezzo e scivola piano verso destra; la classe legge quello che appare e alla fine ridice la parola in un fiato solo. La più lunga della giornata resta appesa alla porta e chi passa deve dirla. Con archi e matita si fa lo stesso sul foglio.',
      note: {
        mistake: 'Legge l’inizio e indovina la fine, «elefante» per «elettricista», perché è convinto che una parola lunga si riconosca da lontano.',
        words: '«Un morso alla volta.» «Adesso ridilla come la diresti a tua nonna o al fornaio.»',
        watch: 'Chi legge ancora lettera per lettera parte dai pezzi già separati. Le parole lunghe non sono una gara di velocità: il punto è arrivare in fondo e sapere che cosa si è letto. Per chi parla un’altra lingua a casa fai vedere l’oggetto o un disegno, poi la parola.',
      },
    },
    'K:read-decodable-text#i-miei-libretti-tappa-17': {
      title: 'I miei libretti: tappa 17',
      objective: 'Leggere da solo o da sola un libretto con parole lunghe e raccontare che cosa è successo.',
      routine: 'Qualcuno in classe si ricorda la piega da giugno e fa da maestro di piega per il suo tavolo. Prima lettura in silenzio, con il dito pronto ma non obbligatorio; seconda a voce bassa per il compagno. Solo dopo si disegna, perché il disegno deve mostrare quello che la pagina dice. Il secondo giorno si scambiano i libretti e chi riceve racconta la storia in due frasi, guardando solo i disegni: se ci riesce, il disegno era fatto bene. Nella cartellina c’è posto per tutta la serie.',
      note: {
        mistake: 'Disegna quello che gli piace, un ippopotamo in piscina, e non torna alla frase. Crede che leggere e disegnare siano due compiti separati.',
        words: '«Quale parola della pagina si vede nel tuo disegno?»',
        watch: 'A settembre la lettura di molti è tornata indietro: è l’estate, non un problema, e in tre settimane si recupera. Chi inciampa su ogni riga riprende un libretto che conosceva, e nessuno lo commenta. Ascolta due o tre bambini al giorno e annota una cosa che riesce bene prima di una da allenare.',
      },
    },
    // ---------- Leggo meglio, leggo con la voce giusta (settimane 2-4)
    '2:reading-in-phrases': {
      title: 'Leggo a gruppi di parole, anche a capo',
      objective: 'Leggere insieme le parole che vanno insieme, anche quando la frase continua nella riga dopo.',
      routine: '«Ieri. Sera. Abbiamo. Mangiato. La. Minestra.» Lo dici così, da robot, e aspetti le risate. Che cosa non va? Nessuno parla una parola alla volta: le parole viaggiano a gruppetti, come amici per strada. Con Leggere a gruppi di parole la classe tocca gli spazi, forma gli archi e ascolta la stessa frase nei due modi. Poi un passo più difficile: gli occhi vanno a capo, la voce no. Cinque bambini tengono un cartello a testa e si dispongono su due righe; chi legge deve saltare dall’ultimo della prima al primo della seconda senza fermarsi. Il giorno dopo ognuno disegna i propri archi sulla storia della lucertola.',
      note: {
        mistake: 'Si ferma alla fine di ogni riga, perché lì finiscono le parole. Per lui la riga e la frase sono la stessa cosa.',
        words: '«Chi sta con chi?» «La riga finisce, la frase no.» «Prova a dirlo come lo diresti a me.»',
        watch: 'Gli archi possono essere messi in modi diversi e tutti buoni: un gruppo solo o due. Sbagliato è separare «di» o «la» dalla parola che segue. Chi legge ancora a sillabe lavora su due frasi, non su tutta la storia. Niente cronometro: conta come suona, non quanto dura.',
      },
    },
    '1:read-with-punctuation': {
      title: 'La voce segue i segni: . , ? !',
      objective: 'L’alunno cambia la voce secondo il segno: scende con il punto, sale con la domanda, diventa forte con l’esclamazione.',
      routine: 'Una parola sola, «ancora», e tre cartelli: punto, punto interrogativo, punto esclamativo. Alzi un cartello e la classe dice «ancora» come vuole il segno. Di che cosa si parla? Forse di un piatto di gnocchi, forse di una tabellina. Adesso comanda un bambino, e qualcuno, a occhi chiusi, indovina quale cartello ha alzato. La virgola arriva per ultima: un respiro piccolo, non una fermata. Il secondo giorno si legge il dialogo in due, prima sottovoce e poi in piedi, e chi ascolta deve sentire dove stanno le domande anche a occhi chiusi.',
      note: {
        mistake: 'Alza la voce solo sull’ultima sillaba, all’improvviso, perché il segno lo vede quando la frase è già finita.',
        words: '«Prima di partire guarda che cosa c’è in fondo.» «Era una domanda? Allora aspetto una risposta.»',
        watch: 'Far correre gli occhi fino alla fine della frase prima di aprire bocca: è questo l’allenamento vero. Chi si vergogna legge la parte più corta o la registra con te. In alcune lingue la domanda si riconosce da una parola e non dalla voce: chi le parla ha bisogno di sentire tanti esempi prima di provare.',
      },
    },
    '2:partner-reading': {
      title: 'Leggo in coppia: uno legge, uno ascolta',
      objective: 'Leggere a un compagno e, quando tocca ascoltare, dirgli una cosa che lo aiuta davvero.',
      routine: 'Chiama un aiutante e leggi tu, male: troppo piano, con il foglio davanti alla faccia, una riga saltata. Spiega che cosa ti servirebbe sentire da chi ascolta. I consigli vanno alla lavagna in due colonne, «mi serve» e «mi fa venire voglia di smettere». Dalla prima colonna ogni coppia sceglie una frase da usare oggi. Un righello colorato passa di mano: chi ce l’ha legge, l’altro segue. Nell’ultimo quarto d’ora del secondo giorno le coppie raccontano quale consiglio ha funzionato.',
      note: {
        mistake: 'Chi ascolta corregge subito ogni parola, perché crede che il suo compito sia trovare gli errori.',
        words: '«Conta fino a tre prima di aiutare.» «Dimmi una cosa che hai sentito bene.» «Grazie, questo mi serve.»',
        watch: 'Le coppie le fai tu: livelli vicini, mai il più sicuro con chi fatica di più. Il posto si cambia ogni due settimane. Chi ha paura di leggere comincia ascoltando e poi rilegge la stessa parte, che ormai conosce. In un’aula piena bastano voci da biblioteca: provatele insieme prima di cominciare.',
      },
    },
    '2:repeated-reading': {
      title: 'Tre letture dello stesso testo',
      objective: 'Rileggere lo stesso testo tre volte, ogni volta con uno scopo diverso, e accorgersi di che cosa è diventato più facile.',
      routine: 'Chi sa andare in bicicletta, fischiare, allacciarsi le scarpe? Quante volte ha provato? Anche leggere si riprova, e ogni volta si cerca una cosa diversa: prima che cosa succede, poi le pause, alla fine la voce. Tre oggetti sul banco segnano il giro, per esempio una gomma, una matita e un tappo: a ogni lettura se ne sposta uno. La prima e la seconda si fanno in classe; la terza è per qualcuno che ascolta, domani: un’altra classe, chi sta in portineria, una persona di casa. A lettura finita ognuno dice che cosa all’inizio era duro e adesso non più.',
      note: {
        mistake: '«L’ho già letto.» Pensa che un testo si consumi, e alla seconda volta lo recita senza guardarlo.',
        words: '«Questa volta che cosa cerchi?» «Quale riga adesso ti viene da sola?»',
        watch: 'Un testo corto, letto bene tre volte, vale più di tre testi. Chi lo sa già a memoria comincia dalla metà. A casa la terza lettura si propone, non si pretende: non tutti hanno qualcuno che ascolta la sera, e va bene anche un pupazzo o la nonna al telefono.',
      },
    },
    '2:read-aloud-with-marks': {
      title: 'Preparo una lettura espressiva',
      objective: 'L’alunno prepara un testo da leggere agli altri segnando le pause, le parole forti e le domande.',
      routine: 'I musicisti scrivono sullo spartito, e chi legge ad alta voce scrive sul testo. Proietta quattro righe di una storia che la classe ama e leggile tutte uguali; poi chiedi dove vorrebbero più tempo, dove più forza. Ogni proposta diventa un segno: una stanghetta, due stanghette, una riga sotto, una freccia. Rileggi obbedendo ai segni, anche a quelli sbagliati, e la classe li sposta ridendo. Il giorno dopo ognuno prepara il dialogo del gallo e della gallina, prova due volte e legge a un gruppo di quattro.',
      note: {
        mistake: 'Mette stanghette dappertutto, una dopo ogni parola: più segni ci sono, pensa, e più la lettura è bella.',
        words: '«Togline uno: che cosa cambia?»',
        watch: 'Non c’è una sola soluzione giusta: chiedi il perché di una pausa e accetta ogni ragione che si sente. Una o due parole forti per frase bastano. Chi non vuole esibirsi prepara i segni per un compagno, che legge seguendoli: è un lavoro da regista e vale quanto l’altro.',
      },
    },
    // ---------- C, G, GN, GLI, SC (settimane 4-6)
    '2:spelling-rules': {
      title: 'C o CH? Scrivi e metti in ordine',
      objective: 'Scegliere fra C e CH davanti a E e I ascoltando se il suono è duro o dolce.',
      routine: 'Si ricordano ancora di tosse e treno? L’anno scorso la C di CA tossiva e quella di CI partiva come un treno. Dividi l’aula in due: a sinistra tossisce, a destra parte. Tu dici «chiesa», «circo», «chilo», «cena» e chi sente il suono della propria parte si alza. Poi la domanda vera: chi ha bisogno dell’H, e perché proprio davanti a E e a I? La classe detta la regola con parole sue e quella resta appesa, anche storta. Il primo giorno si riempiono le caselle; il secondo le stesse orecchie lavorano sulla tabella a due colonne, e ogni parola dubbia si dice due volte prima di scriverla.',
      note: {
        mistake: 'Mette l’H dovunque la C è dura, anche in «chasa». Ha capito che l’H fa il duro e la usa sempre, per sicurezza.',
        words: '«Chi sta accanto alla C?» «Senza l’H come si leggerebbe? Provalo.»',
        watch: 'Le figure vanno nominate tutte insieme prima di cominciare: un oggetto chiamato con un altro nome manda fuori strada. Chi scambia i suoni lavora una settimana solo con CHI e CI. In classe c’è quasi sempre chi legge CH alla maniera di un’altra lingua: fagli dire come suona là, così la differenza diventa una scoperta e non un errore.',
      },
    },
    '2:spelling-rules#g-o-gh-il-detective-dell': {
      title: 'G o GH? Una tabella per due suoni',
      objective: 'L’alunno distingue GE, GI da GHE, GHI e scrive ogni parola nella colonna del suo suono.',
      routine: '«Ho mangiato gli spagetti con il gelato.» Scrivilo alla lavagna e aspetta: prima o poi una mano si alza. Dove manca qualcosa, e come si leggerebbe così? Da quella risata nasce la ricerca: due minuti a coppie per trovare parole con la G dura davanti a E e I, tutte a voce. Ne escono poche, perché sono poche davvero. Raccontalo: le parole con GH si possono quasi tenere in una tasca. Oggi basta una scheda, e in fondo ognuno ne aggiunge una che non c’era.',
      note: {
        mistake: 'Scrive «gh» anche in «gamba» oppure lo dimentica in «funghi»: guarda la G, non la vocale che viene dopo.',
        words: '«Dilla piano: morbida o dura?» «E dopo la G, chi arriva?»',
        watch: 'Un nome che si dice in più modi, per esempio righello e riga, va deciso subito per tutti. Chi confonde ancora lavora con quattro parole soltanto e le ritaglia prima di incollarle. Il ponte con ieri serve: la regola è la stessa della C, e qualcuno può scoprirlo da sé.',
      },
    },
    '2:spelling-rules#gn-o-gli-scegli-le-lettere': {
      title: 'GN o GLI? Scegli le lettere giuste',
      objective: 'Riconoscere i suoni GN e GLI in una parola e scriverli senza scambiarli.',
      routine: 'Lo specchietto passa di banco in banco. Di’ «gnomo» e guarda la lingua: dove si appoggia? Di’ «aglio»: che cosa cambia? I bambini fanno smorfie, e intanto sentono che il primo esce dal naso e il secondo scivola ai lati. Prova del naso: con due dita chiuse sulle narici «gnomo» diventa buffo, «aglio» no. Poi si gioca a fischiare la parola sbagliata: tu dici «gnocchi», «sveglia», «castaglia» e loro ti fermano. La scheda arriva quando la bocca sa già che cosa scegliere.',
      note: {
        mistake: 'Scrive «castania» o «mallia», così come sente. Le tre lettere di un suono solo gli sembrano troppe.',
        words: '«Chiudi il naso e riprova.» «Quante lettere, e quanti suoni?»',
        watch: 'Davanti a E, A, O e U la I di GLI si scrive ma non si sente: basta ricordarlo, senza spiegazioni lunghe. Chi viene da una lingua senza questi suoni ha bisogno di orecchio prima che di matita. Lo specchietto è di tutti: un panno fra un banco e l’altro, e nessuno guarda la bocca degli altri.',
      },
    },
    '2:spelling-rules#sc-o-sch-scivolo-e-maschera': {
      title: 'SC o SCH? Scivolo e maschera',
      objective: 'Scrivere SC e SCH davanti a E e I, e sapere che davanti ad A, O, U il suono è sempre duro.',
      routine: '«Sssc…» con il dito sulle labbra: tutti capiscono e tutti tacciono. Quel suono ha due lettere sole, e compare davanti a E e I. E quando si vuole quello duro, di «schioccare»? L’H torna al lavoro, come con la C e con la G. Tre fogli colorati si attaccano a tre pareti, SCE-SCI, SCHE-SCHI, SCA-SCO-SCU: a ogni parola che dici la classe indica la parete. «Scoiattolo!» «Scimpanzé!» «Schiaccianoci!» Il primo giorno si completano le frasi; il secondo è quello della tabella, e chi vuole inventa la frase più strana con due parole della stessa colonna.',
      note: {
        mistake: 'Scrive «sciarpa» senza la I, «scarpa», e non si accorge che la sciarpa è diventata una scarpa.',
        words: '«Rileggi quello che hai scritto: è quello che volevi dire?»',
        watch: '«Scienza» e «coscienza» hanno una I in più: se qualcuno le incontra si guardano e si passa oltre, sono parole da ricordare. La parte con il dettato dei plurali è per chi è già sicuro. Alle parole scritte bene da solo su un foglietto si dà più importanza che alle caselle riempite.',
      },
    },
    '2:one-sound-several-spellings': {
      title: 'Due suoni quasi uguali: GLI e LI, GN e NI',
      objective: 'L’alunno sente che due suoni vicini si scrivono in modi diversi e ricorda le parole più frequenti che li contengono.',
      routine: 'Due scatole da scarpe e un mucchio di foglietti. Su una c’è «Italia», sull’altra «maglia»: suonano quasi come sorelle, ma una ha tre lettere dove l’altra ne ha due. Si pesca, si legge, si decide, si imbuca. Su «cavaliere» la classe si divide? Bene: si controlla sul dizionario e chi aveva torto tiene il foglietto come trofeo. Con «campagna» e «Campania» succede la stessa cosa. Il giorno dopo le scatole si riaprono e si scrive senza guardare. Le parole che hanno ingannato più persone finiscono sulla parete, perché queste non si indovinano: si ricordano.',
      note: {
        mistake: 'Ha imparato GLI e adesso lo mette ovunque, «petroglio», convinto che la scrittura più difficile sia quella giusta.',
        words: '«Questa da che parte l’hai imparata: dall’orecchio o dagli occhi?» «Dove possiamo controllare?»',
        watch: 'In molte zone d’Italia i due suoni si dicono uguali, e chi parla così non sbaglia: scrivere è un’altra faccenda. Cinque parole per volta, scelte fra quelle che usano nei loro testi, valgono più di un elenco. Chi si scoraggia tiene una strisciolina di parole sicure nell’astuccio.',
      },
    },
    '2:spelling-rules#il-plurale-con-l-h-lago': {
      title: 'Il plurale con l’H: lago, laghi',
      objective: 'Scrivere il plurale dei nomi in -CO, -GO, -CA, -GA conservando il suono duro con l’H.',
      routine: 'Una barca disegnata alla lavagna. Diventano due: bar… come si scrive? Se metti solo la E la barca cambia rumore, e nessuno la riconosce più. Ecco a che serve l’H: tiene fermo il suono quando cambia la fine. La classe prova a voce con «banco», «riga», «collega» e alza il pugno quando serve il cuscino. Ma i trabocchetti esistono: un amico, due… Lasciali litigare un momento su «amichi», poi di’ che alcune parole vanno per conto loro e si imparano con l’uso.',
      note: {
        mistake: 'Scrive «barce», perché per lui fare il plurale vuol dire cambiare una lettera sola, l’ultima.',
        words: '«Leggi quello che hai scritto: c’è ancora la barca?» «Il suono deve restare di casa.»',
        watch: 'Con -CA e -GA l’H c’è sempre; con -CO e -GO spesso, ma «amici», «medici», «asparagi» no: dillo se lo chiedono, senza farne una regola. Chi scrive a fatica fa a voce metà delle parole. Le schede di oggi non contengono eccezioni, quindi la regola regge.',
      },
    },
    '2:sentence-dictation': {
      title: 'Dettato di frasi: ascolto, scrivo, controllo',
      objective: 'L’alunno tiene a mente una frase intera, la scrive e la controlla da sé con quattro domande.',
      routine: 'Prima la frase vive nell’aria: la dici una volta, la classe la ripete, qualcuno conta le parole sulle dita. Tutti la dicono di nuovo a occhi chiusi, e solo adesso la penna tocca il foglio. Tu non detti a pezzetti; semmai ripeti la frase intera. Tre frasi bastano. Alla fine le penne si posano e si prende quella verde: quattro giri brevi, uno per ogni casella da segnare. Si conta quello che ognuno ha trovato da sé, perché è quella la parte difficile.',
      note: {
        mistake: 'Comincia a scrivere mentre stai ancora parlando e perde la fine, perché ha paura di dimenticare l’inizio.',
        words: '«Prima nelle orecchie, poi nella mano.»',
        watch: 'Le frasi si trovano nelle righe per l’insegnante: ogni livello ha le sue, e puoi dettare a due gruppi uno dopo l’altro. Non mettere voti a questo lavoro. Chi si stanca ne scrive una e controlla quella. Chi ha appena cominciato con l’italiano la ricompone con le parole già scritte su strisce.',
      },
    },
  },
};

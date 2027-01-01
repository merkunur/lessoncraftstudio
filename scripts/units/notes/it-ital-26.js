'use strict';
/** Note per l'insegnante, italiano, classe seconda: i racconti (settimane 31-33), il dizionario e le fonti (33), le lingue e il bilancio dell'anno (34; 1 gennaio 2027, UI3). Scritte in italiano, non tradotte. */
const AVVISO = 'Se nel parlare un bambino racconta di aver subito del male, ascoltalo con calma e credigli, senza domande insistenti e senza promettere il segreto; scrivi subito le sue parole esatte e lo stesso giorno avvisa per iscritto il dirigente: la scuola ha l’obbligo di segnalare. Non parlarne con la persona indicata e, se i fatti riguardano la famiglia, nemmeno con la famiglia.';
module.exports = {
  loc: 'it',
  points: {
    // ---------- Scrivo racconti (settimane 31-33)
    '2:story-beginning-ending': {
      title: 'Le tre parti di un racconto',
      objective: 'L’alunno riconosce inizio, svolgimento e fine di un racconto e li mette in ordine.',
      routine: 'Racconta una storia dalla fine: «E così il coccodrillo tornò a casa con la valigia rosa.» Tutti si agitano. Quale coccodrillo? E che ci faceva con una valigia? Bene: quello che domandano è ciò che manca davanti. Tre bambini si alzano, uno sarà l’inizio, uno lo svolgimento e uno la fine, e ognuno dice una frase. Poi si scambiano di posto, e la storia si ingarbuglia in modo meraviglioso. Chi è nel mezzo ha più da fare degli altri due: lì qualcosa deve andare storto.',
      note: {
        mistake: 'Considera fine l’ultima riga che ha scritto, anche se il gatto è ancora appeso al ramo.',
        words: '«Il guaio è risolto o siamo ancora dentro?» «Da quale parola capisci che succede qualcosa?»',
        watch: 'Le tre parti non hanno la stessa lunghezza, e due righe di inizio possono bastare. Per chi legge a fatica ritaglia le frasi: spostare è più facile che numerare. Ci sono storie che finiscono male, o a metà, e piacciono lo stesso. Tieni pronto un libro che conoscono, per trovare le tre parti anche lì.',
      },
    },
    '2:plan-story-map': {
      title: 'La mappa: personaggio, luogo, problema, soluzione',
      objective: 'Preparare la mappa di un racconto inventato con poche parole chiave e raccontarlo a voce.',
      routine: 'Lancia due dadi: il primo decide chi, il secondo dove. Un elefante timido, in ascensore! La storia è già mezza scritta, perché il problema salta fuori da solo. A coppie tirano, ridono, buttano via, tirano ancora. Il primo giorno ognuno riempie i quattro posti della mappa con parole sole, niente frasi. Il giorno seguente la mappa si racconta a un compagno, tenendola in mano, e qui succede la cosa importante: raccontando ci si accorge che manca un pezzo, e lo si aggiunge prima di scrivere una riga.',
      note: {
        mistake: 'Prepara sei personaggi, tre luoghi e una guerra spaziale, e poi non sa da che parte cominciare.',
        words: '«Che cosa vuole il tuo personaggio? E che cosa glielo impedisce?» «Uno solo: quale tieni?» «E se va male?»',
        watch: 'La soluzione «poi si è svegliato, era un sogno» è comodissima: accettala una volta, e chiedi se ce n’è un’altra. Gli eroi dei cartoni vanno bene come punto di partenza, ma con un problema nuovo. Chi non ha idee pesca dai cartellini, e chi non scrive disegna i quattro posti.',
      },
    },
    '2:write-story-three-parts': {
      title: 'Scrivo il racconto con la mia mappa',
      objective: 'Scrivere un racconto in tre parti seguendo la mappa e usando le parole del tempo.',
      routine: 'Una parte al giorno, tre giorni in tutto, e nessuno resta indietro. Si comincia con dieci minuti di silenzio vero: penne che corrono, e anche tu scrivi il tuo, in mezzo a loro. Primo giorno, l’inizio. Secondo giorno, il guaio, dove le mani tremano e i secondi non passano mai: lì si rallenta. Terzo giorno, si esce dal guaio. Prima di ogni parte il racconto si dice sottovoce alla gomma, che è un’ottima ascoltatrice. La gomma oggi serve solo a questo: gli errori si sistemano la settimana prossima.',
      note: {
        mistake: 'Arriva al guaio e lo risolve nella stessa riga: «arrivò un drago ma lo sconfisse. Fine.»',
        words: '«Fermati lì. Che cosa vede? Che rumore sente?»',
        watch: 'Una frase detta da un personaggio fra virgolette rende viva la pagina; una sola, per adesso. Chi si stanca a scrivere detta la parte centrale a te o a un compagno, e la storia rimane sua. ' + AVVISO + ' Otto frasi sono già un racconto: conta se si tiene insieme, non quanto è lungo.',
      },
    },
    '2:revise-edit-story': {
      title: 'Leggo a un amico e miglioro il testo',
      objective: 'L’alunno rilegge il suo testo con un compagno, aggiunge quello che manca e corregge maiuscole e punti.',
      routine: 'Il tuo testo, letto alla classe, ha un buco: «Il pirata salì sull’albero. Poi era bagnato.» Le mani si alzano tutte insieme. Regalami una domanda, non un voto! Così si ascolta un amico: prima si dice una cosa che è piaciuta, poi si fa una domanda vera. Il primo giorno si lavora a coppie, e ognuno aggiunge una frase, con una freccia, senza ricopiare. Il secondo si prende la penna verde e si guarda altro: maiuscole, punti, la parola che torna troppe volte.',
      note: {
        mistake: 'Dice «è bello» e restituisce il foglio, oppure corregge lui tutto e all’amico resta un testo che non è più suo.',
        words: '«La penna la tiene chi ha scritto.» «Quale parola hai sentito più spesso?»',
        watch: 'Un punto alla volta: chi deve sistemare dieci cose ne sistema zero. Scegli le coppie pensando alla gentilezza, non alla bravura. Chi non vuole che il proprio racconto venga letto lo rilegge con te. «Poi» non è proibito, è soltanto stanco. Un testo corretto a metà e capito vale più di uno copiato pulito.',
      },
    },
    '2:publish-and-share': {
      title: 'Pubblico il mio libretto',
      objective: 'Trasformare il racconto in un libretto con copertina, pagine e retro, e leggerlo ad altri.',
      routine: 'Porta cinque libri e coprili con carta bianca: dove sta il titolo? E chi l’ha scritto? Ecco perché la copertina esiste. Si guarda com’è fatto un libro dal di fuori, il dorso, il retro con quelle righe che promettono e non svelano niente. Due fogli piegati, una cucitura con lo spago, e il libretto c’è. Il primo giorno si divide la storia nelle pagine; il secondo si copia, si disegna e si inaugura la libreria: ogni libro ha un cartoncino, e chi lo legge ci mette il proprio nome.',
      note: {
        mistake: 'Nella prima pagina ci sta tutto il racconto, e le altre tre restano bianche ad aspettare.',
        words: '«Dove vorresti che si girasse pagina?»',
        watch: 'Girare pagina è un colpo di scena: il punto migliore è subito prima della sorpresa. Chi ha una scrittura faticosa copia due pagine e le altre le detta, o le scrive al computer. I libretti non hanno un posto in classifica. Una copia può andare alla biblioteca della scuola, se l’autore è d’accordo.',
      },
    },

    // ---------- Il dizionario e le fonti (settimana 33)
    '1:alphabetical-order#ordine-alfabetico-anche-con-la-stessa': {
      title: 'Ordine alfabetico: anche con la stessa iniziale',
      objective: 'Mettere in ordine alfabetico parole che cominciano con la stessa lettera guardando la seconda.',
      routine: 'Tutti in fila in ordine alfabetico, in tre minuti e senza parlare! Due bambini con la stessa iniziale si guardano smarriti: chi passa davanti? La fila si ferma, e il problema è della classe. Provano con l’età, con il posto in aula; finché qualcuno copre la prima lettera con il pollice e guarda quella dopo. Il pollice è il trucco, e funziona anche sul foglio. Per sapere se L viene prima di N si canta l’alfabeto da F, non da capo: chi è capace di partire in mezzo va molto più in fretta.',
      note: {
        mistake: 'Mette la parola corta davanti a quella lunga, oppure la scrive nell’ordine in cui l’ha trovata.',
        words: '«Copri la prima: adesso chi vince?» «Parti dalla F e vai avanti tu.» «Stessa lettera? Avanti di una.»',
        watch: 'Lascia l’alfabeto sul banco: ricordarlo a memoria è un’altra fatica. J, K, W, X e Y stanno al loro posto per i nomi e le parole straniere, e qualcuno in classe ne ha bisogno. Con tre parole uguali fino alla seconda lettera si guarda la terza, ma questo è per chi lo chiede.',
      },
    },
    '3:dictionary-glossary': {
      title: 'Cerco una parola nel dizionario',
      objective: 'L’alunno cerca una parola nel dizionario usando le parole guida e la forma base.',
      routine: 'Il dizionario della scuola pesa più di un gatto: fallo passare di braccia in braccia. Quante parole ci saranno dentro? Apri a occhi chiusi e leggi la prima che trovi. In alto, nell’angolo, ci sono due parole guida, e sono guardiani: dicono chi può stare in quella pagina. Il primo giorno si gioca a trovare la pagina. Il secondo arriva un problema: «mangiavamo» non si trova. Davvero non esiste? Le parole nel dizionario stanno in pigiama, ognuna nella sua forma più semplice: i verbi finiscono in -are, -ere, -ire.',
      note: {
        mistake: 'Cerca «gatte» e si arrende: poco più sotto c’è «gatto», e non ha pensato che bastasse.',
        words: '«Come si chiama quando sta in pigiama?» «Sei prima o dopo? Gira a manciate, non a fogli.»',
        watch: 'Un dizionario ogni due bambini è già tanto: dividete la classe e fate altro con chi aspetta. Le abbreviazioni s. f. e s. m. si spiegano a chi le nota. Chi cerca parole italiane in un dizionario bilingue fa esattamente lo stesso lavoro. Capita di imbattersi in parolacce: sono lì, e si passa oltre.',
      },
    },
    '2:research-questions-and-sources': {
      title: 'Dove trovo la notizia? Quattro fonti',
      objective: 'Scegliere dove cercare una notizia e scrivere da dove viene.',
      routine: 'I pipistrelli si impigliano nei capelli? Metà classe giura di sì. Chi te l’ha detto? «Mio cugino.» E a lui? Seguite la notizia all’indietro finché si perde nella nebbia. Ecco a che serve una fonte: poter tornare a controllare. Un libro, un sito, una persona che fa quel mestiere, un’osservazione fatta con i propri occhi: quattro strade, e non tutte vanno bene per ogni domanda. Per sapere che cosa si mangiava a merenda cinquant’anni fa, chiedereste a un’enciclopedia?',
      note: {
        mistake: 'Scrive come fonte «internet», o «me l’hanno detto a scuola», e pensa che basti perché la cosa è vera.',
        words: '«Se non ci credo, dove vado a guardare?»',
        watch: 'Non mandare nessuno a cercare in rete senza un adulto: i siti li scegli tu prima. Un programma che risponde alle domande non è una fonte: anche quando dice da dove lo sa, può sbagliare con grande sicurezza, e bisogna andare a controllare. I pipistrelli, per la cronaca, i capelli li evitano benissimo.',
      },
    },
    '2:typing-fluency': {
      title: 'Scrivo al computer: maiuscole, accenti, punti',
      objective: 'L’alunno trova sulla tastiera maiuscole, accenti, apostrofo e punti e scrive una frase senza errori.',
      routine: 'Perché le lettere sulla tastiera non sono in ordine alfabetico? Lasciate volare le ipotesi: l’ha fatta uno distratto! Viene dalle vecchie macchine per scrivere, e da allora nessuno ha osato cambiare. Su una tastiera di carta le dita passeggiano: dove abita la O, dove la sua sorella con l’accento? Dettate una parola e si battono i tasti finti, facendo un rumore da ufficio. Poi a turno al computer vero, in due per postazione, uno detta e uno batte. Le altre coppie finiscono il foglio.',
      note: {
        mistake: 'Scrive «perche’» con l’apostrofo, perché quello lo trova, e non si accorge che l’accento è un’altra cosa.',
        words: '«Guarda a destra della L: chi ci abita?» «Tieni giù Maiusc con una mano, e con l’altra batti.»',
        watch: 'La È maiuscola è difficile anche per gli adulti: falla comparire con il correttore e basta. Su molte tastiere la parola Backspace non c’è: è la freccia che torna indietro. Nessuna gara di velocità. Chi scrive a mano con grande fatica potrebbe scoprire qui uno strumento per tutti i giorni: prendi nota e parlane con i colleghi della classe. Dopo dieci minuti si guarda lontano e ci si sgranchisce le mani.',
      },
    },

    // ---------- Le lingue, un film, il bilancio dell'anno (settimana 34)
    '2:languages-around-us': {
      title: 'Le lingue intorno a me',
      objective: 'Scoprire quante lingue ci sono intorno a noi e confrontare come si saluta.',
      routine: 'Entri e saluti in una lingua che non hai mai usato in classe. Silenzio, poi un sorriso. Che cosa avrò detto, e come l’avete capito? La voce e la mano hanno parlato prima delle parole. Ora la classe raccoglie tutti i «ciao» che conosce, anche quelli presi dalle canzoni o dalla scatola dei cereali. Chi ne sa uno lo insegna agli altri due volte, piano. Sul foglio le parole si guardano bene: alcune si somigliano come cugine, e altre nemmeno un po’, eppure dicono la stessa cosa.',
      note: {
        mistake: '«Quella lingua è strana, non si capisce niente»: non ha ancora pensato che anche la nostra suona così a qualcuno.',
        words: '«Insegnacelo tu, se ti va.»',
        watch: 'Nessun bambino è il rappresentante di un paese: si invita, e si accetta un no. Non dare per scontato chi parla che cosa. L’arabo e il cinese qui sono scritti con le nostre lettere, e fa piacere vedere la scrittura vera, se qualcuno la sa. ' + AVVISO,
      },
    },
    '2:spoken-and-written-language': {
      title: 'Come parlo, come scrivo',
      objective: 'L’alunno distingue le parole che usa a voce da quelle che servono in un testo scritto.',
      routine: 'Scrivi alla lavagna, lettera per lettera, tutto quello che un volontario dice del suo pranzo. «Allora, cioè, c’era la pasta, no? E… e niente, buona.» Eccolo lì, scritto, e lui per primo scoppia a ridere. Parla male? Per niente! A voce quelle paroline tengono il filo mentre si pensa. Su una lettera, però, chi legge non ti vede le mani e non ti può chiedere «eh?». Cancellate insieme quello che serviva soltanto alla voce, e guardate che cosa resta. Poi confrontate i due modi sul foglio.',
      note: {
        mistake: 'Crede che scrivere bene voglia dire parole difficili, e trasforma la nonna in «la mia ava».',
        words: '«Chi legge ti vede la faccia?» «Che cosa toglieresti? E che cosa devi aggiungere?» «Leggilo come lo leggerebbe lei.»',
        watch: 'Il parlato ha la sua bellezza: non è la brutta copia dello scritto. Nei dialoghi di un racconto, «uffa» e «boh» ci stanno d’incanto. Non imitare il modo di parlare di nessuno, e registrate solo se siete d’accordo tutti. Chi sta imparando l’italiano usa già i segnali giusti: fateglielo notare.',
      },
    },
    '2:dialects-ikke': {
      title: 'La stessa cosa in dialetti diversi',
      objective: 'Scoprire che la stessa cosa ha nomi diversi nei dialetti d’Italia e confrontarli.',
      routine: 'Come si chiama quel coso che si mette per asciugare i piatti? Strofinaccio, canovaccio, straccio, burazzo, mappina! In ogni casa ha un nome, e ognuno è convinto che il suo sia quello vero. Segnateli tutti. Il dialetto non è italiano sbagliato: è un’altra parlata, con la sua musica e le sue regole, e in certi posti la si usa al mercato e in altri soltanto i nonni. Sulla scheda una sola parola viaggia dal Nord alla Sicilia. Quali si riconoscono, a sentirle vicine?',
      note: {
        mistake: 'Ride e dice che quelli parlano male; oppure pensa che il dialetto lo sappiano soltanto i vecchi.',
        words: '«È diversa, non storta.»',
        watch: 'Chi non ha un dialetto in famiglia porta la parola di un’altra lingua, di un vicino, del negozio sotto casa: vale uguale. Non fare il comico con gli accenti. Nello stesso posto due persone possono dirla in modo diverso, e la grafia cambia da libro a libro; scrivetela come la sentite.',
      },
    },
    '2:talk-about-a-film': {
      title: 'Un film: prima e dopo la visione',
      objective: 'L’alunno parla di un film dicendo chi, dove e che cosa succede, e lo confronta con un libro.',
      routine: 'Abbassa il volume a zero e fai vedere un minuto soltanto. Che cosa sta succedendo? Si capisce parecchio! Ora lo stesso minuto a occhi chiusi, soltanto con l’audio, e nascono altre idee, magari più spaventose. Immagini, voci, musica: il film ha tre modi per raccontare, tutti insieme. Un cortometraggio di dieci minuti basta, e poi si parla: chi c’era, dove, qual era il guaio. Se fosse un libro, quale parte dovresti immaginare tu? Nelle ultime righe, un consiglio a chi non l’ha visto.',
      note: {
        mistake: 'Racconta tutte le scene, dalla prima all’ultima, con «e poi», e dopo cinque minuti siamo ancora ai titoli.',
        words: '«In tre frasi, come sul retro di un libro.» «Che cosa ti ha fatto la musica, in quel momento?»',
        watch: 'Guarda tu il film fino alla fine, prima, e pensa a chi si spaventa con facilità: si può abbassare la voce, o girarsi. Usa soltanto film che la scuola può mostrare. Chi non ha visto un certo cartone famoso non deve sentirsi fuori, quindi si parla di quello che avete guardato insieme.',
      },
    },
    '2:my-practice-plan': {
      title: 'Che cosa ho imparato, che cosa voglio imparare',
      objective: 'Dire che cosa si è imparato durante l’anno e scegliere un piccolo obiettivo per l’estate.',
      routine: 'Ridai a ciascuno il primo quaderno di settembre. Aprono, leggono, si coprono la faccia: «L’ho scritto io, questo?» Cinque minuti di risate e di orgoglio, e non c’è bisogno di aggiungere altro. Adesso cercate una cosa che a settembre non sapevate fare. L’obiettivo per l’estate dev’essere così piccolo da stare in una tasca: due pagine a sera al cane, una cartolina, tre righe sul mare. Chi ha un consiglio per la seconda che verrà lo scrive e lo lascia nel cassetto.',
      note: {
        mistake: '«Voglio diventare bravissimo in tutto»: un obiettivo così grande scade il primo giorno.',
        words: '«Quando lo fai, e dove?» «Da che cosa ti accorgerai che ci sei riuscito?»',
        watch: 'Parla della strada fatta da ciascuno, mai di chi è più avanti. C’è chi d’estate non andrà da nessuna parte: cartoline e diari si scrivono anche dal balcone. Chi dice di non aver imparato niente apra il quaderno con te, a una pagina precisa. Il foglio va a casa e non torna indietro: nessuno controlla.',
      },
    },
  },
};

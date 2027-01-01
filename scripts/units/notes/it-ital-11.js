'use strict';
/** Note per l'insegnante, italiano, classe prima: vocali, ascoltare e parlare, M L S N, rime (31 dicembre 2026). Scritte in italiano, non tradotte.
 *  Alla lavagna solo lettere già insegnate: vocali (settimane 1-3), poi M L (settimana 4), S N (settimana 5). */
module.exports = {
  loc: 'it',
  points: {
    // ---------- Benvenuti in prima: le vocali (settimane 1-2)
    '1:talk-rules': {
      title: 'Le nostre regole per parlare e ascoltare',
      objective: 'L’alunno propone e prova alcune regole per parlare in tanti e guarda da solo come è andata.',
      routine: 'Il primo giorno chiedi a tutti insieme quale animale vorrebbero essere e fai rispondere tutti nello stesso momento. Che cosa hai saputo? Niente. Allora si decide insieme come parlarsi, e ogni proposta si prova subito per due minuti prima di accettarla. Ne restano poche, disegnate su un cartellone, perché nessuno è ancora tenuto a leggere. Il giorno dopo si parla di una cosa che interessa davvero, per esempio che cosa ci sarà dietro quella porta della palestra. Alla fine ognuno pensa a una regola che gli è riuscita, e una sola.',
      note: {
        mistake: '«Ho alzato la mano, quindi adesso parlo.» La mano, per qualcuno, è un interruttore; che ce ne siano altre dodici in aria non cambia le cose.',
        words: '«Che cosa ha detto chi ha parlato prima di te?» «Provo la regola, poi decido.»',
        watch: 'Evita cartelloni con i nomi e le faccine: la verifica è privata, un cerchio colorato sul proprio foglio. Per una bambina che non parla ancora italiano il gesto del turno è chiarissimo, e il primo giorno può passare un oggetto a chi vuole ascoltare. Dopo una settimana togliete dal cartellone la regola che nessuno infrange più.',
      },
    },
    '1:sit-and-hold-the-pencil': {
      title: 'Seduto bene, con la matita in mano',
      objective: 'Trovare una posizione comoda per scrivere e tenere la matita con tre dita.',
      routine: 'Le dita vanno in palestra. Sul banco, a ritmo: il ragno che fa le flessioni, il pianista, la formica che cammina fino al gomito. Poi si prova a scrivere in tre modi scomodi, con il naso sul foglio, con i piedi in aria, con la matita stretta fino a farsi venire le nocche bianche. Quale mano si è stancata prima? Adesso il modo comodo, costruito dal basso: piedi, schiena, foglio inclinato, tre dita. Questa sequenza la ripeti ogni mattina, un minuto, sempre con le stesse parole. Sarà la musica d’inizio di ogni pagina, fino a Natale.',
      note: {
        mistake: 'Se stringo forte, la riga viene bella. La matita lascia il solco sul foglio di sotto e dopo tre righe la mano fa male: colpa della scuola, pensa.',
        words: '«Tre dita, e l’altra mano tiene il foglio.» «Scrivi così piano da non svegliare il banco.» «Dove poggiano i tuoi piedi?»',
        watch: 'Se i piedi non toccano terra, metti una scatola sotto: nessun consiglio funziona con le gambe a penzoloni. Un mancino sta a sinistra del compagno e inclina il foglio dall’altra parte. Matite triangolari o corte aiutano più dei richiami; una presa diversa che non stanca può restare com’è.',
      },
    },
    '1:letter-sound-intro': {
      title: 'Le vocali A, E, O',
      objective: 'L’alunno riconosce A, E, O, le sente nelle parole e le scrive in stampato maiuscolo.',
      routine: 'Appello speciale: invece di «presente» si risponde con la prima vocale del proprio nome, Anna «aaa», Omar «ooo», Federico «eee», se la sente. Una lettera al giorno, tre giorni. Prima la voce e la forma della bocca, poi la forma sulla lavagna, enorme, tracciata da tutti con il braccio teso e a occhi chiusi. La A è una tenda con il suo pavimento a mezz’aria, la O un giro che torna a casa, la E un pettine con tre denti. Solo alla fine il quadretto. Ogni giorno la lettera nuova si cerca per dieci minuti fra le scritte dell’aula.',
      note: {
        mistake: '«La E ha quattro denti, così è più forte.» Quattro, cinque: aggiungere non gli pare un errore. Una lettera è ancora un disegno, e i disegni si arricchiscono.',
        words: '«Che cosa fa la bocca?» «Tre denti, conta con il dito.» «Dove la senti: all’inizio o in fondo?»',
        watch: 'La E di eco e quella di elmo suonano diverse, e cambiano anche da regione a regione: la lettera è una, su questo non si interroga nessuno. Chi arriva sapendo già leggere sta nel gioco della voce insieme agli altri, poi cerca le tre vocali in fondo alle parole. A chi inverte il verso della E serve un puntino di partenza, non un’altra riga.',
      },
    },
    '1:letter-sound-intro#le-vocali-i-e-u': {
      title: 'Le vocali I e U',
      objective: 'Riconoscere e scrivere I e U e completare la fila delle cinque vocali.',
      routine: 'Porta un grillo e un lupo di stoffa, oppure disegnali: uno parla solo in «iii», l’altro solo in «uuu». Si chiamano da una parte all’altra dell’aula, e metà classe fa da eco a ciascuno. Come sta la bocca del grillo? Tirata. E quella del lupo? Sporge come per soffiare in una cannuccia. La I è un colpo secco dall’alto in basso, la U un’altalena. Il giorno dopo le cinque vocali si schierano: cinque bambini con un foglio al petto, e uno si nasconde dietro la porta. Chi manca? Lo scrivono tutti sul quaderno, grande, prima che torni.',
      note: {
        mistake: 'Scrive la U a punta, come una V, oppure la chiude in alto e diventa una O: la mano ha fretta di arrivare.',
        words: '«Scendi, dondola, risali.» «Quale voce è rimasta fuori?»',
        watch: 'La U è la più rara all’inizio delle parole: aiutati con l’uccellino, con l’uscita. In qualche lingua di casa la I e la E si confondono; davanti allo specchio la differenza si vede, e allora si sente. Quando la fila è sicura, leggetela al contrario e saltellando. Chi vuole scrive il verso di un animale strano, UAIEO, e lo fa leggere al vicino.',
      },
    },
    'K:beginning-sounds': {
      title: 'Tombola dei suoni iniziali',
      objective: 'L’alunno trova la figura il cui nome comincia con il suono che ha sentito.',
      routine: 'Il sacchetto della tombola passa di banco in banco, ma dentro non ci sono numeri. Chi pesca una figura la tiene nascosta e fa soltanto il suo suono d’inizio, lungo: «ooo», «mmm». Gli altri cercano sulla cartella. Con le vocali siete già forti; i suoni m, l, s, n qui si giocano a orecchio, le lettere arriveranno a ottobre. Il secondo giorno si gioca a squadre di due, una cartella in mezzo, e prima di mettere la crocetta bisogna essere d’accordo. Quando qualcuno grida «Tombola!» rilegge tutta la cartella, figura e suono, e la classe controlla.',
      note: {
        mistake: 'Sente «iii» e cerca il cavallo, perché i cavalli fanno così. Il suono di una cosa e il suono della sua parola sono due faccende diverse.',
        words: '«Di’ il nome piano: che cosa arriva per primo?» «Siete d’accordo tutti e due?» «Fallo lungo, senza vocale dietro.» «Rileggimi la cartella.»',
        watch: 'Prima di giocare nominate tutte le figure: asino per qualcuno è burro, e senza il nome giusto la tombola è persa in partenza. Vincere non importa molto, continuate finché tutti hanno riempito. Le lettere da cerchiare le nomini tu con il loro suono; chi ha il foglio con i quadretti scrive le vocali e mette un puntino per tutto il resto.',
      },
    },
    'K:letter-formation': {
      title: 'Ripasso le vocali A E I O U',
      objective: 'Scrivere le cinque vocali partendo dal punto giusto e tenendole sulla riga.',
      routine: 'Indovina la lettera sulla schiena: a coppie, uno traccia con un dito, l’altro risponde. Poi alla lavagna scrivi una O cominciando dal basso e chiedi alla classe di fermarti quando non è d’accordo. Ti fermano? Bene, hanno in testa la strada. Sul foglio il punto arancione e le frecce dicono dove si parte. Bastano cinque lettere per riga: tre ripassate e due scritte da soli, guardando il modello; dopo ogni riga ciascuno mette un puntino sotto la più riuscita. Riprendi per qualche giorno, cinque minuti, all’inizio dell’ora. Una pagina intera, tutta insieme, stanca la mano e peggiora le ultime righe.',
      note: {
        mistake: 'Ripassa la lettera al contrario, dal basso verso l’alto, e il risultato è identico. Dunque dov’è il problema? Non si vede adesso, si vedrà quando dovrà andare veloce.',
        words: '«Parti dal punto arancione.» «Quale ti piace di più, in questa riga?»',
        watch: 'Guarda la mano che scrive, non la pagina finita: gira tra i banchi e fermati da quattro bambini per volta. Per una mano che trema o si affatica, lettere più grandi, sul foglio senza righe. Il numero di lettere lo decidi tu per ciascuno, e nessuno deve recuperare a casa quelle che mancano.',
      },
    },
    'K:vowels-consonants': {
      title: 'Coloro le vocali',
      objective: 'L’alunno distingue le vocali dalle altre lettere e le ritrova nel proprio nome.',
      routine: 'Tutti in piedi con il cartellino del proprio nome. «Si siede chi non ha la O.» «Alza un braccio chi ha due A.» Dopo cinque comandi ognuno conosce le vocali del suo nome meglio dell’indirizzo di casa. Poi il gioco del silenzio: tu dici un nome togliendo tutte le voci, «m-r-c», e la classe prova a capire. Difficile, senza vocali! Rimettetele una per una. Sui banchi il cartellino si colora con una matita chiara, solo nelle caselle delle vocali. Le altre lettere, per ora, si chiamano consonanti e nessuno chiede di leggerle.',
      note: {
        mistake: 'La Y di Yasmine, la J di Jacopo suonano come una I. Quindi le colora. Orecchio finissimo, e una bella domanda per tutti.',
        words: '«Quante voci ha il tuo nome?» «Togli le vocali: riesci a dirlo?» «Uguale a una I, hai ragione, ma si scrive in un altro modo.»',
        watch: 'Dove una parola contiene lettere non ancora fatte, leggila tu e lascia ai bambini solo le vocali. Il numero di vocali non è una classifica fra i nomi. Usa sempre colori chiari, e per chi distingue male i colori un cerchietto intorno alla lettera funziona ugualmente.',
      },
    },
    // ---------- Ci ascoltiamo e ci raccontiamo (settimana 3)
    '1:show-and-tell': {
      title: 'Mostro e racconto: il mio oggetto',
      objective: 'Presentare un oggetto ai compagni dicendo che cos’è, da dove viene, a che cosa serve e perché piace.',
      routine: 'Cominci tu, con una cosa qualunque presa dal cassetto: un tappo ammaccato. Ne parli con tanta passione che alla fine lo vorrebbero tutti. Alla lavagna restano quattro disegni, un occhio, una casa, una mano, un cuore: sono le quattro cose che hai detto. In cortile ognuno trova il suo oggetto, una foglia rosicchiata, un sasso con la riga, e si prepara a coppie. Nei giorni seguenti parlano in quattro o cinque al mattino, mai tutti in una volta. Chi ascolta fa una domanda, e la domanda deve riguardare proprio quell’oggetto.',
      note: {
        mistake: '«Questo è un sasso. Fine.» L’oggetto si vede, che altro c’è da dire?',
        words: '«Guarda il segno: da dove viene?» «Chi ha una domanda sul sasso?» «Raccontalo a me, gli altri ascoltano di nascosto.»',
        watch: 'Gli oggetti si cercano a scuola, così nessuno deve portare qualcosa di bello da casa. Un alunno può parlare nella sua lingua mentre tiene in mano l’oggetto e un compagno prova a tradurre dai gesti: funziona più spesso di quanto si creda. Chi trema può restare al suo posto. Due domande fatte dai compagni valgono più di un tuo commento.',
      },
    },
    '1:follow-oral-instructions': {
      title: 'Fai quello che dico: consegne a voce',
      objective: 'L’alunno ascolta una consegna fino in fondo e poi la esegue nell’ordine.',
      routine: 'Simone dice… ma solo dopo il tuo schiocco di dita si può partire. Lo schiocco è tutto il segreto: tra la voce e il gesto c’è un secondo in cui la frase si guarda in testa. Prima una cosa, poi due di seguito, «tocca la sedia e gira su te stesso». Sul foglio bianco si passa al dettato di disegni: un cerchio in mezzo, sotto una linea. Non ripetere subito. Chiedi piuttosto a un bambino di ridirla con parole sue. Alla fine le consegne le danno loro, a chi siede accanto, con un libro in piedi in mezzo ai due banchi.',
      note: {
        mistake: 'È già in piedi mentre stai ancora parlando. Ha capito «sedia» e il resto se lo immagina.',
        words: '«Aspetta lo schiocco.» «Ridimmela con parole tue.» «Era prima o dopo?» «Vuoi risentirla? Chiedila.»',
        watch: 'Guarda se qualcuno copia sempre dal vicino: forse non sente, forse non conosce le parole sopra, sotto, accanto. Accompagna queste parole con la mano. Tre consegne insieme sono molte per tutti; se una coppia ci riesce, inventi la quarta.',
      },
    },
    '1:language-portrait': {
      title: 'Le mie lingue: il ritratto delle lingue',
      objective: 'Raccontare quali lingue si sentono, si parlano o si cantano nella propria vita.',
      routine: 'Una sagoma grande sulla carta da pacchi: sei tu. Colori la bocca di verde, «qui c’è l’italiano», un orecchio di arancione, «qui il dialetto di mio nonno, che capisco e non parlo», e un piedino di viola, perché sai ballare una canzone in inglese. I bambini guardano e cominciano a pensare al loro. Ognuno riceve una sagoma piccola e sceglie colori e posti. Anche una sola lingua fa un ritratto intero. Chi vuole lo racconta in un gruppo di quattro. Appesi in corridoio, i ritratti si salutano; sotto ognuno si scrive ciao come lo direbbe il suo autore.',
      note: {
        mistake: 'Un bambino dice «Io parlo solo italiano», e a casa sua si parlano tre lingue. Non mente: pensava che a scuola le altre non contassero.',
        words: '«Dove la metti, questa lingua?» «Con chi la parli?» «Mi insegni come si dice ciao?»',
        watch: 'Ognuno decide che cosa raccontare, senza che sia tu ad annunciare la lingua di nessuno. Dialetti e lingua dei segni hanno il loro colore. Un «non lo so» si può colorare a tratteggio. Conserva i ritratti: a fine anno qualcuno vorrà aggiungere un pezzo.',
      },
    },
    '1:ask-to-clear-it-up': {
      title: 'Non ho capito: come lo chiedo?',
      objective: 'L’alunno si accorge di non aver capito e lo dice con una domanda precisa.',
      routine: 'Dai una consegna impossibile: «Prendete il cataplasma e mettetelo sul… », e qui la voce ti sparisce. Venti facce perplesse. Chi ha il coraggio di fermarti? Quello è l’eroe della giornata. Insieme scoprite che ci sono tre modi di non capire: è mancata la voce, è strana una parola, è oscuro il compito. A ognuno la sua domanda e il suo gesto, che si disegnano su tre cartoncini da tenere sul banco. Durante la mattina ne semini altre due, di consegne storte. Alla terza le mani saranno tante.',
      note: {
        mistake: '«Hai capito?» «Sì.» Dice di sì perché è la risposta che fa finire la domanda, e perché gli altri sembrano aver capito tutti. Poi guarda il foglio del vicino.',
        words: '«Quale dei tre è?» «Grazie della domanda, adesso lo spiego meglio.»',
        watch: 'Cambia la tua domanda: invece di «avete capito?» chiedi «che cosa farete per prima cosa?». Ringrazia sempre chi ti ferma, soprattutto se è l’ultimo che te lo saresti aspettato. I tre cartoncini servono tutto l’anno, anche a chi non trova ancora le parole in italiano.',
      },
    },
    '1:book-talk': {
      title: 'Parliamo del libro: prima, durante, dopo',
      objective: 'Ascoltare un libro letto ad alta voce e parlarne prima, durante e dopo la lettura.',
      routine: 'La copertina, per oggi, è coperta da un foglio con una finestrella. Si apre: un occhio, un pezzo di coda. Che libro sarà? Leggi con calma e fermati due volte sole, una prima di voltare la pagina decisiva, una dove anche a te scappa da ridere o da piangere. Chi ha un pensiero lo dice al vicino, poi se ne ascoltano tre. Il giorno dopo il libro si rilegge senza fermate: alla seconda volta si vedono cose che la prima erano passate sotto il naso. Resta in un cesto vicino alla finestra, e in quel cesto c’è sempre un posto libero.',
      note: {
        mistake: 'Aspetta di sapere quale risposta vuoi. Se chiedi se gli è piaciuto dice sì; se chiedi perché, guarda il soffitto. Che su un libro si possano avere idee diverse, e tutte buone, è una scoperta che arriva a poco a poco.',
        words: '«Che cosa ti è rimasto?» «Quale pagina rileggeresti?» «Io qui ho avuto paura. E tu?»',
        watch: 'Un quarto d’ora al giorno, tutti i giorni, anche quando manca il tempo: a settembre la lettura ad alta voce è la lezione più importante. Per i bambini nuovi all’italiano, un libro con poche parole e la possibilità di riguardarlo da soli.',
      },
    },
    // ---------- Le lettere M, L, S, N e le prime sillabe (settimane 4-5)
    '1:letter-sound-intro#m-e-l-mela-luna': {
      title: 'M e L: mela, luna',
      objective: 'L’alunno riconosce M e L dal suono, le scrive e legge le prime sillabe.',
      routine: 'Una vespa chiusa in bocca: mmm. Una sirena dolce, con la punta della lingua in alto: lll. Il primo giorno la M: si sente, si cerca nei nomi della classe, si cammina a zigzag sul pavimento, su, giù, su, giù, e infine si scrive. Sotto la lettera nuova metti subito le cinque vocali e scopri le sillabe: la vespa incontra la A, MA. Il giorno dopo tocca alla L. Adesso alla lavagna possono nascere parole vere, MIO, MALE, LUI, e chi le legge per la prima volta fa una faccia che vale la fatica di settembre.',
      note: {
        mistake: 'Dice «emme, a: emmea». A casa gli hanno insegnato i nomi delle lettere, con affetto, e lui li unisce onestamente.',
        words: '«Fammi la vespa.» «Tienila finché arriva la A.» «Con che suono comincia Matilde?»',
        watch: 'Spiega ai genitori alla prima riunione: si dice il suono, mmm, non il nome. La M e la N si somigliano all’orecchio e all’occhio; la seconda arriva fra pochi giorni, e fino ad allora non nominarla. Per chi legge già ci sono le frasi corte, con le stesse lettere: nessuno resta senza qualcosa da scoprire.',
      },
    },
    '1:word-families-syllable-reading': {
      title: 'Dai suoni alla sillaba: MMM…A, MA',
      objective: 'Unire due suoni in una sillaba senza fare pause.',
      routine: 'Sul pavimento una lunga striscia di nastro: da una parte la M, dall’altra la A. Un bambino cammina sul nastro tenendo il suono, mmm, e quando arriva alla vocale ci salta sopra: mmmA! Se il suono si spegne a metà strada si torna indietro. Provate con un nastro sempre più corto, finché i due suoni si toccano. Al banco la passeggiata la fa il dito. Poi le cinque sillabe della M si leggono in fila, al contrario, a salti, come una scala. I primi giorni si legge in coro e a bassa voce, perché nessuno resti solo davanti alla lavagna.',
      note: {
        mistake: '«Mmm. A.» Due suoni giusti, un silenzio in mezzo, e la parola non arriva mai. Prende fiato proprio dove non dovrebbe.',
        words: '«Non staccare il dito.» «Scivola, non saltare.»',
        watch: 'La lettura per sillabe si costruisce con tante passeggiate corte: tre minuti, più volte al giorno. Se una sillaba si fa attendere, allunga tu il primo suono e lascia a lui la vocale. MA e AM, scritte vicine, sono la prova di chi guarda davvero dall’inizio; proponile soltanto quando le cinque sillabe escono senza sforzo.',
      },
    },
    '1:letter-sound-intro#s-e-n-sole-nave': {
      title: 'S e N: sole, nave',
      objective: 'Riconoscere S e N, scriverle nel verso giusto e leggerle insieme alle lettere già conosciute.',
      routine: 'La gomma bucata, sss, e il motorino lontano, nnn. Mettete due dita ai lati del naso: con la N vibra, con la S no. La S è una strada con due curve; provatela con un pezzo di spago bagnato, che si appoggia sul banco e prende la forma. Un giorno per lettera, poi un giorno per farle lavorare: con le vocali, la M e la L si leggono già parole intere, MUSO, SUONO, SALAME. Dettale a voce lenta e lascia che i bambini le costruiscano con i cartoncini delle lettere prima di prendere la matita.',
      note: {
        mistake: 'Una tazza girata resta una tazza, e quindi una S rovesciata, secondo lui, resta una S.',
        words: '«Prima curva di qua, poi di là.» «Senti il naso?» «Metti lo spago sopra la tua S: combacia?»',
        watch: 'Non cancellare le lettere girate; appoggiaci accanto il modello. M e N insieme si confondono fino a novembre: distinguile con le labbra, chiuse per la prima, aperte per la seconda. La S di rosa e quella di sapone suonano diverse in molte città. Si scrive uguale, si dice come si dice da voi.',
      },
    },
    'K:segment-phonemes': {
      title: 'Una casella per ogni suono',
      objective: 'L’alunno separa i suoni di una parola e li mette in fila, uno per casella.',
      routine: 'Quattro sedie davanti alla lavagna. La parola è «muro»: quattro bambini si siedono, uno per suono, e ognuno pronuncia il suo quando gli tocchi la spalla. Poi più svelti, finché esce la parola. Con «uva» una sedia resta vuota, e va bene. Dopo le sedie, i gettoni sul banco: uno per casella, spinto su mentre lo si dice. Solo alla fine la matita. Nelle caselle si scrivono le lettere che conoscete; per un suono la cui lettera non è ancora arrivata si lascia un puntino, e la casella aspetta.',
      note: {
        mistake: 'Riempie le caselle con le sillabe, due e poi il vuoto. Oppure scrive la prima e l’ultima lettera e passa oltre: in mezzo, giura, non c’era niente.',
        words: '«Quante sedie servono?» «Un gettone per suono.» «Questa lettera non la conosciamo ancora: un puntino.» «Che cosa c’è fra l’inizio e la fine?»',
        watch: 'Le figure hanno anche parole con lettere che verranno più avanti: il puntino serve proprio a questo, e a novembre tornerete a riempirlo. Comincia con parole di tre o quattro suoni. Per chi non sente quello di mezzo, metti la parola davanti a uno specchio e guardatela passare sulle labbra.',
      },
    },
    '1:tricky-words-said-was-of-could': {
      title: 'Parole da riconoscere: È, IL, UN, NON',
      objective: 'Riconoscere a colpo d’occhio alcune parole piccole che tornano in ogni frase.',
      routine: 'Queste parole sono i semafori della lettura: se ti fermi a ogni semaforo non arrivi mai. Ne presenti due al giorno, scritte grandi. Si guardano, si dicono, si chiudono gli occhi: di quante lettere era? Poi il lampo: mostri il cartoncino per un secondo e lo nascondi. La classe lo sussurra. In giro per l’aula ci sono frasi vere appese con una parola che manca, e i cartoncini vanno a mettersi al loro posto. La È porta il cappello, e quel cappello conta. Finito il gioco, ognuno tiene i suoi in una busta.',
      note: {
        mistake: 'Scambia IL con LI e NON con NO, e la frase gli sembra buona lo stesso. Guarda di quali lettere è fatta, non in che ordine stanno.',
        words: '«Un lampo: quale era?» «Leggi la frase intera, ha senso?» «Da quale lettera parti?»',
        watch: 'Poche alla volta e ripescate ogni giorno, un minuto. Sono tutte leggibili anche con i suoni, quindi se uno le legge adagio va benissimo: la velocità viene con gli incontri. Gli articoli, per chi parla una lingua che non li ha, sono parole misteriose. Falle sentire sempre insieme a un nome: il muso, un nido. «C’È» leggila tu: la C arriva più avanti.',
      },
    },
    'K:word-picture-match': {
      title: 'Leggo le mie prime parole',
      objective: 'L’alunno legge da solo parole corte e le abbina alla figura giusta.',
      routine: 'Caccia al tesoro in silenzio. Hai nascosto dieci biglietti con parole di sole lettere note, ALI, OLIO, SALAME, e dieci disegni appesi alle pareti. Chi trova un biglietto lo legge a fior di labbra e cerca il suo disegno, senza chiedere a nessuno. Che cosa succede se due biglietti finiscono sotto lo stesso disegno? Si leggono ad alta voce tutti insieme e si decide. Il giorno dopo i disegni li fanno loro. Una parola per bambino, scritta sotto con cura, e diventa il primo dizionario della classe, da sfogliare quando c’è un momento libero.',
      note: {
        mistake: 'Legge LA, guarda le figure e sceglie la lampada: ha indovinato dall’inizio. Il trucco funziona così spesso che abbandonarlo costa.',
        words: '«Arriva fino in fondo.» «Controlla: il disegno comincia e finisce come la parola?»',
        watch: 'Copri la figura finché la parola non è stata letta, almeno con chi indovina. Una parola letta ma non capita non è ancora letta: chiedi che cos’è, soprattutto a chi sta imparando l’italiano, e portagli l’oggetto. Due bambini della stessa coppia possono leggere uno la prima sillaba e uno la seconda.',
      },
    },
    'K:read-decodable-text': {
      title: 'I miei primi libretti: tappe 2 e 3',
      objective: 'Leggere un libretto intero con le lettere conosciute e raccontare che cosa succede.',
      routine: 'Il giorno in cui si diventa lettori merita un’entrata: luce bassa, un tappeto, un libretto per ciascuno. Si guarda la copertina, si tocca ogni parola, e tu leggi con loro soltanto la prima pagina. Poi un ronzio riempie l’aula: ognuno legge a mezza voce, con il suo tempo, mentre tu ti siedi vicino a uno, a un altro, a un altro ancora. Il secondo giorno lo stesso libretto si legge a un compagno. Il terzo si scambia. Che cosa è successo nella storia? Una domanda c’è sempre, anche se il libretto ha venti parole.',
      note: {
        mistake: 'Dopo due letture lo sa a memoria e recita guardando la finestra, felice. È metà della strada. Il dito sotto le parole gli fa ritrovare l’altra metà.',
        words: '«Fammi vedere dove c’è scritto.» «Che cosa farà adesso?» «Rileggi la pagina che ti piace.» «Lo leggi a me come a un bambino piccolo?»',
        watch: 'Il libretto va a casa solo quando il bambino lo legge bene: lì deve fare festa, non esercizio. Se a casa nessuno legge l’italiano, può ascoltare un nonno, un fratello, un gatto. Per i più incerti basta una pagina ben letta. I lettori sicuri scelgono fra i libri della biblioteca di classe.',
      },
    },
    // ---------- Rime, conte e indovinelli (settimana 6)
    '1:rhyming': {
      title: 'Parole in rima: trova la rima',
      objective: 'L’alunno sente quali parole finiscono allo stesso modo e le mette insieme.',
      routine: 'Settimana leggera: si gioca con le orecchie. «Ho visto un topo in cucina che parlava con una…» gallina? bambina? regina? Lanci l’inizio e raccogli tutto, vero e inventato. Poi in fila, uno alla volta, dite una parola che fa rima con quella di prima; quando la catena si rompe, chi l’ha rotta comincia la nuova. Sui fogli si lavora per disegni: si cerchia la figura in rima oppure se ne scrive il numero sotto la famiglia giusta. Le righe per scrivere le parole restano vuote, le riempirete quando avrete tutte le lettere. Dillo subito, così nessuno si sente indietro.',
      note: {
        mistake: '«Mela e mulo», comincia uguale e gli basta: dopo un mese di suoni iniziali, l’orecchio va lì.',
        words: '«Dalla vocale forte in poi, che cosa resta?» «Dilla con la coda lunga.» «Esiste? Non importa, fa rima!»',
        watch: 'Prima di cominciare dite insieme i nomi delle figure: qualcuna ne ha due, e con il nome sbagliato la rima non c’è. La rima perfetta e quella quasi perfetta, mano e ramo, si distinguono meglio cantando. Due sole parole da confrontare per chi si perde. Ai più curiosi chiedi di trovare una parola che non abbia nessuna rima: cercheranno per giorni.',
      },
    },
    '1:rhyming#completa-la-filastrocca': {
      title: 'Completa la filastrocca',
      objective: 'Trovare la parola che completa un verso perché fa rima e perché ha senso.',
      routine: 'Leggi due versi battendo piano il tempo sul banco e, all’ultima parola, smetti di parlare ma non di battere. Quel buco nel ritmo chiama la parola, e la classe la dice. Provate anche con parole che stanno bene nel significato e male nell’orecchio: che cosa si sente? Poi a coppie, con i versi letti da te una riga alla volta, si colora la figura della parola mancante. Niente da scrivere. Verso la fine dell’ora cambiate insieme un nome in una strofa conosciuta e guardate come tutto il resto deve spostarsi.',
      note: {
        mistake: 'Sceglie la prima parola in rima che trova, e il cane beve il pane. Non se ne preoccupa: ha rispettato la regola che gli hai dato.',
        words: '«Suona bene. E vuol dire qualcosa?» «Rileggo tutto con la tua parola.»',
        watch: 'La versione assurda si può tenere, purché chi l’ha scelta sappia che lo è. Per i bambini che conoscono poche parole italiane di’ prima i nomi di tutte le figure. I versi letti troppo piano perdono la musica: meglio due volte a ritmo che una volta lentissima.',
      },
    },
    '1:counting-out-rhymes': {
      title: 'Facciamo la conta: ambarabà ciccì coccò',
      objective: 'L’alunno recita una conta toccando un compagno per ogni parola o per ogni battito.',
      routine: 'Chi comincia il gioco? Invece di deciderlo tu, uscite in cortile in gruppi di cinque e fate la conta. Sentirete subito che non tutti contano allo stesso modo: c’è chi tocca una persona per parola e chi per battito, e il prescelto cambia. Quale regola teniamo? Decidetelo, e per una settimana ogni gioco parte così. Sul foglio la regola è una sola: una parola, un bambino. In classe si raccolgono le conte sentite dai fratelli e dai nonni, anche quelle senza senso, anche in altre lingue. La filologa del gruppo, ce n’è sempre una, noterà che la stessa conta ha tre finali.',
      note: {
        mistake: 'Dice due parole e tocca un compagno, poi ne dice mezza e tocca il successivo: la mano corre per conto suo, magari verso l’amico che vuole scegliere.',
        words: '«Un tocco, una parola.» «Con questa regola, a chi tocca?» «Da chi l’hai imparata?»',
        watch: 'Fai la conta anche con i pupazzi, per provare la regola con calma. Chi non vuole essere toccato alza la mano al suo turno. Le parole stampate le leggi tu con il dito, loro le ripetono; le righe per copiare aspettano dicembre. A una classe che ne sa ormai tante proponi di scommettere: partendo da qui, chi uscirà?',
      },
    },
    '1:riddles': {
      title: 'Indovina indovinello: che cos’è?',
      objective: 'Ascoltare gli indizi di un indovinello e spiegare come si è arrivati alla risposta.',
      routine: '«Ha un collo ma non ha la testa.» Pausa lunga. Vietato gridare: chi pensa di sapere si mette una mano sul naso. Quando i nasi coperti sono tanti, uno risponde e racconta quale parola lo ha messo sulla strada. La bottiglia, certo; e la camicia? Anche lei ha un collo. Allora l’indizio non bastava, aggiungiamone uno! È qui che la lezione diventa interessante. Poi, in gruppi di tre, si sceglie una cosa dell’aula e si preparano due indizi, uno facile e uno furbo, da provare con il gruppo vicino.',
      note: {
        mistake: 'Il primo indizio basta: «Ha un collo… la giraffa!», e quello che segue non lo ascolta più.',
        words: '«Che cosa ti ha aiutato?» «Va bene per tutti e due gli indizi?» «Potrebbe essere anche qualcos’altro?» «Dammi un indizio furbo.»',
        watch: 'Molti indovinelli giocano con parole che vogliono dire due cose, e a chi impara l’italiano sfuggono: disegnare le due cose risolve. Portatene uno per lingua di casa, tradotto insieme. La risposta diversa dalla tua, se regge, vale. Dove il foglio chiede una lettera che non è ancora arrivata, basta un puntino o un disegno.',
      },
    },
    '1:syllables-split': {
      title: 'Batti le mani: sillabe e suoni',
      objective: 'L’alunno divide una parola in sillabe con le mani e poi ne cerca i suoni.',
      routine: 'Mani per le sillabe, dita per i suoni. «Limone»: tre battiti, e adesso le dita, una alla volta, l, i, m, o, n, e. Sei! La stessa parola ha due misure. Provate i vostri nomi e annotate alla lavagna due numeri per ciascuno, il primo grande e il secondo piccolo. Ci sono nomi con lo stesso grande e un piccolo diverso? Al banco si lavora a coppie, uno batte e uno sposta i gettoni, poi ci si scambia. Dove la lettera non è ancora arrivata va un puntino, come la settimana scorsa.',
      note: {
        mistake: 'Batte i suoni invece delle sillabe, l-i-m-o-n-e con sei colpi di mani, perché ora che ha scoperto i pezzi piccoli li vuole dappertutto.',
        words: '«Mani o dita?» «Prima i pezzi grandi.»',
        watch: 'Tieni ferme due cose diverse, un suono delle mani e un gesto delle dita, e non mischiarle nella stessa domanda. Le parole con le doppie si battono facilmente, gat-to, ma i loro suoni si contano più avanti. Chi fatica resta sulle sillabe: per leggere, in italiano, sono quelle che servono per prime.',
      },
    },
    '1:rhyming#piove-piove-leggo-e-recito-una': {
      title: 'Piove, piove: leggo e recito una filastrocca',
      objective: 'Imparare una filastrocca e dirla ad alta voce, da soli o in gruppo, con il ritmo giusto.',
      routine: 'Dieci dita sul banco fanno la pioggia: piano, più forte, temporale, poi una goccia sola. Sopra questa pioggia tu reciti, a memoria, guardandoli. La seconda volta la classe fa l’eco verso per verso. Per ricordarla non serve copiarla: ognuno disegna una striscia con una figurina per verso e la usa come spartito. Nei giorni seguenti la filastrocca torna in posti diversi, sulle scale sottovoce, in cortile gridata, con la voce di una strega raffreddata. Venerdì chi vuole la recita, da solo o con tre amici, e i compagni ci mettono la pioggia.',
      note: {
        mistake: 'Corre. A memoria vuol dire più in fretta possibile, prima che scappi, e i versi diventano un treno senza stazioni.',
        words: '«Guarda la figurina, non il soffitto.» «Lascia cadere una goccia, poi riprendi.» «Come la direbbe un gigante?»',
        watch: 'Nessuno è obbligato a dirla da solo: il coro è una recita a tutti gli effetti. Un verso a testa, passando la parola, tiene dentro anche chi ricorda poco. Sul foglio le tre parole le leggi tu, alzando uno, due, tre dita: si cerchia la prima, la seconda o la terza. Invitate a finire la settimana un’altra prima, e scambiatevi le filastrocche.',
      },
    },
  },
};

'use strict';
/** Note per l'insegnante, italiano, classe seconda: le parole che cambiano (settimane 26-27), gli animali (27-29), istruzioni, inviti, lettere (29-31; 1 gennaio 2027, UI3). Scritte in italiano, non tradotte. */
const AVVISO = 'Se nel parlare un bambino racconta di aver subito del male, ascoltalo con calma e credigli, senza domande insistenti e senza promettere il segreto; scrivi subito le sue parole esatte e lo stesso giorno avvisa per iscritto il dirigente: la scuola ha l’obbligo di segnalare. Non parlarne con la persona indicata e, se i fatti riguardano la famiglia, nemmeno con la famiglia.';
module.exports = {
  loc: 'it',
  points: {
    // ---------- Le parole che cambiano (settimane 26-27)
    '2:synonyms': {
      title: 'I sinonimi: parole che dicono quasi lo stesso',
      objective: 'L’alunno trova parole che dicono quasi la stessa cosa e sceglie quella che va meglio nella frase.',
      routine: 'Chi cammina così? Attraversi l’aula trascinando i piedi, poi in punta, poi a grandi passi. Camminare è una parola sola, ma loro ne trovano altre: trascinarsi, passeggiare, marciare. Sono tutte uguali? Scrivi «Il ladro marcia nel corridoio buio» e la classe insorge. Quasi la stessa cosa, dunque, e quel quasi è importante. Mettete in fila tiepido, caldo, bollente: dove sta ciascuna? Sulla scheda si cerchia una parola sola per ogni cartellino, e prima di cerchiarla la si prova in una frase.',
      note: {
        mistake: 'Sceglie parole che stanno bene insieme, «veloce» con «macchina», invece di parole che si possono scambiare.',
        words: '«Mettila al posto dell’altra: la frase è ancora vera?» «Quale delle due è più forte?» «In quale frase non andrebbe?»',
        watch: 'Molte parole della scheda sono nuove: malinconico, sudicio, adirato. Dille in una scenetta prima di dare il foglio. Chi impara l’italiano parta dal livello facile e tenga due parole nuove, non dieci. Nei testi dei bambini cercate insieme un «bello» da sostituire, uno soltanto per testo.',
      },
    },
    '2:synonyms~doing-stage': {
      title: 'Non solo «dire»: i verbi per parlare',
      objective: 'Scegliere il verbo che dice come parla un personaggio, al posto di «dice».',
      routine: '«“Vieni qui” disse la mamma.» Non si capisce niente: era arrabbiata? spaventata? aveva un segreto? Cambia il verbo e leggi con la voce giusta: borbottò, strillò, cantò. I bambini pescano un verbo e dicono tutti la stessa frase, «È finita la marmellata», mentre gli altri tirano a indovinare. Con un solo verbo lo scrittore ci presta le orecchie. Poi si torna alle frasi scritte, e prima di scegliere si recita la battuta sottovoce: è la bocca che trova il verbo.',
      note: {
        mistake: 'Mette «urla» dappertutto perché è il più divertente, anche quando qualcuno parla all’orecchio di un altro.',
        words: '«Che faccia ha, mentre lo dice?» «Dillo tu così: torna?»',
        watch: 'Nelle favole «disse» va benissimo, e un testo con sei verbi strani stanca: uno o due fanno già effetto. Singhiozzare e supplicare vanno mimati, altrimenti restano suoni. A chi è in difficoltà offri due verbi alla volta. Tieni l’elenco sulla parete: servirà a maggio, quando si scrivono i racconti.',
      },
    },
    '2:two-meanings-in-sentences': {
      title: 'Una parola, due significati',
      objective: 'Capire dal resto della frase quale significato ha una parola che ne ha due.',
      routine: '«Ho messo le radici in aula.» E tu fai una faccia da albero. Poi: «Le radici del pino hanno rotto il marciapiede.» Stessa parola, che strano. Con due fogli e due disegni si parte a caccia: «lingua», che sta in bocca e si parla; «corrente», che passa nei fili e nel fiume; «merlo», che fischia e che sta in cima al castello. I bambini le disegnano a metà foglio, due metà e una parola in mezzo. Il secondo giorno si fa il contrario: la frase c’è, il significato va scelto, e la prova sono le parole che le stanno attorno.',
      note: {
        mistake: 'Resta affezionato al primo significato che conosce e piega la frase, finché il merlo con le ali difende la torre dai nemici.',
        words: '«Quale parola vicina ti ha aiutato?»',
        watch: 'Alcune di queste coppie si conoscono solo se si sono incontrate: il piano scordato, il dado da brodo. Mostrale. Chi pensa in un’altra lingua sa che lì le due cose hanno nomi diversi, e questo è un tesoro da raccontare. Le coppie della scheda non anticiparle: lo stupore fa metà del lavoro.',
      },
    },
    '2:root-words': {
      title: 'Famiglie di parole: ogni parola al suo posto',
      objective: 'L’alunno riconosce il pezzo che le parole di una famiglia hanno in comune e le raggruppa.',
      routine: 'Hai piantato la parola «latte» in un vaso disegnato. Che cosa cresce? Lattaio, latteria, latticino, allattare… e lattina! Ferma tutto: la lattina è una cugina o un’intrusa? Si discute, e si scopre che la prova è doppia: devono avere un pezzo uguale e anche un significato che si tocca. Quel pezzo che non cambia si chiama radice, e il nome piace, perché sta sotto e regge. Nella scheda le radici sono già in fondo al muro: ogni parola va a cercarsi la sua.',
      note: {
        mistake: '«Mare, marito, marmellata»: guarda le prime lettere e dichiara tutti parenti.',
        words: '«Che cosa c’entra con le altre?» «Copri il pezzo in comune: che cosa è stato aggiunto?»',
        watch: 'Peschereccio, fioriera, montano non fanno parte della loro lingua: una frase a testa, e avanti. Nel cercare come si scrive una parola difficile, la famiglia aiuta più della regola, e vale la pena dirlo spesso. Chi trova parenti in un’altra lingua, lait, leche, li aggiunga su un ramo lontano.',
      },
    },
    '2:compound-words': {
      title: 'Gattino, gattone: i nomi alterati',
      objective: 'Formare nomi alterati con -ino, -etto, -one e separare la parola di base da quello che si aggiunge.',
      routine: 'C’era un dente. Fa male, e diventa un dentone; cade, ti fa tenerezza, ed è un dentino. Che cosa cambia, la cosa o chi la guarda? Le mani aiutano: strette per il piccolo, larghe per il grande, sul cuore per il caro. Uno dice un nome, l’altro fa il gesto, tutti trasformano la parola. Il primo giorno si aggiunge il pezzetto alla parola; il secondo si fa il lavoro del sarto, che scuce: dove finisce la parola e dove comincia l’orlo? Una riga a matita, e si vede.',
      note: {
        mistake: '«Casone» e «canino». La regola l’ha capita benissimo, è la lingua che fa di testa sua.',
        words: '«Scuci: che cosa resta?»',
        watch: 'Cagnolino, cuoricino, libriccino hanno bisogno di un pezzo in più e si imparano sentendoli. -accio e -uccio possono spuntare, e qualcuno li userà per offendere: si parla di tempacci, non di compagni. Nel secondo foglio ci sono anche parole come libreria, che non sono né piccole né grandi: la sarta le scuce lo stesso.',
      },
    },
    '2:compound-words#grande-piccolo-o-falso-il-bottone': {
      title: 'Grande, piccolo o falso? Il bottone e la botte',
      objective: 'L’alunno riconosce i falsi alterati: parole che sembrano piccole o grandi e non lo sono.',
      routine: 'Il bottone è una botte enorme? Il mattino un matto bambino? E la focaccia una foca cattiva? La classe si piega in due dalle risate, e ha già capito tutto. La prova c’è: «Un tacchino è un piccolo tacco? No!» Ogni coppia ne cerca una da disegnare, a sinistra quello che la parola sembra, a destra quello che è. Il primo giorno, però, si parte dal serio: figure grandi e piccole, e il nome da scrivere. I falsi arrivano il secondo, quando gli occhi si fidano e non dovrebbero.',
      note: {
        mistake: 'Scrive «bagno + ino» per bagnino, e ne è sicuro. La fine c’è, quindi deve essere piccolo.',
        words: '«Un bagnino è un bagno piccolo?» «Fai la domanda prima di dividere.»',
        watch: 'Qualche falso alterato ha davvero una parola nascosta con la stessa radice: se la scoprono bene, non occorre spiegare l’etimologia. Ombrellino e ombrelletto vanno tutti e due, accetta quello che si sente. Chi non conosce la parola nascosta, il tacco, non può ridere della battuta: fagliela vedere.',
      },
    },
    '2:compound-words#le-parole-composte-capogiro-segnalibro': {
      title: 'Le parole composte: capogiro, segnalibro',
      objective: 'Riconoscere le due parole dentro una parola composta e capire che cosa vuol dire quella nuova.',
      routine: 'Un cerotto fra due cartellini, e da «gratta» e «cielo» è nato un palazzo. Gratta davvero il cielo? Quasi! Tira fuori dal cestino due cartellini a caso e incollali: «spremi» e «scarpe». Che macchina sarà mai uno spremiscarpe, a chi serve, quanto costa di fatica? Invenzioni di cinque minuti, disegnate e firmate. Da lì si torna alle parole che esistono, e la più istruttiva è quella che non dice quello che sembra. Il pescecane abbaia? Il capogiro gira?',
      note: {
        mistake: 'Spezza «colore» in col e ore. Trova due parole dentro e non si chiede se c’entrino qualcosa.',
        words: '«Le due parole spiegano quella grande?» «Che cosa fa, e con che cosa?»',
        watch: 'Il plurale di queste parole è capriccioso perfino per i grandi: nel livello difficile si vede una regola sola e si usa quella. Non fate inventare composti sui nomi delle persone. Alcune lingue, come il tedesco, costruiscono tante parole così: se in classe qualcuno le sa, facciamocene regalare una lunghissima.',
      },
    },
    '2:prefixes': {
      title: 'I prefissi: felice e infelice, fare e rifare',
      objective: 'L’alunno capisce come un pezzetto messo davanti cambia una parola: in-, s-, dis-, ri-, pre-, sotto-.',
      routine: '«Coperto.» Un bambino mette la mano davanti con una S disegnata: «scoperto!». «Fiducia.» Arriva un altro: «sfiducia!». Una lettera sola, e la parola si è messa a testa in giù. Poi entra RI, che ha un carattere diverso: «chiamare, richiamare», e si deve rifare il gesto due volte. Che cosa combina ciascun pezzetto? Chi capovolge, chi ripete, chi arriva prima. Il primo giorno si lavora con i contrari; l’indomani con ri-, pre- e sotto-, e serve leggere bene la spiegazione prima di scegliere.',
      note: {
        mistake: '«Disfelice», «inordinato»: sa che cosa vuole dire e ha preso il pezzetto sbagliato dal cassetto.',
        words: '«Dillo ad alta voce: l’hai mai sentito?» «Ripete o capovolge?» «Che cosa succede se lo togli?»',
        watch: 'Su quale prefisso ci vada non si può ragionare: si impara sentendolo, e per questo si prova a voce. Davanti a P e B «in» diventa «im», e a ottobre l’avevano già visto. Attenti alle parole che cominciano per caso così: ridere non è «dere» due volte. Chi si perde lavora con un prefisso al giorno.',
      },
    },
    // ---------- Gli animali (settimane 27-29)
    '2:animal-fact-file': {
      title: 'La carta d’identità di un animale del bosco',
      objective: 'Trovare i dati importanti di un animale e metterli in ordine in una carta d’identità.',
      routine: 'Mostra la tessera della biblioteca: nome, numero, scadenza. Nemmeno una frase, eppure dice chi sei. Anche un animale può averne una! Quali righe ci vogliono? Le propongono loro: che cosa mangia, quante zampe, di che cosa è coperto. Scegliete un animale che nessuno conosce bene, il tasso, e cercate insieme in un libro del bosco. Il primo giorno si completa la carta del riccio scegliendo fra i dati; il secondo si prende la scheda con le parole da copiare, e chi finisce prepara sul quaderno la carta di un animale trovato nei libri.',
      note: {
        mistake: 'Nella riga del cibo scrive «è simpatico e dorme tanto». Riempie gli spazi con tutto quello che sa.',
        words: '«A quale domanda risponde questa riga?» «Lo sai o l’hai trovato? Fammi vedere dove.»',
        watch: 'Le due schede parlano dello stesso animale: la prima aiuta a fare la seconda, e chi è sicuro può saltarla per lavorare sul proprio. Tenete sul tavolo libri veri, anche di pochi testi e molte figure. Un dato che manca si lascia in bianco con un punto di domanda: è onestà da scienziati.',
      },
    },
    '2:compare-two-animals': {
      title: 'Due animali a confronto',
      objective: 'L’alunno confronta due animali dato per dato e scrive che cosa hanno di uguale e di diverso.',
      routine: 'Una rana e una mosca si siedono allo stesso tavolo. Di che cosa possono parlare? «Anch’io sto vicino allo stagno!» «Io però volo.» Due bambini fanno le due voci, e la classe suggerisce. Ogni frase che comincia con «anch’io» va a sinistra, ogni «io invece» a destra. Ecco un confronto, e l’avete fatto chiacchierando. Oggi sulla scheda ci sono altri due che non si somigliano per niente. Davvero per niente? Prima di scrivere, trovate almeno una cosa in comune.',
      note: {
        mistake: 'Scrive «sono diversi perché uno è piccolo e l’altro vola». Confronta due cose che non stanno sulla stessa riga.',
        words: '«Piccolo… e l’altro, com’è?» «Resta sulla stessa riga, poi passa alla prossima.»',
        watch: '«Invece», «anche», «tutti e due» sono le parole che servono: lasciale scritte dove si vedono. Cosa vuol dire «terra» per un animale che vola? Si intende dove sta quando mangia e si riposa; dillo prima che qualcuno protesti. Chi fatica a scrivere ne dica quattro e ne scriva due.',
      },
    },
    '2:text-features': {
      title: 'Titoli, figure e didascalie mi aiutano',
      objective: 'Usare i titoli, le figure e le didascalie per trovare un’informazione senza rileggere tutto.',
      routine: 'In un libro sugli animali apri una pagina a caso e chiedi: «Quanto pesa?» Hanno trenta secondi, e nessuno fa in tempo a leggere tutto. Dove guardate? Gli occhi corrono ai titoletti, ai numeri, alla scritta sotto la fotografia. Sono i cartelli stradali della pagina. Togliamoli: copri i titoli con una striscia di carta e prova di nuovo. Che fatica! Il giorno dopo si lavora sulla tartaruga marina, e chi ha capito il gioco scrive un titoletto per un testo che non ne ha.',
      note: {
        mistake: 'Comincia sempre dalla prima riga e legge tutto in ordine, come si fa con una storia.',
        words: '«Quale titolo promette la risposta?» «La didascalia dice una cosa in più della figura: quale?»',
        watch: 'Un titolo giusto parla di tutta la parte, non soltanto della prima riga. Chi legge lentamente guadagna tantissimo da questo lavoro, perché finalmente può cercare invece di inseguire. La parola «didascalia» è buffa e si impara volentieri. Procura due o tre riviste o libri veri oltre alla scheda.',
      },
    },
    '2:text-features#indice-e-sommario-trovo-la-pagina': {
      title: 'Indice e sommario: trovo la pagina giusta',
      objective: 'L’alunno trova la pagina che gli serve usando l’indice e l’elenco delle parole.',
      routine: 'Il libro di scienze è grosso, e tu vuoi sapere delle talpe prima che suoni. Chi trova la pagina per primo? Qualcuno sfoglia, qualcuno spera. Poi una bambina va in fondo, o all’inizio, e in un attimo arriva. Che cosa ha guardato? L’indice racconta come è fatto il libro, nell’ordine delle pagine; l’elenco delle parole le mette in fila dalla A alla Z. Provate tre ricerche, e ogni volta prima si decide quale dei due aiuta. La scheda oggi è una e si fa in due, con un solo foglio.',
      note: {
        mistake: 'Legge «Uccelli 12» e pensa che gli uccelli siano dodici, come in un conto.',
        words: '«Quel numero che cosa conta?» «Sai già il capitolo, o sai soltanto la parola?»',
        watch: 'Ripassate insieme come si cerca una parola in ordine alfabetico, perché non tutti lo ricordano. Se cerchi la «tana» e c’è soltanto «tane», siete arrivati lo stesso. Anche il diario scolastico e il libro di matematica hanno un indice: usateli, così non resta una cosa della scheda.',
      },
    },
    '2:draft-facts-closing': {
      title: 'Scrivo un testo informativo a paragrafi',
      objective: 'Scrivere un testo informativo con un paragrafo per ogni domanda, un inizio e una frase di chiusura.',
      routine: 'Tre buste, tre domande: com’è, che cosa mangia, dove vive. Ogni notizia trovata va scritta su una striscia e infilata nella busta giusta. Il primo giorno si fa solo questo, e sembra di giocare alla posta. Il secondo si apre una busta alla volta: quello che c’è dentro diventa un paragrafo, e quando la busta è vuota si va a capo. Il terzo è per l’inizio e per la fine, che si scrivono per ultimi. Perché mai? Perché adesso sai che cosa stai invitando gli altri a leggere.',
      note: {
        mistake: 'Ricopia tre frasi dal libro così come sono, con «esemplare» e «habitat», e non saprebbe dire che cosa ha scritto.',
        words: '«Questa notizia in quale busta la metteresti?»',
        watch: 'Il testo che informa dice cose vere: «è dolcissimo» si tiene per la frase finale. Chi è in difficoltà fa due buste e due paragrafi da due frasi. Fai scegliere l’animale, ma fra quelli di cui avete un libro. In fondo ognuno scrive da dove ha preso le notizie, come fanno i grandi.',
      },
    },
    '2:present-with-cue-cards': {
      title: 'Presento il mio animale con le parole chiave',
      objective: 'Presentare un animale a voce guardando solo poche parole chiave, con un saluto all’inizio e uno alla fine.',
      routine: 'Presenta tu per cominciare, e malissimo: naso nel foglio, voce da zanzara, tutto letto. Dopo venti secondi la classe chiede pietà. Che cosa devo cambiare? Detto, fatto: quattro cartoncini, una parola su ciascuno, e ricominci guardando loro. Che differenza! Il primo giorno ogni bambino sceglie le sue quattro parole e prova con il muro, poi con un compagno. Il secondo si presenta a gruppetti di cinque, ogni gruppo in un punto dell’aula, così in mezz’ora hanno parlato tutti e nessuno ha aspettato un’ora.',
      note: {
        mistake: 'Scrive sul cartoncino la frase intera, in piccolo, «per sicurezza», e torna a leggere.',
        words: '«Una parola sola: quale ti fa ricordare tutto?» «Guarda la fronte di chi ascolta, se gli occhi ti imbarazzano.»',
        watch: 'Un minuto è abbastanza. Chi si blocca guarda il cartoncino, respira e riprende: provate anche questo, apposta. Le domande finali si fanno solo se chi presenta le vuole. Si può parlare in due, o con il disegno davanti. La voce bassa si allena allontanando un po’ chi ascolta, non chiedendo di gridare.',
      },
    },
    // ---------- Istruzioni, inviti, lettere (settimane 29-31)
    '2:steps-in-order': {
      title: 'Leggo le istruzioni e le seguo',
      objective: 'Leggere istruzioni passo per passo, seguirle davvero e capire perché l’ordine conta.',
      routine: 'Oggi sei una macchina, e fai soltanto quello che è scritto. «Metti la marmellata sul pane. Apri il vasetto. Prendi il pane.» Spalmi l’aria, poi sbatti il coltello contro il coperchio. Basta, basta! Hanno capito che cosa non va senza bisogno di spiegazioni. Un passo per riga, dunque, e al posto giusto. Poi un foglio per ciascuno e si naviga: la barchetta si piega leggendo, non guardando te. A metà di ogni passo il dito torna sulla riga. Le barche che affondano si riaprono, e si cerca il passo saltato.',
      note: {
        mistake: 'Guarda il primo disegno, indovina il resto e piega a modo suo. Le parole le legge soltanto quando si blocca.',
        words: '«Fermo: a che numero sei?» «Chi l’ha finita non la fa al posto tuo, ti legge il passo.»',
        watch: 'Provala tu la sera prima, perché l’apertura a quadrato è il punto in cui tutti chiamano. Dai fogli grandi a chi ha le mani incerte, e a chi è veloce il compito di leggere ad altri. Chi comprende poco le istruzioni scritte segua le figure e dica a voce ogni gesto: «piego», «apro», «giro».',
      },
    },
    '2:write-an-instruction': {
      title: 'Scrivo una ricetta: ingredienti e preparazione',
      objective: 'Scrivere una ricetta con l’elenco degli ingredienti e i passi in ordine.',
      routine: 'Assaggio senza cibo: descrivi il tuo piatto preferito senza dire il nome, e loro hanno già fame. Come si fa? Nelle ricette ci sono due zone, quella di chi va a fare la spesa e quella di chi sta ai fornelli. Nella prima comandano le cose, nella seconda i gesti. Ritaglia una ricetta semplice in strisce e falla rimettere insieme. Il primo giorno si scrive quella della bruschetta; il secondo ognuno la propria, vera o impossibile, e la minestra dell’orco con due calzini ha anche lei i suoi ingredienti.',
      note: {
        mistake: 'Nella preparazione compare la cipolla, che fra gli ingredienti non c’è. La cuoca deve tornare al mercato.',
        words: '«Controlla: tutto quello che usi è nell’elenco?» «Che verbo fa la mano adesso?»',
        watch: '«Taglia», «tagliare», «si taglia»: va bene ogni modo, purché resti lo stesso fino in fondo. Nessuna ricetta si cucina davvero in aula senza aver guardato allergie e permessi. I piatti di casa sono di tutti i paesi, e i nomi si scrivono come li dice chi li porta. Chi vuole detta la sua a un compagno.',
      },
    },
    '2:short-message': {
      title: 'Un messaggio chiaro: chi, dove, quando',
      objective: 'L’alunno scrive un messaggio breve in cui non manca nessuna notizia importante.',
      routine: 'Sul banco della prima fila compare un biglietto: «Ci vediamo lì. Portala!» Panico. Lì dove? Portare che cosa? E chi mi scrive? La classe fa l’elenco di tutto quello che non sa, e da quell’elenco ricava la prova: chi, dove, quando. Si riscrive il biglietto insieme, con meno parole possibile. Adesso a coppie: uno scrive, l’altro legge e fa una domanda soltanto. Se la domanda non gli viene, il messaggio era perfetto. Chi ha fretta scopre che un biglietto troppo corto costa tre biglietti dopo.',
      note: {
        mistake: 'Scrive una lettera, «Ciao, come stai, io bene», e poi dimentica l’ora.',
        words: '«Se lo trovasse qualcuno che non ti conosce, capirebbe?» «Che cosa puoi togliere?»',
        watch: 'Alle quattro del pomeriggio o alle sedici: accetta tutti e due. Non si danno appuntamenti veri né numeri di telefono: posti e persone sono inventati, e lo dici prima. Qualcuno scrive già con abbreviazioni e faccine, e fra amici va bene; oggi il biglietto deve capirlo anche la nonna.',
      },
    },
    '2:write-an-invitation': {
      title: 'Scrivo un invito',
      objective: 'Scrivere un invito che dice che cosa, quando, dove e chi invita, con un inizio e una fine gentili.',
      routine: 'Cercasi pubblico! La classe ha qualcosa da mostrare, e scegliete voi che cosa: i cartelloni, due scioglilingua, le fiabe lette ad alta voce. Chi può venire? La prima accanto, chi lavora in segreteria, chi dirige la scuola. Un invito vero ha un lettore vero, e tutto diventa più serio. Il primo giorno si raccolgono le quattro notizie in quattro riquadri, e si prova l’inizio adatto a chi lo riceve. Il secondo si scrive in bella, si decora il bordo e si consegna a mano. Poi non resta che aspettare la risposta.',
      note: {
        mistake: 'Disegna palloncini per venti minuti, e la data non c’è. L’invito gli pare già finito.',
        words: '«Leggilo come se fossi l’ospite: sai tutto?» «A chi lo dai: Ciao o Gentile?»',
        watch: 'Se invitate le famiglie, scrivete «care famiglie»: così nessuno resta fuori. Attenzione alla data, controllatela sul calendario insieme. Gli inviti ai compleanni dei singoli restano fuori dalla scuola, perché qualcuno non ne riceve. Chi scrive con fatica prepara i quattro riquadri, e per il resto lavora in coppia.',
      },
    },
    '2:friendly-letter': {
      title: 'Scrivo una lettera: le cinque parti',
      objective: 'L’alunno scrive una lettera con luogo e data, saluto, testo, saluto finale e firma.',
      routine: 'Leggi una lettera arrivata da lontano: te l’ha mandata qualcuno, o te la sei scritta tu ieri sera. Ha un odore, una piega, un francobollo. Dove comincia? Non con il racconto: prima si dice da dove e da quando si parla, poi si saluta, come quando si entra in una casa. Un burattino di carta mostra le parti dalla testa ai piedi. Il primo giorno si scrive; il secondo si ricopia, si piega in tre e si prepara la busta. Spedirla sul serio cambia tutto: alla classe di un’altra scuola, a chi cucina in mensa.',
      note: {
        mistake: 'Parla soltanto di sé per dieci righe e saluta: nessuna domanda, e chi riceve non sa che cosa rispondere.',
        words: '«Fagli almeno una domanda.»',
        watch: 'Sceglie ognuno a chi scrivere, e nessuno deve spiegare perché non scrive a una certa persona. ' + AVVISO + ' Gli indirizzi veri li scrive un adulto. Prima di ricopiare si ripara soltanto quello che impedisce di capire. Chi parla un’altra lingua può chiudere la lettera con il saluto che usa a casa.',
      },
    },
    '2:animal-poster': {
      title: 'Preparo un cartellone sull’animale',
      objective: 'Trasformare un testo in un cartellone con poche parole, un disegno e un titolo che si legge da lontano.',
      routine: 'Attacca in fondo all’aula due manifesti fatti da te: uno fitto fitto come un formicaio, l’altro con quattro parole e un’enorme tartaruga. Dalla cattedra, quale leggi? Si misura con i piedi fino a dove si riesce a leggere, ed è una prova che non lascia dubbi. Da una frase lunga si tolgono parole finché resta l’osso, «Mangia insetti la notte». Il primo giorno si progetta in piccolo, su un foglio; il secondo si passa al cartellone, a gruppi di tre, con i fogli già ritagliati prima di incollare qualunque cosa.',
      note: {
        mistake: 'Incolla subito il disegno al centro, bellissimo, e dopo le notizie finiscono strette sul bordo, in salita.',
        words: '«Mettiti là in fondo: si legge?» «Di queste dieci parole, quali tre tieni?»',
        watch: 'Nel gruppo ciascuno ha la propria parte, altrimenti uno colora e due guardano. Le lettere grandi si tracciano prima a matita fra due righe. Scrivete piccolo, in un angolo, da quale libro viene tutto. I cartelloni si appendono all’altezza dei bambini, e ci si torna sopra fra una settimana per vedere chi li ha letti.',
      },
    },
  },
};

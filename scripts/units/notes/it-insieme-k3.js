'use strict';
/** Note per l'insegnante, il sé e l'altro, 5 anni: sicurezza, paese e mestieri (1 gennaio 2027). Scritte in italiano, non tradotte. */
const DUTY = 'Se un bambino racconta che qualcuno gli fa del male, ascoltalo con calma e credigli, senza domande insistenti e senza promettere il segreto; scrivi subito le sue parole esatte e lo stesso giorno avvisa per iscritto il dirigente: la scuola ha l’obbligo di segnalare. Non parlarne con la persona indicata e, se i fatti riguardano la famiglia, nemmeno con la famiglia.';
module.exports = {
  loc: 'it',
  points: {
    // ---------- Al sicuro: strada, casa e chi mi aiuta (settimane 17-20, da fine gennaio a febbraio)
    'K:road-safety': {
      title: 'Il semaforo e le strisce',
      objective: 'Il bambino conosce i segnali del semaforo dei pedoni e sa che si attraversa solo insieme a un adulto.',
      routine: 'Il corridoio diventa viale Girasole: strisce di carta, una torcia coperta da due dischi colorati e, sulla carreggiata, tricicli guidati dai compagni. Un bambino gestisce il semaforo, e scopre subito che comandare non è semplice: quando i pedoni hanno il via, che cosa devono vedere i tricicli? Provate a dare il via a tutti insieme. Che ingorgo! Poi si passa a coppie, mano nella mano con te o con un altro adulto, e a metà strada non si torna indietro. Cambiate i ruoli tre volte. Alla finestra, se da lì se ne vede uno vero, contate quanto dura ogni colore battendo piano le mani.',
      note: {
        mistake: '«È verde, vado!» Il colore gli basta, e gli occhi restano sul semaforo invece che sulla strada.',
        words: '«Che cosa vedo io? E chi guida?» «Con chi attraverso?»',
        watch: 'A questa età non si valuta ancora bene la velocità di un’auto: la mano dell’adulto non è un aiuto in più, è la regola. Il giallo per chi è già sulle strisce vuol dire finire di passare. Chi confonde i colori guarda la posizione della luce e la figura dell’omino. Se un bambino dice che a casa si attraversa diversamente, rispondi solo «noi lo facciamo così», senza commenti sui genitori.',
      },
    },
    'K:school-way-practice': {
      title: 'La strada per andare a scuola',
      objective: 'Percorrere con gli adulti un tratto vero, fermarsi al bordo e guardare da tutte e due le parti.',
      routine: 'Giubbini ben visibili, due adulti in più, e fuori. Camminate dalla parte dei muri e cercate le cose che parlano: un passo carraio, una freccia, un cartello. Arrivati all’attraversamento scelto da te, state tutti con i piedi dietro la pietra del bordo. La testa prima si gira verso la mano sinistra, poi verso la destra, poi di nuovo a sinistra; ditelo ad alta voce come uno scioglilingua. Restate in ascolto, ma guardate sempre: biciclette e auto elettriche quasi non si sentono. Se arriva un’auto, aspettate che sia ferma. Poi il gruppo attraversa compatto, al passo, senza correre. Di ritorno, rifate la via su un lenzuolo steso, con macchinine e omini.',
      note: {
        mistake: '«Io vedo la macchina, quindi la macchina vede me.» Lui è alto un metro e dieci; quell’automobilista, forse, vede soltanto un furgone.',
        words: '«Mi fermo qui.» «Sinistra, destra, sinistra.» «Ci ha visti?»',
        watch: 'Fai il giro il giorno prima, all’ora giusta, e chiedi le autorizzazioni per l’uscita. Il numero di accompagnatori lo fissa il regolamento della scuola. Qualche bambino viene in bus o dalla campagna senza marciapiedi: lì si cammina in fila sul lato da cui si vedono arrivare le auto, e vale la pena dirlo. Nessuno deve raccontare dove abita. Un fischietto per fermare il gruppo vale più della voce.',
      },
    },
    'K:safety-gear': {
      title: 'Casco, cintura e seggiolino',
      objective: 'Il bambino scopre a che cosa serve una protezione e la indossa nel modo giusto.',
      routine: 'Una pallina di creta morbida, grande come un’arancia: è la testa di Gino, il pupazzo spericolato. Lasciala cadere sul pavimento dall’altezza del tuo petto. Un’altra uguale la fermi con un asciugamano dentro un casco vecchio, che poi non si mette più in testa; allaccialo e lascialo cadere dalla stessa altezza. Guardate le due palline: che cosa è successo? Passate alla prova vera, con i caschi della scuola, uno ogni quattro bambini: due dita sopra gli occhi, le fettucce a forma di V intorno alle orecchie, la fibbia che fa clic. Quattro sedie diventano un’automobile e Gino non vuole legarsi. Chi lo convince? L’auto non parte finché non si sentono tutti i clic.',
      note: {
        mistake: 'Casco in testa vuol dire casco a posto, anche se è slacciato o pende da una parte come un berretto da pittore.',
        words: '«Ha fatto clic?» «Si parte quando tutti…»',
        watch: 'Prova prima tu: la pallina libera dovrebbe avere un lato piatto, quella nel casco restare tonda del tutto o quasi. Si fa con la creta, mai con un uovo né con una testa vera. Un casco caduto forte non protegge più: quello dell’esperimento non torna in strada. Se ve lo passate, una cuffietta di carta o un fazzoletto evita scambi di pidocchi. In auto, sotto il metro e mezzo di statura, ci vuole il seggiolino o il rialzo adatto; ne rispondono gli adulti, e un bambino non va mai rimproverato né interrogato su come viaggia. In parco giochi, al contrario, il casco si toglie prima di salire sullo scivolo.',
      },
    },
    'K:keep-away-from-harmful-things': {
      title: 'In casa: questo non lo tocco',
      objective: 'Riconoscere le cose che usano soltanto i grandi e sapere che cosa fare se ne trova una fuori posto.',
      routine: 'Nella casa dei pupazzi lavora un ispettore nuovo: un bambino con il cappello e un blocco di bollini rossi. Si va di stanza in stanza con le figure che hai ritagliato: candeggina, rasoio, forbici da giardino, una tazza di tè che fuma. Se una cosa la usano soltanto i grandi riceve il bollino, e bisogna dire il perché. Poi la scena: il pupazzo più piccolo trova sul tappeto qualcosa che luccica. Mani dietro la schiena, un passo indietro, la voce bella forte. Chiama un grande, e se nessuno risponde va a cercarlo senza toccare niente. Provatelo a turno, finché il gesto viene quasi da solo.',
      note: {
        mistake: '«Lo porto subito alla mamma», con la cosa pericolosa in mano. L’intenzione è ottima, il gesto no.',
        words: '«Non lo tocco.» «Mani dietro.» «Vieni, c’è una cosa per terra!»',
        watch: 'Lavora soltanto con le figure, mai con flaconi, neanche vuoti. Non spaventare: in casa quasi tutto si può toccare, e vale la pena dirlo per primo. Mettere al sicuro le cose è un compito degli adulti, non suo, e nemmeno badare ai fratellini. Se succede davvero che qualcuno ha ingerito qualcosa, si chiama subito il 112 o un centro antiveleni, senza far vomitare. Nessuna domanda su che cosa c’è in casa.',
      },
    },
    'K:emergency-112': {
      title: 'Il 112: chiamo aiuto',
      objective: 'Il bambino conosce il numero 112, sa quando serve e prova a dire dove si trova e che cosa succede.',
      routine: 'Due telefoni senza batteria, un paravento in mezzo. Da una parte ci sei tu, che rispondi con voce tranquilla: «Centododici, dove ti trovi?». È la prima domanda, sempre, e si fa presto a capire perché: chi deve venire non vede attraverso il telefono. Dall’altra parte un bambino, che sta parlando per l’orso punto da una vespa, che respira male. Risponde, dice che cosa è successo e come si chiama lui, ascolta, non riattacca. Poi si danno il cambio. Gli altri, intanto, imparano il numero come un ritmo: uno battuto, uno battuto, due battiti insieme. L’orso si riprende ogni volta. Alla fine chiedi: e per un gioco finito sul tetto, che si fa?',
      note: {
        mistake: 'Al telefono annuisce. Mostra con il dito dove fa male e aspetta che la voce lo veda.',
        words: '«Mi trovo…» «È successo che…» «Resto al telefono.»',
        watch: 'Prima si cerca un adulto vicino; il telefono è per quando non c’è o non può rispondere. Un bambino non ha il dovere di salvare nessuno, e glielo puoi dire con queste parole. Niente prove con telefoni veri: anche senza scheda alcuni chiamano le emergenze. Se qualcuno ha vissuto un’ambulanza in casa, può fare il pubblico. Per i grandi: chi chiama non paga e la risposta arriva anche in molte lingue.',
      },
    },
    'K:trusted-adults': {
      title: 'Un segreto che pesa lo racconto',
      objective: 'Distinguere una sorpresa da un segreto che fa stare male e pensare a più adulti a cui raccontarlo.',
      routine: 'Nello zaino di un pupazzo metti una piuma e un sasso. La piuma è la canzone che i suoi amici imparano di nascosto per il custode: fra due giorni la sentiranno tutti, e solo a pensarci viene da ridere. Il sasso è una cosa brutta successa con un grande, e da allora non ha più fame. Fallo passare: quanto pesa? Dove lo sente, il pupazzo? A chi potrebbe darlo? Prima va da una persona che ha fretta. Peccato, e adesso? I bambini gli suggeriscono un’altra porta, e un’altra ancora, finché qualcuno si siede e lo ascolta. Lo zaino è vuoto.',
      note: {
        mistake: 'Resta fedele alla parola data, perché gli hanno insegnato che un segreto non si tradisce mai.',
        words: '«Questo pesa.» «Non è colpa tua.» «Se uno non ascolta, vado da un altro.»',
        watch: 'Non chiedere mai ai bambini i loro segreti, nemmeno per gioco. Di’ con chiarezza che un grande non chiede a un bambino di tenere nascosta una cosa che lo fa stare male, e che si può raccontare anche dopo tanto tempo. ' + DUTY + ' Per bambini e adulti: 1.96.96 Telefono Azzurro e 114 Emergenza Infanzia, a tutte le ore.',
      },
    },
    'K:my-home-address': {
      title: 'So il mio indirizzo',
      objective: 'Il bambino capisce a che cosa serve un indirizzo e prova a dire nome, cognome, via e paese a chi può saperli.',
      routine: 'C’è posta! Il postino, con la borsa a tracolla, ha una busta per il signor Lumaca, «sotto la pianta grande». Quale pianta? Gira per la sezione, bussa, si dispera. Capite che manca qualcosa. Date allora un nome alle vie tra i tavoli, via del Divano, piazza delle Costruzioni, e un numero a ogni sedia. Adesso le buste arrivano in un lampo, e dentro c’è un disegno. Il resto si fa a bassa voce, uno alla volta, seduto accanto a te: chi vuole dice il suo nome, il cognome e quello che sa della sua via. Agli altri basta quella della scuola.',
      note: {
        mistake: '«Abito a casa mia, vicino al cane.» Per chi lo conosce è perfetto.',
        words: '«In quale via?» «A chi lo posso dire?» «Il cognome è quello che viene dopo.»',
        watch: 'Gli indirizzi non si appendono e non si dicono in cerchio: sono una cosa privata, che si dà a un vigile, a chi risponde al 112, alle persone di fiducia. Chi ha due case, chi ha appena cambiato casa, chi vive in un centro di accoglienza usa quello della scuola, e nessuno chiede il motivo. Una canzoncina inventata con il proprio indirizzo aiuta moltissimo, ed è bello costruirla con la famiglia.',
      },
    },
    // ---------- Il mio paese, i mestieri, l'Italia (settimane 21-24, da fine febbraio a marzo)
    'K:neighborhood-map': {
      title: 'La mappa del quartiere',
      objective: 'Osservare i dintorni della scuola e rappresentarli dall’alto con scatole e strade.',
      routine: 'Oggi si esce con un compito da esploratori: trovare cinque cose che non si possono spostare. Un campanile, un’officina, un pino enorme. A ognuna ci si ferma e un bambino la disegna su un cartoncino. La mattina seguente il quartiere rinasce in salone, con nastro di carta per le strade e scatole per le case. Dove va l’officina, prima o dopo il pino? Si litiga, si torna alle fotografie, si sposta. Poi salite uno per volta su un gradino e guardate giù, da gabbiani. Un pupazzo turista si è perso: «Scusate, per la stazione?». Rispondetegli con le parole e con il dito.',
      note: {
        mistake: 'Disegna le case coricate, con la porta davanti e il fumo che esce di lato: dall’alto, di una casa, si vede solo il tetto.',
        words: '«Accanto a che cosa?» «Attraversi, poi giri.»',
        watch: 'Il punto fermo è la scuola, mai la casa di qualcuno: nessuno deve indicare dove abita. In campagna il quartiere può essere un fienile, un ponte e una fila di cipressi, e la mappa viene benissimo. Le parole accanto, davanti, dietro, in mezzo si imparano con le gambe. Il gradino sia basso e ci sia la tua mano.',
      },
    },
    'K:visit-nearby': {
      title: 'Andiamo in biblioteca, al mercato, in piazza',
      objective: 'Il bambino prepara un’uscita con gli altri, osserva con attenzione e racconta che cosa ha scoperto.',
      routine: 'Prima di partire ognuno sceglie un incarico e riceve il suo segno: cercatori di odori, di rumori, di persone che lavorano, di cose rotonde. Di che cosa dobbiamo ricordarci? Fate insieme tre patti. Poi si va, senza fretta, e a metà ci si ferma ad ascoltare con gli occhi chiusi. Un bambino fa la domanda che avete preparato alla persona che vi accoglie. L’indomani i cercatori espongono in un museo di scatole: una foglia di lattuga, un disegno della fontanella, il verso di un venditore imitato alla perfezione. Le altre sezioni vengono in visita e le guide, stavolta, siete voi.',
      note: {
        mistake: 'Alla domanda «che cosa hai visto?» risponde «un cane». Dell’uscita gli resta un dettaglio che voi non avevate nemmeno notato, e va bene così.',
        words: '«Che cosa cerchi tu?» «Chi lo chiede?» «Ti porto a vedere la mia scatola.»',
        watch: 'Telefona prima: biblioteche, botteghe, banchi del mercato hanno i loro giorni e le loro ore. Autorizzazioni, accompagnatori e allergie si controllano il giorno precedente, e chi si muove con fatica decide il passo di tutti. Non si fotografano le persone senza chiedere. Se piove a dirotto per due giorni, invitate qualcuno del paese a venire da voi con la sua cesta.',
      },
    },
    'K:community-helpers': {
      title: 'I mestieri e i loro strumenti',
      objective: 'Collegare un mestiere a ciò che fa e agli strumenti che usa, e sapere che ogni lavoro è per tutti.',
      routine: 'Un cesto coperto da un panno, e dentro un pennello da imbianchino, un metro, un pettine, una cuffia da cucina. Mano sotto, senza sbirciare: che cosa è? Chi lo adopera, e per fare che cosa? Il bambino che l’ha pescato mima il lavoro con l’attrezzo immaginario, e qualcuno entra nella scena come cliente. «Mi dipinge il soffitto di viola?» Cambiate attrezzo e cambiate attore. Poi un’ospite o un ospite del paese racconta il suo mestiere in dieci minuti, mostra le mani, lascia toccare. L’ultima domanda è sempre la stessa: che cosa succederebbe se per una settimana nessuno facesse questo lavoro?',
      note: {
        mistake: '«Quello è da maschi.» Oppure «la signora che guida la gru non esiste»: ha visto poche figure, non molte donne sulle gru.',
        words: '«A che cosa serve?» «Chi aiuta con questo lavoro?» «Io vorrei provare a…»',
        watch: 'Mostra donne e uomini in tutti i mestieri, senza farne una predica. Non chiedere che lavoro fanno i genitori: qualcuno lo sta cercando. Nessun lavoro vale meno, e chi pulisce le strade merita la stessa meraviglia di un astronauta. Gli attrezzi con punte o lame restano nelle tue mani. Chi vuole fare il drago, da grande, lo può scrivere nell’elenco.',
      },
    },
    'K:what-is-this-place-like': {
      title: 'Mare, montagna, pianura, città',
      objective: 'Il bambino riconosce alcuni paesaggi da quello che si vede e si sente e li confronta con il proprio.',
      routine: 'Il treno parte dal tappeto, e i finestrini sono i fogli che tieni in mano. Prima fermata: un gabbiano urla e l’aria vi spettina. Seconda: il fiato è corto, le orecchie si tappano, la voce torna indietro da sola. Terza: si va, si va, e fuori non cambia niente, solo un airone fermo tra le zolle. Quarta: clacson, portoni, qualcuno che stende i panni dal balcone. Ogni volta i bambini scendono e si muovono come si fa lì. Dove siamo? Da che cosa l’avete capito? L’ultima fermata è fuori dalla porta della scuola. Com’è questo posto, e che cosa manca per finire la cartolina?',
      note: {
        mistake: 'I paesaggi, secondo lui, non si toccano: dove finisce il foglio del mare finisce il mare, e la città sta su un altro pianeta.',
        words: '«Che cosa si sente qui?» «Da noi c’è…»',
        watch: 'In tanti luoghi d’Italia si vedono insieme il mare e le montagne, e chi abita in collina resta senza figura: disegnatela voi. Non chiedere chi c’è stato in vacanza; domanda che cosa si vede dalla finestra della mensa. Un bambino può conoscere un deserto o una città di dieci milioni di persone, e se ne parla lui, aggiungete una fermata.',
      },
    },
    'K:our-country-on-the-map': {
      title: 'L’Italia ha la forma di uno stivale',
      objective: 'Riconoscere la forma dell’Italia su una carta, trovare il mare e le isole e il punto in cui ci troviamo.',
      routine: 'Appoggia uno stivale di gomma accanto a una grande carta stesa per terra. Non spiegare nulla. Qualcuno se ne accorge, e da quel momento lo vedono tutti. Cercate il tacco, poi la punta, che sembra pronta a tirare un calcio. Toglietevi le scarpe e camminate lungo la costa fatta con una corda, da una parte all’altra, con una mano sempre verso l’acqua azzurra. Due bambini si mettono sulle isole grandi e salutano da laggiù, e gli altri li raggiungono remando. Alla fine attaccate una stella sul punto dove siamo: piccolissima. Le strisce della bandiera si tengono ben tese in tre, ognuno la sua stoffa.',
      note: {
        mistake: '«Noi siamo qui e l’Italia è là.» Che il paese, la scuola e lui stesso stiano dentro quello stivale non è affatto evidente.',
        words: '«Siamo qui dentro.» «Un’isola ha l’acqua da tutte le parti.»',
        watch: 'La carta è un disegno fatto da molto in alto: se possibile mostrate prima una fotografia dal satellite. Chi ha parenti in altri Paesi può mostrarli sul mappamondo, se gli va; tu non domandare da dove viene qualcuno, perché la risposta può essere benissimo «dal panificio all’angolo». Il gioco delle bandiere non ha gare né tifoserie. Ai bambini delle isole la stella piace il doppio.',
      },
    },
  },
};

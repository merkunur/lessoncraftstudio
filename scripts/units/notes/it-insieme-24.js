'use strict';
/** Note per l'insegnante, educazione civica classe seconda: il Comune, i servizi e il lavoro; Costituzione, rispetto e rete (1 gennaio 2027, UW3). Scritte in italiano, non tradotte. */
const DUTY = 'Se un bambino racconta che qualcuno gli fa del male, ascoltalo con calma e credigli, senza domande insistenti e senza promettere il segreto; scrivi subito le sue parole esatte e lo stesso giorno avvisa per iscritto il dirigente: la scuola ha l’obbligo di segnalare. Non parlarne con la persona indicata e, se i fatti riguardano la famiglia, nemmeno con la famiglia.';
module.exports = {
  loc: 'it',
  points: {
    // ---------- Il Comune, i servizi e il lavoro (settimane 28-30, aprile e primi di maggio)
    '2:mayor-governor-president': {
      title: 'Comune, Regione, Stato: chi decide che cosa?',
      objective: 'Sa che il Comune sta nella Regione e la Regione nello Stato, e a chi ci si rivolge per cose diverse.',
      routine: 'Tre lettere sono tornate indietro: «Destinatario sbagliato». La prima chiedeva al Presidente della Repubblica di cambiare la lampadina del lampione di via dei Tigli. La seconda pregava la sindaca di fare una legge per tutta l’Italia. La terza non si capisce. Chi le deve ricevere, allora? Appoggia sulla cattedra tre scatole, una dentro l’altra, e chiedi alla classe di aprirle: dentro l’Italia c’è la nostra Regione, dentro la Regione il nostro Comune, e dentro ancora? Ogni gruppo scrive una lettera nuova, con una richiesta vera e l’indirizzo giusto sulla busta.',
      note: {
        mistake: 'Crede che comandi uno solo, il più importante, e che il sindaco debba chiedere il permesso al Presidente per ogni cosa.',
        words: '«Riguarda solo noi o tutti quanti?» «Chi è più vicino a questo problema?» «In quale scatola la metti?»',
        watch: 'Cerca prima i nomi: chi guida il vostro Comune, chi la vostra Regione. I compiti si intrecciano spesso, e davanti a un caso dubbio si può rispondere «se ne occupano in due». Parla delle cariche e non dei partiti. Se una lettera è bella davvero speditela, e mettete in conto di aspettare la risposta.',
      },
    },
    '2:government-services': {
      title: 'Che cosa fa il Comune per noi',
      objective: 'Riconosce i servizi del Comune e sa che si pagano con i soldi di tutti.',
      routine: 'Una giornata senza Comune: la racconti tu, e la classe ti ferma ogni volta che sente un guaio. Ti svegli, e per strada i sacchi sono ancora lì. La biblioteca ha la porta inchiodata. Al parco l’erba arriva alle ginocchia, e un’altalena pende da una catena sola. «Stop!», gridano, e qualcuno deve dire chi se ne sarebbe occupato. Poi i gruppi continuano il racconto fino a sera. Chi paga tutto questo? Un salvadanaio al centro dell’aula, in cui ogni bambino mette un tappo, comincia a spiegarlo meglio di una definizione.',
      note: {
        mistake: 'Pensa che la biblioteca e il parco non costino niente a nessuno, o che li paghi il sindaco con il suo stipendio.',
        words: '«Chi ci lavora?» «E se non ci fosse?»',
        watch: 'Ogni Comune è organizzato a modo suo: guarda prima sul sito quali servizi avete davvero, e quali si prendono in un paese vicino. Delle tasse di una famiglia non si parla. Nomina chi fa quei lavori, l’autista, la bibliotecaria, il giardiniere, chi raccoglie i rifiuti: in classe qualche bambino sorriderà.',
      },
    },
    '2:who-does-what-in-town': {
      title: 'Un giorno in municipio',
      objective: 'Sa a quale ufficio del Comune rivolgersi, legge un cartello con piani e uffici e scrive una richiesta gentile.',
      routine: 'Numero quattordici! Il municipio apre fra i banchi: quattro sportelli, un cartello con i piani, una fila ordinata con il bigliettino in mano. I cittadini hanno un problema scritto su una carta, e devono capire da soli dove andare. Chi sbaglia sportello viene accompagnato con un sorriso, non cacciato. Dopo dieci minuti si cambia, e gli impiegati diventano cittadini. Nell’altra ora si scrive: una richiesta vera al Comune o alla scuola, con un saluto, il fatto, il posto preciso, un grazie e la firma della classe. Si rilegge ad alta voce. Chi la riceve capirebbe subito?',
      note: {
        mistake: 'Racconta tutto il problema alla prima persona che incontra e si offende se non è l’ufficio giusto.',
        words: '«Di che cosa hai bisogno?» «Che cosa dice il cartello?» «Hai scritto dove?»',
        watch: 'In classe ci sono famiglie per cui andare in un ufficio è una fatica, per la lingua o per le carte: gli esempi restano inventati e nessuno racconta i propri. I nomi degli uffici cambiano da un Comune all’altro. Se potete fare una visita, prepara tre domande e avvisa quanti siete: di solito la sala del consiglio fa un grande effetto.',
      },
    },
    '2:community-laws': {
      title: 'Regole e leggi nel nostro Comune',
      objective: 'Distingue una regola di casa o di classe da una legge e spiega a che cosa serve una legge.',
      routine: 'Chi l’ha deciso? La domanda vale per tutto, oggi. In classe si alza la mano: chi l’ha deciso? Le scarpe si tolgono sulla porta, a casa di Ginevra: e questo? Non si buttano sacchi nel fiume. Ogni frase viene spostata verso la porta se riguarda poche persone, verso la parete in fondo se riguarda tutti, e per spostarla bastano le voci: «Più in là!» Poi il gioco si rovescia. Inventa tu una legge assurda, il martedì si cammina all’indietro, e i bambini ti chiedono a che cosa serve. Se nessuno trova il perché, la legge decade.',
      note: {
        mistake: 'Chiama legge ogni ordine di un grande, e crede che una legge valga soltanto quando c’è un vigile che guarda.',
        words: '«Vale anche per chi non abita qui?» «Che cosa protegge?»',
        watch: 'Le regole di casa sono diverse e nessuna è più strana di un’altra: usa case inventate. Se un bambino nomina una multa presa in famiglia, passa oltre con leggerezza. Le leggi si possono cambiare, ma con un voto e non perché a qualcuno danno fastidio: è la stessa storia del patto di settembre.',
      },
    },
    '2:producers-consumers': {
      title: 'Chi produce, chi compra?',
      objective: 'Distingue beni e servizi e sa che la stessa persona può produrre una cosa e comprarne un’altra.',
      routine: 'Una matita racconta la sua vita all’indietro. L’ho comprata io, l’ha venduta la cartoleria, l’ha portata un camion, l’ha colorata qualcuno in fabbrica, e il legno? Ogni bambino dice un mestiere e non può ripeterne uno già detto: a quanti arrivate? Poi le carte si girano. Chi guida il camion che cosa compra, tornando a casa? Forse proprio una matita per sua figlia. Alla lavagna due colonne, «faccio» e «compro», e lo stesso nome finisce in tutte e due. E la nostra classe, che cosa produce? Cercate bene: qualcosa c’è.',
      note: {
        mistake: 'Divide le persone in due squadre, quelli che vendono e quelli che comprano. Un lavoro che non lascia una cosa in mano, per lui, non è un lavoro.',
        words: '«Lo puoi toccare o è qualcosa che fanno per te?» «E lui da chi compra?»',
        watch: 'Il lavoro dei genitori non si chiede: qualcuno non ce l’ha, qualcuno non ne parla. Anche chi cucina e stira in casa fa un servizio, e nessuno gli dà uno stipendio. Se producete davvero qualcosa per la festa di fine anno, tenete il conto di che cosa avete dovuto comprare prima.',
      },
    },
    '2:ad-detective': {
      title: 'Il detective della pubblicità',
      objective: 'Capisce che la pubblicità vuole farci comprare e distingue un’informazione da un trucco.',
      routine: 'Vendimi questa matita spuntata. I gruppi hanno cinque minuti per farla desiderare a tutti, con uno slogan, un disegno e, perché no, una musichetta. «Spuntix, la matita dei campioni!» Quando la classe ne vuole dieci per uno, rileggete gli slogan con la lente. Quali parole dicono qualcosa di vero? Quali fanno soltanto venire voglia? Si sottolinea con due colori, e uno dei due vince sempre. Infine si scrive lo slogan onesto: «Matita usata, da temperare, scrive ancora». Chi la comprerebbe lo stesso? Di solito qualcuno c’è, e spiega benissimo perché.',
      note: {
        mistake: 'Se una cosa è scritta in grande e a colori, è vera. Il regalo nella scatola, secondo lui, è un gesto gentile della fabbrica.',
        words: '«Questo lo puoi controllare?» «Che cosa vogliono che tu faccia?» «Che cosa non dicono?»',
        watch: 'Usa prodotti inventati: se porti una merendina vera, qualcuno a casa la mangia. Desiderare una cosa vista in pubblicità capita a tutti e non è una colpa, e puoi raccontare di quella volta che è successo a te. Di video con persone famose che consigliano giocattoli i bambini ne conoscono più di noi: chiedi a loro come si riconoscono.',
      },
    },
    // ---------- Costituzione, rispetto e rete (settimane 31-34, maggio e primi di giugno)
    '2:equal-worth': {
      title: 'Diversi e uguali: che cosa faccio davanti a un’ingiustizia?',
      objective: 'Riconosce un’ingiustizia, dice o fa una cosa che aiuta e sa che essere giusti non vuol dire sempre dare a tutti la stessa cosa.',
      routine: 'Oggi fai il dottore più giusto del mondo. I pazienti vengono al banco uno alla volta: «Mi sono sbucciato un ginocchio», «Ho sete», «Non vedo la lavagna». A ognuno, con la massima serietà, attacchi un cerotto di carta sul gomito. Uguale per tutti! La classe ride, poi comincia a protestare, e tu fai finta di non capire: non volevate la stessa cosa per ciascuno? Lasciate che trovino le parole. Dopo, sul quaderno, si scrive che cosa serviva davvero a ogni paziente, e si cerca a scuola una cosa che oggi non va bene per tutti.',
      note: {
        mistake: 'Dice «non è giusto» quando vuol dire «lo volevo anch’io». Davanti a una presa in giro ride con gli altri e si sente al sicuro.',
        words: '«A lui che cosa serve?» «Che cosa puoi dire, subito, con una frase corta?»',
        watch: 'Non usare come esempio un bambino della classe, i suoi occhiali, il suo sostegno, il suo nome. Chi interviene non deve fare l’eroe: può anche restare vicino e andare a chiamare un adulto. Se la stessa persona viene presa in giro più volte non è una lite, e tocca a noi grandi. Raccogli le proposte sulla scuola e portane almeno una a chi dirige.',
      },
    },
    '2:constitution-for-children': {
      title: 'La Costituzione per noi: quattro articoli',
      objective: 'Sa che la Costituzione è la legge più importante e spiega con esempi suoi alcuni articoli che parlano anche dei bambini.',
      routine: 'È un libretto sottile, lo porti in tasca, e nessuna legge in Italia può dire il contrario di quello che c’è scritto lì dentro. Passalo di mano in mano, pesatelo. Poi scrivi alla lavagna una frase sola, con le sue parole difficili, e dividi la classe in traduttori: bisogna farla capire a un bambino di prima. Le traduzioni si leggono una dopo l’altra, e la migliore di solito è la più corta. Il secondo giorno ogni gruppo prende un articolo e lo mette in scena in un minuto, con una situazione di scuola. Gli altri indovinano quale.',
      note: {
        mistake: 'Crede che la Costituzione sia un elenco di punizioni, oppure una storia di tanto tempo fa che oggi non vale più.',
        words: '«Questa frase protegge chi?» «Dove la vedi, qui a scuola?» «Come la diresti a tuo fratello piccolo?»',
        watch: 'Tieni vicine le parole vere e quelle dei bambini, in due colori, e non far passare le seconde per le prime. «Cittadini» fa nascere una domanda in chi non ha il passaporto italiano: rispondi che i diritti dei bambini valgono per ogni bambino che vive qui. Una copia con parole semplici si trova in molte biblioteche.',
      },
    },
    '2:choose-the-medium': {
      title: 'Scrivo, telefono o mando un vocale?',
      objective: 'Sceglie il modo più adatto per dire una cosa e scrive un messaggio breve, gentile e chiaro.',
      routine: '«Bene.» Una parola sola, in mezzo alla lavagna, come se fosse arrivata sul telefono. Chi l’ha mandata è contento? Metà classe giura di sì, l’altra metà sente una porta che sbatte. Con la voce, che cosa cambia? E con la faccia? Da lì nasce la regola che si danno i bambini: certe cose si dicono guardandosi. L’altra lezione è di scrittura. La classe manda un messaggio vero ai genitori con il telefono della scuola, per esempio sulle borracce della gita, e lo prova prima su carta, in un rettangolo grande come uno schermo.',
      note: {
        mistake: 'Scrive come parla, tutto attaccato e senza dire chi è. Manda una registrazione di tre minuti quando bastavano cinque parole.',
        words: '«Chi lo legge ti conosce?» «Serve subito o può aspettare?» «Lo diresti meglio di persona?»',
        watch: 'I messaggi li spedisci tu, dal dispositivo della scuola: a sette anni non serve un telefono, e chi non ce l’ha è nella norma. Mai foto o voci dei compagni. Prima di inviare si rilegge insieme, sempre, e si conta fino a tre. Le famiglie che parlano un’altra lingua capiscono meglio frasi corte: un buon motivo per scriverle così.',
      },
    },
    '2:online-safety-requests': {
      title: 'Quello che tengo per me in rete',
      objective: 'Sa quali notizie su di sé non si danno a chi non si conosce e che cosa fare davanti a una richiesta strana.',
      routine: 'Immaginate un muro in piazza, grande, davanti al quale passa tutto il paese e anche chi viene da lontano. Che cosa ci scrivereste? Il gusto del gelato preferito, magari. L’ora in cui siete soli in casa? Distribuisci bigliettini con notizie su un personaggio inventato, e la classe decide per ciascuno: sul muro o nel cassetto. Quelli dubbi si discutono. Poi scopri che il muro esiste, sta dentro i giochi e i telefoni, e che le scritte non si cancellano con la spugna. Che cosa si risponde a chi chiede proprio una cosa da cassetto?',
      note: {
        mistake: 'Si fida di chi è gentile e gioca bene: un amico di gioco, per lui, è un amico e basta. Se qualcosa va storto tace, per paura di perdere il tablet.',
        words: '«Lo scriveresti in piazza?» «Chi c’è davvero dall’altra parte?» «A chi lo fai vedere?»',
        watch: 'Nessuno dice in classe i dati veri, a quali giochi gioca o quanto tempo passa davanti allo schermo. Ripeti la frase che conta: chi riceve una richiesta strana non ha colpa, e non viene punito se lo racconta. ' + DUTY,
      },
    },
    '2:strangers-and-unsafe-situations': {
      title: 'Una situazione strana: che cosa faccio?',
      objective: 'Riconosce una situazione che non va bene, sa dire di no e sa a chi chiedere aiuto.',
      routine: 'Mazzo di carte «E se…», da pescare uno per volta. E se al mercato non vedi più chi era con te? E se all’uscita non c’è nessuno? E se un grande che non conosci ti chiede un favore? Ogni coppia ha mezzo minuto per pensare e poi fa vedere, in piedi accanto al banco, la prima cosa che farebbe il corpo: resta, si allontana, cerca qualcuno. Le parole vengono dopo. La classe si accorge che le risposte buone si somigliano, e le mette insieme in tre mosse, da scrivere grandi e da ripetere finché escono da sole.',
      note: {
        mistake: 'Si immagina il pericolo con la faccia cattiva e il cappotto nero. Di una persona simpatica, o che sa il suo nome, non sospetta.',
        words: '«A chi lo chiedi, in quel posto?» «Puoi dire di no a un grande?»',
        watch: 'Il tono è quello di una prova antincendio: tranquillo, pratico, senza storie vere. Quasi tutti i grandi sono a posto, ma nessun grande ha bisogno dell’aiuto di un bambino per trovare una cosa persa. Le parole segrete di famiglia restano segrete. ' + DUTY,
      },
    },
    '2:my-two-trusted-adults': {
      title: 'I miei adulti di fiducia',
      objective: 'Sceglie almeno due adulti a cui raccontare una cosa difficile e sa come cominciare.',
      routine: 'Una volta ogni casa aveva la sua rubrica, con i nomi in ordine e le pagine consumate. Oggi se ne prepara una piccolissima, con due pagine sole. Prima però si ragiona: da che cosa si riconosce una persona a cui si può dire tutto? I bambini elencano gesti, non parenti. Ascolta fino in fondo. Non ride. Poi fa qualcosa. Con l’elenco davanti ognuno pensa in silenzio e scrive, coprendo il foglio con il braccio. Cominciare a parlare è il pezzo più duro, e si cerca insieme una frase d’inizio che vada bene per quasi tutto.',
      note: {
        mistake: 'Scrive chi gli fa i regali più belli. Se la prima persona non ha tempo pensa che la sua cosa non sia importante, e lascia perdere.',
        words: '«Ti ascolta anche quando ha fretta?» «E se oggi non c’è?» «Come cominci?»',
        watch: 'Le rubriche non si leggono in pubblico e non si confrontano. Per qualcuno trovare due nomi è difficile: può essere una persona della scuola, e puoi essere tu. Se un foglio resta bianco, cerca quel bambino più tardi, con calma. ' + DUTY,
      },
    },
    '2:republic-day-2-june': {
      title: '2 giugno: è nata la Repubblica',
      objective: 'Sa che il 2 giugno 1946 donne e uomini scelsero la Repubblica e che cosa si festeggia in quel giorno.',
      routine: 'Sta arrivando un compleanno, e la torta non basterebbe per tutte le candeline. Quante ne servono? Si fa il conto sul metro del tempo, partendo dal 1946. Ma che cosa è nato, quel giorno? Leggi la lettera di una bisnonna inventata: si è alzata presto, ha messo il vestito buono, ha fatto la fila con altre cento donne e, per la prima volta in una votazione di tutto il Paese, ha tenuto in mano una scheda. Aveva le mani che tremavano. Perché? La classe risponde, e poi ognuno scrive il suo biglietto di auguri alla Repubblica.',
      note: {
        mistake: 'Confonde la Repubblica con l’Italia intera e dice che quel giorno è nato il Paese, o che hanno votato per scegliere un re nuovo.',
        words: '«Fra che cosa si sceglieva?» «Chi votava per la prima volta?» «E prima, chi comandava?»',
        watch: 'Le candeline si contano sottraendo, e il conto è più alto di quanto si aspettano. I genitori possono aver voglia di dire la loro sulla politica di oggi, e non è questo il giorno. Chi è nato in un Paese con un re non ha niente da difendere: nel mondo ci sono regni e repubbliche. Se c’è la banda in paese, annotate l’ora.',
      },
    },
  },
};

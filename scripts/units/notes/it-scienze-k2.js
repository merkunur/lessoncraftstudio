'use strict';
/** Note per l'insegnante, la conoscenza del mondo e il corpo, 5 anni: cura di sé, inverno (1 gennaio 2027). Scritte in italiano, non tradotte. */
// la stessa frase in tutte le note e nelle pagine per l'insegnante
const DUTY = 'Se un bambino racconta che qualcuno gli fa del male, ascoltalo con calma e credigli, senza domande insistenti e senza promettere il segreto; scrivi subito le sue parole esatte e lo stesso giorno avvisa per iscritto il dirigente: la scuola ha l’obbligo di segnalare. Non parlarne con la persona indicata e, se i fatti riguardano la famiglia, nemmeno con la famiglia.';
module.exports = {
  loc: 'it',
  points: {
    // ---------- Mi curo di me (settimane 9-12, novembre e inizio dicembre)
    'K:hygiene-habits': {
      title: 'Mani pulite e buone abitudini',
      objective: 'Il bambino si lava le mani dappertutto, anche tra le dita, e sa quale oggetto serve per ogni cura di sé.',
      routine: 'Un velo di crema con dentro un po’ di gesso verde grattugiato: ecco i vostri «invisibili», diventati visibili. Ora stringete la mano a un amico, aprite una porta, prendete un cubo. Dov’è finito il verde? Dappertutto. Si va al lavandino a due a due e si prova con l’acqua sola; non basta. Con il sapone e una canzoncina intera, girando anche intorno ai pollici, se ne va. Resta una riga verde tra le dita, e qui si ride e si ricomincia. Di nuovo in cerchio, chiedi quali altri oggetti in bagno hanno un lavoro da fare.',
      note: {
        mistake: '«Le mie sono pulite, guarda!» E mostra i palmi. Il dorso, i pollici e gli spazi tra le dita non li ha mai guardati nessuno.',
        words: '«Anche tra le dita?» «Che lavoro fa questo oggetto?» «Secondo voi, quando ci vuole?»',
        watch: 'Per chi ha la pelle delicata chiedi prima alla famiglia quale crema va bene, oppure usa colore a dita lavabile. Niente brillantini: finiscono negli occhi e poi nel mare. Pettini, spazzolini e asciugamani hanno un padrone solo e non si scambiano, nemmeno per gioco. Non chiedere davanti a tutti chi stamattina si è lavato: l’abitudine si costruisce qui, insieme, senza controllori.',
      },
    },
    'K:tooth-brushing': {
      title: 'Mi lavo i denti, mattina e sera',
      objective: 'Provare i gesti giusti per spazzolare tutti i denti e sapere quando si fa.',
      routine: 'Prendi una confezione delle uova di plastica trasparente, lavata bene con il sapone, e capovolgila: le gobbe sono una fila di denti. Sulle gobbe qualcuno ha spalmato un velo di tempera lavabile, e sembra cioccolato. I dentisti di turno lavorano con uno spazzolino grande e bagnato: le gobbe davanti vengono pulite in un attimo, e quelle in fondo, nell’angolo? E la parte di dietro, che nessuno vede? Dopo il modellino tocca all’aria: spazzolino immaginario, bocca aperta davanti allo specchio, mentre una canzone di due minuti va fino alla fine. Sembrano lunghissimi. Chi conta i denti di sotto con la punta della lingua scopre di averne parecchi.',
      note: {
        mistake: 'Due passate davanti, dove si vede il sorriso, e ha finito. La sera, poi, «non serve, tanto dormo».',
        words: '«Fuori, dentro, sopra.» «E quelli in fondo?» «La canzone non è ancora finita.»',
        watch: 'Prova prima tu, con la tempera ancora umida o appena asciutta: se non viene via, aggiungi una goccia di sapone alla tempera. Se la confezione trasparente non si trova, capovolgi una vaschetta del ghiaccio pulita. A quest’età un grande controlla e dà l’ultima passata: scrivilo nella bacheca per tutte le famiglie, così nessuno si sente preso di mira. Di carie si parla con parole leggere, e chi ha già un dente curato non è un esempio. Se a scuola vi lavate i denti davvero, ogni spazzolino ha nome e cappuccio. Un dente che dondola si festeggia e non si tira.',
      },
    },
    'K:sleep-play': {
      title: 'Dormire, giocare, riposare: la mia sera',
      objective: 'Il bambino racconta che cosa succede la sera, in ordine, e trova una cosa che aiuta il corpo a riposare.',
      routine: 'Il salone diventa una notte: le tende chiuse, una lampada bassa, una coperta a testa. L’orso della sezione, però, non riesce a dormire. Ha saltato sul divano fino a un minuto fa, ed è tutto elettrico. Che cosa gli consigliate? Provate i consigli sull’orso, uno per volta: una ninnananna, le tapparelle giù, un bicchiere d’acqua, respirare insieme. Funziona. Poi, sdraiati, ascoltate per un minuto intero i rumori della scuola quando nessuno parla. Dopo la luce accesa arriva la scheda: è la sera di un altro bambino, da ascoltare e da mettere in fila.',
      note: {
        mistake: '«Io non dormo mai, chiudo solo gli occhi.» Dormire sembra tempo perso, una cosa da piccoli che i grandi si risparmiano.',
        words: '«Che cosa fai per ultimo, prima di chiudere gli occhi?» «E prima ancora?» «L’orso è ancora sveglio.»',
        watch: 'Le sere sono diverse in ogni casa: c’è chi si addormenta con un fratello, chi dalla nonna, chi aspetta un genitore che lavora di notte. Chiedi dell’orso, non di loro. Uno schermo acceso tiene svegli anche i grandi, e questo si può dire senza puntare il dito. Per chi al pomeriggio crolla, un angolo con due cuscini vale più di un richiamo.',
      },
    },
    'K:healthy-food': {
      title: 'Ogni giorno o qualche volta?',
      objective: 'Dividere i cibi in quelli di tutti i giorni e quelli delle occasioni, senza chiamarne nessuno cattivo.',
      routine: 'Apparecchiate due tavoli di carta. Il primo ha una tovaglia qualunque, è il pranzo di un giorno normale; il secondo ha i festoni, è la domenica del compleanno. Dalle riviste e dai volantini i bambini ritagliano o strappano figure e cercano il tavolo: il minestrone, lo zucchero filato, la bottiglia dell’acqua. A volte litigano, e il litigio è la parte interessante: potremmo mangiare zucchero filato lunedì, martedì, mercoledì? E mai minestrone? Sulla scheda le due scatole portano altre parole. Leggile tu così: a sinistra «ogni giorno», a destra «qualche volta».',
      note: {
        mistake: 'Fa due mucchi secondo il gusto. Oppure ripete «fa male!» indicando la merenda di un compagno, che ci resta malissimo.',
        words: '«Ogni giorno o qualche volta?» «Che cosa succede se mangiamo sempre la stessa cosa?»',
        watch: 'Nessun cibo è cattivo e nessuna merenda si commenta. A decidere la spesa sono i grandi, non un bambino di cinque anni. In qualche famiglia certi cibi non si mangiano per scelta, per religione o per allergia: «da noi non si usa» è una frase completa, non serve spiegarla. Se un bambino rifiuta quasi tutto o parla spesso di essere grosso, prendi nota e parlane con calma con i genitori.',
      },
    },
    'K:foods-that-help-me-grow': {
      title: 'Assaggio di tutto un po’',
      objective: 'Il bambino guarda, annusa e, se vuole, assaggia, e scopre che un pasto è fatto di cibi diversi.',
      routine: 'La cuoca, o chi porta il pranzo, viene a trovarvi con tre ingredienti crudi di oggi: un cavolfiore intero, la polenta ancora in farina, un barattolo di piselli. Si fanno domande vere, da giornalisti. Quanto pesa? Da dove arriva? Poi, a tavola, si gioca agli esploratori: prima guardo, poi annuso, poi tocco con la forchetta, e l’ultimo gradino, assaggiare, è di chi se la sente. Per ogni gradino salito si mette una pietra in un vaso di tutta la sezione. A fine pasto il vaso è pesante, e nessuno sa chi ci ha messo che cosa.',
      note: {
        mistake: '«Non mi piace», detto da lontano, prima ancora di averlo guardato. Spesso vuol dire: non lo conosco.',
        words: '«Com’è: croccante, morbido, granuloso?» «Oggi mi fermo all’odore.» «Di che cosa è fatto?»',
        watch: 'Allergie, intolleranze e indicazioni delle famiglie si controllano prima, con la cucina, e chi non può assaggiare ha comunque un compito: annusa ciò che è sicuro per lui o conta le pietre. Olive senza nocciolo, uva e pomodorini in quattro per il lungo, niente frutta a guscio intera. Non premiare chi pulisce il piatto. Ci vogliono anche dieci incontri prima che un sapore nuovo diventi un amico.',
      },
    },
    'K:germ-busters': {
      title: 'Starnutisco nel gomito',
      objective: 'Coprirsi bene quando si tossisce o si starnutisce e sapere che cosa si fa subito dopo.',
      routine: 'Riempi uno spruzzino e fai starnutire un burattino, etcì, davanti a un foglio di carta scura. Quante macchioline! I bambini misurano con i passi fin dove sono arrivate. Secondo tentativo: il burattino ha il braccio piegato davanti alla bocca, e il foglio resta quasi asciutto. Adesso si cammina nel salone fingendo di essere in autobus, in biblioteca, a tavola; al tuo segnale scoppia un raffreddore generale e ogni gomito corre al suo posto. Qualcuno sceglie il fazzoletto, ed è giusto: ma poi, dove lo mette? Lasciali discutere, con il cestino in vista. E dopo il cestino? Tutti al lavandino, acqua e sapone.',
      note: {
        mistake: 'Si copre con la mano aperta, tutto fiero, e un secondo dopo prende per mano l’amico.',
        words: '«Etcì, gomito!» «Dove sono finite le goccioline?» «E adesso il fazzoletto?»',
        watch: 'Ammalarsi succede: nessuno «porta» i microbi a scuola per colpa sua, e chi è stato a casa torna senza interrogatorio. Per i bambini che non riescono a piegare il braccio davanti al viso va bene girarsi e usare un fazzoletto. L’acqua dello spruzzino sia pulita, cambiata ogni giorno, e mai puntata agli occhi. Da qui a febbraio il gesto servirà ogni ora.',
      },
    },
    'K:body-needs#sto-bene-o-sto-male-lo': {
      title: 'Sto bene o sto male? Lo dico a un grande',
      objective: 'Il bambino mostra il punto che gli fa male, trova le parole per dirlo e sceglie un adulto a cui dirlo.',
      routine: 'Alle dieci apre lo sportello «Dimmi dove»: un tavolo, un quaderno, una campanella. Si presenta un coniglio di pezza che si è chiuso la zampa in una porta, poi un pinguino con il singhiozzo e un po’ di paura. Chi li accompagna spiega che cosa è successo, chi sta allo sportello ascolta fino in fondo prima di parlare. Qualche cliente sa dire soltanto «ahi»: come facciamo a capire dove? Mostrami con un dito. Ecco, adesso lo sappiamo. Provate la frase per intero, anche nelle lingue della sezione; poi decidete insieme a quale grande della scuola la direste per primo.',
      note: {
        mistake: '«Ho mal di pancia» per dire tutto: la gola, la nostalgia, la stanchezza. È il dolore che i grandi capiscono più in fretta, e i bambini lo sanno.',
        words: '«Mi fa male qui.» «Me lo mostri con un dito?» «A chi lo dico?»',
        watch: 'Le medicine le dà solo un adulto, neppure per finta si mandano giù pastiglie: allo sportello ci sono orecchie e parole. ' + DUTY,
      },
    },
    // ---------- Inverno: che tempo fa, acqua e ghiaccio (settimane 13-16, dicembre e gennaio)
    'K:seasons#vestiti-dell-estate-e-dell-inverno': {
      title: 'Vestiti dell’estate e dell’inverno',
      objective: 'Dividere i vestiti secondo la stagione, toccando la stoffa e spiegando la scelta.',
      routine: 'È arrivato un baule senza etichette: dentro ci sono un pareo, una calzamaglia, una canottiera, un passamontagna, un paio di calzini. A occhi chiusi, prima di tutto, si passa la stoffa da una mano all’altra. Punge? Scivola? È sottile come carta? La si infila sul braccio e si aspetta un momento: che cosa succede al braccio? Dopo, il baule si divide in due valigie, una per un viaggio al mare e una per una gita in montagna. I calzini, dove? Se ne parla, e forse vanno in tutte e due.',
      note: {
        mistake: 'Pensa che la lana sia calda di suo, come una stufa. Che tenga fermo il caldo del corpo non se l’aspetta nessuno.',
        words: '«Che cosa sente il tuo braccio?» «In quale valigia? Perché?» «Può stare in tutte e due?»',
        watch: 'I vestiti del baule sono della scuola, mai quelli dei bambini: chi ha una giacca leggera a dicembre non deve finire al centro della conversazione. Se serve, un ricambio si offre in silenzio. In certi paesi d’inverno si esce in felpa, in altri ci vogliono gli scarponi, e hanno ragione tutti: guardate insieme che cosa indossa oggi la gente dalla vostra finestra.',
      },
    },
    'K:weather-temperature': {
      title: 'Che tempo fa? La mia settimana',
      objective: 'Il bambino osserva il cielo ogni giorno alla stessa ora, lo annota con un segno e racconta com’è andata la settimana.',
      routine: 'La stazione del tempo è una finestra, un cuscino per terra e un termometro grande appeso fuori. Ogni mattina due meteorologi guardano, mettono una mano all’aria e annunciano al microfono di cartone che cosa hanno visto. Lunedì il segno nella prima casella lo decide tutto il gruppo; da martedì ognuno disegna il suo. Che cosa si fa se alle nove c’è nebbia e alle undici no? Bella questione, si vota. Alla fine della settimana i segni si contano: quale è venuto più spesso? Con il termometro si gioca un’altra mattina, dentro e fuori dalla stanza: la colonnina ha camminato.',
      note: {
        mistake: '«Oggi è brutto tempo, allora fa freddo.» Cielo e temperatura viaggiano legati, finché una giornata di sole gelida non rovina la regola.',
        words: '«Più volte o meno volte?» «Che cosa vedi? Che cosa senti sulla faccia?»',
        watch: 'I giorni in cui la scuola è chiusa restano vuoti oppure li racconta chi ha voglia: non sono un compito. Il termometro sia quello da finestra, di plastica e senza mercurio, letto da te vicino ai bambini. Chi ha difficoltà a disegnare ritaglia o timbra il segno. A gennaio ripetete la settimana e appendete i due fogli uno accanto all’altro.',
      },
    },
    'K:weather-temperature#caldo-o-freddo': {
      title: 'Caldo o freddo?',
      objective: 'Confrontare con le mani cose calde, fredde e tiepide e dirlo con le parole giuste.',
      routine: 'Tre bacinelle in fila: una con acqua del frigorifero, una con acqua tiepida, una appena più calda, che hai provato tu con il gomito. Una mano nella prima, l’altra nella terza, si conta fino a venti, poi tutte e due insieme in quella di mezzo. Che strano! Una mano dice calda e l’altra dice fredda, eppure l’acqua è una. Con questa scoperta ancora sulle dita si va a caccia nella stanza: la maniglia, il tappeto, il vetro, la guancia di chi è d’accordo. Quale cosa è sempre calda e quale lo diventa soltanto a volte?',
      note: {
        mistake: '«Il ferro è freddo e la lana è calda, sempre.» Sono rimasti tutta la notte nella stessa stanza, ma le dita raccontano altro.',
        words: '«Più caldo di…» «Tiepido!» «Prima lo prova un grande.»',
        watch: 'L’acqua più calda non superi quella del bagnetto e la versi tu, lontano dai bambini. Ripetete la regola per la cucina: le cose che scottano non si toccano per vedere se scottano, si chiede. La finestra d’inverno, un sasso lasciato fuori, le tue mani appena lavate allungano la caccia senza preparare niente. Asciugate bene per terra.',
      },
    },
    'K:weather-ready': {
      title: 'Pronto per ogni tempo',
      objective: 'Guardare fuori, decidere che cosa serve e vestirsi quasi da soli.',
      routine: 'Alla finestra c’è nebbia, o pioggia, o un sole pallido: quello che c’è. Un burattino vuole uscire in pigiama. I bambini gridano di no, e allora lui chiede: «Che cosa mi metto? E in che ordine?». Prova le scarpe prima della calzamaglia, la giacca a vento prima della felpa, e resta incastrato. Dopo il teatro si esce davvero, dieci minuti bastano. Al ritorno il gruppo decide che cosa di oggi andava bene e che cosa domani si cambia. Appendete accanto alla porta le figure delle cose utili, una fila per ogni tempo: al mattino saranno i bambini a consultarle, non tu a ricordarle.',
      note: {
        mistake: 'Sceglie quello che gli piace di più: il tutù con il vento, il mantello da pirata con trenta gradi.',
        words: '«Guarda fuori, poi scegli.» «Prima le maniche o prima i guanti?» «Ho caldo, posso togliere?»',
        watch: 'Se a qualcuno manca una cosa adatta, la prendi dalla scatola dei ricambi della scuola, senza commenti, e ne parli a tu per tu con la famiglia. Allacciare richiede tempo: comincia dieci minuti prima e lascia che ci provino. I cappucci con i lacci lunghi non vanno sullo scivolo. Quando piove poco si esce lo stesso, le pozzanghere sono un laboratorio.',
      },
    },
    'K:snow-ice-melt': {
      title: 'Dove si scioglie prima il ghiaccio?',
      objective: 'Il bambino prevede in quale posto il ghiaccio dura di meno, prova, aspetta e racconta che cosa ha visto.',
      routine: 'La sera prima hai messo nel congelatore dei bicchierini di plastica, con due dita d’acqua e dentro un fiore di stoffa. Al mattino il fiore è prigioniero: come lo liberiamo? Ogni gruppetto sceglie un posto per il suo ghiaccio, sotto una sciarpa di lana, sul davanzale di fuori, nel lavandino, tra due mani a turno, e scommette con un segno. Poi si gioca ad altro e si torna a guardare. La sciarpa fa una sorpresa: lì il ghiaccio resiste più del previsto. Il giorno dopo si ripete la prova con pezzi tutti uguali, un piattino per ciascuno, e la scheda chiede proprio questo.',
      note: {
        mistake: '«Sotto la lana si scioglie subito, perché la lana scalda.» E l’acqua nel piattino, per qualcuno, è arrivata da un’altra parte.',
        words: '«Secondo me… perché…» «Quando torniamo a guardare?» «Dov’è finito il ghiaccio?»',
        watch: 'Un cubetto in una stanza ci mette circa un’ora, in mano pochi minuti: chi sente male alle dita lo passa. Pezzi grandi, mai in bocca. Spiega che sul ghiaccio di un laghetto, di una fontana o di una vasca non si cammina e non si sale, neppure se sembra duro. Se le previsioni erano sbagliate, meglio così: si dice «adesso so una cosa in più» e il segno si lascia dov’è.',
      },
    },
  },
};

'use strict';
/** Note per l'insegnante, italiano, classe prima: leggere storie (settimane 29-30), leggere per sapere (30-31), le parole (31-32), l'alfabeto (32), scrivo (32-33), fine anno (34) (1 gennaio 2027, UI2). Scritte in italiano, non tradotte. */
const AVVISO = 'Se nel parlare un bambino racconta di aver subito del male, ascoltalo con calma e credigli, senza domande insistenti e senza promettere il segreto; scrivi subito le sue parole esatte e lo stesso giorno avvisa per iscritto il dirigente: la scuola ha l’obbligo di segnalare. Non parlarne con la persona indicata e, se i fatti riguardano la famiglia, nemmeno con la famiglia.';
module.exports = {
  loc: 'it',
  points: {
    // ---------- Leggere storie (settimane 29-30)
    '1:purpose-and-prediction': {
      title: 'Prima di leggere: che cosa succederà?',
      objective: 'L’alunno fa un’ipotesi a partire dal titolo e dalle prime righe e la verifica leggendo.',
      routine: 'Una copertina coperta da un foglio con un piccolo foro. Si vede un pezzetto d’arancione. Un pesce? Un tramonto? Si sposta il foro, le idee cambiano, e nessuno si offende. Adesso il titolo, e poi la prima frase soltanto. Scrivi due ipotesi alla lavagna e leggi a voce alta fino al punto in cui la storia potrebbe andare da una parte o dall’altra. Ti fermi lì, proprio lì. Il resto lo leggono da sé, con una gran fretta di sapere. Alla fine non conta chi aveva ragione: conta quale indizio aveva acceso l’idea.',
      note: {
        mistake: '«Ho sbagliato, la storia è andata diversamente.» E cancella la sua previsione con la gomma, perché rimanga solo quella buona.',
        words: '«Che cosa te lo fa pensare?» «Ancora possibile?» «Una storia che ti sorprende è una bella storia.»',
        watch: 'Un’ipotesi appesa a un indizio vale più di un’ipotesi azzeccata: dillo, e falla restare scritta. Chi spara a caso ha bisogno di una domanda sola, «quale parola?». In un testo con scale e tetti si può aggiungere una frase sulla prudenza, a salire è sempre un adulto. Con chi legge ancora lentamente leggi tu l’inizio, così arriva al bello insieme agli altri.',
      },
    },
    '1:story-key-details': {
      title: 'Leggo dieci righe e trovo la risposta',
      objective: 'Leggere una storia di dieci righe e trovare nel testo la risposta a ogni domanda.',
      routine: 'Dieci righe sono una scala: in cima si guarda indietro. Numerate i gradini insieme, uno per riga. La prima volta si sale e basta; poi si fa una domanda, e la risposta è un numero. «Dove si dice di che colore è la porta?» «Riga quattro!» Chi non è d’accordo legge ad alta voce la propria. Solo il secondo giorno la risposta diventa una parola o una frase, e accanto resta il numero del gradino. Con un testo preso da un libro della biblioteca, prima della scheda, il gioco si impara in un quarto d’ora.',
      note: {
        mistake: 'Cerca la prima parola uguale a quella della domanda e si ferma lì. Spesso funziona! Quando non funziona, non ha un secondo piano.',
        words: '«A quale gradino?» «Leggi anche la riga dopo.» «C’è scritto, o l’hai capito tu?» «Riprova da sopra.»',
        watch: 'Le domande seguono l’ordine della storia, e rivelarlo è un aiuto onesto. Per qualcuno cinque righe, con le stesse domande: il lavoro di testa rimane intero. Se legge bene e sbaglia le risposte, fagliele dare a voce, per capire se manca la comprensione o la pazienza. Le merende dei compagni sono un tema quotidiano, in classe c’è anche chi la dimentica spesso: se te ne accorgi, parlane con discrezione con la famiglia.',
      },
    },
    '1:characters-setting-events': {
      title: 'Chi, dove, che cosa succede',
      objective: 'L’alunno riconosce in una storia i personaggi, il luogo, il problema e la fine.',
      routine: 'Una scatola da scarpe aperta di lato: è un teatrino. Si legge una fiaba conosciuta, per esempio i tre porcellini, e al posto di riassumerla la si mette in scena con ciò che serve davvero. Chi dobbiamo avere? Dove siamo? Che cosa va storto? La paglia può mancare, il lupo no. Quando la scatola è pronta, un bambino ci passa la mano dentro e toglie un pezzo: la storia regge ancora? Il secondo giorno si lavora su una storia nuova, letta in silenzio, con quattro riquadri al posto della scatola.',
      note: {
        mistake: '«Il problema è il lupo.» Dà un nome a quello che fa paura; che cosa voglia il lupo, e che cosa lo impedisca, resta fuori dal quadro.',
        words: '«Senza di lui, la storia c’è?» «Che cosa va storto?» «E come si aggiusta?»',
        watch: 'Ci sono storie in cui il luogo non si nomina: lo si capisce da uno stagno, da un banco, da un rumore. È un ottimo momento per chiedere «da che cosa lo vedi?». Chi fatica a scrivere disegna i quattro riquadri e li spiega. Un bambino che conosce fiabe di un altro paese ne racconti una: le quattro domande funzionano anche lì, e di solito il personaggio furbo ha un’altra coda.',
      },
    },
    '1:fix-up-strategies': {
      title: 'Non capisco una parola: che cosa faccio?',
      objective: 'Accorgersi di una parola che non si capisce e provare un aiuto per scoprirla.',
      routine: 'Leggi tu, con aria seria, un pezzo di libro in cui hai infilato due parole inventate. «Il gatto si arrampicò sul trullaio e cominciò a sbrufolare.» Qualcuno alza la mano? Se nessuno la alza, è la scoperta della giornata: leggiamo anche cose che non capiamo, e tiriamo dritto. Da lì nasce la regola del ditino fermo. Mi fermo, rileggo, guardo che cosa viene dopo, spezzo, e se non basta domando. Provate gli aiuti uno per uno, con il trullaio. A che cosa somiglia? Chi ha ragione lo decide la frase seguente.',
      note: {
        mistake: '«Se non so una parola, non so leggere.» La nasconde, arrossisce, prosegue a voce più bassa. Chiedere gli costerebbe meno di così.',
        words: '«Ti fermi? È già un buon aiuto.» «Leggi anche la frase dopo.»',
        watch: 'Racconta una parola che tu hai dovuto cercare questa settimana. Chi impara l’italiano si ferma di continuo, e per lui la regola è un’altra: non tutte, scegli quelle che servono per capire chi e che cosa. Gli aiuti stanno su una striscia nel libro, in quest’ordine, e il dizionario illustrato è l’ultimo. I bambini che non si fermano mai sono da ascoltare più degli altri. Alla fine della settimana la classe vota la parola più bella tra quelle scoperte.',
      },
    },
    '1:repeated-reading': {
      title: 'Leggo tre volte, sempre meglio',
      objective: 'L’alunno rilegge lo stesso testo tre volte e sente da solo che cosa migliora.',
      routine: 'La prima lettura è da muratori: un mattone sull’altro. La seconda da ciclisti, e qualche discesa c’è. La terza da attori. Per ogni giro cambia una cosa soltanto, e la dichiarate prima: niente paura degli intoppi, poi le parole a gruppetti, infine le voci. Tre letture di seguito sarebbero noiose per chiunque, quindi fra l’una e l’altra si cambia compagno, o stanza, o volume. Chi ascolta dice una cosa che ha sentito diversa. Una. Nessun cronometro in vista: la velocità arriva da sé, e chi la insegue perde le virgole.',
      note: {
        mistake: '«L’ho già letto.» Le storie per lui si consumano, come le gomme da masticare.',
        words: '«Che cosa cambi in questo giro?» «Attacca queste tre parole.» «Che cosa hai sentito di nuovo?»',
        watch: 'La rilettura è la medicina più provata per chi legge a fatica, e proprio a lui di solito si offre sempre un testo nuovo: fai il contrario, lo stesso testo per tre giorni. Scegline uno corto e vivo, con qualcuno che parla. Qualche bambino potrà registrarsi sull’apparecchio della scuola e riascoltarsi, se gli va. Chi è già fluido lavora sulle pause, che sono più difficili delle parole.',
      },
    },
    '1:connections-and-comments': {
      title: 'Questa storia mi ricorda…',
      objective: 'Collegare una storia letta a un’esperienza o a un’altra storia e dire che cosa hanno in comune.',
      routine: 'Un gomitolo di lana rossa. Leggi una storia breve, poi chi vuole dice a che cosa gli ha fatto pensare, un libro, un cartone, un pomeriggio in cortile, e tiene un capo del filo mentre il gomitolo va al prossimo. In dieci minuti c’è una ragnatela, e in mezzo la storia. Ora la domanda vera: che cosa passa lungo il filo? «Anche lì qualcuno divideva.» Se il filo non porta niente, si può lasciare andare senza dispiacere. Per scrivere basta una riga, che comincia con «Mi ricorda…».',
      note: {
        mistake: '«Nella storia c’è un cane, io ho un cane.» Il collegamento esiste, ed è sottile come un capello: la storia, in fondo, parlava d’altro.',
        words: '«Che cosa è uguale, oltre al cane?» «Può ricordarti anche un libro.»',
        watch: 'Un ricordo non si chiede a nessuno: un altro libro o un fatto visto a scuola valgono allo stesso modo. ' + AVVISO + ' Per chi ha poche parole, due figure da scegliere e un «perché» con le mani.',
      },
    },
    '1:characters-and-setting-in-a-play': {
      title: 'Un piccolo teatro: La rapa gigante',
      objective: 'L’alunno legge un breve copione, riconosce chi parla e dà voce al suo personaggio.',
      routine: 'Un copione è strano da guardare: nomi, due punti, e qualcuno che apre bocca. Chiedi che cosa manca rispetto a una storia, e diranno «disse». Poi una corda in mezzo all’aula e la prova fisica: un bambino tira, non si muove nulla; due, tre, cinque… Chi è rimasto seduto fa il coro. Prima si prova così, a corpo e senza testo, poi con i fogli in mano. Il giorno dopo i gruppi fanno la loro versione, e per ciascun personaggio si cerca un modo solo di parlare. Niente costumi, al massimo un cappello.',
      note: {
        mistake: 'Legge anche il nome: «Nonno tira, tira.» È scritto, e tutto ciò che è scritto lui lo legge. Un copione chiede di leggere con gli occhi una parte e con la voce l’altra.',
        words: '«Il nome dice a te quando tocca.» «Che voce ha?» «Guarda chi ti risponde.»',
        watch: 'Distribuisci le parti corte a chi legge poco, e poi fagli aprire lo spettacolo: una battuta breve detta per prima pesa moltissimo. La corda si lascia andare piano, e nessuno se la lega. Il narratore ha più righe di tutti, può essere diviso in due. Non importa chi fa la nonna e chi il cane, si sceglie per la voce. Un pubblico di dieci bambini della classe accanto basta e non spaventa nessuno.',
      },
    },
    // ---------- Leggere per sapere (settimane 30-31)
    '1:story-or-fact-text': {
      title: 'Storia o informazione? Due testi sul riccio',
      objective: 'L’alunno distingue un testo che racconta da un testo che informa e dice da che cosa lo capisce.',
      routine: 'Porta in classe due libri sull’orso, uno con l’orso in pigiama e uno con l’orso fotografato nel bosco. Aprili insieme, uno per mano. Che cosa troverò qui, e che cosa là? Leggi una frase da ciascuno senza mostrare da quale: «L’orso mangia bacche e radici.» «L’orso sospirò e chiuse l’ombrello.» Le mani indicano destra o sinistra. Mescola sempre di più, finché una frase sta in bilico. Da quel momento si può riordinare lo scaffale dell’aula: storie da una parte, libri per sapere dall’altra, e un terzo mucchietto di casi dubbi.',
      note: {
        mistake: '«Quello con le figure vere è vero, quello disegnato è finto.» Un criterio che funziona nello scaffale di classe, e altrove ti inganna.',
        words: '«Racconta o fa sapere?» «Potrebbe succedere davvero?» «Quale parola te l’ha detto?» «E questo dove va?»',
        watch: 'Una storia può contenere cose vere, e un libro d’informazione può sbagliare: nessuna delle due parole vuol dire «bugia» o «verità». Certi bambini leggono solo un genere, e scoprirlo ti aiuta a scegliere il prossimo libro. Con poche parole d’italiano le foto dicono già molto, comincia da quelle. Chiedi a chi ha finito di trasformare una frase vera in una frase da storia.',
      },
    },
    '1:info-text-key-details': {
      title: 'Leggo un testo sulla rondine',
      objective: 'Trovare in un breve testo informativo che cosa si dice di un animale.',
      routine: 'Aprite la finestra. A maggio c’è quasi sempre qualcuno che vola, e se non c’è, c’è chi striscia. Prima di leggere si fa un elenco a due colonne: lo sappiamo, ce lo chiediamo. Vola di notte? Dorme? Che cosa beve? Poi il testo, piano, con la matita in mano, e ogni volta che arriva una risposta si mette un puntino a margine. Molte domande rimarranno senza risposta, e quello è il motivo per cui esistono altri libri. Chi ha saputo una cosa nuova la dice con una frase che comincia per «Ho scoperto che…».',
      note: {
        mistake: '«Lo sapevo già, non serve leggerlo.» Risponde a memoria, anche quando il testo dice un’altra cosa.',
        words: '«Mostrami il puntino.» «Questo lo dice il testo, o il tuo documentario?»',
        watch: 'Il sapere portato da fuori è prezioso, ma va tenuto nella prima colonna. Nelle parole degli animali si inciampa, aculei, stalla, coda a due punte: servono una foto e un gesto prima della lettura. Per chi decifra a fatica dividi il testo in tre strisce, una domanda per striscia. Chi ha ancora fame cerca in biblioteca che cosa manca nella seconda colonna, e domani riferisce. Se fuori c’è un nido, si guarda da lontano e non si tocca.',
      },
    },
    '1:text-features': {
      title: 'Titolo, figura e didascalia',
      objective: 'L’alunno usa il titolo, la figura e la didascalia per capire e presentare un testo.',
      routine: 'Ritaglia da una rivista cinque foto e cinque didascalie, e mescolale male. Un trattore con sotto «Il dolce di una volta»: ridono, e hanno già capito a che cosa serve quella riga piccola. Si rimettono a posto discutendo. Alcune foto accettano più di una riga, e allora si sceglie quella che aggiunge qualcosa che non si vede. Tocca poi al titolo, che deve coprire tutta la pagina come un coperchio: se copre solo un angolo, è troppo stretto. Infine ognuno disegna una cosa dell’aula e le mette sotto la sua riga.',
      note: {
        mistake: 'Sotto il disegno scrive «un trattore». È vero, si vede; e per questo la riga non racconta niente a chi guarda.',
        words: '«Che cosa non si vede, e me lo dici tu?» «Il coperchio chiude tutta la pentola?» «Leggi prima la riga piccola.»',
        watch: 'La parola «didascalia» piace proprio perché è difficile, usala senza paura. Un titolo sbagliato ma spiritoso merita una risata e una seconda prova. Se un bambino parla poco, le foto sono il terreno giusto per le sue prime tre parole scritte. Con una parete libera e dieci didascalie si monta una mostra in un pomeriggio, e chi aspetta all’uscita si ferma a leggerla.',
      },
    },
    '1:all-about-a-topic': {
      title: 'Scrivo tre fatti su un animale',
      objective: 'Scrivere tre frasi vere su un animale, usando parole chiave raccolte prima.',
      routine: 'Fai intervistare un lombrico. O una formica del cortile, o una chiocciola in un barattolo aperto, che poi torna dove stava. Che cosa ha? Che cosa mangia? Che cosa fa? Le risposte sono parole sole, su foglietti: «terra», «scava», «senza zampe». Il secondo giorno ogni foglietto diventa una frase, ad alta voce prima e per iscritto poi. Tre, non di più. Il pericolo della quarta è che cominci con «è carino». Ma carino è un fatto? Ne parlano, e qualcuno propone di metterlo in fondo, da solo, sotto un’altra linea.',
      note: {
        mistake: '«Il lombrico è schifoso.» Un’opinione, e forte; vestita con il punto e la maiuscola gli sembra un fatto come gli altri.',
        words: '«È un fatto, o lo pensi tu?» «Da foglietto a frase: dilla.» «Come lo sappiamo?» «Chi, che cosa ha, che cosa fa.»',
        watch: 'Tre foglietti, tre frasi: chi si perde prende un foglietto per volta e consegna subito la frase. Alcuni scriveranno una sola cosa, con precisione, e basta. Gli esperti di dinosauri sanno tutto e scrivono poco, aiutali a scegliere. Gli animali si guardano senza stringerli, e dopo ci si lava le mani. I testi, con i disegni, possono diventare un libro per l’altra prima.',
      },
    },
    // ---------- Le parole (settimane 31-32)
    '1:opposites': {
      title: 'I contrari: alto e basso, aperto e chiuso',
      objective: 'L’alunno trova il contrario di una parola e lo usa in una frase.',
      routine: 'Il paese alla rovescia. Chi entra cammina all’indietro, tu saluti con «arrivederci», e quando dici «in piedi» si siedono. Resistono due minuti, poi bisogna fermarsi a riprendere fiato. Ora le parole: «sporco», «lento», «presto», «sotto». Ognuna ha la sua metà, e le coppie si cercano camminando per l’aula con un cartellino sulla schiena. Poi arriva la parola che manda tutto all’aria. Il contrario di «gatto»? Non esiste, e si impara più da questa domanda che dalle dieci precedenti. Oggi si cerchia il contrario; la scheda dove si scrive è per chi ha finito.',
      note: {
        mistake: '«Il contrario di grande è non grande.» Ha ragione la logica. Gli manca che le parole hanno quasi sempre una compagna pronta, con un nome suo.',
        words: '«E se fosse proprio dall’altra parte?» «Mettilo in una frase.»',
        watch: 'Qualche contrario dipende da che cosa si guarda: un’acqua dolce è il contrario di una salata, una caramella dolce di una amara, e vale la risposta che regge nella frase. Con due oggetti in mano si capisce senza traduzione. Una famiglia di contrari comincia per in- o per s-, «utile, inutile», «coperto, scoperto», e a qualcuno luccicano gli occhi quando la scopre.',
      },
    },
    '1:synonyms': {
      title: 'I sinonimi: due parole per la stessa figura',
      objective: 'Riconoscere due parole che vogliono dire quasi la stessa cosa e scegliere quale usare.',
      routine: 'La parola «bello» è stanca. L’hanno usata tutti, da settembre, per il sole, la pizza, i disegni e le gite. Mettila a letto sotto un fazzoletto e cerca chi lavori al suo posto oggi: «buffo», «splendido», «morbido», «luminoso». Chi dice «bello» prima di mezzogiorno deve trovare un sostituto. Da qui si passa alle coppie: «piccolo» e «minuscolo» sono davvero uguali? Mostralo con le dita. Quasi. Una delle due è più piccola, e nel quasi sta il divertimento.',
      note: {
        mistake: 'Crede che cambiando parola si stia correggendo qualcosa: «Allora felice era sbagliato?»',
        words: '«Con le dita: quanto piccolo?» «Quale diresti tu a un amico?» «Tutte e due giuste, quale ti serve?»',
        watch: 'Parole come «adirato» e «affaticato» non appartengono a un bambino di sei anni, e va bene conoscerle leggendo senza doverle usare. A casa se ne dicono altre ancora, in dialetto o in un’altra lingua: raccoglietele accanto. Per chi sta cominciando, due parole a testa. Una lista di «modi di camminare» fa lavorare quelli che non si accontentano, e si può provare in corridoio.',
      },
    },
    '1:words-by-category': {
      title: 'Metto insieme le parole e spiego perché',
      objective: 'L’alunno raggruppa le parole secondo una regola e dice qual è.',
      routine: 'Svuota sul tappeto il cesto degli oggetti smarriti. Un guanto, un tappo, una matita, un elastico, una foglia secca. «Mettete insieme quelli che stanno bene insieme.» E non aggiungi altro. Un gruppo sceglie il colore, un altro che cosa si può piegare, un altro che cosa si trova in cortile. Gli altri guardano in silenzio i mucchi finiti e devono indovinare la regola, e quando la indovinano la si scrive: è il nome del gruppo. Con le parole si fa lo stesso. Chi è fuori posto? Dipende da chi ha fatto il mucchio!',
      note: {
        mistake: '«La matita e il quaderno stanno insieme perché la matita scrive sul quaderno.» Una storia li unisce, non una somiglianza.',
        words: '«Come si chiama il tuo mucchio?» «Chi altro potrebbe entrarci?» «Spiegami perché lui è fuori.» «Regola nuova, stesso mucchio.»',
        watch: 'Quando la regola regge, la risposta è giusta anche se non è la tua, e qui bisogna avere l’umiltà di chiedere prima di correggere. I nomi generali, mobili, attrezzi, indumenti, mancano a molti italiani e a tutti i nuovi arrivati: sono la parte da insegnare. Una parola può avere due case, e il pomodoro lo sa bene. Chi finisce prepara un mucchio con un intruso.',
      },
    },
    '1:feeling-and-sense-words': {
      title: 'Parole per dire come sto',
      objective: 'Riconoscere le parole che dicono come sta qualcuno e capirlo anche dal corpo e dalle azioni.',
      routine: 'Senza dire niente, attraversa l’aula come chi ha perso le chiavi. Poi come chi ha sentito una bella notizia. Da che cosa l’hanno capito? Le spalle, il passo, le mani. Scrivi queste cose alla lavagna, e accanto la parola: preoccupato, orgoglioso, deluso, imbarazzato. Sono più precise di «bene» e «male». A turno, chi se la sente pesca una parola e la recita, e non vale parlare. Si chiude con un personaggio di un libro già letto: come stava alla fine, e quale riga lo diceva senza dirlo?',
      note: {
        mistake: '«Sta male: ha la febbre?» Ha due parole sole per tutto quanto, e quando una storia ne usa altre salta la pagina senza accorgersene.',
        words: '«Da che cosa lo vedi?» «C’è una parola più precisa?»',
        watch: 'Si parla di personaggi, e di sé racconta solo chi lo desidera. ' + AVVISO + ' Chi non riconosce bene le facce lavora con due parole lontane fra loro, e con frasi, non con smorfie.',
      },
    },
    '1:root-words': {
      title: 'Famiglie di parole: fiore, fioraio, fioriera',
      objective: 'L’alunno riconosce il pezzo comune in parole della stessa famiglia e ne spiega il legame.',
      routine: 'Da un seme, un albero. Scrivi «carta» alla base del tronco e chiedi chi la vende, dove si infilano i fogli, come si chiama quella spessa. «Cartolaio», «cartella», «cartone». Il pezzo che torna si colora in ogni parola, e salta fuori una radice. Si prova poi a imbrogliare: e «carota»? E «carezza»? Somigliano, ma non c’entrano niente con la carta, e si rimandano a casa loro. La domanda che decide è sempre la stessa, che cosa c’entri il significato. In mezz’ora tre alberi, «giardino», «dente», «sale», e ciascun gruppo cura il suo.',
      note: {
        mistake: '«Mattone viene da matto.» Le lettere ci sono tutte, e tanto basta, e poi fa ridere. Del significato si occuperà un’altra volta.',
        words: '«Che cosa c’entra?» «Colora il pezzo che torna.» «Parente o sosia?»',
        watch: 'Le famiglie aiutano l’ortografia più di molte regole: se «cuoio» ha la C, anche i cuoiai. Non servono i nomi radice e desinenza, servono gli alberi. Diminutivi come «cartina» e «gattino» sono i rami più facili, comincia da lì con chi ha poco lessico. Le parole inventate secondo le regole, «ombrellaio», «scarpaio», sono un successo: qualcuna, controllando, esiste.',
      },
    },
    // ---------- L’alfabeto (settimana 32)
    '1:letter-sound-intro#j-k-w-x-y-le': {
      title: 'J, K, W, X, Y: le lettere venute da lontano',
      objective: 'L’alunno riconosce J, K, W, X, Y, sa che l’italiano le usa in parole venute da altre lingue e le scrive.',
      routine: 'Cinque valigie, cinque adesivi da viaggio. Le lettere sul muro erano ventuno: e queste da dove sbucano? Dalle insegne, dalle magliette, dalla tastiera, dai nomi di chi abbiamo in classe o a scuola. «Jolly», «yoga», «wafer», «box»: a ogni parola la valigia si apre e la lettera ne esce col suo suono, che a volte è un suono doppio, x come cs, a volte imita uno che conosciamo già. Si scrivono tutte e cinque, una volta, grandi, poi piccole. La K è la più facile da amare. Con loro l’alfabeto è completo, e da oggi si aprono anche i libretti della tappa 16.',
      note: {
        mistake: '«Non sono italiane, perciò sono sbagliate.» Di solito lo dice chi ha appena imparato bene le altre, e vuole difenderle.',
        words: '«Da dove viene questa parola?» «Nella x ce ne sono due.» «Chi ce l’ha nel nome?» «Benvenuta anche tu.»',
        watch: 'Con la W l’italiano oscilla, «watt» e «wafer» non si leggono allo stesso modo, e una regola non c’è: si dice la parola come si dice. Un nome si pronuncia come lo pronuncia chi lo porta; chiediglielo e impara. La J di «jolly» e quella di un nome spagnolo sono due suoni. Se nessuno in classe ha una di queste lettere, cercale fra gli autori dei libri. Le cinque valigie si riempiono da sole in una settimana.',
      },
    },
    'K:alphabet-order': {
      title: 'Il treno dell’alfabeto',
      objective: 'Dire l’alfabeto in ordine e trovare la lettera che viene prima e quella che viene dopo.',
      routine: 'In carrozza! Ventuno cartelli, ventuno posti in fila nel corridoio, e chi avanza fa da capotreno. Si parte leggendo ad alta voce dal primo all’ultimo vagone, e per la prima volta le lettere usano il loro nome, bi, ci, di, perché per chiamarle in fila servono i nomi e per leggere i suoni. Poi il capotreno sgancia una carrozza. Chi è scomparso? Fra chi stava? Si fanno uscire le viaggiatrici da lontano, ciascuna nel suo posto, la J dopo la I. Il giro di ritorno, dalla Z, lo tentano in tre o quattro. Oggi si fa “Il treno dell’alfabeto”; i puntini da unire sono per chi ha finito.',
      note: {
        mistake: 'Per sapere che cosa viene dopo la P riparte ogni volta dalla A, cantando sempre più svelto, e passa la stazione.',
        words: '«Chi hai accanto?» «Parti dalla L.»',
        watch: 'Ripartire da capo è normale, basta offrire stazioni intermedie: A, G, N, T. Una striscia sul banco non è copiare, la usiamo anche noi davanti a un dizionario. Chi conosce l’alfabeto inglese mescolerà i nomi, e chi ne ha un altro, arabo o cirillico, può mostrarne l’ordine: anche lì c’è un prima e un dopo. Non passare al compito seguente finché la fila non scorre, ma ricordati che per leggere bene non è mai servita.',
      },
    },
    '1:alphabetical-order': {
      title: 'Metti in ordine alfabetico',
      objective: 'L’alunno ordina le parole secondo la prima lettera usando la striscia dell’alfabeto.',
      routine: 'L’archivista ha l’influenza. Sul tavolo c’è un mucchio di cartoncini con i nomi degli oggetti dell’armadio, e non si trova più nulla: chi lo sistema? A gruppi di quattro, con la striscia davanti, i cartoncini diventano una fila. Il primo giorno tutti hanno iniziali diverse. Il secondo, senza avvisare, «colla» e «carta» capitano nello stesso gruppo. E adesso chi va avanti? Ne nasce una regola, si guarda la seconda lettera, detta da loro con parole loro. Finite riordinando la cassetta dei libretti per titolo, così l’ordine serve a qualcosa.',
      note: {
        mistake: '«Ala viene prima di zucchero perché è più corta.» La lunghezza si vede subito, l’alfabeto bisogna andarlo a cercare. Con parole scelte male il suo metodo funziona per mezz’ora.',
        words: '«Guarda soltanto la prima.» «Punta il dito sulla striscia.» «E se sono uguali?»',
        watch: 'Gli articoli creano confusione: «la mela» sta sotto la m, e va detto. Quattro parole con lettere lontane, a, g, p, z, sono un inizio dignitoso per chi si smarrisce. L’ordine della seconda lettera in prima è un assaggio, non si verifica. Alcuni chiederanno di ordinare i compagni: fatelo con i nomi, mai per altezza, e chi è sempre stato ultimo ne sarà felice. Un dizionario vero sul banco, da sfogliare, fa il resto.',
      },
    },
    '1:flash-words': {
      title: 'Parole lampo: le leggo in un colpo d’occhio',
      objective: 'Riconoscere subito le parole più frequenti e leggerle dentro una frase.',
      routine: 'Contatore alla mano, su una pagina di libro qualsiasi: quante volte compare «che»? E «non»? E «di»? Nove parole in tutto occupano mezza pagina, e a forza di vederle dovremmo salutarle per strada. Si fa la gara contro la busta, quella del lampo che gira da ottobre: quante ne restano sul tavolo dopo un minuto? Ieri erano sei. Poi le parole scappano dalla busta e vanno in frasi buffe, scritte in tre, dove devono comparirne almeno quattro. Quelle lette da tutti prendono il diploma e non si ripassano più.',
      note: {
        mistake: 'Le parole lunghe le legge, quelle di tre lettere le inventa: «per» diventa «che», «sono» diventa «sotto». Sono talmente piccole che gli sembra di poterle indovinare.',
        words: '«Clic.» «Questa è tua, puoi toglierla.» «Guardala tutta, anche se è corta.» «Ha senso, nella frase?»',
        watch: 'Il minuto va contro il proprio risultato di ieri e mai contro il banco vicino. Chi ne confonde due le tiene a giorni alterni, non insieme. Parole come «gli» e «che» contengono anche una regola, che ormai si può far notare. In un’altra lingua le stesse parolette fanno lo stesso mestiere: quali sono, e quante volte tornano? Consegna la busta a casa per l’estate solo se non diventa un compito.',
      },
    },
    // ---------- Scrivo (settimane 32-33)
    '1:write-about-myself': {
      title: 'Scrivo di me: mi chiamo, mi piace, so',
      objective: 'L’alunno scrive alcune frasi su di sé, scegliendo che cosa raccontare.',
      routine: 'Cominci tu: scrivi sulla lavagna quattro frasi su di te, e una è falsa. «So fischiare con due dita.» «Mi piace il cavolo.» Quale? La classe ti interroga, tu resisti, la verità esce. Poi lo fanno loro a voce, a coppie, e solo dopo si prende la matita. Le prime parole della frase sono pronte, mi chiamo, mi piace, so, e si possono anche ignorare. Una frase si legge, le altre restano di chi le ha scritte. Volendo, chi è d’accordo ti consegna il foglio: ne leggi uno saltando il nome. Chi sarà?',
      note: {
        mistake: '«Non so niente da scrivere.» Cerca qualcosa di importante; che saper fischiare sia un argomento non l’ha mai sospettato.',
        words: '«Che cosa sai fare che io non so?» «Questa è privata? Tienila.» «Scrivila come me l’hai detta.»',
        watch: 'Ognuno sceglie che cosa dire, e gusti, giochi e cose che si sanno fare bastano sempre. ' + AVVISO + ' Chi scrive poco completa due frasi e disegna la terza.',
      },
    },
    '1:list-and-note': {
      title: 'Una lista e un messaggio',
      objective: 'Scrivere una lista utile e un breve messaggio con saluto, notizia e firma.',
      routine: 'Non ti ricordi più che cosa portare domani in cortile. Aiuto! I bambini dettano, tu scrivi in fila per traverso, tutto di seguito, e poi non trovi più niente. «Mettile una sotto l’altra!» Ecco inventata la lista. Il messaggio, invece, lo scrivono per qualcuno che in quel momento non c’è, l’insegnante dell’ora dopo per esempio, e si lascia sulla cattedra: chi saluto, che cosa deve sapere, chi sono. Se alla fine dell’ora arriva una risposta scritta, hai vinto l’intera settimana. Organizzati prima con la collega o il collega.',
      note: {
        mistake: '«Il quaderno è lì.» Lì dove? Lui sa dov’è, e scrive come se chi legge fosse in piedi accanto a lui a guardare il suo dito.',
        words: '«Chi legge, che cosa non sa?» «Una sotto l’altra.»',
        watch: 'In una lista non servono frasi, né il punto, e spesso neppure l’articolo: è l’unico testo in cui scrivere poco è scrivere bene, e certi bambini ci rinascono. Per altri il messaggio è il primo testo con un vero lettore. Lo si può scrivere a chiunque stia a scuola, e non per forza a un genitore. Chi non sa come si scrive una parola la prova da sé e poi la controlla sul muro. Tieni in aula una cassetta della posta fino a giugno.',
      },
    },
    '1:joining-words': {
      title: 'E, ma, perché: unisco due frasi',
      objective: 'L’alunno unisce due frasi con e, ma, perché, scegliendo secondo il significato.',
      routine: 'Tre binari disegnati a terra. Dici «Volevo mangiare la mela» e ti fermi. Chi salta sul primo binario continua con «e…», chi sul secondo con «ma…», chi sul terzo con «perché…». «Volevo mangiare la mela, ma c’era un verme.» La stessa partenza, tre arrivi diversissimi. Si cambia partenza, si cambiano viaggiatori. In un secondo momento si scrivono metà frasi su strisce e si uniscono con uno dei tre cartellini in mezzo: con quale sta in piedi? Con due su tre, talvolta, e allora si racconta che cosa cambia.',
      note: {
        mistake: '«E poi, e poi, e poi.» Nelle storie a voce funziona benissimo, tiene il turno, lascia il tempo di pensare, e non c’è motivo di scrivere diversamente.',
        words: '«Sì, ma…?» «E questo perché?» «Che cosa cambia, se cambi binario?» «Attacca queste due.»',
        watch: '«Perché» fa due mestieri, chiede e risponde, e per scritto è sempre la stessa parola; gli inglesi e gli spagnoli ne hanno due. L’accento va in su, é, ma non fermare nessuno per quello. «Ma però» uscirà dalla bocca di molti, e nelle storie parlate può restarci. Per i bambini in difficoltà lascia solo «e» e «perché». Chi cerca altro trovi «così» e «invece».',
      },
    },
    '1:story-writing': {
      title: 'La mappa della storia: prima penso, poi scrivo',
      objective: 'Preparare una storia scrivendo poche parole chiave: chi, dove, che cosa succede, come finisce.',
      routine: 'Tira tre dadi di carta. Sul primo sei personaggi, sul secondo sei luoghi, sul terzo sei guai. Un idraulico, in una mongolfiera, ha perso la voce: la classe ha già venti finali. Il tuo compito è fermarli prima che comincino a scrivere. Su una mappa con quattro spazi vanno soltanto parole, una o due per spazio, e poi la storia si racconta al compagno guardando la mappa. Se il compagno dice «non ho capito perché…», manca una parola, e la si aggiunge. Nessuno, oggi, scrive la storia intera.',
      note: {
        mistake: 'Scrive la storia intera nel riquadro del «chi», fino ai bordi e poi sui margini, perché l’idea ce l’ha adesso e domani chissà.',
        words: '«Una parola basta: quale?» «Raccontamela guardando la mappa.» «Come finisce? Dimmelo prima.»',
        watch: 'Il finale è lo spazio che resta vuoto più spesso: qualche volta fai cominciare da lì. Un bambino che sa già tutta la storia può raccontarla mentre tu segni quattro parole, la mappa è comunque sua. I personaggi dei cartoni sono ammessi, purché facciano qualcosa di nuovo. Ad altri piacerà avere due mappe e scegliere. Le mappe si conservano, serviranno in seconda.',
      },
    },
    '1:story-writing#la-mia-storia-in-tre-vignette': {
      title: 'La mia storia in tre vignette',
      objective: 'L’alunno racconta per iscritto una storia in tre momenti, con inizio, svolgimento e fine.',
      routine: 'Guardate insieme una striscia di fumetti senza parole, e fatela parlare. Nella prima vignetta tutto va bene. Nella seconda no. Nella terza, in qualche modo, sì. È un respiro, dentro, sospeso, fuori. Poi ciascuno piega un foglio in tre e disegna, con poche linee, la propria storia, e la racconta a due compagni prima di scriverci sotto qualcosa. Il giorno dopo si scrive: una frase per vignetta, o due. Chi ha finito cerca il titolo, che si scopre sempre alla fine, mai all’inizio. A mezzogiorno, lettura in poltrona dell’autrice o dell’autore, con applauso.',
      note: {
        mistake: 'Racconta tre volte la prima vignetta. C’è il sole, c’è il prato, c’è il sole sul prato: descrive, e aspetta che succeda qualcosa da solo.',
        words: '«E a un certo punto…?» «Che cosa è andato storto?»',
        watch: 'Conta l’idea, poi la frase, infine l’ortografia, e su quest’ultima si sceglie una cosa sola da guardare insieme. Qualche storia avrà draghi, qualche altra una bicicletta bucata, e sono ugualmente buone. Chi preferisce detta la terza frase. Non esiste la lunghezza giusta. Un testo può nascere in un’altra lingua e diventare italiano con l’aiuto di un compagno, e la versione doppia fa bella figura appesa.',
      },
    },
    '1:revise-and-edit-checklist': {
      title: 'Rileggo e correggo il mio testo',
      objective: 'Rileggere un testo con quattro domande in mente e correggere ciò che non va.',
      routine: 'Oggi fanno tutti gli ispettori. Consegna a ogni coppia una lente di cartone e un testo tuo, scritto apposta in fretta: manca una maiuscola, due parole stanno appiccicate, una è scappata. La prima volta cercano tutto e non trovano nulla; la seconda, una cosa alla volta, trovano ogni guaio. Da qui il metodo, che vale per chiunque scriva: quattro domande, quattro letture brevi. Solo a questo punto si prende il proprio testo di ieri. Un segno di matita verde dove c’è qualcosa da sistemare, e una stellina dove va già bene così.',
      note: {
        mistake: '«L’ho riletto: va bene.» Rileggeva nella sua testa il testo che voleva scrivere, e quello era perfetto.',
        words: '«Una domanda per volta.» «Leggi quello che c’è.» «Dove metti la stellina?»',
        watch: 'Lasciare passare una notte fra la scrittura e la rilettura cambia tutto. Chi trova dieci errori ne corregge tre, scelti da lui. Lo scambio con un compagno funziona se la prima frase è sempre un complimento preciso. La maiuscola e il punto si controllano anche da chi è agli inizi con l’italiano, e sono una bella soddisfazione. Non ricopiare per forza: un testo corretto, con i segni verdi, mostra un lavoro.',
      },
    },
    // ---------- Fine anno (settimana 34)
    '1:borrow-a-library-book': {
      title: 'Prendo un libro in prestito',
      objective: 'L’alunno sceglie un libro adatto, compila la scheda del prestito e sa come riportarlo.',
      routine: 'Si va in biblioteca, quella della scuola o quella del paese, o se ne costruisce una in aula con quaranta libri e un timbro. Regola d’ingresso: nessuno prende il primo che tocca. Copertina, retro, una pagina a caso letta sul posto. Se in quella pagina le parole difficili sono più delle dita di una mano, il libro va bene per qualcuno che te lo legga. Poi si compila il cartoncino e si esce con il proprio, sotto il braccio, con un’aria da grandi. Quando si riporta? La data si scrive ben visibile.',
      note: {
        mistake: '«Prendo quello più grosso.» Il libro, oggi, è soprattutto qualcosa da mostrare agli altri mentre si torna in classe.',
        words: '«Leggimi mezza pagina.» «Per te, o da farti leggere?» «Che cosa succede se si strappa?» «Ti piace davvero?»',
        watch: 'Chiedi in tempo come funziona la tessera e se ci sono libri in altre lingue: esistono più spesso di quanto si creda. Un libro facile amato batte un libro giusto subito. Molte famiglie non sanno che il prestito non costa niente, e un biglietto con gli orari d’estate vale oro. Se un libro torna rovinato, si aggiusta insieme, senza processo.',
      },
    },
    '1:reading-bingo': {
      title: 'Bingo della lettura: leggo ovunque',
      objective: 'Leggere testi diversi in luoghi e modi diversi e raccontare dove si è letto meglio.',
      routine: 'Si legge soltanto seduti composti al banco? Smentiamolo in mezz’ora. Sotto il tavolo, con la voce di un vecchio marinaio, al contrario partendo dall’ultima pagina, a un cactus. Ogni coppia prova tre modi e torna a riferire. Quale faceva capire meno, e quale di più? Poi spiega come funziona la cartella delle caselle, che li accompagnerà d’estate: una casella colorata quando è successo davvero, senza scadenza e senza premio. Ne aggiungono una propria, inventata dalla classe, e tu la scrivi per tutti.',
      note: {
        mistake: '«Devo riempirle tutte, altrimenti perdo.» Il bingo, per come lo conosce, si vince, e una casella bianca è una casella mancata.',
        words: '«Quale vuoi provare per prima?» «Le bianche vanno benissimo.»',
        watch: 'Le caselle si possono fare tutte senza spendere e senza partire: un cartello, un’etichetta, le istruzioni di un gioco. Se una richiede qualcosa che non c’è, la si cambia con un’altra, e diglielo prima delle vacanze. Un fratello maggiore, un vicino, un nonno al telefono possono ascoltare. Chi legge poco ascolti storie, che contano quanto le altre. A settembre nessuno controlli la cartella; chiedi soltanto qual è stato il posto più strano.',
      },
    },
    '1:my-reading-story': {
      title: 'Il mio cammino di lettura',
      objective: 'L’alunno ricorda come ha imparato a leggere e scrive qualche parola sulle sue tappe.',
      routine: 'Distribuisci i quaderni di settembre senza annunciarlo. Silenzio, poi risate: «Ma questa A l’ho fatta io?» In corridoio vi aspettano ancora i ritratti delle lingue, fatti in autunno; qualcuno vorrà aggiungere un pezzo, una lingua che adesso si legge anche. Si disegna una strada con quattro soste, e accanto a ogni sosta una parola o due, la prima parola letta, un libretto, un posto. Chi non ricorda chiede a chi gli sedeva vicino. Tu racconta la tua strada, compresa la buca che hai trovato a sette anni.',
      note: {
        mistake: '«Io sapevo già leggere da piccolo.» Oppure: «Io non ho ancora imparato.» In tutti e due i casi si misura con gli altri, e la sua strada non la vede.',
        words: '«Fammi vedere una cosa che a ottobre non sapevi.» «Qual è stata la più dura?» «Chi ti ha aiutato?»',
        watch: 'Le strade non hanno la stessa lunghezza, e si dice senza imbarazzo. Per chi ha iniziato tardi, o ha cambiato paese a gennaio, la prima sosta è il giorno in cui è arrivato. Prepara per ognuno un esempio concreto dal suo quaderno: due pagine affiancate, settembre e giugno. Non si chiede chi a casa legga o non legga. La strada passa a chi insegnerà in seconda, con una frase tua sul retro.',
      },
    },
    '1:talk-rules#ascolto-e-aggiungo-la-mia-idea': {
      title: 'Ascolto e aggiungo la mia idea',
      objective: 'Ascoltare chi ha parlato prima e rispondere dicendo se si è d’accordo, se si aggiunge o se si propone altro.',
      routine: 'C’è una decisione vera da prendere, che cosa regalare alla scuola prima delle vacanze: una panchina dipinta, un’aiuola, un libro fatto da noi? Chi parla tiene un mattoncino in mano e, parlando, lo posa. Chi viene dopo può metterci il suo sopra, «sono d’accordo e aggiungo», oppure accanto, «io invece…». Alla fine sul tappeto c’è una costruzione, e si vede da lontano se abbiamo discusso o soltanto parlato a turno. Ci sono più torri? Votate. Quale idea è cambiata, strada facendo?',
      note: {
        mistake: '«Io invece dico la panchina!» L’hanno già detta in tre. Aveva preparato la frase da cinque minuti, e da allora non ha sentito niente.',
        words: '«Sopra o accanto?» «Ridimmi che cosa ha proposto.» «Puoi cambiare idea, è permesso.» «Chi non ha ancora un mattone?»',
        watch: 'Ripetere quello che ha detto l’altro, prima di aggiungere il proprio, è la parte più difficile e quella che insegna di più. Chi parla sempre riceve due mattoncini, e li deve far durare. A bambini che cercano le parole offri le tre partenze scritte. Una scelta presa così va poi mantenuta: se decidono l’aiuola, che l’aiuola si faccia. Tornerà utile a settembre, con le regole nuove.',
      },
    },
    '1:spring-party-programme': {
      title: 'Il programma della festa di fine anno',
      objective: 'L’alunno mette in ordine i momenti di una festa e scrive un invito con giorno, ora e luogo.',
      routine: 'Immagina che arrivino cento persone e nessuno sappia che cosa succede prima. Panico! I momenti della festa stanno su cinque cartelli appesi a un filo con le mollette, e si spostano discutendo: la merenda può stare all’inizio? Sì, e poi chi ascolta più? Trovato l’ordine, si fa una prova generale di tre minuti in cui ogni momento dura pochi secondi. Il secondo giorno, gli inviti. Ne legge uno chi non era presente alla discussione, e se sa dire quando, dove e che cosa, l’invito è finito. Altrimenti manca una riga.',
      note: {
        mistake: '«Venite alla nostra festa, sarà bellissima!» Entusiasmo al posto giusto, e nessuno saprà mai se presentarsi lunedì o giovedì.',
        words: '«Che cosa serve sapere a chi arriva?» «Prima, in mezzo, alla fine.» «Leggilo a chi non sa niente.»',
        watch: 'L’invito dice che tutti sono benvenuti e non nomina mamme e papà: viene chi può. Assicurati che ogni bambino abbia un momento suo, anche invisibile, le luci, i cartelli, la porta. In cucina chiedi degli ingredienti, allergie e cibi che qualcuno non mangia si sanno prima. Per i piccoli scrittori stanchi c’è un invito con tre spazi da riempire. Il programma finisce nella cartella dei ricordi, accanto alla strada della lettura, e l’anno si chiude leggendo.',
      },
    },
  },
};

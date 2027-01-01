'use strict';
/** Note per l'insegnante, italiano, classe seconda: i verbi (settimane 19-21), aggettivi e descrizioni (21-22), le fiabe (23-24), le poesie (25; 1 gennaio 2027, UI3). Scritte in italiano, non tradotte. */
const AVVISO = 'Se nel parlare un bambino racconta di aver subito del male, ascoltalo con calma e credigli, senza domande insistenti e senza promettere il segreto; scrivi subito le sue parole esatte e lo stesso giorno avvisa per iscritto il dirigente: la scuola ha l’obbligo di segnalare. Non parlarne con la persona indicata e, se i fatti riguardano la famiglia, nemmeno con la famiglia.';
module.exports = {
  loc: 'it',
  points: {
    // ---------- I verbi (settimane 19-21)
    '2:verb-forms': {
      title: 'Trovo il verbo e scelgo la forma giusta',
      objective: 'Trovare il verbo in una frase, dirlo all’infinito e accordarlo con chi fa l’azione.',
      routine: 'Mimo senza parole: un bambino pesca un biglietto, «pattinare», «sbadigliare», «remare», e la classe indovina. Quello che hai indovinato, dove sta scritto sul vocabolario? Sotto «sbadigliare», il nome intero, con la coda in -are, -ere o -ire. Adesso torna il mimo, ma in compagnia: «Io sbadiglio» e indica sé, «noi sbadigliamo» e abbraccia tutti. La fine del verbo si muove insieme a chi lo fa. Il primo giorno si dà la caccia ai verbi nelle frasi; il secondo si sceglie la forma, e chi ha un dubbio si alza e la recita.',
      note: {
        mistake: 'Sottolinea «corsa» perché dentro c’è movimento. Per lui è verbo tutto quello che si agita.',
        words: '«Si può dire io…, tu…, noi…?» «Con quale nome lo cerchi sul vocabolario?»',
        watch: '«Essere», «dormire», «pensare» non si vedono, eppure sono verbi: mettine qualcuno fra i biglietti. In italiano chi fa l’azione spesso non si dice, perché la fine del verbo lo racconta già; per chi parla inglese o francese è una cosa nuova. Le prime volte accettate anche l’infinito detto a voce.',
      },
    },
    '2:verb-forms#il-presente-io-tu-lui-noi': {
      title: 'Il presente: io, tu, lui, noi, voi, loro',
      objective: 'L’alunno completa il presente di un verbo per tutte le persone e lo usa in una frase.',
      routine: 'Un dado grande: a ogni faccia una persona, da io a loro. Un bambino tira, un altro propone un verbo, tutti insieme dicono la forma con un gesto della mano. «Voi… fischiate!» Il ritmo aumenta, qualcuno si impiglia in «loro», si ride e si rifà. Dopo dieci lanci copri il dado e chiedi chi sa dire tutte e sei le forme in fila come una filastrocca. La tabella del primo giorno è quella filastrocca scritta; il giorno dopo le stesse forme entrano nelle frasi, e lì bisogna capire chi agisce prima di scrivere.',
      note: {
        mistake: '«Loro cantono»: unisce la coda di scrivono e quella di cantano, perché le sente tutt’e due ogni giorno.',
        words: '«Dilla in fretta e ascolta la coda.»',
        watch: 'In «loro cantano» la voce resta appoggiata all’inizio, càntano, e non si legge cantàno: dillo bene tu, molte volte. In alcune zone il voi si usa anche per parlare a una persona sola: è un’abitudine, non un errore. Chi sa già tutto inventa il presente di un verbo che non esiste, «sbirulare», e vede che la regola funziona lo stesso.',
      },
    },
    '2:verb-forms#essere-e-avere-al-presente': {
      title: 'Essere e avere al presente',
      objective: 'Scrivere il presente di essere e di avere e ricordare dove serve l’H e dove serve l’accento.',
      routine: 'Ci sono due verbi che non obbediscono a nessuno. Prova a coniugare essere come cantare: io esso, tu essi… la classe ride, e intanto capisce perché questi due si imparano per conto loro. Dividi i bambini in due cori, uno davanti all’altro. Un coro dice «io sono», l’altro risponde «io ho», e si va avanti così, a voce bassa e poi in crescendo. Chi sta fra i due cori alza un cartello: H oppure accento. L’accento si è alzato una volta soltanto, su è. Oggi una scheda sola, breve.',
      note: {
        mistake: 'Scrive «lui e alto» e «lei a fame». A voce sono perfette e sulla carta manca il segno che le distingue.',
        words: '«Essere o possedere?» «Quali quattro portano l’H?»',
        watch: '«Ho fame», «ho sette anni», «ho freddo»: in molte lingue qui si usa essere, perciò fai dire spesso queste frasi a chi le traduce. È maiuscola ha l’accento, non l’apostrofo; sulla tastiera è nascosta e la cercherete a maggio. La filastrocca dei due cori torna comoda come saluto del mattino.',
      },
    },
    '2:verb-forms#coniugo-i-verbi-in-are-ere': {
      title: 'Coniugo i verbi in -are, -ere, -ire',
      objective: 'L’alunno riconosce le tre famiglie di verbi e mantiene il suono giusto con i verbi in -care e -gare.',
      routine: 'Tre case su tre fogli: la famiglia ARE, numerosissima, la famiglia ERE e la famiglia IRE. I biglietti con i verbi vanno infilati nella cassetta della posta giusta. Poi si guarda che cosa cambia da una casa all’altra: «lui salta», ma «lui vede» e «lui sente». Io, tu e noi finiscono allo stesso modo in tutte e tre le case, che fortuna! Il secondo giorno tocca ai dispettosi: «tu toci il ghiaccio». Come si rimette il suono duro? L’H la conoscono da ottobre, e qualcuno la chiama prima di te.',
      note: {
        mistake: '«Noi giociamo». È andato dritto seguendo la regola e non ha riletto quello che aveva scritto.',
        words: '«Leggilo ad alta voce: è ancora lo stesso verbo?» «In quale casa abita?»',
        watch: 'I verbi come finire e pulire hanno quel pezzetto in più, finisco, pulisco: se arrivano, si dicono giusti e si prosegue. «Andare» e «fare» fanno di testa loro; il livello più difficile ne presenta uno. Le tre case restano appese, e per qualche settimana ogni verbo incontrato in lettura ci va ad abitare.',
      },
    },
    '2:verb-tenses': {
      title: 'Ieri: ho mangiato, sono andato',
      objective: 'Raccontare un fatto di ieri con il passato prossimo e accordare la fine quando c’è il verbo essere.',
      routine: 'Ieri, alle otto di sera, che cosa hai fatto? Comincia tu, e di’ la verità: «Ho lavato i piatti. Ho letto due pagine. Poi gli occhi si sono chiusi da soli.» Sul muro ci sono due cartelli, HO e SONO, e ogni cosa che si racconta fa un passo verso uno dei due. Chi va e chi viene, chi cade, sale e arriva sta dalla parte di SONO. E lì succede qualcosa: «Sara è tornata», «Ivan è tornato». Con HO nessuno si trasforma. Il giorno dopo si scrive l’ultima lettera, guardando bene di chi si parla.',
      note: {
        mistake: '«Ho andato al parco» o «ho leggiuto». Costruisce il passato con i mattoni che ha, e i mattoni sono giusti.',
        words: '«Di chi stiamo parlando? Allora la fine come diventa?»',
        watch: 'Non chiedere dove sono stati, ma che cosa hanno fatto: dormire, mangiare, giocare li abbiamo fatti tutti. ' + AVVISO + ' Aperto, chiuso, scritto, rotto si imparano a orecchio, due al giorno. Nei racconti del Sud si sente «uscii ieri»: è un altro passato, non uno sbaglio.',
      },
    },
    '2:change-the-tense': {
      title: 'Ieri, oggi, domani: cambio il tempo',
      objective: 'Scegliere il verbo che va d’accordo con ieri, oggi e domani e spostare un breve racconto da un tempo all’altro.',
      routine: 'Tre strisce di nastro per terra davanti alla lavagna: ieri, oggi, domani. Un bambino sta su «oggi» e dice «Apro l’ombrello». Salta indietro: «Ho aperto l’ombrello». Salta avanti: «Aprirò l’ombrello». E se resta su ieri e dice «aprirò»? Qualcuno fischia come un arbitro. Si gioca con i verbi che propone la classe, due saltatori per volta. L’indomani i salti si fanno con la penna: un racconto piccolo cambia giorno, e tutti i verbi devono fare il trasloco insieme, nessuno escluso.',
      note: {
        mistake: '«Domani siamo andati al circo»: la parola del tempo e il verbo non si sono guardati.',
        words: '«Su quale striscia stai?» «Hanno traslocato tutti? Ricontrolla i verbi.» «Quando, di preciso?»',
        watch: 'A voce diciamo spesso «domani vado»: è italiano buono, e nelle schede lo vedi distinto solo per esercizio. Il futuro ha una coda allegra con l’accento, andrò, andrà: qui si sente bene. Chi fatica a spostare tutto il racconto sposta una frase, le altre le dice. Il nastro si toglie a fine lezione.',
      },
    },
    // ---------- Aggettivi e descrizioni (settimane 21-22)
    '2:describe-precisely-with-adjectives': {
      title: 'Un gatto grigio e morbido: l’aggettivo dice com’è',
      objective: 'Capire che l’aggettivo dice com’è una cosa e sceglierne uno che la faccia riconoscere.',
      routine: 'Manca qualcosa dall’attaccapanni e qualcuno ti detta l’annuncio: «Ho perso una sciarpa.» Basta per ritrovarla? Ce ne sono sei! La classe aggiunge parole finché ne resta in piedi una sola: lunga, grigia, un po’ sfilacciata. Queste parole hanno un nome, aggettivo, e un mestiere: dicono com’è. Prova a toglierle e l’annuncio non serve più a niente. Poi si gioca in coppia con gli astucci: descrivo una mia matita senza toccarla, e tu la trovi. Due aggettivi bastano? A volte sì, a volte ne serve un terzo.',
      note: {
        mistake: '«È bella, è bellissima, è super bella.» Dice quanto gli piace, non com’è.',
        words: '«Io non la vedo: fammela vedere con le parole.»',
        watch: 'Chiama «aggettivo» la parola da subito, senza definizioni da imparare. Se un bambino distingue male i colori lavori con grande, piccolo, liscio e ruvido, e la scheda con i colori la faccia in coppia. Nessuno descrive il corpo di un compagno: si descrivono oggetti, animali, personaggi.',
      },
    },
    '2:word-classes': {
      title: 'Nome, verbo o aggettivo?',
      objective: 'L’alunno decide se una parola è un nome, un verbo o un aggettivo usando una prova.',
      routine: 'Tre cappelli appesi alla lavagna, uno per categoria. E tre prove, che valgono più di tre definizioni: se davanti ci sta un articolo, è un nome; se ci sta «io» o «noi», è un verbo; se risponde a «com’è?», è un aggettivo. Estrai «gioco». Ahi: «il gioco» funziona e «io gioco» pure! Discutete, perché è bello che una parola abbia due cappelli. Serve una frase intera per saperlo. Il primo giorno si sistemano le parole nelle scatole; il giorno dopo ognuno ne porta tre pescate dal libro che sta leggendo.',
      note: {
        mistake: '«Silenzio» è un aggettivo, dice, perché pensa a una classe silenziosa: ha guardato il significato e non ha fatto la prova.',
        words: '«Fai la prova: com’è il cane? Silenzio? No: silenzioso.» «Che cosa le metti davanti?»',
        watch: 'Il titolo «analisi grammaticale» sulla scheda fa paura agli adulti più che ai bambini: qui vuol dire soltanto mettere in ordine. Tre scatole, non di più; articoli e parole piccole per ora restano fuori. Chi non conosce una parola guarda la figura oppure la chiede, e non perde punti.',
      },
    },
    '2:word-classes#l-aggettivo-va-d-accordo-con': {
      title: 'L’aggettivo va d’accordo con il nome',
      objective: 'Scrivere l’aggettivo nella forma che va d’accordo con il nome, al singolare e al plurale.',
      routine: 'Allo specchio! Un bambino fa il nome, l’altro l’aggettivo, e si guardano in faccia. Il nome dice «guanti», l’aggettivo deve subito rispondere con la fine giusta: «caldi». «Coperta!» «Calda.» «Coperte!» «Calde.» E se il nome dice «notte»? «Calda»: le due vocali non si somigliano, però vanno d’accordo lo stesso. Fermati qui, è il punto che conta. L’accordo non è una rima. Qualche aggettivo ha due sole forme, come gentile, e per lui il lavoro è più corto.',
      note: {
        mistake: '«Le volpe furbe» o «la mano sporco». Cerca di far finire tutte le parole allo stesso modo.',
        words: '«Di’ prima l’articolo: la mano. Allora com’è?» «Ce n’è una o ce ne sono tante?»',
        watch: 'L’articolo è la spia migliore, molto più della vocale finale: fallo sempre dire. I nomi in -e, come neve e ponte, sono quelli da allenare. Chi è già svelto costruisce una frase con lo stesso aggettivo in due forme. Per chi inizia l’italiano basta scegliere fra due possibilità scritte.',
      },
    },
    '2:compare-with-adjectives': {
      title: 'Più alto, meno alto, alto come',
      objective: 'Confrontare due cose con più, meno e come, e tre cose con il più e il meno.',
      routine: 'Un libro grosso, un quaderno, una foglia secca. Chi è più pesante? Un bambino li soppesa a occhi chiusi, uno per mano, e racconta quello che sente: «Il libro è più pesante del quaderno.» Gira la frase al contrario, adesso, e deve restare vera: «Il quaderno è meno pesante del libro.» È un piccolo gioco di prestigio, e si può fare con qualunque coppia. Un metro di spago confronta il banco e la cattedra. Nel secondo incontro entra il terzo concorrente, e si può finalmente dire chi è il più… di tutti.',
      note: {
        mistake: '«È più meglio.» Meglio contiene già il più, e lui ne mette un altro per essere sicuro.',
        words: '«Rispetto a chi?» «Gira la frase: è ancora vera?»',
        watch: 'Si confrontano cose, animali, torri di cubi: mai i bambini fra loro, né altezze né pesi né chi è più bravo. «Di» diventa del, della, dello, e per qualcuno è questa la fatica vera. «Buonissimo» e «migliore» possono arrivare per caso e si salutano. La domanda sulle torte non ha una risposta giusta, ed è lì apposta.',
      },
    },
    '2:describe-a-picture': {
      title: 'Guardo una figura e la descrivo',
      objective: 'L’alunno guarda una figura con un ordine e scrive frasi che dicono che cosa c’è, dov’è e com’è.',
      routine: 'Dietro un cartone è nascosto un quadro, e nel cartone hai ritagliato quattro finestrelle. Se ne apre una per volta. Che cosa vedo in alto? E a destra, in basso? Nessuno può saltare al centro prima del tempo. Quando il quadro è tutto scoperto, la descrizione è già quasi fatta, perché l’occhio ha camminato in ordine. Scrivete insieme tre frasi: una che dice dove, una che dice com’è, una su quello che succede. Il primo giorno gli inizi di frase sono già pronti; il secondo ciascuno comincia come vuole.',
      note: {
        mistake: '«C’è un gatto. C’è un fiore. C’è un sole.» Fa l’inventario, perché ha guardato le cose e non come stanno insieme.',
        words: '«Dov’è rispetto al tavolo?» «Cominciane una senza c’è.» «Che cosa c’è dietro a tutto?»',
        watch: 'Le parole nel riquadro sono un aiuto, non un obbligo: due usate bene valgono più di sei infilate per forza. Chi scrive poco detta la terza frase. Alcune figure mettono insieme cose strane: benissimo, si può raccontare anche la stranezza. Rileggete ad alta voce, e chi ascolta controlli con gli occhi.',
      },
    },
    '2:describe-a-character': {
      title: 'Descrivo un oggetto con i cinque sensi',
      objective: 'Descrivere un oggetto con quello che si vede, si tocca, si annusa, si assaggia e si sente.',
      routine: 'Nella calza c’è qualcosa. Chi infila la mano non dice il nome, soltanto quello che sentono le dita: «È freddo, ha dei dentini.» Una chiave! Un altro annusa a occhi chiusi, un terzo ascolta che rumore fa se lo agiti. Quante cose sapevamo, senza guardare! I cinque sensi diventano cinque righe sulla lavagna, e la descrizione si costruisce salendo di riga in riga. L’indomani si scrive, e chi se la sente trasforma la sua descrizione in un indovinello, tenendo per sé la parola più importante.',
      note: {
        mistake: 'Racconta a che cosa serve, «si usa per aprire», e lascia fuori com’è fatto. Per lui l’oggetto è il suo lavoro.',
        words: '«Che cosa direbbero le dita?» «Se fosse buio, come lo riconosceresti?»',
        watch: 'Assaggiare a scuola no, per le allergie: il sapore si ricorda. Anche gli odori forti possono dare fastidio, bastano una buccia, una saponetta, una matita appena temperata. Non tutti hanno gli stessi cinque sensi a disposizione: di’ che se ne usano alcuni, quelli che si hanno. Su «che rumore fa?» ci si può inventare un suono.',
      },
    },
    '2:describe-a-character#descrivo-una-persona-aspetto-e-carattere': {
      title: 'Descrivo una persona: aspetto e carattere',
      objective: 'Scrivere il ritratto di un personaggio dicendo com’è fuori, com’è dentro e da che cosa si capisce.',
      routine: 'Il mago Ermenegildo perde sempre la bacchetta, saluta le piante e porta due calze diverse. Com’è fuori? E com’è dentro? Dentro non si vede: qualcuno però dice «distratto», qualcun altro «gentile», e ognuno deve aggiungere la prova. «È gentile perché saluta anche le piante.» Ecco la regola del ritratto: ogni parola sul carattere ha bisogno di un fatto. Il primo giorno si raccolgono parole intorno al personaggio della figura; il secondo si scrivono tre frasi, e la più bella è di solito quella con il perché.',
      note: {
        mistake: 'Scrive «ha gli occhi, la bocca e il naso». Dice quello che hanno tutti, e il personaggio sparisce.',
        words: '«Che cosa fa, per farti dire che è coraggioso?»',
        watch: 'Si descrivono figure e personaggi inventati, non i compagni e non chi vive in casa: così nessuno viene guardato. Di una persona non si scrivono il peso o i difetti. I colori della pelle e dei capelli si dicono con semplicità, come tutti gli altri colori. ' + AVVISO,
      },
    },
    // ---------- Le fiabe (settimane 23-24)
    '2:fairy-tale-features': {
      title: 'Come riconosco una fiaba?',
      objective: 'L’alunno riconosce una fiaba dall’inizio, dall’eroe, dall’aiuto magico, dalle prove e dalla fine.',
      routine: '«C’era una volta…» Di’ soltanto questo, e taci. Che cosa si aspettano? Un re, risponde qualcuno, come i piccoli lettori di Pinocchio; un bosco, una strega, una cosa magica. Sanno già tutto, senza che nessuno l’abbia spiegato. Raccogli queste attese in un grande castello disegnato: una finestra per l’eroe, una per chi lo aiuta, una per chi lo ostacola, tre gradini per le prove. Poi racconta una fiaba breve e chiedi di accendere le finestre con un pastello giallo. Il secondo giorno il castello lo riempie da sé chi legge.',
      note: {
        mistake: 'Dice che è una fiaba perché ci sono gli animali, e mette nel castello anche il documentario sui lupi.',
        words: '«Potrebbe succedere domani in piazza?» «Chi gli dà una mano, e con che cosa?»',
        watch: 'Nei verbi compare il passato remoto, partì, disse, rise: si capisce ascoltando, e non si coniuga. Le fiabe non sono tutte uguali, qualcuna non ha l’oggetto magico: due finestre spente vanno bene. Chi si spaventa facilmente può sapere prima come va a finire. Invita a ricordare fiabe ascoltate in altre lingue.',
      },
    },
    '2:two-versions-of-a-tale': {
      title: 'Cappuccetto Rosso: Perrault e Grimm',
      objective: 'Confrontare due versioni della stessa fiaba e dire che cosa resta uguale e che cosa cambia.',
      routine: 'Chiedi a cinque bambini di raccontare come finisce la storia di Cappuccetto Rosso. Il cacciatore! No, il taglialegna. No, scappa dall’armadio. Chi ha ragione? Nessuno e tutti: le fiabe hanno viaggiato di bocca in bocca prima di finire nei libri, e ogni bocca ha cambiato qualcosa. Sulla cattedra due cerchi di spago intrecciati, e nel mezzo i cartellini di quello che c’è sempre. Oggi si legge e si confronta. Domani ognuno difende la versione che preferisce, con un motivo che stia nel testo.',
      note: {
        mistake: 'Cerca quale delle due è sbagliata, perché la storia vera, per lui, è quella che gli hanno letto per prima.',
        words: '«Che cosa non può mancare, altrimenti è un’altra fiaba?» «Dove sta scritto?»',
        watch: 'Una versione finisce male, e a qualcuno non piace: si dice prima, con calma, e si ricorda che è una storia di trecento anni fa scritta come avvertimento. Le versioni di altri paesi sono benvenute. Chi confonde i due racconti li colori di due colori diversi prima di cominciare.',
      },
    },
    '2:retell-with-starters': {
      title: 'Racconto con le immagini in sequenza',
      objective: 'L’alunno racconta una sequenza di immagini in ordine usando parole come all’inizio, poi, dopo, alla fine.',
      routine: 'Le vignette sono cadute per terra e si sono mescolate. Un guaio! Quattro bambini ne raccolgono una a testa e si mettono in fila senza parlare, solo guardandosi i fogli. Poi la fila racconta: ognuno dice la sua parte, e per attaccarla a quella prima ha bisogno di una parolina. Il filo delle storie aiuta a provare altri ordini: se scambio la seconda e la terza, che cosa succede? Il giorno dopo si scrive sotto ogni vignetta, e le paroline di passaggio sono già in attesa sulla prima riga.',
      note: {
        mistake: '«Qui c’è un signore. Qui c’è un signore con il secchio.» Descrive ogni vignetta da sola, come fosse la prima.',
        words: '«Che cosa è successo fra questa e quella?» «Raccontala a chi non vede le figure.» «E intanto?»',
        watch: 'Un altro ordine può andare bene, se la storia regge: fattelo raccontare prima di correggere. Una frase per vignetta è un traguardo giusto. Chi lega tutto con «e poi» ha quattro parole nuove da provare, una al giorno. Il livello più difficile non dà gli inizi: offrilo a chi racconta già con sicurezza.',
      },
    },
    '2:play-a-character': {
      title: 'Recito un personaggio: voce e gesti',
      objective: 'Dire una battuta con la voce e i gesti del personaggio, in modo che chi guarda lo riconosca.',
      routine: '«La minestra è pronta.» Una frase qualunque. Adesso la dice un orco, adesso una farfalla, adesso un fantasma che non vuole farsi sentire. Camminate per l’aula come loro, e quando batti le mani ci si congela. Chi indovina chi sei, senza che tu lo dica? Le schiene parlano, i piedi pure. Con una sciarpa come unico costume, a turno, si recita per i compagni. Il secondo giorno in coppia, con un dialogo breve: prima si leggono le battute, poi si decide dove guardano gli occhi.',
      note: {
        mistake: 'Grida dall’inizio alla fine, perché recitare per lui significa farsi sentire fino in corridoio.',
        words: '«Come cammina?»',
        watch: 'Il timido può cominciare con un burattino o da dietro un libro: la voce esce più facilmente quando nessuno guarda la faccia. Evita personaggi che prendono in giro un modo di parlare o di muoversi vero. Applauso corto per tutti, sempre uguale. Chi non vuole recitare batte le mani che congelano, ed è un incarico serio.',
      },
    },
    '2:write-short-fairy-tale': {
      title: 'Scrivo la mia fiaba',
      objective: 'Scrivere una fiaba breve con un inizio, un problema, un aiuto magico e una fine.',
      routine: 'Tre giorni per una fiaba. Nel primo non si scrive quasi niente: si pescano le carte, un eroe, un guaio, un aiutante, un oggetto, e si racconta al compagno quello che potrebbe succedere. Chi ascolta fa una sola domanda, «e come mai?». Nel secondo giorno la penna corre, due frasi per ogni parte, senza fermarsi per l’ortografia. Nel terzo si rilegge ad alta voce, si sistema quello che stona e si disegna l’oggetto magico. E dopo? Le fiabe della classe si leggono una al giorno, prima di uscire.',
      note: {
        mistake: 'Scrive un inizio lungo una pagina e poi «e tutti vissero felici». La forza era finita prima del guaio.',
        words: '«Il guaio, adesso: che cosa è successo?» «Come l’ha aiutato l’oggetto, proprio quello?»',
        watch: 'L’oggetto scelto deve servire davvero, è il punto dove le storie si rompono. Chi fatica a scrivere completa gli inizi già pronti e racconta il resto a voce; tu o un compagno lo scrivete. Di tutti gli errori scegline uno soltanto da riparare. Le fiabe paurose vanno bene, quelle con i nomi dei compagni no.',
      },
    },
    // ---------- Le poesie (settimana 25)
    '2:poem-parts': {
      title: 'Versi, strofe e rime: com’è fatta una poesia?',
      objective: 'Riconoscere versi, strofe e rime e scoprire in che ordine tornano le rime.',
      routine: 'Mostra due pagine da lontano, così lontano che nessuno può leggere. Quale è una poesia? Tutti indicano la stessa. Come avete fatto? Ha le righe corte, ha dei vuoti, ha una forma! Da vicino ogni riga prende il nome di verso e ogni gruppetto quello di strofa. Le rime, invece, non si vedono: si sentono. Leggi e chi sente un suono tornare alza il pastello del colore giusto. Il secondo giorno si guarda l’ordine dei colori, ed ecco una collana: rosso blu, rosso blu. In un’altra poesia forse la collana è diversa.',
      note: {
        mistake: 'Dice che «mare» e «mela» fanno rima, perché cominciano uguale. Ascolta la testa della parola e non la coda.',
        words: '«Dimmi soltanto la fine.» «Quanti respiri bianchi ci sono fra una strofa e l’altra?»',
        watch: 'Anche le poesie senza rima sono poesie: leggine una, altrimenti la rima diventa un obbligo. Le lettere A e B sono comode solo dopo i colori. Scrivere due versi in rima è difficile; chi ci prova e perde il senso ha comunque giocato con i suoni. Le rime fra lingue diverse fanno ridere, e valgono.',
      },
    },
    '2:rhyme-repeat-and-beat': {
      title: 'La pioggia suona: ritmo, rime e ripetizioni',
      objective: 'L’alunno sente in una poesia le parole che tornano e i suoni che imitano la pioggia.',
      routine: 'Le dita sul banco, pianissimo: una sola, poi due, poi tutte e dieci. Piove! Fate crescere il temporale e fatelo passare, senza una parola. Adesso leggi i versi di Novaro sopra quella pioggia di dita, e la classe deve farti arrivare fino in fondo senza coprirti. Dove la voce torna sulla stessa parola, le dita si fermano. Perché l’avrà detta tante volte? C’è chi lo spiega meglio di molti adulti. Le parole antiche, i bruscoli e le gemmule, prima si gustano e poi si capiscono.',
      note: {
        mistake: 'Legge la poesia come la lista della spesa, oppure cantilenando allo stesso modo ogni riga.',
        words: '«Falla sentire, non dirmela.»',
        watch: 'La poesia ha più di cent’anni e alcune parole non le usa più nessuno: non farne un compito di vocabolario, tre bastano. Chi è infastidito dal rumore delle dita tiene il tempo con la mano sul ginocchio. Sul foglio si cerca ciò che si ripete, e non c’è niente da imparare a memoria oggi.',
      },
    },
    '1:recite-poem#imparo-la-poesia-di-marzo-a': {
      title: 'Imparo la poesia di marzo a memoria',
      objective: 'Imparare alcuni versi a memoria usando le figure, la rima e il ritmo.',
      routine: 'La poesia è scritta alla lavagna e tu hai la spugna in mano. La leggete insieme, e cancelli una parola. La rileggete, e al suo posto restano un vuoto e la voce. Un’altra parola, poi due, poi un verso intero: alla fine la classe recita davanti a una lavagna nera, e non crede alle proprie orecchie. Con la scheda ognuno trova il proprio aiuto: la rima, la mappa di figure, i gesti. La recita? Chi vuole, quando vuole, entro venerdì, anche in due.',
      note: {
        mistake: 'Ripete venti volte il primo verso e del resto non sa niente. Ricomincia sempre da capo quando si blocca.',
        words: '«Parti dalla metà.» «Chiudi gli occhi: che cosa viene dopo il tetto?»',
        watch: 'Otto versi sono tanti; quattro detti bene bastano a chi ha poca memoria per le parole. Nessun voto e nessuna recita obbligatoria davanti a tutti: si può dire la poesia a te, o a un compagno, in un angolo. Una poesia in un’altra lingua, imparata a casa, ha qui il suo posto d’onore.',
      },
    },
    '2:tongue-twisters': {
      title: 'Scioglilingua: prova a dirlo in fretta',
      objective: 'Dire uno scioglilingua a gruppi di parole, sentire quale suono ritorna e inventarne uno.',
      routine: '«Apelle figlio di Apollo…» Arrivi in fondo inciampando apposta, e mezza classe vuole dimostrare che sa fare meglio. Lento, però! Il segreto è nella lentezza: chi divide la frase in bocconi la dice, chi corre la mastica. Dite insieme il primo boccone, poi il secondo, poi li attaccate. Quale suono vi mette nei guai? È quello che torna di continuo. Negli ultimi minuti ogni tavolo fabbrica il suo, con quattro parole che cominciano allo stesso modo, e lo offre al tavolo accanto.',
      note: {
        mistake: 'Corre subito e inghiotte metà delle sillabe. Più va in fretta, pensa, e più è bravo.',
        words: '«Al rallentatore: così nessuno sbaglia.» «Dove prendi fiato?»',
        watch: 'Qui sbagliare fa parte del gioco, e si ride dello scioglilingua, mai di chi lo dice. Per chi ha un difetto di pronuncia scegli un suono che gli riesce bene, senza farlo notare. Quelli in dialetto o in altre lingue sono spesso i più belli: fatteli insegnare, e sarai tu a impigliarti.',
      },
    },
  },
};

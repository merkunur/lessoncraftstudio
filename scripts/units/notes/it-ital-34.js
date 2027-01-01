'use strict';
/** Note per l'insegnante, italiano, classe terza: fiaba, favola, leggenda e mito (settimane 17-19), parole e dizionario (19-21), poesia, teatro, fumetto (21-23; 1 gennaio 2027, UI4). Scritte in italiano, non tradotte. */
module.exports = {
  loc: 'it',
  points: {
    // ---------- Fiaba, favola, leggenda, mito (settimane 17-19)
    '3:kinds-of-traditional-tales': {
      title: 'Fiaba, favola, leggenda o mito?',
      objective: 'L’alunno riconosce fiaba, favola, leggenda e mito e dice da quale segno li ha riconosciuti.',
      routine: 'Ci sono quattro scatole vuote e una pila di storie raccontate in dieci secondi ciascuna. «Zeus, arrabbiato, scagliò un fulmine.» «Un pescatore povero aiutò una vecchina, che gli regalò tre noci magiche.» In quale scatola? La classe non sa ancora i nomi, ma sente che non stanno bene insieme. Dopo la quarta storia i nomi arrivano, e ogni scatola riceve la sua etichetta con una domanda: ci vuole insegnare qualcosa? ci incanta? spiega un posto? spiega il mondo con gli dei? Poi si legge, e chi sceglie una scatola mostra anche il segno.',
      note: {
        mistake: 'Vede un animale che parla e dice «favola», vede una magia e dice «fiaba», senza chiedersi che cosa vuole fare la storia.',
        words: '«Che cosa resterebbe, se togliessi la magia?» «Dove e quando succede?» «Che cosa vuole da te, questa storia?»',
        watch: 'I confini non sono muri: un lupo parla anche nelle fiabe, e una leggenda può avere un incantesimo. Se un bambino difende una scelta diversa con un buon segno, ascoltalo. I miti parlano di dei in cui un tempo si credeva davvero; con la stessa serietà si trattano le storie di chiunque.',
      },
    },
    '3:central-message#la-morale-della-favola-esopo': {
      title: 'La morale della favola: Esopo',
      objective: 'Trovare la morale di una favola e provarla con una frase del testo.',
      routine: 'Una rana si gonfia per diventare grande come un bue. Si gonfia, si gonfia… e qui batti le mani. Scoppiata! Il silenzio che segue è il posto della morale. Che cosa direbbe il bue, tornando a casa? E una rana più saggia? Le proposte vanno su strisce di carta, e per ciascuna si torna alla fine della favola: la conferma, oppure no? Il secondo giorno si fa il percorso contrario. Hai una morale e nessuna storia, e in quattro si cercano i due animali giusti per raccontarla.',
      note: {
        mistake: 'Dà una morale vera in generale, «bisogna essere buoni», che però con questa favola non c’entra quasi niente.',
        words: '«A chi la diresti, oggi?»',
        watch: 'Esopo raccontava più di duemila anni fa, e qualche sua morale è dura: «Sei d’accordo?» è una domanda da fare sempre. Ogni animale qui è una maschera, non un insegnamento sulle volpi. Le parole difficili si spiegano prima di leggere, così la fine arriva senza inciampi. La morale non si usa mai per rimproverare qualcuno.',
      },
    },
    '3:tales-from-around-the-world': {
      title: 'Due leggende: la merla e Colapesce',
      objective: 'L’alunno legge due leggende e dice per ciascuna il luogo, il protagonista e che cosa spiega.',
      routine: 'Perché il mare è salato? Oggi lo sappiamo, ma per secoli qualcuno ha risposto con una storia: un mulino magico, in fondo, che macina sale e non si ferma più. Una leggenda nasce così, da una cosa vera che si vede e da un perché. Cerca con la classe altre cose vere da spiegare, una pietra strana, un campanile storto. Poi si leggono le due leggende, e di ognuna si prende la carta d’identità. Se siete alla fine di gennaio guardate il calendario: i giorni della prima stanno passando proprio adesso.',
      note: {
        mistake: 'Si chiede soltanto se è vera, e quando scopre che non lo è la butta via. Oppure crede a ogni parola.',
        words: '«Che cosa c’è di vero, qui dentro?» «Quale perché voleva spiegare?»',
        watch: 'La stessa leggenda cambia da un paese all’altro, e più versioni sono una ricchezza: in alcune i giorni del gelo sono gli ultimi di gennaio, in altre no. Chi ne conosce una di un altro posto del mondo la racconta, se ne ha voglia. Nessuno è tenuto a portare «la leggenda del suo paese».',
      },
    },
    '3:greek-myth-icarus': {
      title: 'Un mito greco: Dedalo e Icaro',
      objective: 'Leggere un mito, mettere in ordine i fatti e spiegare con il testo le parole di un personaggio.',
      routine: 'Una piuma in mano, e la lasci cadere. Quanto ci mette? Da sempre qualcuno guarda gli uccelli e pensa: perché loro sì? I Greci ci hanno scritto sopra una storia. La leggi tu, tutta, senza fermarti, e alla fine lasci un minuto di silenzio. Poi si ricostruisce: che cosa è successo per primo? E subito dopo? Quattro disegni veloci alla lavagna, e si litiga sull’ordine. Il giorno seguente si rilegge soltanto quello che dice il padre, parola per parola. A che cosa servono i suoi due avvertimenti?',
      note: {
        mistake: 'Mette in ordine i fatti come li ricorda, e il più spettacolare va al primo posto, anche se viene alla fine.',
        words: '«Per arrivare a questo, che cosa doveva essere già successo?»',
        watch: 'La storia finisce male, e qualcuno può restarne toccato: si dice, e si passa a disegnare le ali. Non trasformarla in una lezione su chi disobbedisce. Il mare che si chiama Icario esiste, è tra le isole greche, e trovarlo sulla carta fa impressione. Ali e piume si disegnano, non si provano.',
      },
    },
    '3:write-a-fairy-tale': {
      title: 'Riscrivo una fiaba: tutto al contrario',
      objective: 'L’alunno riscrive una fiaba conosciuta rovesciando un elemento, con almeno una battuta fra virgolette.',
      routine: '«C’era una volta un drago che aveva paura dei fiammiferi.» Ti fermi e aspetti le facce. Basta girare una cosa sola, e tutto il resto deve muoversi: se il drago ha paura, che ci fa il cavaliere? Le coppie scelgono una fiaba che conoscono bene e ne scrivono l’ossatura in quattro righe. Il secondo giorno si gira un pezzo, uno, e si segue la valanga. Il terzo si scrive l’incontro tra i due, con le loro voci. Chi vuole lo legge facendo finta che sia la storia di sempre, finché qualcuno protesta.',
      note: {
        mistake: 'Gira tutto insieme, personaggi, luogo e fine. Non resta più nessuna fiaba da riconoscere.',
        words: '«Che cosa hai girato? E allora, che cosa deve cambiare per forza?» «Falli parlare.»',
        watch: 'Serve una fiaba che tutti abbiano sentita: se qualcuno non conosce la tua, raccontala prima. Due punti e virgolette li hanno studiati da poco, e qui si vede se servono davvero. Chi scrive a fatica fa l’incontro come un fumetto. Chi è cresciuto con altre fiabe ne ha di bellissime da girare.',
      },
    },
    '3:comics-and-picture-books': {
      title: 'Dalla favola al fumetto',
      objective: 'Trasformare una favola in vignette, scegliendo che cosa va nella nuvoletta e che cosa nella didascalia.',
      routine: 'Prendi una frase da una favola: «La cicala bussò e disse: “Ho fame”». Quanto di questo finisce in un fumetto? «Bussò» lo fa il disegno, magari con un TOC. «Disse» sparisce. Restano due parole dentro una nuvola, e le virgolette vanno in vacanza. Fai la stessa cosa con altre due frasi, e a ogni frase chiedi: si vede, si sente o lo racconta qualcuno? Con questi tre cassetti in testa le coppie dividono una favola in quattro momenti, e litigano sul momento da tagliare. È il lavoro più utile della settimana.',
      note: {
        mistake: 'Copia la favola nelle nuvolette, «la cicala disse che», e i personaggi parlano di sé come se fossero altri.',
        words: '«Questo lo dice lei, o lo dice chi racconta?» «Se si vede, serve scriverlo?»',
        watch: 'Omini di stecchi vanno benissimo: si valuta il racconto, non il disegno. La nuvoletta si scrive prima e si disegna dopo, attorno alle parole, altrimenti non ci stanno mai. Molti conoscono fumetti che si leggono da destra, e sono una bella curiosità. Per chi si perde, due vignette invece di quattro.',
      },
    },
    // ---------- Parole, dizionario, modi di dire (settimane 19-21)
    '3:word-fields': {
      title: 'Il campo di parole: andare e guardare',
      objective: 'L’alunno raccoglie parole vicine per significato e spiega la differenza fra l’una e l’altra.',
      routine: 'Chiama un bambino alla porta e fallo tornare al posto in tre modi: come chi ha perso un anello, come chi è in ritardo, come chi ha le scarpe strette. È sempre andare? Sì, ma guarda quante parole. Le mettete in un campo, come piante della stessa specie, e per ognuna si dice che cosa la distingue: il passo, la fretta, l’umore. Con il verbo guardare si fa lo stesso gioco con gli occhi. Le parole sconosciute non si spiegano: qualcuno le mima, oppure le cerca, e il giorno dopo le presenta.',
      note: {
        mistake: '«La nonna sgattaiola verso il tram.» Le considera tutte uguali, e quando scrive ne infila una a caso.',
        words: '«Mostramelo: come si fa?» «Più piano o più in fretta?» «Lo diresti di una lumaca?»',
        watch: 'Il campo cresce tutto l’anno: un foglio grande, e chi trova una parola nuova leggendo la aggiunge. Chi cammina in un altro modo, con una carrozzina o un bastone, non diventa mai un esempio. Cinque parole usate bene valgono più di venti copiate. Anche in un’altra lingua si può cercare: quanti modi ci sono?',
      },
    },
    '3:person-words': {
      title: 'Dalla parola al nome del mestiere',
      objective: 'Formare il nome di chi fa un mestiere partendo da una parola e scegliendo la parte finale giusta.',
      routine: 'Gelato, gelataio. Dente, dentaio? Ridono, e intanto hanno capito che non basta attaccare un pezzo qualunque. Le parti finali sono tre o quattro, e ogni parola ha la sua preferita. Mimi un mestiere, la classe dice prima la parola da cui nasce e poi il nome: il tempo fra le due è il momento in cui si pensa. Alla fine si inventano mestieri che non esistono, «il nuvolaio», «la calzinista», e per ognuno si spiega che cosa farebbe tutto il giorno. Quelli veri si controllano nel dizionario.',
      note: {
        mistake: 'Usa -aio per tutti, che è il finale più frequente. Oppure dice il mestiere al femminile con il finale del maschile.',
        words: '«Ti suona? Prova a dirlo in una frase.»',
        watch: 'Ogni mestiere lo fanno donne e uomini, e si dice anche così: la giardiniera, la direttrice, il maestro. Non chiedere che lavoro si fa in casa: qui si parla di parole. Alcuni nomi non nascono da nessuna parola conosciuta, e si imparano interi, come «fabbro» o «sarta».',
      },
    },
    '3:root-words-in-context': {
      title: 'Famiglie di parole nelle frasi',
      objective: 'L’alunno sceglie, fra parole della stessa famiglia, quella che serve alla frase.',
      routine: '«Il cuoco sala l’acqua con il sale della saliera: è salata!» Chi ha capito alzi la mano. La famiglia è una sola, ma ogni parola fa un lavoro diverso: una è una cosa, una un’azione, una dice com’è. Scrivi una frase con un buco e quattro sorelle da metterci, terra, terreno, terrestre, atterrare. Si provano ad alta voce una per una, e tre stonano subito. Che cosa ti ha fatto scartare le altre? Le risposte più belle parlano delle parole vicine al buco. Questo controllo, prima e dopo il buco, serve poi per tutto il foglio.',
      note: {
        mistake: 'Si accontenta del significato, che più o meno va bene sempre, e non sente che nella frase serviva un verbo.',
        words: '«Che cosa manca: una cosa, un’azione o com’è?» «Leggi da prima del buco.»',
        watch: 'Le famiglie le hanno già costruite in seconda, su un albero: se ne avete ancora uno, appendetelo. Qualche parola dei cartellini è rara, e una frase detta da te la rende familiare. Chi impara l’italiano comincia da due sorelle per volta, e le usa prima parlando.',
      },
    },
    '3:prefix-stem-suffix': {
      title: 'Smonto la parola: prefisso, radice, suffisso',
      objective: 'Dividere una parola in prefisso, radice e suffisso e usare i pezzi per capirne il significato.',
      routine: 'Tre vagoni sul banco, fatti con scatole di fiammiferi. In quello di mezzo c’è sempre «sapon», ed è il motore del trenino. Attacchi dietro -etta, e ti lavi le mani. Attacchi -ata, e la macchina è piena di schiuma. E davanti? Con in- ti insaponi, e il treno riparte. I bambini montano, smontano e soprattutto dicono che cosa significa ogni nuovo treno, perché un treno che non vuol dire niente resta fermo. Il secondo giorno partono da una parola lunga e sconosciuta, e la smontano per capirla.',
      note: {
        mistake: 'Taglia dove gli sembra un pezzo carino, e «regalo» diventa un «re» con il suo «galo».',
        words: '«Il motore lo ritrovi in un’altra parola?» «Che cosa ha cambiato il pezzo davanti?»',
        watch: 'La radice ogni tanto si traveste un po’, «luogo» e «locale» per esempio: accettalo senza farne una regola. «Prefisso» è del gruppo da un anno, «suffisso» è nuovo. L’intruso più divertente è quello che somiglia e non è parente. Chi vede meglio con le mani tenga i vagoni anche durante la scheda.',
      },
    },
    '3:superordinate-words': {
      title: 'Parole generali e parole particolari',
      objective: 'L’alunno mette le parole in ordine dal generale al particolare e usa una parola generale per non ripetersi.',
      routine: 'Tre bambini su tre gradini, in palestra o sulle scale dell’atrio. In alto «cosa», che copre tutto; sotto «indumento», tutto quello che si indossa; in basso «calzino». Chi sta in alto fa da ombrello a tutti, chi sta in basso soltanto a se stesso. Ogni calzino è un indumento, ma ogni indumento è un calzino? La domanda fatta al contrario scatena proteste, e proprio lì si capisce. Altre parole chiedono di salire, e la classe decide il gradino. Poi la cosa utile: in un testo dove «cane» torna sei volte, la parola del gradino sopra ne può salvare qualcuna.',
      note: {
        mistake: 'Mette insieme ciò che sta vicino nella vita: «osso» sotto «cane», «scarpa» sotto «piede».',
        words: '«È un tipo di…? Dillo così: il calzino è un tipo di indumento.»',
        watch: 'La frase «è un tipo di» risolve quasi tutti i dubbi, e funziona anche per chi sta imparando l’italiano. Qualche scala ha quattro gradini, e non c’è da contarli. Nelle scienze i gruppi sono più severi che in cucina, e vale la pena dirlo.',
      },
    },
    '3:dictionary-glossary#cerco-nel-dizionario-quale-significato': {
      title: 'Cerco nel dizionario: quale significato?',
      objective: 'Trovare una parola nel dizionario dalla sua forma base e scegliere fra i significati quello che va con la frase.',
      routine: '«Il signor Riso guarda il riso e scoppia in un riso allegro.» Il dizionario come se la cava? Un dizionario per coppia, e alla parola «credenza» ci si trova davanti a due numeri. Uno è un mobile, l’altro è una cosa in cui si crede. Quale serve alla frase «Le tazze sono nella credenza»? Si prova: la spiegazione al posto della parola, e una delle due fa ridere. L’altro giorno si parte da parole travestite: «corsero», «nuovissime». Sotto quale nome abitano? Prima di aprire, ognuno lo dice al compagno.',
      note: {
        mistake: 'Copia il primo significato che trova, che è quasi sempre quello che sapeva già, e richiude il libro.',
        words: '«Rileggi la frase con la spiegazione dentro. Ci sta?» «Quanti numeri hai letto, prima di scegliere?» «Come si chiama, prima di cambiarsi?»',
        watch: 'Le abbreviazioni, s. m., agg., avv., sono quattro o cinque in tutto: un segnalibro con la spiegazione vale tutto l’anno. Il dizionario pesa e ha le lettere piccole, e una riga di cartoncino sotto la voce aiuta molto. Se ce n’è uno in rete si usa anche quello, con la stessa prova alla fine.',
      },
    },
    '3:words-that-sound-alike': {
      title: 'Stesso suono, altro significato',
      objective: 'L’alunno sceglie fra due scritture che suonano uguali guardando il senso della frase.',
      routine: 'Detti senza avvertire: «Ecco lava, scende dal vulcano.» «Ecco l’ava del re, con la corona.» All’orecchio sono gemelle, e infatti qualcuno scrive due volte la stessa cosa. La voce non può decidere; che cosa decide? Una prova: si riesce a dire «un’ava»? Allora lì davanti c’è un articolo, e fra i due ci vuole il segno. Con la bocca coperta un bambino dice una frase, e gli altri alzano un dito se è una parola, due se sono due. Chi sbaglia spiega a voce alta che cosa aveva capito.',
      note: {
        mistake: 'Ha imparato a mettere l’apostrofo e non si ferma più. Compare anche in «l’ana», perché «lana» comincia per L.',
        words: '«Puoi dirlo con un, o con una?» «Di che cosa parla la frase?»',
        watch: 'In alcune coppie il suono è davvero uguale, in altre cambia un soffio: non farne una questione di pronuncia, dato che si parla in tanti modi. Disegnare le due parole una accanto all’altra resta in mente meglio di una regola. Ne bastano sei coppie, ma sicure.',
      },
    },
    '3:literal-nonliteral': {
      title: 'Avere le mani bucate: i modi di dire',
      objective: 'Capire il significato di alcuni modi di dire e usarli nella situazione giusta.',
      routine: '«Oggi ho un diavolo per capello.» Lo dici con calma, e li lasci guardare i tuoi capelli. Che cosa significa? Nessun diavolo, eppure non è una bugia. L’italiano è pieno di frasi che dicono una cosa e ne intendono un’altra, e i bambini ne conoscono più di quanto pensino. In coppia ne disegnano una alla lettera, e il compagno indovina quale sia e che cosa vuol dire sul serio. La parete diventa una mostra di stranezze. Il secondo giorno si fa il contrario, da una scena vera al modo di dire che le calza.',
      note: {
        mistake: 'Lo prende alla lettera, oppure lo ripete volentieri ma nel momento sbagliato, perché gli piace il suono.',
        words: '«Quando lo diresti? Fammi una scena.»',
        watch: 'Le parole prese una per una non aiutano: un modo di dire si impara intero. Per chi viene da un’altra lingua è un terreno scivoloso e affascinante, e di solito a casa ce n’è uno uguale con un altro animale dentro. Quelli che prendono in giro il corpo o la gente di un posto restano fuori.',
      },
    },
    // ---------- Poesia, teatro, fumetto (settimane 21-23)
    '3:chapters-scenes-stanzas': {
      title: 'Racconto, poesia o copione?',
      objective: 'L’alunno riconosce dalla forma un racconto, una poesia e un copione e ne nomina i segni.',
      routine: 'Tre fogli appesi lontano, così lontano che le parole non si leggono. Che cosa sono? Uno è un blocco pieno, uno è una colonna stretta con spazi bianchi, uno ha una fila di nomi a sinistra. Indovinano dalla sagoma, e poi si avvicinano a controllare. Tutti e tre raccontano lo stesso fatto, un ombrello dimenticato sull’autobus. In gruppi li leggono ad alta voce, e si accorgono che cambia anche la bocca: uno si recita in due, uno si canta quasi. Ogni segno trovato prende il suo nome, verso, strofa, battuta, didascalia.',
      note: {
        mistake: 'Chiama poesia tutto ciò che è corto e copione ogni testo in cui qualcuno parla, anche se ci sono le virgolette.',
        words: '«Che cosa vedi, prima ancora di leggere?»',
        watch: 'Una poesia può non avere rime, e una storia può averne: la forma della pagina dice più del suono. «Didascalia» qui ha un altro mestiere che nel fumetto, dice come muoversi, e qualcuno lo noterà. Chi legge piano può occuparsi delle didascalie, che non si dicono ma si fanno.',
      },
    },
    '3:poem-rhyme-simile-repetition': {
      title: 'La lingua della poesia: rime e similitudini',
      objective: 'Trovare in una poesia le rime e le similitudini e spiegare in che cosa si somigliano le due cose.',
      routine: 'Un limone in mano. A che cosa somiglia? A un sole che si può tagliare, dice uno. A un pulcino addormentato, dice un’altra. Ogni «come» vuole un perché, e chi non lo trova ne cerca uno migliore. Poi arriva la poesia, letta due volte, la seconda a occhi chiusi. Quante volte il poeta ha messo vicine due cose lontane? Si cercano con un colore, e con un altro i suoni che ritornano in fondo ai versi. La spiegazione viene sempre dalla classe: in che cosa si toccano, quelle due cose?',
      note: {
        mistake: 'Spiega la similitudine con la somiglianza sbagliata, quella del colore, quando il poeta pensava al rumore o al movimento.',
        words: '«In che cosa è come…?» «Che cosa fanno tutte e due?»',
        watch: 'Di una poesia non si deve capire tutto: qualche immagine può restare misteriosa e piacere lo stesso. Le rime si sentono, non si contano. Chi non conosce bene le parole può cominciare dal battere il ritmo e dal cercare il verso che torna. Le similitudini inventate bene si regalano al racconto della prossima volta.',
      },
    },
    '3:write-a-poem': {
      title: 'Scrivo una poesia con un verso che torna',
      objective: 'L’alunno scrive una breve poesia in cui il primo verso si ripete all’inizio di ogni strofa.',
      routine: '«Sotto il mio letto.» Lo dici e batti due colpi. Poi qualcuno ci aggiunge una riga, e si torna: «Sotto il mio letto», due colpi. Dopo cinque giri avete una poesia, ed è nata parlando. Il verso che torna è una ringhiera: ci si appoggia, e si va più lontano senza cadere. Ognuno sceglie il proprio, lo scrive in alto e cerca righe che si possano vedere, non «cose belle», ma una ciabatta sola, un biscotto dimenticato. Le rime, se arrivano, sono benvenute.',
      note: {
        mistake: 'Insegue la rima a ogni costo, e nella poesia entra un «melone» che nessuno aveva invitato.',
        words: '«Che cosa si vede, in questo verso?» «Leggila senza la rima: dice ancora quello che volevi?»',
        watch: 'Una riga corta è una riga: le poesie hanno diritto al bianco. Si legge ad alta voce a chi si vuole, anche soltanto a un compagno. Chi pensa in due lingue può lasciare che il verso che torna sia nell’altra. Non correggere finché la poesia non ha finito di nascere.',
      },
    },
    '3:perform-a-play': {
      title: 'Recitiamo una scena: Pinocchio e la Fata',
      objective: 'Recitare una scena con la voce e i gesti giusti, seguendo le didascalie del copione.',
      routine: 'Una sola battuta, «Io non c’entro niente», e sei biglietti: preoccupato, offeso, assonnato… Chi pesca la recita, gli altri indovinano il biglietto. Le parole non cambiano mai, e la scena cambia ogni volta. Ecco perché nel copione ci sono quelle parentesi: dicono all’attore quello che la carta non sa dire. In terzetti si leggono le parti, ci si scambia i ruoli, e si prova in piedi. Il secondo giorno basta un naso di carta. Il pubblico ha un compito: dire quale momento ha creduto vero.',
      note: {
        mistake: 'Legge anche la parentesi, «sottovoce, vieni qui», oppure recita con gli occhi incollati al foglio.',
        words: '«Come sta, mentre lo dice?» «Guarda a chi parli, poi parla.»',
        watch: 'Imparare a memoria non serve, sapere il senso sì. Nessuno è obbligato a salire sulla scena: servono un narratore, i rumori, chi suggerisce. Quando un personaggio dice bugie ridiamo di lui, non di chi in classe ne ha detta una. Ci si tocca soltanto se l’altro ha detto di sì.',
      },
    },
    '3:comics-and-picture-books#i-segreti-del-fumetto': {
      title: 'I segreti del fumetto',
      objective: 'L’alunno legge un fumetto riconoscendone i segni: vignetta, nuvolette, didascalia, onomatopea.',
      routine: 'Lasci cadere un libro sulla cattedra. Come si scrive, quel rumore? PATAPUM, dice uno; macché, TUD! Alla lavagna ne nascono cinque, e sono giusti tutti, purché leggendoli si senta il libro. Poi fate l’autopsia di una pagina: la scatola con il disegno, la nuvola con la punta, quella con le bollicine, la striscia in alto. A chi appartengono queste voci? Ogni pezzo riceve il suo nome. Alla fine si cancella un pezzo solo, con un foglietto bianco, e si guarda che cosa non si capisce più.',
      note: {
        mistake: 'Scambia pensiero e parola, perché guarda la faccia e non la forma della nuvoletta.',
        words: '«Lo sentono anche gli altri personaggi?» «Che rumore fa? Scrivilo come lo senti.»',
        watch: 'I rumori cambiano da una lingua all’altra, e il gallo ne è la prova: chi ne sa un altro lo scriva. Tieni in aula una cesta di fumetti, anche vecchi. Nelle storie dei bambini i colpi e le botte arrivano presto: chiedi che faccia ha chi li riceve, e di solito il racconto migliora.',
      },
    },
    '3:freeze-frames': {
      title: 'Fermi così! Quadri viventi',
      objective: 'Rappresentare con il corpo fermo un momento di una storia e dare voce a ciò che pensa il personaggio.',
      routine: 'Batti le mani, e tutti si trasformano in statue di gente alla fermata, mentre l’autobus se ne va. Cinque secondi, respirare è permesso. Chi guarda prova a dire: lui era in ritardo, lei invece è contenta di perderlo. Da dove si capisce? Dalle spalle, dalle mani, da quanto sono vicini. I gruppi scelgono un momento di una favola conosciuta e lo costruiscono pezzo per pezzo, come uno scultore. Poi un compagno fa da voce: avanza, sta accanto alla statua e dice ad alta voce quello che le passa per la testa.',
      note: {
        mistake: 'Recita tutta la scena e poi si blocca, invece di scegliere l’attimo in cui si capisce di più.',
        words: '«Quale secondo della storia è questo?» «Dove guarda?» «Che cosa stai pensando, lì fermo?»',
        watch: 'Il corpo di un compagno non si sposta con le mani: si mostra la posa, e lui la copia. Nessuna scena con qualcuno picchiato o appeso. Chi preferisce non mettersi in mostra fa la voce o scatta il quadro con una cornice di cartone. Chi si muove in carrozzina sceglie la parte che vuole, come gli altri.',
      },
    },
  },
};

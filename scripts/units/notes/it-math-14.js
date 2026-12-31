'use strict';
/** Note per l'insegnante, matematica in classe prima: problemi entro il 20; giorni, mesi e orologio (31 dicembre 2026). Scritte in italiano, non tradotte. */
module.exports = {
  loc: 'it',
  points: {
    // ---------- Problemi: dati, operazione, risposta (settimane 24-25)
    '1:word-problems#quale-parte-manca': {
      title: 'Quale parte manca?',
      objective: 'L’alunno riconosce nel testo il numero che dice tutto e quello che dice una parte, e trova la parte che manca.',
      routine: 'Uno zaino chiuso con dentro dei libri. «In tutto sono quindici. Nove sono i miei, gli altri sono della biblioteca.» Che cosa sappiamo già, e che cosa no? Disegna una striscia lunga con sopra 15, tagliala in due pezzi e scrivi 9 nel primo; nell’altro va un punto interrogativo. La striscia non calcola niente, mostra soltanto dove sta il buco. Fate insieme altre due storie, cambiando ogni volta le cose e i nomi, e la striscia la disegnano loro.',
      note: {
        mistake: 'Legge «in tutto» e addiziona: gliel’hanno insegnato le storie dell’autunno. Qui però il tutto c’è già e nessuno deve cercarlo.',
        words: '«Questo numero è tutto o una parte?» «Dove metto il punto interrogativo?»',
        watch: 'Accetta tanto 15 − 9 quanto 9 + ▢ = 15: raccontano la stessa storia. Chi legge a fatica lavora su un problema solo, letto da te due volte. Nella scheda più facile il primo è già risolto e si può usare come modello per tutta la settimana.',
      },
    },
    '1:word-problems#che-cosa-e-successo-quanti-erano': {
      title: 'Che cosa è successo? Quanti erano prima?',
      objective: 'L’alunno ricostruisce la parte nascosta di una storia: il cambiamento o la quantità di partenza.',
      routine: 'Teatro con il sipario. Tre bambini davanti a una coperta tenuta su da due compagni; la coperta si alza, dietro si muove qualcuno, la coperta scende e i bambini sono sette. Che cosa è successo mentre non vedevamo? Ripetete, ma questa volta con gente che se ne va. Il secondo giorno il sipario nasconde l’inizio: la scena comincia quando due sono appena usciti e ne restano quattro. Quanti erano prima? La classe rimanda indietro il film, come con il telecomando, e chi era uscito rientra.',
      note: {
        mistake: 'Racconta la storia al presente: «due escono, quindi tolgo due». Non gli sembra possibile che per sapere com’era prima si debba aggiungere proprio mentre qualcuno va via.',
        words: '«Che cosa sappiamo per certo?» «Riavvolgi.» «Prima erano di più o di meno?»',
        watch: 'Le due schede hanno due buchi diversi: distribuiscile in due giorni diversi. A chi si blocca fai raccontare la storia al contrario prima di toccare la matita. I bambini più sicuri scrivono una storia con l’inizio nascosto per il gruppo accanto.',
      },
    },
    '1:word-problems#quanti-in-piu-problemi-di-confronto': {
      title: 'Quanti in più? Problemi di confronto',
      objective: 'L’alunno mette in fila due quantità, vede quante restano senza compagno e risponde alla domanda «quanti in più?».',
      routine: 'Due file di sedie, una con i bambini che oggi hanno le scarpe con i lacci, l’altra con quelli che le hanno a strappo. Sedetevi uno di fronte all’altro. Chi resta senza nessuno davanti? Ecco quanti sono in più. Nessuno se n’è andato e nessuno è arrivato: il confronto non fa succedere niente. Poi con i cubetti sul banco, due file cominciate dallo stesso punto, e solo alla fine si scrive l’operazione che dà quel numero.',
      note: {
        mistake: 'Alla domanda «quanti in più?» risponde con il numero più grande, perché ha sentito «chi ne ha di più?» e a quella domanda la risposta è giusta.',
        words: '«Quanti restano senza compagno?» «In più» e «in meno» danno lo stesso numero. «Quanti ne mancano per averne altrettanti?»',
        watch: 'Sulla scheda le due file sono già allineate: basta tirare una riga dove finisce quella corta. Fai dire la risposta in tutti e due i versi. A chi è pronto proponi un confronto senza figure, tra la sua età e quella di un alunno di quinta.',
      },
    },
    '1:bar-model': {
      title: 'Il problema diventa una barra',
      objective: 'L’alunno legge una barra divisa in due parti e trova il numero che manca con un’operazione.',
      routine: 'Due bambini tengono una striscia di carta lunga sedici quadretti. Un terzo la piega dopo sei quadretti. Quanto è lungo il pezzo che non si vede più? Contate, poi scrivete i numeri sopra e dentro la striscia, senza disegnare i quadretti: la barra adesso funziona anche da sola. Passa in giro con altre due strisce, di lunghezza diversa, e ferma la classe prima che contino. Qualcuno ha già risposto guardando soltanto i due numeri?',
      note: {
        mistake: 'Scrive nel riquadro la somma dei due numeri che vede. Il numero sopra la graffa gli sembra il terzo pezzo della barra, non la barra intera.',
        words: '«Che cosa abbraccia questa graffa?» «Tutta la barra.» «Le due parti insieme fanno quella intera.»',
        watch: 'La lunghezza dei pezzi aiuta, ma non va misurata con il righello: chi conta i centimetri ha frainteso il gioco. Per chi fatica torna la striscia di quadretti da piegare. In seconda la barra servirà per quasi tutti i problemi.',
      },
    },
    '1:word-problems#scrivo-la-domanda-disegno-e-rispondo': {
      title: 'Scrivo la domanda, disegno e rispondo',
      objective: 'L’alunno inventa una domanda che si può risolvere con i dati e risponde con un’operazione e una frase intera.',
      routine: 'Leggi una storia senza domanda: «Nel parcheggio ci sono dodici biciclette. Ne arrivano altre quattro». Punto. Che cosa manca? Un problema senza domanda non chiede niente, e infatti nessuno sa che cosa fare. Ogni coppia scrive la sua domanda su una striscia, le strisce si appendono, e la classe ne sceglie tre a cui i numeri possono rispondere. Risolvete la prima insieme: disegno veloce, operazione, e poi una risposta con le parole, perché «sedici» da solo potrebbe essere qualsiasi cosa.',
      note: {
        mistake: 'Scrive come domanda la fine della storia: «Ne arrivano altre quattro?». Mette il punto interrogativo e gli sembra di aver fatto una domanda.',
        words: '«Comincia con Quanti o con Quante.» «A che cosa hai risposto?» «Sedici che cosa?»',
        watch: 'Scrivere la domanda è un lavoro di italiano prima che di matematica: chi non ce la fa la detta a te o al compagno. Il disegno può essere di soli pallini. Per la stessa storia esistono quasi sempre due domande: mettile a confronto.',
      },
    },
    '1:add-three-addends#problemi-con-tre-numeri': {
      title: 'Problemi con tre numeri',
      objective: 'L’alunno risolve una storia con tre quantità e sceglie da quali due cominciare.',
      routine: 'La classe raccoglie tappi per un cartellone: lunedì ne sono arrivati 6, martedì 5, mercoledì 4. Scrivi i tre numeri sotto i tre giorni e lascia un minuto di silenzio. Chi li somma in ordine arriva, chi mette insieme 6 e 4 arriva prima. Ma si può cambiare l’ordine dei giorni? I giorni no, i numeri sì: il mucchio finale è lo stesso. Poi ogni fila prepara una sua storia con tre numeri e la legge ai compagni, che provano a calcolare a mente.',
      note: {
        mistake: 'Usa solo i primi due numeri della storia: due numeri, un segno, un risultato, come sempre. Il terzo arriva quando ha già smesso di ascoltare.',
        words: '«Quanti numeri ci sono in questa storia?» «Con quali due cominci?»',
        watch: 'Fai cerchiare i dati prima di disegnare, così il terzo non scappa. Nella scheda più facile si calcola in qualunque ordine e si resta entro il 10. E l’ordine del calcolo non deve essere quello del testo: fallo raccontare a chi ha cominciato dal fondo.',
      },
    },
    '1:two-step-word-problems': {
      title: 'Due domande, due operazioni',
      objective: 'L’alunno risolve un problema in due passi e usa il primo risultato per cominciare il secondo.',
      routine: 'L’autobus con le sedie: alla partenza salgono otto passeggeri, alla prima fermata ne salgono altri tre, alla seconda ne scendono cinque. Fermate il gioco a ogni fermata e chiedete quanti sono a bordo adesso. Alla lavagna le fermate diventano due operazioni, una sotto l’altra, e tra le due tracciate una freccia: quello che esce dalla prima entra nella seconda. Rifate il viaggio cambiando un numero solo e guardate dove cambia il resto.',
      note: {
        mistake: 'Dopo la prima operazione scrive la risposta. Il numero c’è, il quadretto era vuoto. Finito!',
        words: '«E poi che cosa succede?» «Con quale numero comincio la seconda?» «Ho risposto alla domanda?»',
        watch: 'Copri la seconda parte del testo con un foglio e scoprila solo quando la prima è risolta: aiuta anche chi si agita davanti a tante parole. A volte si può cominciare da due parti diverse e il risultato non cambia; chi se ne accorge lo racconti a tutti.',
      },
    },
    '1:equal-group-stories': {
      title: 'Tanti gruppi uguali: quanti in tutto?',
      objective: 'L’alunno disegna gruppi uguali e scrive un’addizione in cui lo stesso numero si ripete.',
      routine: 'Tre tavoli, e su ogni tavolo devono andare cinque matite. Uno distribuisce, uno controlla che siano cinque dappertutto, uno conta. Poi scrivete quello che avete fatto: 5 + 5 + 5. Quanti cinque? Quanti sono i tavoli. Adesso un tavolo si libera e le sue matite tornano nella scatola: che cosa cambia nella scrittura? Poi rimettete tutto a posto e contate a salti, toccando un tavolo alla volta. Il segno × arriverà in seconda, oggi basta vedere che il numero si ripete.',
      note: {
        mistake: 'Addiziona il numero dei gruppi e quello delle cose: tre tavoli, cinque matite, otto. I due numeri della storia sono quelli, e lui li mette insieme.',
        words: '«Quanti gruppi? Quanti in ogni gruppo?» «Quante volte scrivo il cinque?»',
        watch: 'Il disegno prima dell’operazione: bastano cerchi grandi con dentro i pallini. Se i gruppi vengono diversi tra loro, fai rileggere la parola «ogni». Gruppi uguali ce ne sono dappertutto, anche nell’armadio della classe: mandali a cercare.',
      },
    },
    // ---------- Giorni, mesi e orologio (settimane 28-29)
    '1:days-months-seasons': {
      title: 'Ieri, oggi e domani',
      objective: 'L’alunno dice in ordine i giorni della settimana e, partendo da oggi, nomina ieri e domani.',
      routine: 'Sette bambini con sette cartelli, uno per giorno, si mettono in cerchio e non in fila: dopo domenica viene di nuovo lunedì. Una molletta colorata indica oggi. Chi c’è prima di lei? E dopo? Spostate la molletta di un posto e ricominciate, perché domani diventerà oggi e oggi diventerà ieri. Fatelo per una settimana intera, ogni mattina, con una frase sempre uguale. Le abbreviazioni si aggiungono alla fine, sotto i nomi per intero: tre lettere bastano a riconoscere un giorno.',
      note: {
        mistake: 'Dice che ieri è lunedì perché ieri «è il primo della lista». I nomi dei giorni gli stanno attaccati alle parole, come se ieri fosse sempre lo stesso giorno.',
        words: '«Se oggi è sabato, ieri era…» «Dopo domenica ricominciamo.»',
        watch: 'Anche i bambini che recitano la settimana benissimo si fermano se cominci da giovedì: parti ogni volta da un giorno diverso. Per chi impara adesso l’italiano, i nomi si dicono in coro e si appendono con un disegno. Dopodomani e l’altro ieri possono aspettare, ma qualcuno li chiederà.',
      },
    },
    '1:days-months-seasons#i-dodici-mesi-dell-anno': {
      title: 'I dodici mesi dell’anno',
      objective: 'L’alunno dice in ordine i dodici mesi, conosce il numero di ognuno e trova quello prima e quello dopo.',
      routine: 'Dodici sedie in cerchio, un mese su ogni sedia. Ogni bambino si mette dietro al mese in cui è nato, e così si vede subito chi festeggia insieme a chi. «Gennaio, uno!» Il giro comincia e ogni mese dice il suo numero. Quando arrivate a dicembre, che cosa c’è accanto? Di nuovo gennaio: l’anno gira come la settimana, soltanto più piano. Poi giocate a prima e dopo, tu dici un mese e la classe risponde con i due vicini di sedia.',
      note: {
        mistake: 'Per lui dopo dicembre non c’è niente: la filastrocca finisce lì. Al mese dopo dicembre lascia lo spazio vuoto, o ci scrive l’ultimo che ha detto.',
        words: '«Che numero ha maggio?» «Chi c’è prima di ottobre?»',
        watch: 'Se in classe qualcuno non conosce il giorno del suo compleanno o non lo festeggia, gli si chiede quale mese gli piace di più. Lascia le sedie in cerchio per tutta la lezione: serve vederle.',
      },
    },
    '1:days-months-seasons~season-wheel': {
      title: 'I mesi e le stagioni',
      objective: 'L’alunno collega ogni mese alla stagione che gli appartiene per la maggior parte.',
      routine: 'Prima di colorare fate una passeggiata breve in cortile: che cosa c’è adesso, che a gennaio non c’era? Fiori, calzini corti, gente seduta fuori. Rientrati, ogni gruppo riceve tre cartelli con i mesi e li mette nel cerchio della sua stagione. Marzo è conteso da due gruppi, e hanno ragione tutti e due: comincia d’inverno e finisce in primavera, perché la stagione cambia verso il 21. Quale delle due ne occupa di più? Lo decide la classe, e il cartello resta lì.',
      note: {
        mistake: 'Pensa che la stagione dipenda dal tempo che fa: se a maggio piove e fa freddo, allora è tornato l’inverno.',
        words: '«In quale stagione siamo?» «Il mese comincia in una e finisce in un’altra.»',
        watch: 'Sulla scheda ogni mese ha un colore solo: prendi quello della stagione più lunga dentro il mese, e dillo. In altre parti del mondo le stagioni sono spostate, e chi lo sa può raccontarlo. A chi avanza tempo: quale mese ha il tuo colore preferito?',
      },
    },
    '1:time-read': {
      title: 'Le ore in punto',
      objective: 'L’alunno legge le ore in punto dalla lancetta corta e sa che la lunga sta sul 12.',
      routine: 'Il primo giorno la classe costruisce l’orologio sul pavimento: dodici bambini seduti in cerchio con un numero ciascuno, e in mezzo una sola lancetta di cartone, quella corta. Si gira piano e tutti dicono le ore. Solo il giorno dopo arriva la lunga. Mentre la corta va da un’ora all’altra, la lunga deve fare un giro intero e tornare in cima: provate, una bambina per lancetta, e guardate quanto corre la seconda. Quando sta sul 12 si dice «in punto», e non prima.',
      note: {
        mistake: 'Legge il numero della lancetta più lunga, perché è quella che si vede di più, e così ogni volta sono le dodici.',
        words: '«La corta dice l’ora.» «Dov’è la lunga?» «Sono le undici in punto.»',
        watch: 'Usa sempre le stesse parole, corta e lunga, non grande e piccola: chi impara la lingua ringrazia. Chi si confonde copre la lunga con un dito e legge soltanto la corta. Attacca accanto all’orologio dell’aula un disegno delle due lancette: domani serviranno le mezze.',
      },
    },
    '1:time-read#e-mezza-la-lancetta-corta-sta': {
      title: 'E mezza: la lancetta corta sta a metà strada',
      objective: 'L’alunno legge le mezze ore e spiega perché la lancetta corta sta tra due numeri.',
      routine: 'Un orologio fatto con un piatto di carta: la lunga ha fatto mezzo giro e indica il 6. E la corta, dov’è adesso? Quasi tutti la lasciano sul 5, precisa. Prova tu a girare la lunga davanti alla classe, piano, senza fermarti mai, e fai seguire la corta con il dito: si è mossa anche lei, sta a metà strada tra il 5 e il 6. Non può stare ferma mentre l’altra corre. Alla lavagna disegnate due orologi vicini, quello delle cinque e quello delle cinque e mezza.',
      note: {
        mistake: 'Legge l’ora che sta per venire: vede la corta tra il 5 e il 6 e dice le sei e mezza, perché ormai è andata avanti.',
        words: '«Quale ora è già passata?» «Mezz’ora: mezzo giro della lunga.» «Sono le cinque e mezza.»',
        watch: 'Chiedi sempre quale ora ha lasciato alle spalle, non quale sta per arrivare. Il numero scritto 5:30 compare già qui: chi lo legge «cinque e trenta» ha ragione, ma l’orologio con le lancette dice «e mezza». Il quarto d’ora aspetta la seconda.',
      },
    },
    '1:time-set-hands': {
      title: 'Disegno le lancette',
      objective: 'L’alunno disegna sull’orologio la lancetta corta e quella lunga per un’ora in punto o una mezza ora.',
      routine: 'Ognuno ha il suo orologio di carta e due lancette fermate da un fermacampione. «Fatemi vedere le tre in punto. Alzate gli orologi!» Guardi in giro in un attimo e sai chi ha scambiato le due. Poi l’ora la dice la classe, a turno, e tu la fai davanti a tutti sbagliando apposta: la corta lunghissima, la lunga corta. Vi correggono ridendo, ed è la parte che ricorderanno. Prima delle mezze ore chiedi: la corta adesso dove va, sul numero o tra due?',
      note: {
        mistake: 'Disegna le due lancette lunghe uguali, e non si capisce più che ora è: sono due righe, pensa, e la lunghezza è un dettaglio di bellezza.',
        words: '«Quale arriva fino al bordo?» «Prima la lunga, poi la corta.» «Guarda dove sta la corta.»',
        watch: 'Fai disegnare per prima la lunga: sulle ore in punto va sempre in alto, sulle mezze sempre in basso, e resta un solo pensiero da fare. Nella scheda più facile c’è già. Avanza un quadrante vuoto? L’ora preferita, con sotto quello che si fa in quel momento.',
      },
    },
    '1:time-read#l-ora-in-parole': {
      title: 'L’ora in parole',
      objective: 'L’alunno legge un’ora scritta in parole e la collega all’orologio che la segna.',
      routine: 'Metà classe tiene un orologio disegnato, l’altra metà una frase: «le cinque e mezza», «l’una», «le nove». Musica, si gira per l’aula, e quando finisce ognuno cerca il suo compagno. Le coppie leggono ad alta voce, e chi ha un dubbio chiede all’orologio e non alla maestra o al maestro. Perché si dice le tre ma l’una? Lasciate che trovino la risposta: una sola, al singolare, tutte le altre al plurale. Poi si scambiano i cartoncini e si ricomincia.',
      note: {
        mistake: 'Cerca la parola scritta nel quadrante, e quando legge «e mezza» si ferma sul primo numero che conosce: vede nove e va sull’orologio delle nove in punto.',
        words: '«Sono le dodici e mezza.» «È l’una.» «Leggi fino all’ultima parola.»',
        watch: 'La scheda principale ha solo ore intere e mezze ore, e ogni frase va a un orologio diverso. Chi legge ancora a sillabe lavora con te al primo esercizio, poi con un compagno.',
      },
    },
    '1:time-read#che-ora-e-quando': {
      title: 'Che ora è quando…?',
      objective: 'L’alunno collega le ore ai momenti della giornata e mette in ordine una giornata di scuola.',
      routine: 'Un filo teso tra due sedie: qui il mattino, là la sera. Ogni bambino riceve un’ora e un disegno, e li appende dove gli sembra giusto. Le otto stanno bene di mattina, ma anche di sera, e infatti qualcuno le ha appese di là. Come si fa a capirle? Bisogna sapere che cosa succede intorno. Quando il filo è pieno, percorretelo insieme dicendo ore e momenti, e mettete una molletta rossa su quello che per voi è il più bello della giornata.',
      note: {
        mistake: 'Per lui le sette di sera e le sette di mattina non possono avere lo stesso orologio, quindi cambia l’ora invece di cambiare il momento.',
        words: '«Di mattina o di sera?» «Che cosa facciamo di solito a quest’ora?»',
        watch: 'Non tutti pranzano, cenano e vanno a letto alla stessa ora, e non tutti tornano a casa quando finisce la scuola: gli orari della scheda sono un esempio, non una regola. Chiedi «a che ora di solito?», mai «a che ora devi?».',
      },
    },
  },
};

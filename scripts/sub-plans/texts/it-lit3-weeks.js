'use strict';
/**
 * Italian substitute lessons (lezioni di supplenza), italiano, classe terza: the texts by worksheet type (it-units-lit-3, 2027-01-01). A type that comes in several weeks speaks of no single copy; a type that stands in one pack is
 * written with that copy in front. No answer, no picture and no word of a page is given away. The substitute is spoken to as «tu»; « … » is what is said to the class. The types of the classes before keep their texts (G2-344, G2-345, G2-389).
 */
const points = {}, add = (point, type, say, first, stuck) => { const P = (points[point] = points[point] || {}); ((P.byType = P.byType || {}))[type] = { say, first, stuck }; };
/** one pack with a copy of its own kind */
const byPack = (pack, point, type, say, first, stuck) => { const P = (points[point] = points[point] || {}); (P.byPack = P.byPack || {})[pack] = { say, first, stuck }; };

// --- sillabe, a capo, corsivo, copiare
add('2:word-monsters', 'G2-004',
  '«Le parole lunghe fanno paura solo da lontano. Da vicino sono pezzi piccoli, messi in fila. Un arco sotto ogni pezzo, poi contate gli archi.»',
  'Scrivi alla lavagna SUPERMERCATO e coprila con un foglio. Scoprila un pezzo alla volta, e la classe la legge mentre cresce. Quanti pezzi erano? Ora un alunno disegna gli archi.',
  'L’alunno dice la parola con la mano sotto il mento e fa un puntino ogni volta che il mento scende. Gli archi si disegnano dopo, seguendo i puntini.');
add('2:syllable-rules', 'G2-003',
  '«Ci sono lettere che restano indietro con il pezzo di prima e lettere che non si lasciano mai. Il riquadro dice quali. Leggetelo due volte, poi dividete.»',
  'Scrivi «colpo», «sogno» e «capra». Un alunno traccia una barra dove vuole e la classe legge i due pezzi ad alta voce. Si riescono a dire? Poi cercate nel riquadro la regola che avete usato.',
  'L’alunno cerchia le consonanti vicine in mezzo alla parola e le cerca nel riquadro. Poi prova a dire una parola che cominci proprio con quelle due: se c’è, restano insieme.');
add('3:hyphenate-at-line-end', 'G3-445',
  '«Quando la riga finisce e la parola no, bisogna spezzarla nel punto giusto. Mettete un trattino in tutti i punti dove si potrebbe andare a capo, non soltanto in uno.»',
  'Scrivi «pentola» così vicino al bordo della lavagna che non ci sta. Dove la spezziamo? Raccogli due proposte, scrivile tutte e due e fatele leggere. Dove va il trattino, sopra o sotto?',
  'L’alunno batte la parola sul banco e scrive i pezzi un po’ staccati. Poi guarda il primo e l’ultimo: se è rimasta una lettera sola, lì non si va a capo.');
add('2:copy-correctly', 'G2-642',
  '«Copiare bene è un trucco della memoria: leggo un gruppo di parole, lo copro, lo scrivo, controllo. Gli occhi non vanno avanti e indietro a ogni lettera.»',
  'Scrivi alla lavagna «Sul tetto della scuola / dorme una gazza». Fai leggere il primo gruppo, coprilo con il registro e falli scrivere. Poi scoprilo: chi si corregge da solo è stato bravo due volte.',
  'L’alunno accorcia il pezzo: due parole invece di quattro. Le dice sottovoce mentre scrive, e solo alla fine del gruppo torna a guardare.');
add('2:read-cursive', 'G2-482',
  '«Tre frasi si somigliano e una sola è la gemella. Cambia una lettera, e cambia tutto. Leggete fino all’ultima parola prima di decidere.»',
  'Scrivi alla lavagna in corsivo «Il cane salta» e sotto, in stampato, «Il pane salta» e «Il cane sala». Nessuna delle due è la gemella: chi trova la lettera colpevole in ciascuna?',
  'L’alunno legge la frase in corsivo una parola alla volta e la cerca nelle tre frasi sotto. Quando una parola è diversa, quella frase si cancella con una riga leggera.');
add('2:cursive-writing', 'G2-384',
  '«Le maiuscole in corsivo sono le più eleganti e anche le più capricciose. Ripassatele piano, con la mano che non si stacca, e poi provate da soli accanto al nome.»',
  'Scegli una maiuscola del foglio e scrivila grandissima alla lavagna, di spalle, dicendo ad alta voce il percorso: «salgo, giro, scendo». La classe la ripete in aria con tutto il braccio.',
  'L’alunno ripassa la lettera tre volte con il dito, poi una con la matita. Se si perde a metà, guarda da che punto parte e ricomincia solo quel pezzo.');

// --- ortografia
add('2:elision-apostrophe', 'G2-204',
  '«Davanti a una vocale “una” perde la A e al suo posto lascia l’apostrofo. “Un” invece non perde niente. Prima di scrivere chiedetevi: il nome è maschile o femminile?»',
  'Di’ «armadio» e «ancora», quella delle navi. Davanti a quale diremmo «una»? È lì che serve l’apostrofo. Scrivili tutti e due alla lavagna e fai spiegare il perché a chi vuole.',
  'L’alunno mette un aggettivo vicino al nome: bello o bella? Se dice «bella», il nome è femminile. Poi guarda con che lettera comincia.');
add('3:homophones', 'G3-062',
  '«Due parole suonano uguali e si scrivono in modo diverso. Una vuole l’H e una no. Leggete la frase fino al punto: è lei che decide, non l’orecchio.»',
  'Di’ «Loro hanno sete» e «L’anno è finito». Chi ha qualcosa? E chi invece dice un tempo lungo dodici mesi? Scrivi le due parole e fate inventare una frase nuova per ciascuna.',
  'L’alunno prova a cambiare la parola con «possiedono» o con «mese». Quella che lascia la frase in piedi gli dice se l’H ci vuole. Se dopo c’è un’azione già finita, l’H ci vuole.');
byPack('itita3-settimana-11', '3:homophones', 'G3-062',
  '«Due domande per ogni frase: è una cosa sola o sono di più? Succede adesso o succedeva tanto tempo fa? Quando avete le due risposte, avete anche la parola.»',
  'Disegna alla lavagna una croce: sopra scrivi «adesso» e «prima», a lato «uno» e «tanti». Fate entrare nelle caselle le quattro forme: c’è, ci sono, c’era, c’erano. Poi una frase per casella.',
  'L’alunno sottolinea la parola che dice quando, e poi guarda il nome: è al singolare o al plurale? Con quelle due cose sceglie.');
byPack('itita3-settimana-34', '3:homophones', 'G3-062',
  '«C’è dice che una cosa è qui. Ce n’è dice quanta ce n’è, di quella cosa di cui stiamo parlando. Il riquadro lo spiega: leggetelo a voce bassa due volte.»',
  'Posa tre gessi sulla cattedra e di’: «C’è del gesso? Sì, ce n’è ancora.» Poi togline due: «Di gesso ce n’è poco.» Che cosa vuol dire quella N in mezzo? Sta al posto di «di gesso».',
  'L’alunno prova a dire «di questo» dentro la frase. Se ci sta bene, perché si parla di una quantità, allora serve ce n’è. Se no, c’è.');
add('3:spell-common-words', 'G3-770',
  '«Queste parole le usate ogni giorno, e ogni giorno ingannano qualcuno. Guardate bene com’è fatta ciascuna prima di portarla nella frase.»',
  'Scegli alla lavagna tre parole difficili della vostra aula, per esempio «addirittura», e di ognuna chiedi: dov’è la trappola? Una doppia, un apostrofo, un accento? Cerchiate solo quel punto.',
  'L’alunno legge la frase dicendo «mmm» al posto del buco e prova le parole a voce. Poi copia quella giusta guardando la lettera pericolosa per ultima.');
add('3:plural-nouns', 'G3-057',
  '«Il plurale di queste parole ha un segreto: dipende dalla lettera che sta prima. Una vocale o una consonante? Guardate lì, e la I vi dirà se resta o se va via.»',
  'Scrivi «camicia» e «buccia» e cerchia la lettera prima di «cia». In quale la I resta anche al plurale? Fai scrivere i due plurali e leggeteli: suonano uguali, ma si scrivono diversi.',
  'L’alunno copre la fine della parola e guarda l’ultima lettera che si vede ancora. Poi cerca nella regola la riga giusta.');
byPack('itita3-settimana-27', '3:plural-nouns', 'G3-057',
  '«Oggi si radunano i plurali ribelli: qualcuno finisce in un modo strano, qualcuno non cambia affatto. Leggete il riquadro, copritelo e provate a ricordare.»',
  'Di’ «un dito» e «un lago»: come diventano, se sono tanti? E «un tè»? Tre parole, tre comportamenti. Scrivile in tre colonne alla lavagna e chiedi un’altra parola per ogni colonna.',
  'L’alunno guarda prima l’articolo che c’è già: gli dice se il plurale è maschile o femminile. Poi dice la coppia ad alta voce due volte e ascolta quale suona bene.');
add('3:words-that-sound-alike', 'G3-771',
  '«Un apostrofo spezza il suono in due parole. Senza apostrofo è una parola sola, e vuol dire tutt’altro. La frase vi fa da giudice.»',
  'Di’ «l’ape» e «lape»: la seconda esiste? No. Adesso «l’etto» e «letto»: esistono tutte e due! Una si compra al mercato, nell’altra si dorme. Scrivete due frasi alla lavagna.',
  'L’alunno prova a mettere «un» o «una» al posto della L: se viene fuori una parola che conosce e che va bene nella frase, serve l’apostrofo.');

// --- leggere
const LEGGI = (t, a, b) => add('2:read-and-answer', t, ...a, b);
LEGGI('G2-269', ['«È un racconto breve e si legge due volte. La prima per sapere come va, la seconda per cercare. Le risposte sono nel testo: nell’ultima domanda bisogna anche ragionare.»',
  'Leggi soltanto il titolo e fai dire a tre alunni che cosa si aspettano. Poi tutti leggono in silenzio. Quando quasi tutti hanno alzato gli occhi, chiedi: avevamo indovinato?'],
  'L’alunno legge una domanda, torna indietro e mette il dito sulla riga che ne parla. Se la riga non c’è, rilegge tutto e si chiede che cosa fa il personaggio.');
LEGGI('G2-273', ['«È la storia di una sera d’estate. Leggetela tutta prima di guardare le domande. La seconda volta tenete la matita in mano e fate un puntino dove c’è qualcosa di importante.»',
  'Chiedi che cosa si sente di notte quando si sta fuori e si sta zitti. Raccogli quattro rumori. Poi leggi tu le prime due frasi e ognuno continua da solo.'],
  'L’alunno copre le risposte e prova a rispondere con parole sue. Poi le scopre e cerca quella che somiglia di più alla sua. Se non sa che cosa dire, rilegge la parte con il puntino.');
LEGGI('G2-271', ['«Qualcuno parte per un viaggio. Seguitelo riga per riga: con chi è, dove va, chi trova. Poi le domande vi chiederanno proprio questo.»',
  'Scrivi alla lavagna «stazione» e fai dire sei parole che c’entrano. Poi si legge in silenzio, con un’attenzione in più: quali delle sei ci sono davvero nel testo?'],
  'L’alunno guarda la prima parola della domanda e dice se cerca una persona o un posto. Poi scorre il testo cercando soltanto quello.');
LEGGI('G2-270', ['«È dicembre anche nel racconto. Leggete con calma, fino alla fine. Una delle domande chiede un perché: la risposta non è scritta così com’è, ma il testo vi ci porta.»',
  'Chiedi che cosa serve per preparare una recita, qualsiasi recita: tre parole alla lavagna. Poi un alunno legge il titolo, e gli altri leggono il racconto in silenzio.'],
  'L’alunno rilegge il pezzo in cui il personaggio si prepara e si chiede che cosa farebbe lui al suo posto, e perché. Poi guarda le tre risposte.');
add('2:questions-on-and-between-lines', 'G2-714',
  '«Alcune risposte sono scritte: basta indicarle con il dito. Altre stanno tra le righe: nessuno le dice, ma ci si arriva. Davanti a ogni domanda chiedetevi prima di tutto dove abita la sua risposta.»',
  'Di’: «Luca entra con i capelli bagnati e lascia l’ombrello vicino alla porta.» Che cosa c’è scritto? E che tempo fa fuori? Questo non l’ho detto: da che cosa l’avete capito?',
  'L’alunno cerca nel testo le parole della domanda. Se trova la risposta, la sottolinea. Se non la trova, sottolinea quello che gliela fa venire in mente.');
add('2:hard-words-detective', 'G2-712',
  '«Una parola che non conoscete non è un muro, è un caso da risolvere. Avete quattro mosse: rileggere la frase, cercare un pezzo conosciuto, pensare alla famiglia, aprire il dizionario. L’ultima viene proprio per ultima.»',
  'Scrivi «Il cameriere sparecchia: toglie piatti e bicchieri». Fate finta di non conoscere «sparecchia». Che cosa ce la spiega? Le parole dopo i due punti. Quale delle quattro mosse abbiamo fatto?',
  'L’alunno copre la parola difficile e ne prova una sua al suo posto. Se la frase funziona ancora, le due parole sono vicine. Poi controlla con quello che viene dopo.');
add('2:text-features', 'G2-660',
  '«Questo testo si legge come si cerca in un armadio: i titoli sono le etichette dei cassetti. Prima guardate le etichette, poi aprite quello che serve.»',
  'Prendi un libro di scienze della classe e leggi soltanto i titoli di una pagina. Che cosa troveremo sotto ognuno? Poi sfoglia e verificate. Un titolo serve proprio a questo.',
  'L’alunno legge la domanda e poi i titoli, uno per uno, chiedendosi: qui sotto ne parleranno? Soltanto dopo legge il pezzo scelto.');
add('2:text-features', 'G2-738',
  '«In un libro non si cerca sfogliando a caso. L’indice dice i capitoli, l’elenco delle parole dice la pagina esatta. Oggi vi servono tutti e due.»',
  'Apri l’indice di un libro della classe e chiedi a che pagina comincia un capitolo. Un alunno va a controllare. Poi chiedi: e se cercassi una parola sola, l’indice mi basterebbe?',
  'L’alunno tiene un righello sotto la riga che sta leggendo, così il numero non scappa. Prima trova la parola, poi segue la riga fino in fondo.');
add('2:repeated-reading', 'G2-763',
  '«Lo stesso testo, letto più volte, ogni volta diventa un altro. Oggi si lavora sui gruppi di parole: dove la voce può riposare un attimo e dove no.»',
  'Scrivi alla lavagna «Il gatto / della portinaia / dorme sul contatore.» e leggila rispettando le barre. Poi sposta una barra nel posto sbagliato, «Il gatto della / portinaia», e rileggi. Che cosa succede?',
  'Leggi tu un gruppo di parole e l’alunno lo ripete come un’eco. Dopo tre gruppi prova da solo, con la matita pronta a segnare le pause.');
add('2:reading-in-phrases', 'G2-653',
  '«Leggere a gruppi è come camminare: un passo non si ferma a metà. Segnate sotto il testo gli archi, ognuno con dentro parole che stanno bene insieme, e poi leggete un arco per respiro.»',
  'Scrivi «La vecchia barca del nonno galleggia ancora». Chi disegna gli archi? Provate due modi e leggeteli tutti e due. Quale fa capire meglio? Non c’è un modo solo, ma ci sono modi che non vanno.',
  'L’alunno cerca le parole piccole, come «il», «della», «su»: stanno sempre con quella che segue. L’arco non si chiude mai subito dopo di loro.');
add('2:two-meanings-in-sentences', 'G2-724',
  '«La stessa parola può voler dire due cose lontanissime. Da sola non lo dice: bisogna guardare con chi sta. Leggete la frase intera e poi scegliete.»',
  'Di’ «pianta»: che cosa avete visto nella testa? Qualcuno una foglia, qualcuno il piede, qualcuno la cartina di una città. Fate una frase per ogni figura: adesso non ci sono più dubbi.',
  'L’alunno sottolinea nella frase la parola che lo aiuta di più. Poi prova a mettere ciascuna delle risposte al posto della parola in neretto.');
add('2:book-profile', 'G2-716',
  '«Una copertina dice già molto: chi ha scritto, chi ha disegnato, chi ha stampato. Oggi dovete capire a chi fareste ogni domanda.»',
  'Prendi un libro della classe e mostra la copertina. Dov’è il titolo? Quanti nomi ci sono? Se c’è un nome solo, chi avrà fatto le figure? Cercatelo insieme nella prima pagina.',
  'L’alunno cerca nella domanda una parola che parli di figure o una che parli della storia. È quella a dire a chi si rivolge.');
add('3:story-evidence', 'G3-738',
  '«Nessuno vi dice che cosa succede davvero: lo scoprite dagli indizi. Un indizio è una frase del testo che si può indicare con il dito. “Secondo me” da solo non basta.»',
  'Di’: «Sul tavolo ci sono due tazze, una è ancora calda.» Che cosa possiamo dire con sicurezza? Che cosa soltanto forse? Scrivi le due risposte in due colonne. Oggi valgono quelle della prima.',
  'L’alunno legge la risposta e cerca nel racconto una frase che la dimostri. Se una frase è vera ma non c’entra, la lascia stare. L’indizio deve rispondere alla domanda «come lo sai?».');
add('3:context-clues', 'G3-973',
  '«Nel testo ci sono parole colorate che forse non avete mai sentito. Intorno c’è sempre qualcosa che le spiega. Trovate l’aiuto, e sceglierete il significato senza tirare a caso.»',
  'Scrivi «Il gatto era satollo: aveva mangiato due ciotole di pesce.» Che cosa vorrà dire «satollo»? Quale pezzo della frase ce lo ha detto? Sottolinealo. È un gioco di vicini di casa.',
  'L’alunno rilegge la frase prima e quella dopo, non soltanto la parola. Poi prova ogni risposta al posto della parola colorata.');
add('3:events-cause-effect', 'G3-501',
  '«In questo racconto ogni cosa ne fa succedere un’altra. Una è la causa, quella che viene dopo è l’effetto. Le parole piccole come perché e quindi vi dicono da che parte andare.»',
  'Spingi una matita verso il bordo della cattedra finché cade. Che cosa è successo? Perché? Scrivi le due frasi e uniscile in due modi, una volta con «perché» e una con «quindi». Che cosa si è scambiato?',
  'L’alunno si fa due domande: «Perché è successo?» e «E allora che cosa è successo?». La prima porta indietro alla causa, la seconda avanti all’effetto.');
add('3:tales-from-around-the-world', 'G3-752',
  '«Una leggenda parte da un posto vero e racconta perché è fatto così. Cercate in ognuna tre cose: il luogo, chi fa che cosa, e che cosa spiega alla fine.»',
  'Chiedi se qualcuno conosce la leggenda di un monte, di un lago o di un ponte. Se non ne esce nessuna, inventatene l’inizio insieme: «Questo sasso è rotondo, perché una volta…». Poi si legge.',
  'L’alunno riempie una casella per volta. Per l’ultima rilegge la fine: «da allora», «per questo», «ancora oggi» stanno quasi sempre vicino alla spiegazione.');
add('3:literal-nonliteral', 'G3-970',
  '«Nei modi di dire le parole non vogliono dire quello che sembrano. Leggete la scena e chiedetevi che cosa succede davvero. Poi scegliete quello che la racconta.»',
  'Di’ «Luca ha perso la bussola». L’ha cercata nello zaino? No! Disegnate in due angoli della lavagna quello che dicono le parole e quello che vogliono dire. Qual è il più buffo?',
  'L’alunno racconta la scena con parole normali. Poi torna al riquadro e cerca la spiegazione che dice quasi la stessa cosa.');
add('3:chapters-scenes-stanzas', 'G3-684',
  '«Un racconto, una poesia e un copione si riconoscono già da lontano, prima di leggere. Poi si leggono, e si scopre a che cosa serve ogni segno.»',
  'Mostra da lontano una pagina di un libro di storie e una di poesie, senza leggere niente. Come fate a distinguerle? Forma delle righe, spazi bianchi, nomi davanti alle parole. E un copione come sarebbe?',
  'L’alunno guarda il segno e poi lo cerca nei testi che ha davanti: dove l’ha trovato? Lì c’è la risposta.');
add('2:rhyme-repeat-and-beat', 'G2-768',
  '«Questa poesia parla di marzo, e forse oggi fuori c’è proprio quell’aria. Leggetela due volte: la prima piano, la seconda battendo un dito sul banco. Che cosa torna, e perché torna?»',
  'Leggi tu i versi ad alta voce, lentamente. La classe ascolta a occhi chiusi, se vuole. Poi chiedi un rumore che hanno sentito. Alcune parole sono di tanto tempo fa: dite insieme che cosa potrebbero voler dire.',
  'Leggi un verso e l’alunno batte il ritmo con il dito. Poi cerca le parole scritte due o tre volte e le cerchia: il poeta non si è sbagliato.');
add('3:dictionary-glossary', 'G3-665',
  '«Nel dizionario non ci sono tutte le parole che dite: c’è la loro forma di partenza. Un nome al singolare, un aggettivo al maschile, un verbo all’infinito. Da lì si comincia.»',
  'Scrivi «correvano» e «gialle» e chiedi: se apro il dizionario, le trovo così? Che cosa devo cercare? Se in classe c’è un dizionario, due alunni controllano. Poi fate la prova con «pesci».',
  'L’alunno mette davanti alla parola «un», «il più» oppure «mi piace»: la parola cambia da sola e diventa quella del dizionario. Per l’ordine guarda la seconda lettera, poi la terza.');
add('3:main-idea-key-details', 'G3-672',
  '«Ogni paragrafo ha un’idea grande e tante cose piccole che la aiutano. L’idea grande si può dire in una frase. Le piccole sono vere anche loro, ma da sole non bastano.»',
  'Di’: «Il gatto dorme sulla sedia, dorme nel cassetto, dorme nella cesta.» Se potessi tenere una frase sola, quale direi? Non «dorme nel cassetto»: quella è una cosa piccola. L’idea è che…',
  'L’alunno rilegge il paragrafo e chiude gli occhi: di che cosa parla tutto intero? Poi prova ogni frase e si chiede se contiene le altre o se è soltanto una di loro.');
add('3:maps-diagrams-photos', 'G3-765',
  '«Il testo racconta e il grafico mostra. Uno senza l’altro dice metà delle cose. Prima leggete che cosa c’è scritto sotto e di lato, poi guardate le colonne.»',
  'Disegna alla lavagna tre colonne di altezza diversa, senza una parola. Che cosa dicono? Niente. Scrivi sotto «gatti, cani, merli» e di lato «quanti ne ho visti»: ora parlano. Fategli due domande.',
  'L’alunno appoggia il righello in cima alla colonna e lo segue fino al numero a sinistra. Se la domanda chiede perché, il grafico non basta: si torna al testo.');
add('3:poem-rhyme-simile-repetition', 'G3-755',
  '«In una poesia una cosa può somigliare a un’altra lontanissima, e una parolina le unisce: come. Cercatela, e guardate chi c’è da una parte e chi dall’altra.»',
  'Di’ «Il temporale brontola come…» e fai finire la frase a cinque alunni. Quale vi ha fatto sentire il temporale? E che cosa avevano in comune le due cose?',
  'L’alunno sottolinea «come» e mette una freccia verso le due cose paragonate. Poi si chiede: si somigliano per il colore, per il rumore o per quello che fanno?');
add('3:write-for-a-reader', 'G3-704',
  '«La stessa notizia si può dire a un amico o a un adulto che non si conosce. Il significato resta, le parole cambiano vestito. Oggi fate i sarti.»',
  'Di’ alla classe: «Ehi, mi passi quella?» e poi la stessa richiesta come la faresti a chi dirige un museo. Che cosa è cambiato? Il saluto, il verbo, la parolina gentile. Scrivilo in due colonne.',
  'L’alunno legge la frase immaginando davanti a sé una persona adulta mai vista. Cerca il verbo: se dice «tu», prova a dire «Lei».');
add('3:central-message', 'G3-978',
  '«Una favola è corta, e in fondo lascia un consiglio. Il consiglio non vale soltanto per gli animali. Leggete, guardate come finisce, e poi chiedetevi che cosa ci vuole dire.»',
  'Chiedi: se in una favola c’è una formica, vi aspettate che sia pigra o che lavori? E una volpe? Gli animali delle favole hanno un carattere che tutti conoscono. Poi si legge in silenzio.',
  'L’alunno racconta la fine in una frase. Poi prova ogni morale: va bene per quello che è successo? La frase da copiare è quella che la dimostra.');
add('3:give-and-follow-directions', 'G3-775',
  '«Destra e sinistra dipendono da dove guardate. Mettete il dito sulla porta da cui uscite e camminate con lui. Girate il foglio, se vi aiuta.»',
  'Un alunno si alza e si mette di spalle alla classe. Tutti gli danno indicazioni per arrivare alla lavagna: un passo, gira a destra, due passi. Poi uno parte rivolto verso la classe: che cosa è cambiato?',
  'L’alunno gira il foglio finché la strada che deve fare va in avanti, lontano da lui. Adesso la sua destra è la destra di chi cammina. Poi segna la prima svolta e si ferma.');

// --- i tipi di parole, la frase
add('2:articles-definite-indefinite', 'G2-639',
  '«Chi decide l’articolo è l’inizio della parola che viene dopo: una vocale, una Z, una S con un’altra consonante? Leggete il riquadro e poi ascoltate come suona.»',
  'Scrivi «scoiattolo», «albero», «zebra», «mano». Davanti a ognuna prova l’articolo sbagliato ad alta voce: la classe fa una smorfia e dice quello giusto. Da quale lettera si capiva?',
  'L’alunno copre tutta la parola meno le prime due lettere. Poi cerca nel riquadro che cosa succede con quell’inizio, e solo alla fine guarda se è maschile o femminile.');
add('2:word-classes', 'G2-285',
  '«Nove parole e tre scatole. Un nome si può chiamare, un verbo si può fare, un aggettivo dice com’è. Qualche figura aiuta, e qualche parola deve farcela da sola.»',
  'Scrivi alla lavagna «fischiare», «morbido», «chiave». Fai dire a tre alunni in quale scatola le metterebbero e come l’hanno capito. Il perché conta più della scatola.',
  'L’alunno prova la parola dopo «un», dopo «so…» e dopo «è molto…». Dove entra bene, lì è la sua scatola.');
add('2:word-classes', 'G2-486',
  '«Se il nome diventa plurale, l’aggettivo lo segue. Alcuni aggettivi hanno quattro forme, altri soltanto due. Dite prima la coppia ad alta voce, poi scrivetela.»',
  'Di’ «la pagina bianca» e poi «le pagine…». Lascia finire la classe. Adesso «il sentiero ripido». Poi «la mano gentile»: che cosa ha fatto l’aggettivo di diverso?',
  'L’alunno scrive prima il nome al plurale e si ferma. Poi dice: «sono…» e aggiunge l’aggettivo. Alla fine confronta le ultime lettere.');
add('3:parts-of-speech', 'G3-743',
  '«Preparate le matite colorate che dice il foglio. Poi passate il testo un colore alla volta, dall’inizio alla fine. Chi cerca tutto insieme perde qualcosa per strada.»',
  'Scrivi «Una ragazza alta apre il cancello verde.» Fai il giro dei nomi, poi quello dei verbi, poi gli altri. Quante volte avete letto la frase? Tante quanti sono i colori.',
  'Con un colore solo in mano, l’alunno si fa la domanda di quel colore: è una cosa o una persona? È un’azione? Dice com’è? È una parolina davanti al nome?');
add('3:endings-that-agree', 'G3-452',
  '«Un nome non viaggia mai da solo: articolo e aggettivi vanno d’accordo con lui. Se lui cambia, cambiano tutti. Attenzione a qualche colore testardo, che non cambia mai.»',
  'Scrivi «la vecchia porta cigolante» e chiedi di farne due. Quante parole avete dovuto cambiare? Cerchia le ultime lettere. Poi prova con «rosa», il colore: «il quaderno rosa», «i quaderni…».',
  'L’alunno comincia dal nome e lo mette al plurale. Poi torna all’articolo, e dopo guarda gli aggettivi uno per uno, rileggendo ogni volta tutto il gruppo.');
add('3:comparing-adjectives-adverbs', 'G3-657',
  '«Quando una cosa è più che alta, si dice in una parola sola. Togliete l’ultima lettera all’aggettivo, e poi aggiungete. Con qualcuno serve un’H per salvare il suono: leggete il riquadro.»',
  'Di’ «sottile», «lento», «stanco». La classe li allunga fino al massimo. Scrivi il terzo alla lavagna: se dimentico l’H, come si legge? Provate a dirlo sbagliato, una volta sola.',
  'L’alunno dice la frase «non è solo…, è…issimo» e ascolta. Poi scrive, e rilegge per controllare il suono prima della desinenza.');
add('2:compound-words', 'G2-333',
  '«Una coda piccola cambia la misura: un nome può diventare minuscolo o enorme. Guardate la figura, decidete se è piccola o grande, e poi cercate la coda che suona bene.»',
  'Di’ «libro» e fallo piccolo con le mani, poi grandissimo. Come si chiama adesso? Poi prova con «scarpa». Attenzione: «burrone» è un «burro» grande? No, qualche parola finisce così per conto suo.',
  'L’alunno dice il nome della figura, toglie l’ultima vocale e prova le code a voce bassa: -ino, -etto, -one. Sceglie quella che ha già sentito dire.');
add('2:capitals-special-names', 'G2-726',
  '«Un nome comune vale per tanti, un nome proprio è di uno solo. Chi è unico porta la maiuscola: una persona, una città, un fiume, anche un gatto.»',
  'Scrivi «monte» e chiedi un monte vero; scrivi «cane» e chiedi il nome di un cane dei libri. Fate due colonne. In quale ci vogliono le maiuscole, e perché?',
  'L’alunno legge la frase una parola alla volta e si chiede: di questo ce n’è uno solo, oppure tanti? Se è uno solo, mette un puntino sopra e dopo lo riscrive con la maiuscola.');
add('2:collective-nouns', 'G2-760',
  '«Una parola sola, e dentro ce ne sono tanti: animali, persone, cose. Leggete tutta la frase: sono quelli che ci stanno dentro a dirvi quale parola serve.»',
  'Di’ «pineta»: quanti pini? Tantissimi, e la parola è al singolare. Poi «foglia» e «fogliame», «isola» e «arcipelago»: in quale dei due ci sono tanti? Fatene cercare un’altra alla classe.',
  'L’alunno sottolinea chi c’è dentro il gruppo: navi, pecore, persone… Poi dice l’articolo che sta già scritto davanti al buco: anche lui scarta qualche parola.');
add('2:prefixes', 'G2-376',
  '«Un pezzo messo davanti cambia la parola. “Ri” rifà, “pre” arriva prima, “sotto” sta più in basso. Leggete la spiegazione: dice sempre una di queste tre cose.»',
  'Di’ «scrivere» e mettici davanti «ri». Che cosa fai adesso? Poi «ricominciare» e «prescolastico»: la classe indovina che cosa c’è di mezzo, un’altra volta o un prima. Alla fine «sottoterra».',
  'L’alunno cerca nella spiegazione le parole che tradiscono: «un’altra volta», «in anticipo», «più giù». Poi attacca il pezzo e rilegge la parola intera.');
add('2:synonyms', 'G2-358',
  '«La parola grande ha una quasi gemella là sotto. Le altre le somigliano soltanto da lontano, o non c’entrano. Mettetela in una frase, e poi provate a cambiarla.»',
  'Di’ «La maestra è contenta» e «Il maestro è allegro». Dicono quasi la stessa cosa? E se dicessi «alta»? La frase funziona ancora, ma racconta un’altra cosa: ecco la trappola.',
  'L’alunno inventa una frase corta con la parola grande. Poi legge la stessa frase con ognuna delle altre e tiene quella che non cambia il significato.');
add('2:synonyms~doing-stage', 'G2-374',
  '«“Dice” va bene sempre, e proprio per questo stanca. Ogni frase ha il suo modo di uscire dalla bocca: chi domanda, chi giura, chi ha sonno. Trovate la parola che si sente nella voce.»',
  'Di’ «Andiamo via» in quattro modi: piano, gridando, piangendo, a bocca quasi chiusa. Dopo ogni volta la classe trova il verbo: sussurra, urla… Poi un alunno ne propone un quinto.',
  'L’alunno legge la battuta con la voce giusta, come a teatro. Poi si chiede: che cosa sto facendo mentre parlo? Il verbo è quello.');
add('3:word-fields', 'G3-397',
  '«Ci sono tanti modi di muoversi e tanti modi di usare gli occhi. Ogni parola appartiene a uno dei due campi. Se non la conoscete, provate a farla: il corpo la capisce prima.»',
  'Di’ «scivolare» e fallo fare a due dita sul banco, poi «fissare» e fallo fare a tutti. In quale campo mettereste ciascuna? Poi cercate insieme la differenza fra «camminare» e «marciare».',
  'L’alunno prova la parola dopo «con le gambe» e dopo «con gli occhi». Poi, se vuole, la mette in una frase per vedere se regge.');
add('3:superordinate-words', 'G3-442',
  '«Le parole stanno su una scala: in alto quella che contiene tutti, in basso quella che ne dice uno solo. In mezzo ce n’è una che fa da gradino. Salite e scendete.»',
  'Scrivi «mobile – sgabello» e chiedi chi contiene chi. E in mezzo a «mezzo di trasporto» e «gondola», quale parola ci starebbe? Ogni volta dite: «ogni… è un…». Se la frase regge, il gradino è giusto.',
  'L’alunno dice ad alta voce «ogni … è un …» con due parole. Se si può dire anche al contrario, sono sullo stesso gradino. Se no, ha trovato chi sta sopra.');
add('3:prefix-stem-suffix', 'G3-450',
  '«Oggi le parole si smontano come costruzioni. Un pezzo davanti, uno in mezzo che porta il significato, uno in fondo. Staccate un pezzo e guardate che cosa rimane: è ancora una parola?»',
  'Scrivi «scomodo» e «fioraio». Dove tagliamo la prima? E la seconda? Una perde la testa, l’altra perde la coda. Che cosa significa il pezzo che avete staccato?',
  'L’alunno copre con il dito le prime lettere e legge il resto. Se viene fuori una parola vera, ha trovato il taglio. Con il suffisso copre la fine, e a quello che resta rimette una vocale.');
add('3:root-words-in-context', 'G3-399',
  '«Le parole di ogni cartellino sono parenti: hanno lo stesso pezzo dentro. Ma nella frase ne va bene una sola. Il posto vi dice se serve un nome, un verbo o un aggettivo.»',
  'Scrivi «mare, marino, marinaio» e poi «Il … saluta dal porto». Chi ci sta? E in «un cavalluccio …»? Stessa famiglia, lavori diversi. Che cosa vi ha fatto decidere?',
  'L’alunno legge la frase con il buco e si chiede: qui ci vuole una persona, un’azione o una parola che dice com’è? Poi prova soltanto quelle adatte.');
add('2:verb-forms', 'G2-317',
  '«Un verbo ha sei vestiti, uno per persona. Alcuni sono già nella tabella e vi fanno da modello per gli altri. Prima completate le colonne, poi le frasi.»',
  'Di’ «cantare» e indica te, un alunno, due alunni, tutti: la classe dice io canto, tu canti… Scrivi solo le code alla lavagna: -o, -i, -a. Quali mancano?',
  'L’alunno legge la colonna dall’alto in basso come una filastrocca. Dove si inceppa, guarda la forma già scritta nell’altra colonna e confronta la fine.');
add('2:verb-forms', 'G2-335',
  '«In ogni frase manca il verbo, e il cartellino vi dà soltanto il suo nome, quello che finisce in -are, -ere o -ire. Guardate chi fa l’azione e dategli la forma giusta.»',
  'Scrivi «Noi … la porta (chiudere)». Che cosa ci va? Poi cancella «Noi» e scrivi «Il vento». È cambiata una parola sola, e il verbo che cosa ha fatto?',
  'L’alunno sottolinea chi fa l’azione e lo cambia con io, tu, lui, lei, noi, voi o loro. Poi dice la coppia ad alta voce e la scrive.');
add('2:verb-forms', 'G2-336',
  '«Essere e avere li dite cento volte al giorno, e sono i due verbi più strani di tutti. Completate la tabella con calma, e ricordatevi dove abita l’H.»',
  'Fate un giro veloce: tu dici una persona, «voi», e la classe risponde con i due verbi, «siete, avete». Dopo cinque giri chiedi: in quali forme di avere si scrive una lettera che non si sente?',
  'L’alunno mette la forma in una frase corta: «… fame», «… stanco». Se suona bene, la scrive. Poi controlla soltanto l’accento e le H.');
add('2:verb-forms', 'G2-337',
  '«Tre forme dello stesso verbo, e una sola va d’accordo con chi fa l’azione. Attenzione quando sono in due: due nomi fanno un “loro”.»',
  'Di’ «Il falegname e il fabbro…» e fai continuare con «lavorare». Perché non «lavora»? Sono in due. Poi togli il fabbro: che cosa succede al verbo? Ripeti con un verbo scelto dalla classe.',
  'L’alunno mette una crocetta sopra ogni nome di chi fa l’azione e le conta. Poi sceglie fra lui, lei e loro, e prova la frase.');
add('2:verb-forms', 'G2-338',
  '«Prima si trova il verbo, poi si va a vedere come si chiama da riposato: l’infinito. È il nome che ha nel dizionario, e finisce sempre in uno di tre modi.»',
  'Scrivi «La pioggia batte sul tetto». Qual è il verbo? E come si chiama quando nessuno lo sta facendo? Prova con «mi piace…» oppure «posso…»: la parola che viene dopo è quella.',
  'L’alunno cerca la parola che cambierebbe se fosse «ieri». Quella è il verbo. Poi dice «mi piace…» e scrive quello che viene.');
add('3:perfect-tense', 'G3-656',
  '«Alcuni participi non seguono la strada degli altri: bisogna averli nell’orecchio. Diteli dentro una frase con “ho”, e vi verranno da soli.»',
  'Di’ «mangiare, ho mangiato», poi «scrivere, ho…». Perché non «scrivuto»? Fate una lista dei ribelli che vi vengono in mente, ma lasciate stare quelli del foglio: li troverete da soli.',
  'L’alunno dice «ieri ho…» e lascia uscire la parola senza pensarci troppo. Se non è sicuro, prova due forme a voce alta e sceglie quella che ha già sentito.');
add('3:subject', 'G3-661',
  '«Il soggetto non sta sempre al primo posto: qualche volta arriva in fondo, quando la frase è già partita. Cercate il verbo e chiedetegli: chi? che cosa?»',
  'Scrivi «Nel cortile canta un gallo.» Chi canta? Non il cortile. Poi giratela: «Un gallo canta nel cortile.» Il soggetto si è spostato, ma è sempre lui.',
  'L’alunno sottolinea il verbo in rosso e gli fa la domanda ad alta voce: «Chi…?» La risposta che si trova nella frase è il soggetto. Le parole che dicono dove e quando si lasciano stare.');
add('3:joining-words', 'G3-971',
  '«Una parola piccola tiene insieme due frasi, e decide che cosa c’è tra loro: un motivo, una conseguenza, una condizione, un momento. Leggete tutta la frase prima di scegliere.»',
  'Scrivi «Metto gli stivali … piove» e prova tre parole diverse nello spazio. Quale racconta il motivo? Poi scrivi «… piove, metto gli stivali». È ancora la stessa parola?',
  'L’alunno legge la frase intera con ognuna delle parole e si ferma quando il significato regge. Poi dice perché le altre non vanno.');
add('3:time-words-in-stories', 'G3-746',
  '«Il racconto è caduto dalle scale e le frasi si sono mescolate. Le parole del tempo sono le impronte: seguitele e date i numeri. Poi rileggete tutto nell’ordine che avete trovato.»',
  'Di’ tre frasi in disordine: «Alla fine l’abbiamo mangiata. Prima ho lavato le mele. Poi le ho tagliate.» Quale parola vi ha detto dove metterle? Poi fatene una nuova che cominci con «finalmente».',
  'L’alunno cerca solo la prima e l’ultima e mette i due numeri. Per quelle in mezzo si chiede ogni volta: questo poteva succedere prima di quello?');
add('2:sentence-boundaries', 'G2-274',
  '«Queste frasi si sono vestite in fretta: senza maiuscola e senza punto. Riscrivetele in ordine, e cercate anche i nomi delle persone, che di maiuscola ne vogliono una tutta loro.»',
  'Scrivi «ieri aurora ha trovato una chiave» tutto minuscolo. Un alunno corregge l’inizio, uno la fine. È finita? Manca ancora qualcosa in mezzo: lasciate che lo trovi la classe.',
  'L’alunno fa tre giri sulla frase: l’inizio, i nomi, la fine. A ogni giro cerca una cosa sola, poi riscrive.');
add('2:sentence-boundaries', 'G2-307',
  '«Due frasi si sono incollate. Trovate il punto in cui la prima ha finito di parlare e comincia la seconda. Poi riscrivetele con quello che manca a tutte e due.»',
  'Leggi senza prendere fiato: «il treno è in ritardo aspettiamo sulla panchina». Dove avete sentito che finiva? Metti una barra, poi chiedi a un alunno di scriverle separate.',
  'Leggi tu la riga a voce alta, e l’alunno alza la matita quando sente che una cosa è finita. Cerca i due verbi: di solito ogni frase ha il suo.');
add('3:commas-in-lists', 'G3-768',
  '«Quando chiamate qualcuno per nome, la virgola lo separa dal resto. Se il nome sta all’inizio ne basta una, se sta in mezzo ne servono due. Leggete a voce bassa e sentirete il gradino.»',
  'Scrivi «Ascolta Anna» e «Ascolta, Anna». In quale parlo con Anna e in quale parlo di lei? Una virgola così piccola cambia tutto. Poi mettete «Anna» in mezzo a una frase più lunga.',
  'L’alunno cerchia il nome o la parola con cui si chiama qualcuno. Poi guarda: ha parole da una parte sola o da tutte e due? Lì vanno le virgole.');
add('2:question-words', 'G2-357',
  '«Guardate la figura come investigatori e fatele sei domande. L’inizio è già scritto. Perché e come sono le più difficili, e anche le più belle.»',
  'Mostra un oggetto qualunque dell’aula, per esempio una sedia, e chiedi sei domande che comincino in sei modi. Le risposte oggi non contano: conta che la domanda si possa fare davvero.',
  'L’alunno dice prima una frase su quello che vede: «La bambina legge.» Poi cambia la frase in una domanda con la parola che c’è già sulla riga.');
add('2:question-words', 'G2-356',
  '«Qui la risposta c’è già, e la domanda no. Le parole più scure vi dicono che cosa bisogna chiedere: una persona, una cosa, un posto, un’ora, un numero? Non dimenticate il segno alla fine.»',
  'Di’: «Il sarto cuce la giacca.» Poi ripeti la frase tossendo su «la giacca». Che cosa chiedereste? E se tossissi su «Il sarto»? Due colpi di tosse, due domande diverse.',
  'L’alunno copre con il dito le parole più scure e dice la frase fermandosi lì. La prima parola che gli viene per chiederlo è quella giusta per cominciare.');

// --- scrivere guardando
add('2:describe-a-picture', 'G2-299',
  '«Guardate la figura per un minuto intero, in silenzio. Poi scrivete usando gli inizi che trovate: prima quello che si vede, poi quello che ne pensate. Le parole della scatola sono lì per aiutarvi.»',
  'Disegna alla lavagna un albero, una panchina e una palla. Chiedi tre frasi che comincino con «Nel disegno vedo…» e poi una che cominci in un altro modo. Quale fa immaginare di più?',
  'L’alunno indica una cosa con il dito e ne dice due particolari: dov’è, com’è. Poi lo scrive con l’inizio già pronto.');
add('2:describe-a-picture', 'G2-300',
  '«Oggi nessuno vi dà l’inizio. Scegliete voi da dove partire: da quello che si vede per primo, o da un particolare che gli altri non notano. Bastano poche frasi, ma vostre.»',
  'Mostra una figura grande di un libro e chiedi a tre alunni di cominciare un testo, ognuno con una frase diversa. Non si sceglie la migliore: si guarda quante porte ha la stessa figura.',
  'L’alunno ti racconta la figura a voce, e tu gli ridai la sua prima frase così com’è: «Ecco, scrivi questa.» La seconda comincia con «Vicino» oppure con «Forse».');
add('2:retell-with-starters', 'G2-378',
  '«Quattro vignette raccontano una storia senza parole. Guardatele tutte prima di scrivere. Poi una frase per ogni vignetta: che cosa succede, non soltanto che cosa c’è.»',
  'Mima quattro gesti di fila: prendi il gesso, scrivi, cancelli, ti pulisci le mani. La classe li racconta cominciando con «All’inizio», «Poi», «Dopo», «Alla fine». Ogni frase ha un verbo?',
  'L’alunno copre le altre vignette e ne guarda una. Chi c’è? Che cosa fa? Lo dice ad alta voce e lo scrive subito, prima che gli scappi.');

// --- fogli di riserva
add('3:two-attribute-sort~logic-cabinet', 'G3-351',
  '«Nelle righe resta uguale una cosa, nelle colonne ne resta uguale un’altra. Guardate prima per il lungo e poi dall’alto in basso: la casella vuota deve accontentare tutte e due.»',
  'Disegna un quadrato di quattro caselle: una stella grande, una stella piccola, una luna grande… e la quarta? Da che cosa lo avete capito, dalla riga o dalla colonna?',
  'L’alunno scorre la riga con un dito e dice che cosa non cambia. Poi fa lo stesso con la colonna. Mette insieme le due cose e cerca la figura in basso.');
add('3:logic-grids', 'G3-378',
  '«Gli indizi di oggi dicono soprattutto di no, ma a forza di no si arriva a un sì. Barrate quello che non può essere. Quando in una riga resta una casella sola, quella è sicura.»',
  'Pensa a uno di quattro oggetti in fila sulla cattedra: gesso, gomma, riga, penna. «Non fa polvere. Non ha inchiostro. Non è lungo.» La classe li elimina uno alla volta. L’ultimo non ha bisogno di indizi.',
  'L’alunno copre tutti gli indizi meno uno e lo segna nella griglia. Dopo ogni casella sicura barra il resto di quella riga e di quella colonna.');

// --- le schede calme del mattino che cambiano figura ogni volta (1 January 2027: matematica has taken most of the puzzles)
add('2:describe-a-picture', 'G2-278',
  '«La figura è piena di cose, ma non racconta ancora niente: la storia la mettete voi. Scegliete due o tre cose, non tutte. Gli inizi di frase sono già sulle righe, le parole della scatola aiutano.»',
  'Metti sulla cattedra due oggetti che non c’entrano niente uno con l’altro, per esempio una gomma e una chiave. «Che cosa può succedere a questi due?» Raccogli tre idee, poi chiedi alla prima: e dopo?',
  'L’alunno sceglie una cosa sola della figura. Dov’è? Che cosa le succede? Lo dice a voce bassa, poi scrive la stessa frase dopo il primo inizio.');
add('2:one-sound-several-spellings', 'G2-051',
  '«Qui l’orecchio non basta: due parole suonano quasi uguali e si scrivono in modo diverso. Leggete le parole del riquadro, guardatele bene, poi copritele con una mano e lavorate.»',
  'Fai scrivere con il dito sul banco una parola difficile scelta dalla classe, prima a occhi aperti e poi a occhi chiusi. Chiedi dove sta il pezzo che inganna. Una parola così si impara con gli occhi.',
  'L’alunno scrive la parola in due modi su un foglietto e guarda quale gli sembra di aver già visto. Se non è sicuro, scopre il riquadro, guarda e lo copre di nuovo.');
add('2:verb-tenses', 'G2-059',
  '«Oggi si parla di cose già successe, e il verbo è fatto di due pezzi. Leggete la frase intera prima di rispondere: è chi ha fatto la cosa a dirvi come cambia il verbo.»',
  'Fai una cosa piccola, per esempio chiudi il registro. «Che cosa ho fatto?» Scrivi la risposta e fai trovare i due pezzi del verbo. Poi due bambini fanno un gesto insieme: che cosa cambia nella frase?',
  'L’alunno cerca prima chi fa l’azione: uno o tanti, maschile o femminile? Poi legge la frase a bassa voce con la sua risposta dentro e sente se sta bene.');

module.exports = { loc: 'it', points };

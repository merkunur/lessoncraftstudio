'use strict';
/**
 * Italian substitute lessons (attività di supplenza), la conoscenza del mondo e il sé e l’altro, 5 anni: the texts by worksheet type (it-units-world-k, 2027-01-01). Every text is true of ALL pages of its type (easier, basic, harder): no
 * answer and no picture of one page. The children do not read: the substitute reads everything aloud. She or he is spoken to as «tu»; « … » is what is said to the group. Nothing is tasted, nobody leaves the room, nobody is asked about
 * home, family, faith or feelings. The calm spare sheets that i discorsi e le parole and numeri use too keep the texts of those files (it-litk-weeks.js, it-mathk-weeks.js). Which packs: sub-pool.it-world-k.js.
 */
const fs = require('fs'), path = require('path');
const T = {}, add = (type, say, first, stuck) => { if (T[type]) throw new Error('twice ' + type); T[type] = { say, first, stuck }; };

// --- natura: piante, animali, stagioni
add('K-204',
  '«Certi animali vivono con noi, altri se la cavano da soli. Per ognuno tirate una linea fino al gruppo giusto.»',
  'Sussurra il nome di un animale a un bambino, che lo fa senza voce. Gli altri lo riconoscono e dicono chi gli dà da mangiare: una persona o nessuno? Poi leggi i nomi dei due gruppi, e ogni figura riceve il suo prima che parta la matita.',
  'Chiedi: «Lo incontreresti in cucina o tra gli alberi?» La matita parte soltanto dopo la risposta.');
add('K-209',
  '«Questi animali si sono mescolati. Alcuni abitano dove c’è un contadino, gli altri no. Riportateli dalla loro parte.»',
  'Fai due verbi con il corpo: mungere e nascondersi. Quale animale vi fa venire in mente il primo? E il secondo? Poi leggi i due gruppi e dite insieme i nomi delle figure, una per una.',
  'Copri tutte le figure tranne una. «Qualcuno la sera gli chiude la porta?» Se la risposta è sì, il bambino sa dove tirare la linea.');
add('K-214',
  '«Questa cosa è nata da sola, o l’hanno fatta le persone? Guardate, pensateci e tirate una linea.»',
  'Mostra dalla finestra una nuvola o un filo d’erba, poi metti in mezzo una cosa della sezione. Chi le ha fatte? Lasciali discutere: anche il legno del tavolo una volta era altro. Poi leggi le due parole del foglio e spiegale: nata da sola, fatta dalle persone.',
  'La domanda che aiuta: «C’è una fabbrica che le fa, o crescono, cadono, si trovano per terra?»');
add('K-202',
  '«Il fruttivendolo ha mescolato tutto. Che cosa è frutta e che cosa è verdura? Accompagnate ogni cosa al suo gruppo.»',
  'Giocate un minuto al mercato: «Vorrei un chilo di…» Ogni bambino compra una cosa e dice se la si mangia di solito a fine pranzo o con il sale. Poi leggi i nomi dei due gruppi e nominate le figure.',
  'Molte volte aiuta pensare al pranzo: dolce alla fine, oppure nell’insalata o nella minestra? Se resta un dubbio, chiedetelo a un compagno.');
add('K-964',
  '«Prima di arrivare in cucina, stava attaccata da qualche parte. Dove? Pensate al posto in cui qualcuno l’ha presa.»',
  'Ditelo con il corpo: accucciati per quello che si scava, in ginocchio per quello che si coglie basso, in punta di piedi per quello che sta in alto. Poi nominate le figure e leggi una riga alla volta.',
  'Chiedi: «Serve una pala o una scala?» Il bambino lo fa vedere con le braccia prima di usare la matita.');
add('K-962',
  '«Un albero non è mai lo stesso. Guardate i rami, le foglie e come sono vestiti i bambini: che cosa raccontano?»',
  'Alza le braccia e fai l’albero: tutto pieno, senza niente, con qualcosa che cade, con le gemme che si aprono. Tocca a loro: uno fa un albero, gli altri dicono com’è. Poi guardate il foglio e leggi la consegna.',
  'Guardate prima i vestiti: fa caldo o fa freddo? Poi cercate l’albero che va d’accordo con quei vestiti.');
add('K-963',
  '«Quando fa freddo ogni animale si arrangia a modo suo. Ascoltate bene le frasi: dicono già che cosa cercare.»',
  'E noi, quando fa freddo, che cosa facciamo? I bambini rispondono con un gesto e gli altri indovinano. Poi nominate gli animali del foglio e leggi le frasi piano, due volte ciascuna.',
  'Rileggi la frase e fermati su un solo particolare, per esempio dove vive. Poi si va a guardare una figura alla volta.');
add('K-745',
  '«Ecco che cosa è caduto dai rami in autunno. Guardate la forma: piatta e sottile, oppure tonda e dura?»',
  'Disegna con il dito nell’aria una foglia con il suo gambo, poi un guscio. Quale dei due vola e quale rotola? Poi guardate le figure e leggi tu da quale albero viene ciascuna.',
  'Chiedi: «Potrebbe nascerne una pianta?» Oppure: «Ci vedi le righe, come sul dorso della mano?»');
add('K-322',
  '«Ogni disegno appartiene a un momento dell’anno. Partite dal puntino e portatelo nella sua stagione.»',
  'Dite insieme i nomi delle quattro stagioni, ognuno con il suo gesto: un brivido, un’annusata, un ventaglio, un passo sulle foglie secche. Poi leggi i nomi sulle quattro scatole e guardate la prima figura: quale gesto le sta bene?',
  'Chiedi: «Là fuori, con questa cosa, come saresti vestito?» La giacca o la maglietta indicano la strada.');
add('K-205',
  '«I piccoli hanno perso il loro grande. Qualcuno gli somiglia, qualcuno quasi per niente. Riportateli a casa con una linea.»',
  'Dite il nome di un animale grande e chiedi come si chiama il suo piccolo. Ci sono nomi buffi: se nessuno li sa, dilli tu. Poi il dito prova la prima strada, e soltanto dopo la matita.',
  'Guardate le orecchie, il becco, la coda: quale particolare hanno tutti e due?');
add('K-973',
  '«Nel giardino vive gente minuscola. Guardate bene sotto la pancia: con che cosa si muove?»',
  'Camminate come chi ha due gambe, poi in due come chi ne ha quattro, poi in tre. E chi non ne ha? Si striscia per un momento. Poi si guarda il primo animale e si contano le zampe con la punta della matita.',
  'Una zampa, un puntino: così non si conta due volte la stessa. Se non c’è niente da contare, anche questa è una risposta.');
add('K-996',
  '«Qualcuno, in questo foglio, cambia così tanto che alla fine non si riconosce più. Ascoltate e cercatelo.»',
  'Provate quattro posizioni in disordine: leggeri con le ali, rotondi e fermi, chiusi in un sacco, lunghi e affamati. Poi guardate le figure: da quale si comincia? Leggi la consegna.',
  'Copri tutte le figure meno una. «Che cosa sta facendo: mangia, aspetta, vola?» Poi scoprine un’altra.');
add('K-972',
  '«Nell’orto ogni lavoro ha il suo momento. Guardate e decidete voi, come chi ci lavora tutti i giorni.»',
  'Mimate un lavoro dell’orto senza dire quale. I bambini lo indovinano e lo fanno con te. Poi dite che cosa si fa in ogni figura e leggi la consegna.',
  '«Questo lo puoi fare se il vaso è ancora vuoto?» Il bambino mima il lavoro e cerca quello che viene subito dopo.');
add('K-215',
  '«Un uccellino e un bambino hanno cose diverse che fanno lo stesso lavoro. Guardate bene a chi appartengono.»',
  'Un bambino fa il passero che si sveglia, un altro fa il bambino che si sveglia. Che cosa fanno tutti e due? Poi nominate le figure e leggi la prima riga.',
  'Il bambino tocca su di sé la parte che nella figura fa lo stesso lavoro. Se su di sé non c’è, è un indizio anche quello.');

// --- corpo e salute
add('K-003',
  '«Questo burattino si muove come noi. Mettetevi come lui, poi si lavora sul foglio.»',
  'Di’ tre posizioni e tutti le fanno: sul tappeto, in piedi, con le mani dove vuoi tu. Poi scambiate: un bambino si mette in posa e gli altri lo copiano. Adesso guardate il burattino del foglio.',
  'Davanti al foglio il bambino prova la posizione. Le forbici hanno la punta tonda e lavorano un tavolo alla volta; i pezzi si appoggiano, si guardano e solo dopo si incollano.');
add('K-355',
  '«Come facciamo a sapere com’è il mondo? Con il corpo. Guardate ogni figura: quale parte vi serve per accorgervene?»',
  'Batti le mani, apri un libro, passa una mano sul tappeto. Ogni volta: «Con che cosa ve ne siete accorti?» Poi nominate le figure e cercate la prima strada con il dito.',
  'Chiedi di chiudere gli occhi, oppure di tapparsi le orecchie: te ne accorgeresti lo stesso?');
add('K-096',
  '«Il cuore lavora sempre, ma non sempre allo stesso modo. Guardate che cosa fanno i bambini delle figure e pensate al vostro.»',
  'Una mano sul petto, da seduti. Poi venti saltelli e di nuovo la mano. Che cosa è cambiato? Chi non vuole saltare batte i piedi. Poi leggi una riga del foglio alla volta.',
  'Fai fare al bambino, per pochi secondi, quello che si vede nella figura. Poi chiedigli che cosa sente sotto la mano.');
add('K-001',
  '«Il nostro corpo si piega soltanto in certi punti. Trovateli prima su di voi e poi nel foglio.»',
  'Camminate come chi ha le gambe di legno, poi normalmente. Che cosa si piega? Toccate quel punto e ditene il nome. Fate lo stesso con le braccia e con le mani. Poi leggi un colore alla volta dalla pagina «Per l’insegnante».',
  'Il bambino si mette come nella figura e cerca con un dito dove c’è la piega. Poi guarda di nuovo il foglio.');
add('K-968',
  '«I denti si puliscono anche quando non li guarda nessuno. Ma da che cosa si comincia? E poi?»',
  'Ognuno prende uno spazzolino che non c’è e si lava i denti per il tempo di una canzone corta. Fate insieme anche quelli dove non si arriva facilmente. Poi guardate il foglio e leggi la consegna.',
  'Il bambino lo mima un’altra volta, lentamente, e racconta che cosa sta facendo. Poi cerca la figura che gli somiglia.');
add('K-380',
  '«Ogni bambino sta per fare qualcosa per il suo corpo. Di che cosa ha bisogno? Unite con una linea.»',
  'Mima, senza parlare, tre cose che si fanno quando ci si veste: infilare i calzini, abbottonare la giacca, allacciare una scarpa. I bambini le indovinano. Poi guardate che cosa fa il primo bambino del foglio.',
  'Chiedi di fare il gesto della figura: che cosa dovrebbe esserci nella mano? Poi il dito va a cercarlo.');
add('K-991',
  '«Se ci si veste nell’ordine sbagliato si ride, ma non si esce. Che cosa si mette per primo?»',
  'Vesti un pupazzo per finta nell’ordine sbagliato e fatti correggere. Poi i bambini mimano come si vestono, un capo alla volta, e dicono che cosa stanno facendo. Leggi la consegna.',
  'Chiedi: «Questo può stare sotto quest’altro?» Le figure ritagliate si mettono in fila sul tavolo, e la colla arriva soltanto alla fine.');

// --- il tempo che fa, luce, materiali
add('K-207',
  '«Qualcuno ha svuotato due armadi nello stesso mucchio. Dove va ogni vestito: con il caldo o con il freddo?»',
  'Tremate, poi sventolatevi. «Che cosa vi mettete?» I bambini si vestono per finta, prima per un tempo e poi per l’altro. Poi leggi le due parole del foglio e dite i nomi delle figure.',
  'La domanda giusta è: «Copre tanto o copre poco?» Poi il bambino tira la linea.');
add('K-690',
  '«Prima di uscire si guarda fuori. Che tempo fa nella figura? E allora, che cosa ci serve?»',
  'Andate alla finestra, o guardate verso la finestra, e descrivete il tempo di oggi in tre parole. Che cosa avete addosso per questo motivo? Poi guardate il tempo sul foglio e leggi la domanda.',
  'Metti il bambino dentro la figura: «Sei lì fuori. Che cosa ti dà fastidio: il bagnato, il freddo, il caldo?»');
add('K-211',
  '«Immaginate di toccare queste cose piano, con un dito solo. Scottano, scaldano o sono fredde?»',
  'Di’ una cosa per volta e tutti rispondono con il corpo: un brivido per il freddo, un soffio sulle dita per il caldo. Poi leggi le due parole del foglio e date un nome a ogni figura.',
  'Racconta una situazione: «Ce l’hai in mano. Vuoi i guanti oppure vuoi soffiarci sopra?»');
add('K-101',
  '«Con ogni tempo si può fare qualcosa con il corpo. Guardate che tempo fa e guardate che cosa fanno i bambini.»',
  'Annuncia il tempo come alla radio. A ogni annuncio i bambini inventano un movimento adatto e lo fanno sul posto. Poi guardate il primo segno del foglio e leggi che tempo fa.',
  'Nascondi le figure dei bambini e lascia soltanto il tempo: «Qui fuori che cosa faresti?» Poi si scopre e si cerca.');
add('K-041',
  '«Se incliniamo un vassoio, certe cose scappano via e altre restano come sono. Immaginatelo bene.»',
  'Tieni in mano un libro piatto e mettici sopra una gomma: inclinalo appena. Che cosa fa? E se sopra ci fosse la minestra? I bambini lo mostrano con le mani. Dite il nome delle quattro figure, poi leggi la consegna.',
  '«Ti serve un bicchiere per tenerlo, o bastano le dita?» Di solito la risposta basta.');
add('K-099',
  '«Le dita sanno cose che gli occhi non sanno. Com’è, se ci passi sopra la mano?»',
  'Prima si tocca davvero: il tavolo, il tappeto, la suola di una scarpa. Una mano va piano avanti e indietro. Che parola usereste? Poi leggi una domanda del foglio alla volta.',
  'Cercate nella stanza una cosa che al tatto somigli a quella della figura e fategliela toccare.');
add('K-054',
  '«Metto una cosa davanti agli occhi: vedo ancora che cosa c’è dietro, oppure no? Guardate bene ogni figura.»',
  'Nascondi la tua mano dietro un cuscino, poi dietro una busta trasparente. «Quante dita vedete?» Provate con altre due cose della sezione. Poi leggi la prima domanda.',
  'Se nella stanza c’è una cosa simile a quella della figura, il bambino ci guarda attraverso. Se non c’è, la immagina davanti al proprio naso.');
add('K-997',
  '«Quando è buio, chi guida deve poterci vedere. Certe cose si accendono appena arriva la luce, altre no.»',
  'Fate un po’ di penombra. Che cosa si vede ancora nella stanza e che cosa è sparito? Cercate una cosa chiara e una scura e mettetele vicine. Poi dite i nomi delle figure e leggi la domanda.',
  'Strizzate gli occhi fino a vedere quasi niente: quale delle figure resta? Quella è una buona traccia.');
add('K-967',
  '«La torcia si avvicina e si allontana, e l’ombra cambia. Guardate dove sta la torcia: com’è l’ombra sul muro?»',
  'Accendi una torcia o la luce del telefono e tienila ferma, rivolta al muro. Metti la mano davanti, prima vicino alla luce, poi lontano. Che cosa fa l’ombra? I bambini lo dicono, poi leggi una riga del foglio alla volta.',
  'Rifate la prova della figura con la mano e la torcia: vicina o lontana? Poi il bambino guarda il muro e sceglie.');
add('K-703',
  '«La stessa cosa può scaldarsi o restare fresca: dipende da dove sta. Guardate dov’è il sole e dov’è l’ombra.»',
  'Chiedete alla vostra pelle: com’è stare in giardino a mezzogiorno? E sotto un tetto? I bambini lo mostrano con il corpo. Poi leggi una riga alla volta, e nella figura si cerca prima di tutto il sole.',
  'Il bambino indica dove arriva la luce e dove non arriva. Poi immagina di appoggiarci la mano.');
add('K-704',
  '«Oggi nel foglio fa caldissimo. Dove si sta meglio? E che cosa aiuta?»',
  'Fatevi aria con un foglio, tutti insieme. Poi, sul tappeto, costruite un riparo con due sedie e un telo: com’è lì sotto? Adesso si guarda la scheda.',
  'Chiedi: «Se tu fossi lì, dove ti siederesti?» La prova con il ghiaccio, se il foglio la chiede, resta per l’insegnante che torna.');
add('K-097',
  '«In alto c’è sempre qualcosa. Certe cose ci stanno da sempre, altre le abbiamo mandate su noi. Alzate il naso e poi guardate il foglio.»',
  'Di’ il nome di una cosa che sta in alto: chi la conosce la disegna nell’aria. Qualcuno l’ha costruita, o c’era già? Poi leggi la consegna della scheda.',
  '«Prima delle persone c’era già, o qualcuno l’ha costruita?»');
add('K-208',
  '«Certe cose appartengono alla notte, altre al giorno. Ascoltate che cosa vi fanno venire in mente.»',
  'Batti una volta le mani: è giorno, tutti si muovono. Due volte: è notte, tutti giù. Ogni volta un bambino dice chi è sveglio adesso. Poi leggi «giorno» e «notte» sul foglio e date i nomi alle figure.',
  'Chiedi: «Con questa cosa vicino, apriresti le tende o le chiuderesti?»');

// --- a che cosa serve, come si muove
add('K-748',
  '«Ogni lavoro vuole la cosa giusta. Guardate che cosa bisogna fare e scegliete.»',
  'Prova a fare un lavoro con la cosa sbagliata: disegnare con un cucchiaio, spazzare con un libro. Lascia che i bambini ti fermino. Che cosa ti serviva? Poi dite i nomi delle figure e leggi la prima riga.',
  'Il bambino fa il gesto con le mani vuote. Guardate le dita: che cosa tengono?');
add('K-694',
  '«Le cose non si muovono da sole: qualcuno le manda via da sé oppure se le porta vicino. Guardate bene le mani.»',
  'Muovete una sedia in due modi: una volta standole dietro e una volta standole davanti. Come si chiamano i due gesti? Fateli tutti nell’aria. Poi leggi la prima riga e guardate le mani del bambino.',
  'Chiedi: «Il bambino è davanti o è dietro? Dove va la cosa?» Il bambino rifà il gesto accanto al tavolo.');
add('K-994',
  '«I pompieri stanno per partire. Che cosa devono avere con sé? E che cosa possono lasciare a casa?»',
  'Preparatevi a partire tutti insieme: la giacca pesante, gli stivali, e via sul posto. «Che cosa dobbiamo fare quando arriviamo?» Raccogli due idee, poi dite i nomi delle figure e leggi la domanda.',
  'Per ogni figura: «Con questa che cosa farebbero?» Se il bambino non trova nessun uso, la figura resta a casa.');
add('K-987',
  '«Con la farina si fanno tante cose buone, ma ci vuole pazienza. Guardate le figure: a che punto siamo?»',
  'Immaginate di avere le mani nella farina: è fredda, è morbida, si attacca? Un bambino fa un gesto di cucina e gli altri lo indovinano. Poi guardate le figure, raccontate che cosa si vede in ognuna e leggi la consegna.',
  'Mettete un dito su due figure e chiedi: «Questo si può fare se quest’altro non è ancora fatto?» Le figure ritagliate cambiano posto sul tavolo finché la fila convince.');
add('K-797',
  '«L’uva ha fatto un viaggio. Guardate le figure e raccontatelo.»',
  'Ognuno stacca un acino che non c’è e lo assaggia: è dolce, è aspro, schizza? Poi ogni bambino dice che cosa vede in una figura, senza dire ancora se viene prima o dopo.',
  'Guardate due figure soltanto e chiedi dov’è l’uva in ciascuna. Le figure ritagliate si spostano sul tavolo prima di incollarle.');

// --- a scuola
add('K-149',
  '«Ogni cosa ha il suo gancio. Cercate la figura uguale e accompagnatela.»',
  'Mostra una scarpa e chiedi di trovare la compagna. Come avete fatto a riconoscerla? Poi leggi la consegna: si guarda il primo cartellino e si cerca il suo gancio con il dito.',
  'Il dito resta sul cartellino e gli occhi passano da un gancio all’altro: «Uguale? No. Uguale?»');
add('K-960',
  '«Nella vostra sezione ci sono delle regole che conoscete bene. Io sono qui da poco: fatemele vedere.»',
  'Un bambino mostra una regola senza parlare, gli altri la dicono. Fatene tre. A che cosa serve? Poi dite insieme che cosa vuol dire ogni cartello, e leggi la prima frase del foglio.',
  '«Che cosa succede in questa figura? Quale cartello lo ricorderebbe?»');
add('K-981',
  '«In una scuola ogni stanza serve a qualcosa. Ascoltate che cosa voglio fare e ditemi dove devo andare.»',
  'Fai tre gesti: appendere la giacca, versare l’acqua nel bicchiere, salutare chi entra. Per ognuno i bambini indicano da che parte si va nella loro scuola. Dopo leggi il foglio, una riga alla volta.',
  'Torna alla vostra scuola: «Qui da voi, dove si fa?» Poi cercate la stanza che le somiglia.');
add('K-961',
  '«Una scuola funziona perché ci lavorano tante persone. Guardate chi c’è e ascoltate che cosa fa.»',
  'Di’ che cosa si sente o si vede al mattino: un cancello che si apre, un pavimento pulito, un profumo di sugo. «Chi è stato?» I bambini dicono i nomi che conoscono. Poi leggi chi c’è sul foglio, una riga alla volta.',
  'Guardate che cosa tiene in mano e come è vestita la persona della figura. Poi rileggi la riga.');
add('K-871',
  '«Chi riordina fa un regalo al prossimo che gioca. Guardate il cartello di ogni scatola.»',
  'Metti tre giochi della sezione sul tappeto. Ognuno torna a casa sua: chi lo sa indica, chi lo porta cammina. Come si capisce qual è la casa? Sul foglio leggi i quattro cartelli, poi una riga alla volta.',
  'Il dito passa dalla cosa ai cartelli, uno per uno: «Qui dentro ce ne sono altre così?» Il colore non conta.');
add('K-807',
  '«Un bambino vorrebbe giocare con gli altri. Guardate che cosa succede, un passo dopo l’altro.»',
  'Con due pupazzi che giocano e uno che resta a parte chiedi: «Come starà, quello là? E gli altri due se ne sono accorti?» I bambini parlano con la voce del pupazzo. Leggi la storia della pagina «Per l’insegnante», poi date i fogli.',
  '«Che cosa è già successo in questa figura? E che cosa deve ancora succedere?» Il bambino rifà la scena con i pupazzi, poi scrive il numero.');
add('K-103',
  '«Ascoltate ogni frase fino in fondo. È giusta per tutti, o lascia fuori qualcuno?»',
  'Ogni bambino mostra con i gesti un gioco che ha fatto questa settimana, e chi vuole lo fa con lui. Non si commenta la scelta di nessuno. Poi leggi una frase del foglio alla volta.',
  'Rileggi la frase piano e guardate la figura: «Vale davvero per tutti?» Chi non è d’accordo dice perché, e lo si ascolta.');
add('K-969',
  '«A tavola nessuno resta senza. Guardate quanti sono i bambini e guardate che cosa c’è.»',
  'Chiama quattro bambini e dai un foglio a ognuno, uno alla volta. Ne avanza uno? Ne manca uno? Poi rifatelo con tre fogli. Adesso leggi la prima domanda del foglio e guardate la tavola.',
  'Un dito su un bambino e un dito su una cosa: si va avanti a coppie finché qualcuno, o qualcosa, resta solo.');
add('K-852',
  '«Ognuno fa le cose a modo suo, e certe volte c’è una cosa che aiuta. Guardate bene questi bambini.»',
  'Chiedi di arrivare al muro, ognuno come vuole. Quanti modi avete trovato? Erano tutti buoni: il muro lo avete toccato. Poi guardate il foglio e leggi una domanda alla volta.',
  'Guardate soltanto il bambino della riga: che cosa porta addosso, o che cosa ha vicino? Poi il dito cerca la stessa cosa a destra.');

// --- lo spazio e le cose
add('K-089',
  '«Ascoltate bene le parole che dicono dove: il foglio è tutto qui.»',
  'Due bambini in piedi e tu li sposti con le parole: uno accanto all’altro, uno più in là, uno tra due. Gli altri controllano. Poi leggi la prima domanda e guardate la figura per intero.',
  'Rifate la figura con tre pupazzi sul tavolo e rileggi la domanda guardando i pupazzi.');
add('K-183',
  '«Qualcuno ha nascosto un tesoro in giardino, e noi abbiamo soltanto le parole per trovarlo.»',
  'Nascondi un fazzoletto nella stanza mentre tutti guardano il soffitto. Di’ dov’è, con una frase sola. Chi lo trova lo nasconde di nuovo e dice la frase. Poi guardate il giardino del foglio e leggi la strada dalla pagina «Per l’insegnante», una tappa alla volta.',
  'Ripeti soltanto la parola che dice dove, e mostrala con le mani: sopra, accanto, dietro. Chi disegna la strada la fa prima con il dito.');
add('K-377',
  '«Le stesse cose, guardate dall’alto, sembrano altre. Siete uccelli: che cosa vedete là sotto?»',
  'Metti una tazza per terra. I bambini la guardano da seduti e poi in piedi, con la testa proprio sopra. Che cosa è sparito? Che cosa si vede adesso? Si continua sul foglio.',
  'Chiedi com’è il bordo della cosa, guardata da sopra: tondo, lungo, quadrato? Poi cercate quella forma.');
add('K-206',
  '«Chi può stare in aria e chi no? Guardate le figure una per una e decidete.»',
  'Di’ una parola alla volta: se quella cosa può volare si alzano le braccia, altrimenti si tocca terra. Qualche volta prova a ingannarli. Poi leggi i due gruppi del foglio e date i nomi alle figure.',
  'Chiedi: «Che cosa la tiene su: le ali, un motore, il vento?» Se non c’è niente, resta a terra.');
add('K-210',
  '«Per viaggiare ci sono tante strade: una ha l’asfalto, una le onde, una le nuvole. Dove va ciascun mezzo?»',
  'Un bambino sceglie un mezzo e lo fa con il corpo e con il rumore. Gli altri dicono dove sta viaggiando. Dopo tre viaggi leggi le tre parole del foglio e date i nomi alle figure.',
  'Guardate sotto: ci sono ruote, c’è uno scafo, ci sono ali? Quando ha deciso, il bambino tira la linea.');
add('K-976',
  '«Una cosa rotta non è per forza da buttare. Guardate che cosa le è successo: che cosa ci vuole?»',
  'Fai cadere una torre di costruzioni: si è rotta per sempre? Chiedi come si rimette insieme e fatelo. Poi leggi la prima riga e guardate che cosa si è rotto.',
  'Chiedi che cosa manca alla cosa della figura, oppure che cosa si è aperto. Poi il bambino fa il gesto di chi la aggiusta: che cosa tiene in mano?');
add('K-305',
  '«C’è chi cambia casa e prepara uno scatolone. Ascoltate la storia e guardate le figure.»',
  'Leggi la storia della pagina per l’insegnante, piano, una volta sola. Poi guardate una cosa grande e una piccola della stanza: entrerebbero in uno scatolone? Nessuno deve raccontare di casa sua.',
  'Con le braccia fai vedere quanto è grande uno scatolone. «Ci sta? E qualcuno riuscirebbe a portarla fuori in braccio?»');
add('K-779',
  '«A tavola ci si aiuta con cose diverse, e va bene così. Guardate che cosa c’è da mangiare.»',
  'Mangiate per finta una cosa che scotta, poi una che si sbriciola, poi una che macchia. Come si muovono le mani? Poi leggi il foglio, una domanda per volta.',
  'Il bambino mima il boccone: che cosa resterebbe nel piatto se usasse quella figura? In questa scheda ogni cosa a destra serve una volta sola.');
add('K-213',
  '«Ogni persona, qui, ha lasciato in giro il suo attrezzo. Riportateglielo con una linea.»',
  'Mima un lavoro con il suo attrezzo in mano, ma l’attrezzo non c’è. Gli altri dicono che cosa manca. Poi cambiate: il lavoro lo sceglie un bambino o una bambina, e ogni lavoro va bene per tutti.',
  'Chiedi: «Che cosa fa questa persona tutto il giorno? E con che cosa?»');
add('K-173',
  '«Oggi si esce restando seduti. Ascoltate che cosa si fa là e ditemi dove siamo.»',
  'Racconta un posto soltanto con i rumori: voci, acqua, pagine che si girano. I bambini dicono dove potrebbe essere. Poi leggi i nomi dei tre posti e, una alla volta, le righe del foglio.',
  'Chiedi: «Là dentro si parla piano o forte? Si compra, si legge, si gioca?»');
add('K-982',
  '«Il nostro Paese non è uguale dappertutto. Guardate il terreno, le case, l’acqua: dove siamo?»',
  'Disegna nell’aria con il braccio una linea piatta, poi una che sale a punta, poi una che ondeggia. Che posto vi fa pensare ognuna? Poi leggi i nomi dei quattro paesaggi e una riga del foglio alla volta.',
  'Scegliete un particolare solo della figura e chiedi: «Dove l’ho già visto?»');

// --- ieri e oggi
add('K-105',
  '«Queste cose lavoravano tanto tempo fa. Che cosa facevano? E oggi, chi fa quel lavoro al posto loro?»',
  'Mima chi si scalda le mani davanti al camino. I bambini indovinano: e oggi, da dove arriva il caldo? Distribuisci il foglio e leggi una riga alla volta.',
  'Fate insieme il lavoro con le mani, come una volta. Poi il dito passa sulle figure di oggi: «Questa fa lo stesso?»');
add('K-716',
  '«I bisnonni facevano le stesse cose che facciamo noi, ma con altri oggetti. Guardate a che cosa servivano.»',
  'Mima una cosa che si fa da sempre: spazzare il pavimento, cucire un bottone, macinare il caffè. I bambini ti dicono come si fa oggi. E quando non c’era la corrente? Poi ognuno prende il suo foglio, e tu leggi la prima riga.',
  'Prima si dice a che cosa serve la cosa della figura. Poi si cerca l’altra che fa lo stesso lavoro.');
add('K-072',
  '«Una cosa è già successa, una succede adesso, una deve ancora venire. Ascoltate bene le parole.»',
  'Batti le mani dietro la schiena: era prima. Davanti: è adesso. In alto e in avanti: sarà domani. Di’ tre frasi sulla giornata a scuola e i bambini rispondono con il gesto. Poi leggi il foglio.',
  'Rileggi la frase e fermati sul verbo: «È andato… andrà…» Il gesto delle mani aiuta a decidere.');
add('K-095',
  '«Certe cose sono successe così tanto tempo fa che nessuno dei nostri nonni le ha viste. Guardate chi c’è nel foglio.»',
  'Un passo indietro: siamo di nuovo piccolissimi. Tre passi: i nonni sono bambini. Ancora tanti passi, fino al muro: non c’è più nessuno che conosciamo. Poi guardate le figure, una per una, e leggi la consegna.',
  'Chiedi: «Con questa persona potresti parlare, oggi?» oppure: «Chi ce lo ha raccontato?»');

// --- stare insieme
add('K-301',
  '«A volte un guaio succede da solo, a volte qualcuno lo voleva. Guardate le mani e i piedi, non soltanto il guaio.»',
  'Con il gomito fai cadere un foglio dal tavolo. «L’ho fatto apposta?» Poi fallo cadere guardandolo bene. Che cosa è diverso? E in tutti e due i casi, che cosa si fa dopo? Guardate le due facce del foglio, poi leggi una riga alla volta.',
  'Chiedi: «Dove stava guardando? Che cosa voleva fare?» Nel foglio si parla di altri bambini, mai di quelli della sezione.');
add('K-870',
  '«Nessuno riesce subito. Guardate a che punto è questo bambino.»',
  'Prova a far stare in piedi un libro sul suo bordo e sbaglia due volte. «Uffa, non ci riesco… ancora.» Chiedi un consiglio e riprova. Poi leggi la consegna e guardate le figure, una fila alla volta.',
  'Guardate la faccia e le mani del bambino della figura: sta cominciando, ha un guaio o ce l’ha fatta?');
add('K-786',
  '«Prima di aiutare si guarda di che cosa ha bisogno l’altro. Ascoltate che cosa è successo.»',
  'Cerca di piegare senza aiuto una coperta grande o di spostare un tavolo. «Chi mi dà una mano?» Chiedi anche: «Come la vuoi, la mano?» Poi leggi la prima riga e guardate la figura.',
  'Il bambino dice prima qual è il guaio. Poi: «Che cosa vorresti tu, al suo posto?»');
add('K-212',
  '«Di certe cose non si può fare a meno, di altre si può, anche se sono belle. Dove va ognuna?»',
  'Racconta che si parte con uno zaino piccolo. Mostra con le mani una cosa per volta: questa la portiamo per forza? I bambini decidono con il pollice. Sul foglio leggi le due parole, poi date i nomi alle figure.',
  'Chiedi: «Se per tre giorni non ci fosse, come staresti?» Volere una cosa bella va benissimo: il foglio non la toglie a nessuno.');
add('K-817',
  '«Senza soldi, ma con qualcosa da offrire: qui si fa uno scambio, e c’è una regola uguale per tutti.»',
  'Tu hai una matita e un bambino ha un foglio. Vi guardate, vi chiedete se va bene, scambiate. Che cosa hai adesso tu? Rifatelo con altre due coppie. Poi leggi la prima riga del foglio: lì c’è la regola.',
  'Cose vere sul tavolo: il bambino fa lo scambio con te, una volta, poi un’altra, e mette da parte quello che ha ricevuto.');
add('K-369',
  '«Siamo sul marciapiede, per mano a un adulto. Guardate quale luce è accesa: che cosa facciamo?»',
  'Alza un cubo o un foglio colorato per volta. Sul posto, i bambini fanno quello che dice la luce. All’ultimo giro il semaforo lo fa un bambino. Poi guardate il primo semaforo del foglio e leggi le parole della sua riga.',
  'Chiedi dove si trova la luce accesa: in alto, in mezzo o in basso? Poi il bambino fa vedere con il corpo che cosa fa.');
add('K-803',
  '«Prima di partire ci si prepara. Guardate come si viaggia e cercate quello che protegge.»',
  'Ci si prepara per finta: qualcosa in testa, qualcosa sulle spalle, e a ogni chiusura i bambini fanno «clic» con la voce. Perché non si parte prima del clic? Adesso leggi una riga alla volta.',
  'Chiedi: «Quale parte del corpo bisogna proteggere qui?» Poi si guarda quale figura la copre o la tiene ferma.');
add('K-784',
  '«In alto c’è una chitarra che qualcuno ha costruito da sé. Guardatela bene: di che cosa è fatta?»',
  'Suonate un’orchestra invisibile: qualcuno batte, qualcuno soffia, qualcuno tocca le corde. Poi guardate la chitarra del foglio e dite il nome di ogni figura qui sotto. Leggi la consegna.',
  'Il dito va su una parte della chitarra: «Con che cosa l’hanno fatta?» Poi il bambino cerca quella cosa tra le figure.');
add('K-084',
  '«Una storia si può suonare. Ascoltate bene: c’è chi fa un rumore grosso e chi un rumore appena appena.»',
  'Con le dita sul tavolo fate un suono piccolissimo, poi con le mani aperte uno più grosso. Adesso leggi due volte la storia della pagina «Per l’insegnante»: la seconda volta i bambini la suonano. Poi date il foglio e rileggila un pezzo per volta.',
  'Il bambino fa il rumore della figura con la voce o con le mani, e sente da solo quanto è forte.');
add('K-791',
  '«Ci si può salutare in tante lingue e anche senza parole. Ascoltate e guardate chi saluta.»',
  'Salutatevi in tre modi: con la mano, con la testa, con una parola che la sezione conosce già. Chi vuole ne insegna un’altra, e tutti la ripetono. Poi leggi la consegna del foglio, con calma.',
  'Dite di nuovo i saluti, uno alla volta, piano: un saluto, un palloncino.');

// --- i fogli tranquilli che soltanto queste lezioni usano
add('K-408',
  '«I piccoli si sono allontanati. Ogni strada porta da qualcuno: trovate quella giusta.»',
  'Prima il dito, poi la matita. Partite insieme dal primo piccolo e fermatevi al primo incrocio: da che parte? Chi arriva a un muro torna indietro, ed è normale.',
  'Il bambino copre con la mano la parte del labirinto che non gli serve ancora.');
add('K-147',
  '«Questa corona è fatta di cose che si ripetono. Girateci intorno con il dito e dite i nomi: che cosa manca?»',
  'Fate una corona di bambini con due gesti che si alternano: mani in alto, mani sulle ginocchia. E chi viene dopo? Poi il dito gira intorno alla corona del foglio.',
  'Dite i nomi ad alta voce, sempre più in fretta: quando c’è il buco, spesso la bocca sa già che cosa viene.');
add('K-418',
  '«Questo disegno è fatto solo di trattini. Passateci sopra e diventa vero.»',
  'Camminate in fila su una strada che non si vede: dritta, poi con una curva. Poi il dito ripassa la linea più lunga del foglio, senza fretta.',
  'Girate il foglio finché la linea è comoda per la mano. Ci si può fermare e ripartire dallo stesso punto.');
add('K-419',
  '«C’è un disegno grande, tutto da girare intorno. Partite dal pallino e andate piano piano, come una carezza.»',
  'Nell’aria, con tutto il braccio, disegnate una curva lunga quanto voi. Poi più piccola, con il dito sul tavolo. Poi si comincia dal pallino.',
  'Il bambino ripassa un pezzo, alza la matita, respira, e riparte da dove si è fermato.');
add('K-420',
  '«Nella cornice c’è il disegno finito. Guardatelo bene, poi ripassate quello uguale lì accanto.»',
  'Guardate la cornice per dieci secondi e poi copritela con la mano. Che cosa vi ricordate? Scoprite e controllate. Poi la matita parte.',
  'Indicate insieme una parte nella cornice e la stessa parte accanto. Si ripassa soltanto quella, poi la prossima.');
add('K-421',
  '«Oggi le matite vanno in giostra: dal pallino, tutto intorno, e si torna al pallino.»',
  'Girate un braccio come una ruota, poi il polso, poi un dito. Da che parte gira la freccia del primo disegno? Tutti la seguono nell’aria.',
  'Mano nella mano si fa un giro insieme, se il bambino è d’accordo. Il secondo giro lo fa da solo.');
add('K-422',
  '«Le frecce dicono da che parte andare: giù, di lato, in obliquo. Una colonna alla volta.»',
  'Tutto il corpo fa la linea: dritti come pali, sdraiati, appoggiati di lato. Poi il dito prova la prima colonna.',
  'Piegate il foglio in modo che si veda una sola colonna.');
add('K-426',
  '«Ogni disegno ha un pallino e una freccia. Cominciate lì e scendete le scale, un gradino alla volta.»',
  'Scendete una scala restando sul posto e contate i gradini. Poi cercate il pallino del disegno più in alto: da che parte va la freccia?',
  'Pallino, freccia, via: il bambino lo dice a voce bassa ogni volta prima di partire.');
add('K-432',
  '«In ogni fila c’è la stessa figura tre volte, e ogni volta cambia misura. Si comincia dalla più grande.»',
  'Aprite le braccia più che potete, poi a metà, poi le mani vicine vicine. Con quale partiamo? Il dito la cerca nella prima fila.',
  'Se la più piccola è difficile, il bambino la ripassa prima con il dito e poi con un pastello grosso.');
add('K-770',
  '«Un cerchio può diventare tutto quello che volete. Girate il foglio e guardatelo bene prima di cominciare.»',
  'Disegna un cerchio nell’aria. «Io ci vedo un bottone. E voi?» Ogni bambino dice un’idea e nessuna è sbagliata. Poi si disegna.',
  'Chiedi: «Che cosa potrebbe spuntare fuori? E che cosa c’è dentro?» Una linea basta per cominciare.');
add('K-155',
  '«Questa filastrocca la conoscete con i piedi. Cantiamola e poi guardiamo che cosa succede nelle figure.»',
  'Leggi la filastrocca dalla pagina «Per l’insegnante»: la conoscono quasi tutti. Poi in piedi, in cerchio: si canta e si fa tutto, fino alla fine. Chi vuole guarda. Infine seduti, e le parole si ridicono piano mentre il dito cerca le figure.',
  'Ricantate soltanto una riga e fermatevi: dove siamo adesso? Le figure ritagliate si provano sul tavolo prima della colla.');
add('K-989',
  '«Stivali e muffole si sono mescolati all’ingresso. Ognuno ha un compagno: cercatelo.»',
  'Tre bambini mettono una scarpa in mezzo, mescolate e ritrovate le coppie. Che cosa avete guardato? Poi leggi la prima riga: il dito cerca il compagno.',
  'Il bambino dice a voce alta il colore e poi il disegno. Tutti e due devono essere uguali.');
add('K-150',
  '«Gli uccellini sono venuti a mangiare. Guardate le mangiatoie e ascoltate bene la domanda.»',
  'Alza una mano con un dito e l’altra con tre: dove ce ne sono di più? E di meno? I bambini rispondono indicando. Poi leggi la consegna del foglio, perché non chiede sempre la stessa cosa.',
  'Un cerchio colorato, o un puntino, per ogni uccellino. Poi si guarda quale fila è più lunga.');
add('K-992',
  '«Questa maschera ha due metà che si guardano. Quello che c’è di qua deve esserci anche di là.»',
  'Mettetevi una mano su una guancia e l’altra sull’altra: siete uguali da tutte e due le parti? Poi il dito tocca una forma della maschera e salta dall’altra parte, alla stessa altezza.',
  'Una forma per volta: «Quanto è lontana dalla riga in mezzo?» Poi la stessa distanza di là.');
add('K-986',
  '«Il festone ha un ritmo di colori. Ditelo ad alta voce: che cosa viene adesso?»',
  'In fila, un bambino in piedi, uno seduto, uno in piedi… E tu? Poi il dito passa sul festone e tutti dicono i colori insieme.',
  'Ricominciate dal primo colore e andate più in fretta: quando arriva il posto vuoto, la voce continua da sola.');

// --- fogli tranquilli per il cerchio e per la fine, aggiunti dopo che i discorsi e i numeri hanno scelto i loro
add('K-984',
  '«Il contadino ha svuotato la cassetta. Contiamo che cosa c’è: ogni cosa che toccate vale un cerchio da colorare.»',
  'Metti in fila sul tavolo qualche pastello. Un bambino li tocca uno per uno e il gruppo dice i numeri. Poi dite i nomi della frutta e della verdura sul foglio e leggi la prima domanda.',
  'Il bambino posa un dito su una cosa e con l’altra mano colora subito un cerchio. Una cosa, un cerchio, e si va avanti così.');
add('K-038',
  '«Nella figura sembrano grandi uguali, ma nella vita vera no. Chiudete gli occhi e pensate di prenderli in braccio.»',
  'Un bambino tiene un libro su una mano e un foglio sull’altra, e fa la bilancia con le braccia. Poi ascoltate bene: leggi tu se su questo foglio si cerca il più pesante o il più leggero.',
  'Racconta: «Devi portarlo dal cortile fin qui. Quale ti fa fermare a riposare?» Poi torna alla parola che hai letto all’inizio.');
add('K-990',
  '«Qualcuno è passato di qui e ha lasciato il segno del suo piede. Fate gli investigatori: chi era?»',
  'I bambini appoggiano una mano sul tavolo e contano le dita, poi guardano la suola della propria scarpa: che disegno ha? Dite i nomi delle figure e leggi le frasi una alla volta.',
  'Guardate una parte sola dell’impronta: quante dita? Si vede qualcosa davanti alle dita? Poi si passa alle zampe delle figure.');
add('K-157',
  '«Un cuscino vuoto vuol dire che oggi qualcuno non c’è. Contate i cuscini vuoti; dopo contiamo anche noi.»',
  'Ci si conta davvero: ogni bambino dice il suo numero e si siede. Di chi manca si dice il nome e gli si manda un saluto con la mano. Poi leggi il foglio, riga per riga.',
  'I bambini disegnati si coprono con un foglietto: restano solo i cuscini. In basso si colora una figura per ogni compagno del tavolo, e se ne avanzano va bene.');
add('K-853',
  '«Nel piatto della mensa i cibi stanno insieme. Qui sopra hanno tre case diverse: ascoltate il nome e trovate quella giusta.»',
  'Guardate le tre figure in alto e dite che cosa sono. Poi leggi un cibo per volta: i bambini alzano la mano quando sanno la casa, e si colora tutti insieme il primo cerchio.',
  'Si parte dalla domanda più facile: «È fatto con la farina?» Se no: «È una verdura?» Se ancora no, guardate insieme che cosa c’è nell’ultima casa. Nessuno deve dire se gli piace.');
add('K-749',
  '«Qui qualcuno ha costruito con i blocchi. Quanti ne ha usati? Per ogni blocco colorate un tondo.»',
  'Fate insieme una torre di tre blocchi, se in sezione ci sono, e smontatela contando. Poi leggi la domanda e toccate il primo blocco della figura: si parte sempre da sotto.',
  'Il bambino fa un puntino su ogni blocco già contato. I tondi che restano bianchi non sono un errore: ce ne sono in più apposta.');
add('K-816',
  '«Questa è l’Italia vista da molto in alto, come la vede chi vola. Il dito fa il giro lungo il bordo, senza fretta.»',
  'Seguite il contorno nell’aria, poi sul foglio. Di’ tu i nomi delle isole grandi e falle toccare. Dopo leggi le domande.',
  'Girate il foglio intorno al bambino, non il bambino intorno al foglio: il bordo si segue un pezzo per volta. Per le isole: terra con il mare da tutte le parti.');
add('K-995',
  '«Le righe di queste uova hanno una regola. Dite i colori a voce alta, dall’alto in basso, e sentirete come continua.»',
  'Cantate un ritmo con le mani: battere, battere, ginocchia, battere, battere… Chi va avanti? Poi si legge il primo uovo con il dito, tutti insieme.',
  'Torna in cima all’uovo e dite di nuovo i colori, un po’ più in fretta. L’ultimo uovo lo inventa il bambino e va bene in ogni modo.');
add('K-723',
  '«Ascoltate la strada che vi racconto. La prima volta la fa il dito, la seconda volta la matita.»',
  'Cercate insieme sulla mappa i posti, uno alla volta, e date un colpetto con il dito. Il quartiere è inventato, perciò nessuno deve dire dove abita. Poi leggi la strada.',
  'Dividi la strada in due pezzi e racconta solo il primo. Dove sei arrivato? Da lì si riparte. Vanno bene tutte le vie che toccano i posti nominati.');
add('K-966',
  '«In un’altra sezione hanno votato a che cosa giocare. Ogni segno è il voto di un bambino: contateli e scoprite com’è andata.»',
  'Votate anche voi per alzata di mano tra due girotondi, uno veloce e uno lento. Poi si guarda il foglio: un voto, un quadretto colorato.',
  'Si fa una crocetta sul voto appena si colora il suo quadretto. Alla fine si guarda quale fila arriva più in là.');
add('K-956',
  '«Questa volta il metro sono i mattoncini. Quanti ce ne stanno, uno dopo l’altro, dal principio alla fine?»',
  'Misurate un libro con i vostri mattoncini, se ne avete, oppure con pezzetti di carta tutti uguali. Dove si comincia? Poi si conta il primo della pagina insieme.',
  'Il dito salta da un mattoncino all’altro e la voce dice un numero a ogni salto. Le cifre da cerchiare gliele leggi tu.');
add('K-158',
  '«La rondine va lontano e poi ritorna. Ascoltate il suo viaggio e dite che cosa viene dopo.»',
  'Racconta il viaggio della pagina «Per l’insegnante», piano, stagione per stagione, e le braccia dei bambini fanno le ali. Poi si guardano le quattro figure e si cerca quella da cui si parte: il numero uno c’è già.',
  'Chiedi: «In questa figura fa caldo o freddo? Che cosa fa la rondine?» Se i numeri sono difficili, li scrivi tu e il bambino indica dove.');
add('K-405',
  '«C’è una strada che porta fino in fondo, e ce ne sono altre che si fermano. Il dito va avanti per primo, la matita aspetta.»',
  'Dite chi deve arrivare e dove. Poi tutti appoggiano il dito alla partenza e vanno avanti fino al primo bivio: qui ci si ferma e si guarda.',
  'Quando la strada finisce, si torna indietro fino all’ultimo bivio, non fino all’inizio. Il bambino ci mette un puntino, così lo ritrova.');
add('K-413',
  '«Trovate la strada, fatela larga con il colore, e alla fine colorate anche il disegno.»',
  'Dite insieme chi parte e dove vuole arrivare. Il viaggio si fa prima con il dito; solo quando il dito è arrivato si prende il pastello.',
  'Il bambino fa piccoli puntini lungo la strada che ha trovato e poi li unisce colorando. Il disegno intorno può restare per un altro momento.');
add('K-885',
  '«Ascoltate bene la domanda: certe volte cerchiamo dove ci sta più acqua, certe volte dove ce ne sta meno.»',
  'Fai finta di versare: con le mani mostra una cosa piccola che si riempie subito e una grande che non si riempie mai. I bambini dicono basta quando è piena. Poi leggi la prima domanda.',
  'Chiedi: «Con quale faresti più viaggi al rubinetto per riempirla?» La risposta si mostra con il dito, poi con la matita.');

// ---------- who owns what (one owner per type): a type that another Italian file names stays theirs (byType), and here the text stands for my packs alone (byPack). it-litk-weeks.js gives the text by type itself where it names a type of mine.
const POOL = require(fs.existsSync(path.join(__dirname, 'sub-pool.it-world-k.js')) ? './sub-pool.it-world-k.js' : '../lists/sub-pool.it-world-k.js');
const others = fs.readdirSync(__dirname).filter((f) => /^it-.*-weeks\.js$/.test(f) && f !== path.basename(__filename)).map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8')), names = (type) => others.some((s) => s.includes("'" + type + "'"));
const points = {};
for (const [type, text] of Object.entries(T)) { const mine = POOL.packs(type); if (!mine.length) continue; const P = (points[POOL.pointOf(type)] = points[POOL.pointOf(type)] || {});
  if (!names(type)) (P.byType = P.byType || {})[type] = text; else for (const p of mine) (P.byPack = P.byPack || {})[p] = text; }
module.exports = { loc: 'it', points };
Object.defineProperty(module.exports, 'ALL', { value: T, enumerable: false });

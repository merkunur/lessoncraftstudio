'use strict';
/**
 * Italian substitute lessons (lezioni di supplenza), italiano, classe seconda: the texts by worksheet type (it-units-lit-2, 2027-01-01). A type that comes in several weeks speaks of no single copy; a type that stands in one pack is
 * written with that copy in front. No answer, no picture and no word of a page is given away. The substitute is spoken to as «tu»; « … » is what is said to the class. The types of the 5 anni, of class 1 and of mathematics keep their texts.
 */
const points = {}, add = (point, type, say, first, stuck) => { const P = (points[point] = points[point] || {}); ((P.byType = P.byType || {}))[type] = { say, first, stuck }; };

/** a type that has a text of class 1: its text for one pack of class 2 */
const byPack = (pack, point, type, say, first, stuck) => { const P = (points[point] = points[point] || {}); (P.byPack = P.byPack || {})[pack] = { say, first, stuck }; };

// --- sillabe, suoni, rime
add('1:syllables-split', 'G1-326',
  '«A queste parole è caduto un pezzo per strada. Dite il nome della figura, leggete quello che è rimasto e ascoltate che cosa non c’è.»',
  'Di’ «quader…» e fermati: chi lo finisce? Poi scrivi alla lavagna VA e LA con uno spazio in mezzo, e di’ che è una cosa per partire. La classe trova il pezzo caduto.',
  'L’alunno batte la parola sul banco e a ogni colpo copre il pezzo già scritto. Il colpo che resta scoperto è quello da scrivere.');
add('1:syllables-split', 'G1-305',
  '«Ogni parola si può spezzare come una tavoletta di cioccolato, ma soltanto nei punti giusti. Battete prima con le mani, poi prendete la matita.»',
  'Scrivi MATITA alla lavagna e fai tre prove: una barra dopo la M, una dopo la A, una dopo la T. Ogni volta leggete i pezzi ad alta voce. Quale suona come quando si battono le mani?',
  'Una mano sotto il mento: a ogni sillaba il mento scende. L’alunno si ferma lì e cerca fin dove è arrivato con le lettere.');
add('1:syllables-split', 'G1-325',
  '«Copiate la parola un pezzo alla volta. Tra un pezzo e l’altro mettete un trattino piccolo, all’altezza della pancia delle lettere.»',
  'Scrivi alla lavagna «finestra» e «porta». Un alunno le batte, un altro mette i trattini dove gli dice la classe. Se non siete d’accordo, rileggete i pezzi da soli: si riescono a dire?',
  'Se in mezzo ci sono due consonanti, l’alunno guarda quali sono: due uguali si dividono, la S resta con quella che viene dopo. Poi scrive.');
add('1:syllables-split', 'G1-313',
  '«Qui contano due cose: i pezzi della parola e i suoni dentro ogni pezzo. Un pezzo alla volta, con calma: nessun suono resta fuori dalla sua casella.»',
  'Di’ «banco». Prima due battiti di mani, poi i suoni del primo pezzo contati sulle dita, poi quelli del secondo. Disegna alla lavagna due archetti con sotto le caselle e fatele riempire dalla classe.',
  'Si lavora su un archetto solo e l’altro si copre con la gomma. Di’ il pezzo a voce tesa: l’alunno posa un dito per ogni suono.');
add('1:phoneme-boxes', 'G1-312',
  '«Dite la parola così piano da sentire ogni suono. A ogni suono una casella. Se avanzano caselle va benissimo: qualche parola è più corta della striscia.»',
  'Disegna alla lavagna una striscia di sei caselle e di’ «riga». Quattro alunni dicono un suono ciascuno e lo scrivono al suo posto. E le altre due caselle? Restano vuote, e nessuno si preoccupa.',
  'Ripetete la parola insieme mentre il dito dell’alunno passa da una casella all’altra. Se il dito corre troppo, si ricomincia da capo più piano.');
add('1:spell-picture-words', 'G1-303',
  '«Questo è un dettato senza voce: a dettare sono le figure. La prima lettera ve la regalano, le altre le trova il vostro orecchio. Contate le caselle: vi dicono quanto è lunga la parola.»',
  'Mostra una cosa dell’aula senza dire come si chiama, per esempio la riga, e disegna quattro caselle con la R nella prima. La classe ti detta il resto, una lettera alla volta.',
  'Se le caselle non bastano o avanzano, l’alunno ridice la parola e conta: manca una doppia, o una vocale è scivolata via?');
add('1:spell-picture-words', 'G1-304',
  '«Tutte le parole sono già lì, nella lista. Trovate quella giusta e portatela nelle caselle senza perdere lettere per strada.»',
  'Scrivi alla lavagna tre nomi di cose dell’aula e disegnane una sola. Quale nome è il suo? Un alunno lo copia a memoria dopo averlo guardato per cinque secondi, poi si controlla.',
  'L’alunno cerca nella lista soltanto le parole che cominciano con la lettera già scritta. Poi spunta con un puntino ogni lettera copiata.');
add('1:rhyming', 'G1-309',
  '«Due parole fanno rima quando finiscono con la stessa musica. Dite piano tutti i nomi, poi scegliete con le orecchie, non con gli occhi.»',
  'Di’ «scala – ala», «scala – scopa». Quando c’è la rima i bambini fanno l’eco della fine: «…ala!» Trovate una parola che finisca come «castagna».',
  'Di’ il nome della figura grande e allunga la fine. L’alunno ripete e prova le altre tre figure, sempre ad alta voce: quale finisce uguale?');
add('1:rhyming', 'G1-343',
  '«Le parole di oggi cercano la loro famiglia. Non conta come cominciano e non conta che cosa sono: conta come finiscono.»',
  'Scrivi alla lavagna in alto «-ello» e «-one». Di’ «ombrello», «cartone», «coltello», «sapone»: a ogni parola la classe indica da che parte va. Le scrivi sotto, e guardate le lettere della fine.',
  'L’alunno dice la parola della figura grande e subito dopo quella piccola, come in una filastrocca. Se la musica cambia, prova con l’altra famiglia.');
add('1:rhyming', 'G1-344',
  '«Ogni filastrocca ha perso l’ultima parola. La figura ve la suggerisce, la rima vi dice se è proprio lei. Leggete i due versi a voce, non soltanto con gli occhi.»',
  'Di’: «Sotto il tavolo c’è un gatto, che si lecca tutto il…» Lascia che la classe finisca. Poi prova con «…pesce»: che cosa c’è che non va?',
  'Leggi tu il primo verso e fai sentire bene la fine. L’alunno legge il secondo fino allo spazio e si ferma, guarda la figura e prova la parola ad alta voce.');

// --- leggere e fare
add('1:read-and-follow', 'G1-338',
  '«Oggi comandano le frasi. Leggetene una, cercate nella fila, cerchiate. Attenzione alle parole piccole: qualche volta la figura da cercare è una, qualche volta sono di più.»',
  'Fai la prova con le cose sul banco: scrivi alla lavagna «Alza la gomma» e poi «Alza tutte le matite». Che cosa è cambiato? Quale parola lo diceva?',
  'L’alunno legge la frase e tiene un dito sul nome. Con l’altra mano percorre tutta la fila, fino in fondo, anche quando una figura l’ha già trovata.');
add('1:read-and-follow', 'G1-308',
  '«Ogni frase chiede una cosa diversa: sottolineare, cancellare, mettere una crocetta. Leggete fino al punto, poi muovete la matita, e solo lì dove dice la frase.»',
  'Disegna alla lavagna una casa, un fiore e una palla in fila. Scrivi «Metti una crocetta sotto il fiore». Falla fare a un alunno e chiedi alla classe di controllare: sotto, non sopra.',
  'L’alunno dice con parole sue che cosa deve fare, prima di farlo. Se non lo sa dire, rilegge; se sbaglia posto, la bandierina gli ricorda da che parte si comincia.');
add('1:read-and-follow', 'G1-339',
  '«Ogni frase nasconde due lavori. Chi si ferma alla metà ne perde uno! Quando avete finito, rileggete e contate: uno, due.»',
  'Di’ a un alunno: «Tocca la lavagna e poi alza una mano». Poi a un altro una cosa diversa, sempre doppia. Che parolina teneva insieme i due lavori? Cercatela nella prima frase del foglio.',
  'Con la matita si fa una barretta leggera tra il primo lavoro e il secondo. L’alunno ne fa uno, torna alla frase e legge soltanto il resto.');
add('1:read-and-follow', 'G1-340',
  '«Qui si conta prima di disegnare. Si parte sempre dalla bandierina, e il posto di una figura non cambia mai, anche se la figura è buffa.»',
  'Cinque alunni in fila davanti alla lavagna: il primo tiene in mano un righello, è la bandierina. Chiedi chi è il terzo, chi è l’ultimo, chi sta tra il secondo e il quarto.',
  'L’alunno scrive a matita, leggeri, i numeri sotto le figure partendo dalla bandierina. Poi rilegge la frase e li cancella alla fine.');
add('1:read-and-follow', 'G1-341',
  '«Le frasi di oggi qualche volta dicono bugie. Non fidatevi: leggete, andate a guardare la fila e solo dopo cerchiate vero o falso.»',
  'Di’ tre frasi sull’aula, una è sbagliata: «La porta è chiusa», «Alla lavagna ci sono due gessi»… Chi sente la bugia incrocia le braccia. Come l’avete scoperta?',
  'L’alunno mette il dito sulla figura di cui parla la frase e poi rilegge. Se la frase dice «più di» o «meno di», prima conta e scrive il numero a lato.');
add('1:read-and-follow', 'G1-342',
  '«Disegnerete proprio quello che c’è scritto: né di più né di meno. Un disegno semplice va bene, una cosa dimenticata no.»',
  'Di’: «Disegna tre stelle e una luna sotto di loro» e disegna apposta una stella di meno. Che cosa non torna? Fatti correggere, e solo allora si comincia.',
  'L’alunno sottolinea nella frase il numero e le parole che dicono dove o come. Poi disegna e le spunta una alla volta.');
byPack('itita2-settimana-5', '1:read-and-follow', 'G1-409',
  '«Due frasi in ogni riquadro, e ognuna vuole il suo colore. Leggete la prima, colorate, tornate alla seconda. Chi comincia a colorare prima di leggere si pente.»',
  'Scrivi alla lavagna «Colora due foglie di rosso» e disegna tre foglie. Quante restano bianche? Fai colorare a un alunno, poi la classe rilegge la frase per controllare.',
  'Prima di colorare, l’alunno mette un puntino del colore giusto sulle figure che servono. Poi rilegge: i puntini sono quanti dice la frase?');
add('1:read-and-follow', 'G1-410',
  '«Nel riquadro grande c’è un po’ di confusione. Ogni frase vi dice che cosa cercare, quante e di che colore. Il resto rimane bianco.»',
  'Preparate le matite: leggete insieme i colori in alto e posateli in fila sul banco. Poi un alunno legge la prima frase e la classe ripete soltanto il numero.',
  'L’alunno copre le altre frasi con un foglio. Cerca le figure, le tocca contando, e poi colora.');
add('1:read-and-follow', 'G1-411',
  '«Le figure sono più di quelle che servono: è una trappola. Il numero ve lo dice la frase, e quando ci siete arrivati la matita si ferma.»',
  'Sulla cattedra metti sei matite e scrivi «Prendi quattro matite». Un alunno le prende contando ad alta voce. E le altre? Restano lì, anche se sembrano tristi.',
  'L’alunno scrive il numero in piccolo accanto alla fila e conta all’indietro mentre colora: ne mancano tre, ne mancano due…');

// --- storie in sequenza, comprensione
add('1:story-sequencing', 'G1-402',
  '«Le frasi si sono mescolate. Guardate prima le vignette, poi leggete tutte le frasi senza scrivere niente. Solo alla fine date i numeri.»',
  'Di’ tre frasi in disordine: «Mi siedo. Apro la porta. Entro in classe». In che ordine le mettereste? Qualcuno le fa davanti a tutti. Quale proprio non può venire prima?',
  'L’alunno cerca soltanto la prima frase: prima di lei che cosa è successo? Niente, allora è lei. Poi si chiede ogni volta «e dopo?»');
add('2:read-and-answer', 'G2-254',
  '«Leggete il racconto tutto intero, senza fermarvi alle domande. La seconda volta lo leggete con la matita in mano. Le risposte ci sono, basta tornare a cercarle.»',
  'Leggi il titolo ad alta voce e chiedi che cosa si aspettano. Poi leggi tu le prime due frasi e ognuno continua in silenzio. Le domande si guardano tutti insieme solo quando quasi tutti hanno finito.',
  'L’alunno legge la domanda, torna al testo e mette il dito sulla frase che la riguarda. Se non la trova, leggete a turno, una frase ciascuno.');
add('1:cloze', 'G1-350',
  '«Ogni frase ha un buco e una figura che lo spiega. Leggete saltando il buco, poi guardate, poi cercate la parola nel riquadro. Quelle usate le spuntate.»',
  'Scrivi alla lavagna «La … è sul banco». Quante parole ci starebbero? Poi disegna accanto una gomma: adesso ne resta una. Ecco a che cosa serve la figura.',
  'Leggi la frase dicendo «mmm» al posto del buco. L’alunno guarda la figura, dice il nome e cerca nel riquadro la parola che comincia così.');
add('1:cloze', 'G1-366',
  '«Questa volta nessuno vi dà la parola: c’è la figura, e ci sono le caselle. Tante caselle, tante lettere. Se una lettera avanza, la parola non è quella, oppure manca una doppia.»',
  'Scrivi «Apro la …» e disegna cinque caselle e una porta. La classe detta una lettera alla volta. Poi chiedi: potevamo scrivere «finestra»? Perché no?',
  'L’alunno dice la parola a pezzi e riempie le caselle a matita leggera. Alla fine rilegge tutta la frase, non soltanto la parola.');
add('1:cloze', 'G1-367',
  '«Due parole si contendono il posto. Leggete la frase prima con una e poi con l’altra: una sola racconta quello che si vede.»',
  'Scrivi «Il pittore dipinge con il pennello» e sotto «Il pittore dipinge con il pesce». Leggetele con la stessa voce seria. Che cosa vi ha fatto ridere?',
  'L’alunno guarda la figura e dice il nome ad alta voce. Poi cerca tra le due parole quella che ha appena detto.');
add('1:cloze', 'G1-368',
  '«A ogni frase manca un pezzo, e quel pezzo è una figura. Leggete fino in fondo prima di tirare la linea: qualche volta è la fine della frase che vi aiuta.»',
  'Di’: «La … ha quattro gambe e ci mangiamo sopra». Può essere la sedia? Perché no? La parola che decide è arrivata tardi: per questo si legge tutto.',
  'L’alunno comincia dalla frase che gli sembra più facile e copre le figure già unite. Per le ultime, prova ogni figura rimasta dentro la frase.');
add('2:cloze-context', 'G2-350',
  '«Sono testi piccoli, con tre buchi ciascuno. Leggete tutto una prima volta senza scrivere. Poi tornate indietro: le parole intorno al buco vi dicono chi ci abita.»',
  'Scrivi «Il … squilla e qualcuno risponde». Quale parola ci va? Chiedi quale altra parola della frase lo ha fatto capire, e sottolineala. È quello che faranno sul foglio.',
  'L’alunno guarda la parolina prima del buco: «il» o «la»? Toglie di mezzo le parole che non vanno con quella, e prova le altre ad alta voce.');

// --- le domande, le frasi
add('1:question-words', 'G1-373',
  '«Ogni domanda vuole una risposta sola. Guardate la prima parola della domanda: vi dice se cercare una persona, un posto, un’ora o un numero.»',
  'Di’ una domanda e rispondi male apposta: «Dove andiamo?» «Alle tre!» La classe ti corregge. Poi rispondi male anche a un «Quanti», e chiedi come se ne sono accorti.',
  'L’alunno cerchia la prima parola della domanda e dice: «qui ci vuole…». Poi guarda soltanto le risposte di quel tipo.');
add('1:question-words', 'G1-375',
  '«Ogni cartellino è una risposta e deve tornare alla sua domanda. Leggetelo, chiedetevi se è qualcuno, qualcosa o un posto, e poi scrivetelo.»',
  'Scrivi alla lavagna Chi, Che cosa, Dove, lontani. Di’ «il postino», «sotto il banco», «un righello»: la classe indica con il braccio. Su quale avete esitato?',
  'L’alunno prova il cartellino dentro una frase: «Vedo…», «Sono…», «… mi saluta». Quale suona bene?');
add('1:question-words', 'G1-353',
  '«Nella frase c’è un pezzo più scuro. Fate finta di non averlo sentito: quale parola usereste per chiederlo?»',
  'Scrivi «Il gatto dorme nel cesto» e copri «nel cesto» con la mano. Come chiediamo la parte nascosta? Poi copri «Il gatto». È ancora la stessa domanda?',
  'Leggi la frase tossendo al posto delle parole scure. L’alunno ti fa la domanda come in una conversazione vera, e poi cerca la parola.');
add('1:question-words', 'G1-374',
  '«Conoscete già la risposta: manca la domanda. Le parole più scure dicono che cosa bisogna chiedere. Ogni parola del riquadro va al suo posto una volta.»',
  'Di’ «Alle otto.» Chi inventa la domanda? E se dico «In palestra»? E «Nove»? Tre risposte, tre domande che cominciano in tre modi.',
  'L’alunno legge a voce alta le sole parole scure e si chiede: è una persona, una cosa, un posto, un’ora, un numero? Poi sceglie.');
add('1:unscramble-sentence', 'G1-302',
  '«Una frase è caduta per terra e si è rotta in pezzi. La prima parola si riconosce dal suo vestito, l’ultima ha un segno attaccato. In mezzo decidete voi, leggendo.»',
  'Scrivi cinque foglietti: «Il», «vento», «apre», «la», «porta.» e dalli a cinque alunni in disordine. I compagni li dirigono. Da che cosa si capiva chi era il primo e chi l’ultimo?',
  'L’alunno numera i cartellini con la matita: 1 al primo, l’ultimo numero a quello con il segno. Gli altri li prova ad alta voce.');
add('1:unscramble-sentence', 'G1-282',
  '«Gli indizi sono due: la maiuscola e il segno finale. Trovateli prima di scrivere. Poi leggete la frase a voce bassa: deve filare liscia.»',
  'Scrivi alla lavagna «alto. Il è muro» e fallo rimettere a posto da chi vuole. Poi chiedi: se il segno fosse un punto interrogativo, comincereste dalla stessa parola?',
  'L’alunno cancella con una riga leggera le parole già usate. Se la frase si inceppa, si chiede: chi fa qualcosa? Che cosa fa?');
add('1:unscramble-sentence', 'G1-283',
  '«Oggi gli aiuti non ci sono: niente maiuscole e niente segni. Dovrete metterli voi. Cominciate da chi fa qualcosa, e poi chiedetevi che cosa fa.»',
  'Scrivi «legno la di sedia è». La classe prova a dirla in tre modi. Quale sta in piedi? Poi scrivila insieme a loro con la maiuscola e il punto.',
  'L’alunno cerca il verbo e lo cerchia. Davanti mette chi, dietro che cosa. Poi aggiunge maiuscola e segno, e rilegge.');
add('1:joining-words', 'G1-594',
  '«Tre paroline attaccano le frasi tra loro, ma ognuna a modo suo: una aggiunge, una spiega, una fa cambiare strada. Leggete tutta la frase prima di scegliere.»',
  'Di’ «Prendo l’ombrello…» e falla finire in tre modi: con «e», con «perché», con «ma». Tre alunni, tre finali. Che cosa è cambiato ogni volta?',
  'L’alunno prova la frase con tutte e tre le parole, ad alta voce. Poi si chiede: qui si aggiunge una cosa, si dice il motivo o succede il contrario di quello che mi aspettavo?');
add('2:sentence-boundaries', 'G2-311',
  '«Qui le frasi corrono due a due senza fermarsi mai. Trovate dove finisce la prima. Poi ditemi: la voce racconta o la voce chiede?»',
  'Leggi senza respirare: «il vento apre la porta chi è arrivato». Dove avreste ripreso fiato? Scrivi la barra, le maiuscole, i due segni, e rileggete tutti insieme con la voce giusta.',
  'Leggi a voce alta la riga intera: l’alunno alza la mano dove secondo lui la prima frase è finita. Fa la barra lì, e poi pensa ai segni e ai nomi.');
add('2:sentence-boundaries', 'G2-281',
  '«A queste frasi mancano il cappello e le scarpe: la maiuscola all’inizio e il segno alla fine. Leggetele piano per sentire se la voce domanda.»',
  'Scrivi «dove sono i gessi» tutto minuscolo. Che cosa aggiungiamo, e dove? Poi cambia la frase in una risposta e chiedi che segno ci vuole adesso.',
  'L’alunno legge la frase due volte, una come se raccontasse e una come se chiedesse. Quella che suona vera gli dice il segno.');
add('2:sentence-boundaries', 'G2-282',
  '«Tre controlli, uno alla volta: l’inizio, i nomi delle persone, la fine. Chi li fa tutti insieme di solito ne salta uno.»',
  'Scrivi «domani arriva dario» senza maiuscole e senza segno. Un alunno fa il controllo dell’inizio, uno quello dei nomi, uno quello della fine, e ognuno dice perché.',
  'L’alunno passa la frase tre volte con il dito, cercando ogni volta una cosa sola. A ogni giro fa una crocetta a margine.');

// --- parole
add('1:articles', 'G1-292',
  '«Ogni parola ha il suo compagno davanti. Guardate come comincia: con una vocale, con la Z, con la S e un’altra consonante? Poi scegliete.»',
  'Scrivi «porta», «zaino», «armadio». Come comincia ciascuna? Da quel principio si capisce chi le sta davanti. Su quale avete esitato?',
  'L’alunno guarda la prima lettera della parola. È una vocale? È una S seguita da un’altra consonante? Poi dice la coppia ad alta voce e la scrive.');
add('1:word-classes', 'G1-293',
  '«Due scatole: in una le parole che danno un nome, nell’altra quelle che dicono che cosa si fa. Leggete e chiedetevi: lo posso disegnare con il suo nome o lo posso fare?»',
  'Di’ «saltare» e poi «ponte»: a quale si può mettere davanti «un»? E davanti a quale si può dire «mi piace…» e farlo subito? Altre quattro parole le trova la classe.',
  'L’alunno prova con «io so…» davanti alla parola. Se funziona, è un’azione. Se no, prova con «un» o «una».');
add('2:word-classes', 'G2-286',
  '«Oggi non ci sono figure. Tre domande bastano: è un nome? È qualcosa che si fa? Dice com’è? Ogni parola si decide con calma.»',
  'Scrivi alla lavagna «lento», «strada», «guidare» e fai tre scatole. Poi metti le tre parole in una frase sola: ognuna fa il suo mestiere. Quale?',
  'L’alunno prova la parola in tre frasi: «Vedo un…», «Mi piace…», «Il muro è…». Dove entra senza stonare, lì è la sua scatola.');
add('2:word-classes', 'G2-287',
  '«Quindici parole da mettere in ordine. Non seguite la fila: cominciate da quelle sicure e lasciate per ultime quelle che vi fanno pensare. Una riga leggera su ognuna quando è sistemata.»',
  'Fai una gara contro il foglio, non contro i compagni: la classe dice dieci parole, tu le scrivi, e insieme decidete solo per le tre più difficili. Perché erano difficili?',
  'Coprite metà delle parole. Con quelle che restano l’alunno si chiede: com’è? che cosa fa? come si chiama? Poi si passa all’altra metà.');
add('1:opposites', 'G1-307',
  '«Per ogni parola cercate quella che dice tutto il contrario. Non una parola diversa: proprio quella dall’altra parte.»',
  'Fate l’altalena: tu dici «lungo», la classe risponde. Poi «vuoto», «davanti», «ultimo». E il contrario di «tavolo»? Non tutte le parole ce l’hanno.',
  'L’alunno mette davanti la parola «non»: «non…, allora è…». Dice quello che gli viene in mente e poi lo cerca nella scatola.');
add('1:opposites', 'G1-335',
  '«Ogni riga dice come una cosa non è. Voi scrivete com’è, in una parola sola. Leggete fino al punto, poi guardate nella scatola.»',
  'Di’ «Il muro non è basso. È…» e lascia finire la classe. Poi: «La matita non è spuntata. È…». Quale parola vi faceva pensare al contrario?',
  'L’alunno sottolinea la parola che viene dopo «non» e dice il suo contrario senza guardare. Solo dopo lo cerca nella scatola.');
add('1:opposites', 'G1-336',
  '«Dodici parole, sei coppie di contrari. Le coppie si sono perse: rimettetele insieme, e fate un segno su ogni parola già usata.»',
  'Scrivi alla lavagna quattro parole in disordine: «aperto», «prima», «chiuso», «dopo». Chi le accoppia? Di ogni coppia fate una frase sola: «Prima era aperto, dopo…».',
  'L’alunno sceglie una parola e la mette in una frase. Poi dice la frase al contrario e cerca tra le altre quella che gli è venuta in mente.');
add('2:synonyms', 'G2-373',
  '«Certe parole sono quasi gemelle: si scrivono in modo diverso e vogliono dire la stessa cosa. Unitele. Se ne incontrate una sconosciuta, lasciatela per ultima.»',
  'Di’ «La corriera è arrivata presto» e poi prova a cambiare «arrivata» con «giunta». La frase dice ancora la stessa cosa? E con «partita»? Ecco come si controlla.',
  'L’alunno mette la parola di sinistra in una frase corta, poi prova al suo posto quelle di destra. Quando il senso non cambia, tira la linea.');
add('1:words-by-category', 'G2-651',
  '«Ogni riga ha una sua regola, e la regola cambia. Leggetela due volte prima di cerchiare. E pensate sempre a come lo spieghereste a un compagno.»',
  'Di’ «penna, matita, pennarello, panino». Chi è l’intruso? Poi prova con «rosso, blu, tondo, verde». Ogni volta chiedi il nome del gruppo: è quello che decide chi resta fuori.',
  'L’alunno cerca il nome di due parole che stanno bene insieme, per esempio «sono tutti…». Poi controlla le altre a una a una.');
add('1:alphabetical-order', 'G1-262',
  '«Quattro parole e un alfabeto per aiutarvi. Guardate solo la prima lettera, cercatela nella fila in alto e date i numeri. Oggi non si ricopia niente.»',
  'Recitate l’alfabeto a turno, una lettera ciascuno. Poi quattro alunni vengono davanti con un libro in mano: si mettono in fila secondo la prima lettera del titolo.',
  'L’alunno fa un puntino sull’alfabeto sotto ogni prima lettera. Poi legge i puntini da sinistra a destra e scrive i numeri.');
add('1:alphabetical-order', 'G1-263',
  '«Prima i numeri, poi la bella copia. Così, se vi accorgete di uno sbaglio, basta cambiare un numero.»',
  'Scrivi alla lavagna «riga», «colla», «penna» e chiedi chi viene prima. Fai mettere i numeri, poi fai rileggere l’alfabeto da un alunno: le prime lettere arrivano nell’ordine giusto?',
  'L’alunno recita l’alfabeto a voce bassa e si ferma ogni volta che incontra una delle sue lettere. Quella parola prende il numero successivo.');

// --- verbi, pronomi, corsivo
add('2:verb-forms', 'G2-334',
  '«Il verbo cambia la coda secondo chi fa l’azione. Dite la coppia ad alta voce: se suona storta, non è la sua. Le due frasi in fondo si completano alla fine.»',
  'Di’ «correre» e lancia un pronome: «noi?» La classe risponde con il verbo giusto. Fate tutto il giro, da io a loro, e poi cambiate verbo.',
  'L’alunno comincia dalle forme più sicure, di solito io e noi, e copre quelle già usate. Per le altre dice: «Chi lo fa?»');
add('2:pronouns', 'G2-353',
  '«Io, tu, lui, lei, noi, voi, loro: li conoscete dai verbi. Oggi hanno anche un nome, si chiamano pronomi. Lui e lei sono parole-freccia: indicano qualcuno che avete già incontrato. Tornate indietro con gli occhi e trovate chi.»',
  'Di’: «Il sarto e la pasticciera sono al mercato. Lei vende i biscotti.» Chi li vende? Che cosa ve l’ha fatto capire? E se dicessi «Loro ridono»?',
  'L’alunno rilegge la seconda frase mettendo un nome al posto della parolina, prima uno e poi l’altro. Quale va bene?');
add('2:pronouns', 'G2-355',
  '«Io, tu, lui, lei, noi, voi, loro: li conoscete dai verbi. Oggi hanno anche un nome, si chiamano pronomi. Riscriverete ogni frase quasi uguale: cambia soltanto chi fa l’azione, che diventa una parola piccola. Il resto si copia con attenzione.»',
  'Scrivi «Il postino suona il campanello.» Copri «Il postino» con la mano: quale parola di tre lettere può prendere il suo posto? E se i postini fossero due?',
  'L’alunno si chiede: è uno, è una o sono di più? Dice la parola, poi copia il resto della frase un pezzo alla volta.');
add('2:root-words', 'G2-359',
  '«Ogni parola ha una famiglia. Cercate il pezzo che non cambia e scrivete la parola sul muro giusto.»',
  'Scrivi «pane», «panettiere», «panino». Che cosa hanno in comune? E «pantofola» è della famiglia? Comincia uguale, ma con il pane non c’entra.',
  'L’alunno copre la fine della parola e legge solo l’inizio. Poi lo cerca in fondo ai muri.');
add('2:read-cursive', 'G2-387',
  '«Le lettere in corsivo si tengono per mano, ma sono sempre le stesse. Leggete la parola fino in fondo prima di tirare la linea.»',
  'Scrivi alla lavagna in corsivo «mano» e sotto la stessa parola in stampato. Cercate la coppia per ogni lettera: quale si somiglia di meno? Poi scrivi «riga» soltanto in corsivo e chiedi che cosa dice.',
  'L’alunno copre la parola e scopre una lettera alla volta, dicendola. Se una non la riconosce, la saltate e ci tornate quando si legge il resto.');

// --- fogli di riserva
add('2:logic-grid', 'G2-319',
  '«Siete investigatori. Gli indizi vi dicono anche quello che non è: una crocetta toglie, una spunta mette. Quando in una riga resta una casella sola, avete la risposta.»',
  'Fai la prova con tre alunni immaginari, Ugo, Ada e Ivo, e tre cappelli: blu, verde, giallo. «Il blu non è di Ugo.» «Ada ha il verde.» Chi ha che cosa? Segnate tutto in una griglia alla lavagna.',
  'Si prende un indizio solo e gli altri si coprono. L’alunno mette la crocetta e chiede: adesso in questa riga quante caselle restano?');
add('2:logic-grid', 'G2-344',
  '«Tre tipi di indizi: uno dice sì, uno dice no, uno dice “o questo o quello”. L’ultimo sembra che non dica niente, invece toglie qualcosa. Cercate che cosa.»',
  'Di’: «Nella mia mano c’è un gesso o una gomma». Che cosa sicuramente non c’è? Una penna, per esempio. Fatene un altro insieme e poi guardate la griglia.',
  'Si comincia dall’indizio che dice sì: una spunta, e le altre caselle di quella riga e di quella colonna prendono una crocetta. Poi si guarda che cosa è rimasto.');
add('2:find-differences', 'G2-388',
  '«Cinque differenze in ogni coppia, e alcune sono piccolissime. Non saltate qua e là: guardate un angolo alla volta, prima sopra e poi sotto.»',
  'Mostra come si guarda: piega un foglio in quattro e riaprilo. Un quarto alla volta, prima in una figura e poi nell’altra. Chi trova una differenza la tiene per sé e fa una crocetta.',
  'L’alunno copre metà delle due figure con il quaderno e dice ad alta voce che cosa vede in alto. Poi cerca le stesse cose in basso.');
add('1:secret-code', 'G1-542',
  '«Ogni lettera ha un numero, e i numeri seguono una regola. Scoprite la regola, finite la chiave e poi scrivete il vostro messaggio.»',
  'Scrivi alla lavagna A = 2, B = 4, C = 6. Che numero avrà la D? Come lo sapete? Con questa chiave chi sa leggere 8 – 2? È una parolina che usate tutti i giorni.',
  'L’alunno scrive tra un numero e l’altro quanto si aggiunge. Quando la regola è chiara continua la fila, e solo dopo passa alle parole.');

module.exports = { loc: 'it', points };

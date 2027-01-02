'use strict';
/**
 * Italian substitute lessons (attività di supplenza), i discorsi e le parole, 5 anni: the texts by worksheet type (it-units-lit-k1, 2026-12-31). Every text is true of ALL pages of its type (easier, basic, harder): no answer and
 * no picture of one page. The children do not read: the substitute reads everything aloud. She or he is spoken to as «tu»; « … » is what is said to the group. Which packs: sub-pool.it-lit-k.js.
 */
const fs = require('fs'), path = require('path');
const T = {}, add = (point, type, say, first, stuck) => { if (T[type]) throw new Error('twice ' + type); T[type] = [point, { say, first, stuck }]; };

// --- ascoltare e parlare
add('K:keep-a-conversation-going', 'K-929',
  '«Un amico vi racconta una cosa. Poi leggo tre domande, tutte con la stessa voce. Una sola parla di quello che ha raccontato lui: fatemi vedere il numero con le dita.»',
  'Racconta tu qualcosa di piccolo che hai visto venendo a scuola. Che cosa vorrebbero sapere i bambini? Raccogli due o tre domande e rispondi. Le parole della prima riga sono nella pagina per l’insegnante: leggi il racconto e poi le tre domande.',
  'Rileggi il racconto e una domanda sola: «Parla della stessa cosa?» Il bambino risponde con il pollice. Fate così anche con le altre due, poi sceglie.');
add('K:stay-on-topic', 'K-194',
  '«Vi leggo come comincia un racconto. Quattro figure fanno parte del racconto, due sono capitate qui per sbaglio. Prima cerchiate le quattro giuste, poi le ridisegnate in piccolo.»',
  'Dite insieme i nomi delle sei figure. La prima frase del racconto è nella pagina per l’insegnante: leggila due volte. Chi vuole dice una figura che c’entra e spiega perché.',
  'Una figura alla volta: «Ti serve per raccontare questa storia?» Se il bambino trova una sua ragione, ascoltala e chiedi quali due c’entrano di meno. I disegnini possono essere fatti di poche linee.');
add('K:talk-rules', 'K-923',
  '«È una buona regola per parlare insieme? Prima risponde il pollice, in su o in giù, e poi la matita. Dite sempre anche perché.»',
  'Di’ una regola inventata: «Quando parla un altro, io canto». I pollici rispondono. Che cosa succederebbe nel cerchio, se facessimo tutti così? Poi leggi la prima riga.',
  'Fate la prova: tu racconti qualcosa e il bambino fa quello che dice la frase. Com’è stato raccontare così? Adesso sceglie il cerchio.');
add('K:voice-that-fits', 'K-930',
  '«Vi racconto dove siamo e chi deve sentirci. Provate la voce prima di colorare: sussurro, voce normale o voce forte?»',
  'Di’ «Vieni, è pronto» sussurrando, poi con la voce di sempre, poi forte. I bambini indicano nella sezione un posto per ogni voce.',
  'Fate finta di essere lì. Chiedi: «Chi ti deve sentire? È vicino o lontano?» Se spiega bene un’altra scelta, parlatene insieme.');
add('K:listening-to-noises', 'K-903',
  '«Chiudete gli occhi: adesso lavorano solo le orecchie. Io faccio il rumore, voi aspettate. Quando dico “via” aprite gli occhi e cercate nella riga.»',
  'Un giro senza foglio: apri e chiudi un cassetto dietro la schiena. Che cos’era? Da che cosa l’hanno capito?',
  'Rifai il rumore più piano e più lento. Il bambino lo ripete con la sua bocca e poi guarda le figure.');
add('K:same-or-different-words', 'K-914',
  '«Vi dico due parole. Qualche volta sono gemelle, qualche volta cambia solo il primo suono. Se serve, chiedetemi di ripeterle.»',
  'Provate con i pollici: «bocca – bocca», «bocca – rocca». Ripeti la seconda coppia lentamente. Dove è cambiata la parola?',
  'Ripeti la coppia più piano, con un foglio davanti alla bocca. Il bambino ridice le due parole, poi decide.');
add('K:whole-body-listening', 'K-924',
  '«Io dico una cosa da fare, una volta sola. Prima la fate voi con il corpo, poi cercate sul foglio chi sta facendo la stessa cosa.»',
  'In piedi, senza foglio: «Mettete una mano sulla testa». Poi: «Girate su voi stessi, piano». Chi si muove in un altro modo lo mostra con le mani. Dopo ci si siede e si comincia.',
  'Il bambino rifà il movimento davanti alle figure e si guarda le braccia e le gambe. Quale figura le tiene così?');
add('K:listen-and-follow-directions', 'K-933',
  '«Preparate i pastelli. Questa volta vi dico due cose da colorare tutte insieme: ascoltate fino in fondo e poi cominciate.»',
  'Fate una prova con il corpo: «Tocca il naso e poi tocca un piede». Quante cose erano? Leggi poi la prima consegna intera, piano, e aspetta che tutti abbiano finito.',
  'Rileggi la consegna. Il bambino tocca la prima cosa e la seconda, e mette vicino i due pastelli. Poi colora.');

// --- rime
add('K:finish-the-rhyme', 'K-187',
  '«Leggo dei versi e mi fermo sul più bello. State attenti: una figura starebbe bene, ma non suona come le altre parole. Quale invece fa rima?»',
  'Di’ a tempo: «Batto le mani, oggi e…» La dicono tutti. Nella prima riga leggi, fermati e fai nominare ogni figura.',
  'Prova le figure una alla volta alla fine dei versi. Il bambino sente quale suona come la parola di prima.');
add('K:rhyme-and-beat-in-poems', 'K-910',
  '«Una filastrocca si ascolta anche con le mani. Io dico un pezzetto piano, voi lo battete e poi colorate un cerchio per ogni battito.»',
  'Dite «Giro giro tondo» seduti e battetelo sulle ginocchia. Poi leggi il primo pezzo del foglio, lentamente, e rifatelo insieme.',
  'Il bambino mette un tappo o un mattoncino per ogni battito. Poi li conta e colora altrettanti cerchi.');
add('K:rhyme', 'K-232',
  '«Ogni figura cerca la sua compagna. Non si somigliano: è la fine del nome che suona uguale. Prima diciamo tutti i nomi, poi tiriamo le linee.»',
  'Fai scorrere il dito sulle figure e ditele insieme. Quale nome finisce come il primo? Seguite la strada con il dito, poi con la matita.',
  'Resta su una figura sola. Il bambino la dice, poi la prova accanto a ogni altra. Se una linea va storta si ripassa la strada giusta con un altro colore.');
add('K:rhyme', 'K-538',
  '«In ogni riga c’è un nome che non canta come gli altri. Diteli piano, ascoltate la coda della parola e trovatelo.»',
  'Prova con tre parole dette da te: «fratello, cancello, matita». Chi ha sentito quella che non c’entra si tocca l’orecchio.',
  'Il bambino dice due nomi per volta: cantano insieme? Quando ha trovato la coppia, l’altro resta fuori da sé.');

// --- parole, sillabe, suoni
add('K:how-many-words', 'K-911',
  '«Una frase è una fila di parole. Io la dico piano e voi mettete avanti un dito per ogni parola, anche per quelle piccole piccole.»',
  'Di’ «La palla rotola» camminando: un passo per parola. Quanti passi? Rifatela con tre bambini in fila, ognuno è una parola.',
  'Dai al bambino dei tappi o dei mattoncini. Uno per ogni parola, poi si contano e si cerca il cerchio.');
add('K:long-and-short-words', 'K-904',
  '«Quanti battiti ha questa parola? Dite che cosa vedete, battetelo con le mani e cercate i puntini che vanno bene.»',
  'Battete insieme «re» e «coccodrillo»: uno è corto corto, l’altro non finisce mai. Poi guardate i puntini in alto e fate la prima figura.',
  'Il bambino mette un mattoncino per ogni battito e fa un trenino. Poi conta i vagoni.');
add('K:count-syllables', 'K-541',
  '«Diciamo il nome della figura e lo spezziamo con le mani. Un battito, un cerchio colorato.»',
  'La prima la fate insieme: dite il nome, battete, contate sulle dita, colorate. Dove va scritto il numero vanno bene anche le stanghette.',
  'Al posto delle mani si usa il mento: il dorso della mano lo sfiora, la parola si dice lenta e il mento scende a ogni pezzetto.');
add('K:two-words-make-one', 'K-915',
  '«Certe parole sono fatte con due parole attaccate. Vi dico la parola lunga: quale parola sentite in fondo?»',
  'Un pugno è «porta», l’altro pugno è «penne»: avvicinali e dite la parola tutta intera. Poi nascondi il primo pugno. Che cosa resta?',
  'Ripeti la parola lunga con una piccola pausa in mezzo e abbassa la voce sul primo pezzo. Il bambino ripete solo la fine.');
add('K:syllable-blend-take-away-swap', 'K-912',
  '«Facciamo una magia: togliamo il primo pezzetto a una parola e ne mettiamo un altro. Che parola nasce?»',
  'Di’ «ca-ro», batti i due pezzetti, poi cambia: via «ca», arriva «mu». La dicono tutti insieme. Dopo passate alla prima figura.',
  'Il bambino tiene un mattoncino per ogni pezzetto. Quando cambia il primo pezzetto, cambia anche il mattoncino, poi li dice uno dopo l’altro.');
add('K:same-syllable', 'K-111',
  '«Oggi conta la fine della parola, l’ultimo pezzetto. Lo dico più forte: quale altra parola finisce così?»',
  'Battete «baratto-LO» e fermatevi con le mani unite sull’ultimo pezzetto. Quale parola finisce allo stesso modo: «gelo» o «barca»? Poi leggi la prima riga.',
  'Il bambino dice la parola e tiene le mani chiuse sull’ultimo battito: quel pezzetto lo ripete da solo. Poi prova le figure una alla volta.');
add('K:onset-rime-blend', 'K-908',
  '«Il robot parla a scatti e nessuno lo capisce. Voi siete gli interpreti: ascoltate i pezzi e dite la parola come la diciamo noi.»',
  'Parla come il robot: «fff… agiolo». Ripetilo due volte e aspetta. Poi dite insieme la parola giusta e passate alla prima riga.',
  'Accorcia la pausa ogni volta che ripeti. Se ancora non viene, fai nominare le figure e poi rifai la voce del robot.');
add('K:beginning-sounds', 'K-535',
  '«Ascoltate soltanto l’inizio, il primissimo suono. È lo stesso per tutte e due? Prima lo diciamo, poi coloriamo.»',
  'Di’ «sssapone» e «sssedia». Che cosa fa la bocca all’inizio? Poi «sssapone» e «mmmela». Usate i suoni, non i nomi delle lettere.',
  'Il bambino tiene lungo il primo suono e si ferma lì: «mmm…». Poi fa lo stesso con l’altra parola e confronta la bocca.');

// --- storie
add('K:story-who-where', 'K-742',
  '«Vi leggo una storia corta. Ascoltatela con calma: dopo vi chiedo chi c’era, dove eravamo e che cosa è successo.»',
  'Leggi la storia due volte, la prima senza domande. Poi una domanda alla volta: chi risponde fa anche vedere la figura.',
  'Rileggi soltanto la frase in cui sta la risposta. Il bambino alza la mano quando la sente passare.');
add('K:predict-and-find-clues', 'K-940',
  '«Facciamo i detective. Vi leggo come comincia e poi tre modi di andare avanti. Uno solo segue gli indizi.»',
  'Mettiti la giacca e prendi un ombrello: che cosa farò? «Come lo sapete?» Poi leggi il primo inizio e le tre continuazioni, tenendo su un dito, due dita, tre dita.',
  'Rileggi l’inizio e chiedi che cosa si sa già. Poi rileggi una continuazione alla volta: «Può succedere?» Il numero lo mostri con le dita.');
add('K:retell-beginning-middle-end', 'K-941',
  '«Vi racconto una fiaba con tre fratellini e un lupo che soffia forte. Poi le figure vanno messe in ordine come nella storia.»',
  'Racconta la fiaba con le voci, con i fogli ancora girati. Tutti soffiano con il lupo. Poi girate il foglio: quale figura viene per prima?',
  'Il bambino racconta con il dito sulla figura: «Prima… e poi…». Al posto dei numeri vanno bene i puntini.');
add('K:problem-and-solution', 'K-942',
  '«A qualcuno è successo un guaio. Prima diciamo qual è, poi vi leggo tre soluzioni: quale aiuta davvero?»',
  'Fai rotolare la penna sotto un armadio: «La mano non ci arriva. Che cosa posso fare?» Raccogli due idee. Poi leggi il primo problema e le tre soluzioni, mostrando il numero con le dita.',
  'Dopo ogni soluzione chiedi: «E adesso il guaio c’è ancora?» Se il bambino ne inventa una migliore, va benissimo: ditela a tutti.');
add('K:new-word-in-a-story', 'K-926',
  '«In ogni frase c’è una parola che forse non avete mai sentito. Vi leggo tre spiegazioni: quale va bene?»',
  'Di’ «Entro quatto quatto, per non svegliare nessuno». Come cammina uno quatto quatto? Fatelo. Le altre parole della frase aiutano.',
  'Rileggi la frase e al posto della parola strana metti una spiegazione alla volta. Il bambino sente quale ci sta. Il numero lo mostri con le dita.');
add('K:story-sequencing', 'K-379',
  '«Queste vignette raccontano una storia senza parole, ma si sono mescolate. Guardate che cosa cambia da una all’altra.»',
  'Bevi un sorso d’acqua: bicchiere pieno, bicchiere a metà, bicchiere vuoto. Quale viene prima? Così si guarda anche la prima fila.',
  'Il bambino cerca la prima e l’ultima. Quelle di mezzo trovano posto dopo. Chi non scrive i numeri fa i puntini.');
add('K:tale-characters', 'K-121',
  '«Qui c’è una cosa che viene da una fiaba. Di chi è? Chi la usa?»',
  'Prendi un cestino, o fai finta: «Chi lo porta alla nonna?» Poi guardate la prima figura e leggi la frase. Se una fiaba non è conosciuta da tutti, raccontala in tre frasi.',
  'Il bambino racconta che cosa succede con quella cosa. Poi dice i nomi dei personaggi e prova: «È sua?»');
add('K:picture-talk', 'K-083',
  '«Guardate la figura grande in silenzio. Poi vi leggo una frase: è vero? Prima si cerca, poi si colora.»',
  'Tieni il foglio in alto e aspetta mezzo minuto. Ogni bambino dice una cosa che vede. Poi leggi la prima frase.',
  'Chiedi: «Fammi vedere dove». Se il dito trova la cosa, è vero. Se cerca e non la trova, è no.');

// --- parole
add('K:describe-and-say-more', 'K-928',
  '«Un indizio solo non basta: servono tutti. Ascoltateli fino in fondo e poi cercate.»',
  'Pensa a una cosa della sezione e dai tre indizi, lentamente. Le mani stanno sotto le gambe fino al terzo.',
  'Ripeti gli indizi uno per uno e a ogni indizio il bambino copre con un dito la figura che non va bene.');
add('K:category-sort', 'K-235',
  '«Qui ci sono dei gruppi e tante figure che cercano casa. Dove va questa? Dite sempre anche perché.»',
  'Metti sul tavolo una matita, un pennello e una tazza. Quali stanno insieme? Poi guardate i gruppi del foglio e collegate la prima figura.',
  'Il bambino dice a che cosa serve o dove vive. Se le linee si incrociano, segue la strada con il dito.');
add('K:act-out-verbs', 'K-935',
  '«Vi racconto che cosa succede. E voi, lì, come vi muovereste? Leggo tre modi e ne scegliete uno.»',
  'Prova con il corpo: «Il pavimento è bagnato. Corro o cammino piano?» Fatelo vedere. Poi leggi la prima riga, mostrando il numero con le dita.',
  'Il bambino prova sul posto i tre movimenti, o li fa con due dita sul tavolo. Quale va bene lì?');
add('K:two-meanings', 'K-909',
  '«Due figure si chiamano nello stesso modo, ma sono cose diverse. Ascoltate tutta la frase: di quale parlo?»',
  'Mostra una gomma per cancellare. E quella che sta intorno alla ruota di una bicicletta, come si chiama? Poi di’: «La gomma è bucata». Quale delle due? Così si ascolta anche la prima riga.',
  'Il bambino mette un dito su ognuna delle due figure con lo stesso nome. Rileggi la frase: quale dito resta?');

// --- libri, scritte, racconti
add('K:print-around-us', 'K-905',
  '«I cartelli ci parlano, anche se non sappiamo ancora leggere. Io leggo il cartello e la frase, voi trovate la figura che la finisce.»',
  'Guardatevi intorno: dove c’è un segno o una scritta nella nostra sezione? Che cosa si trova lì? Poi guardate il primo cartello.',
  'Fai guardare il disegnino e la forma del cartello. Il bambino dice la frase intera con ogni figura e sente quale è vera.');
add('K:fact-book-or-story-book', 'K-744',
  '«Vi leggo una frase. Viene da un libro che racconta una storia o da un libro che spiega com’è fatto il mondo?»',
  'Prendi due libri della sezione, uno per tipo, e leggi una riga di ciascuno. In quale succede qualcosa di inventato?',
  'Chiedi: «Può succedere davvero?» Il bambino può tenere vicino i due libri veri e indicarne uno.');
add('K:numbered-steps-how-to', 'K-947',
  '«Per fare una cosa ci vogliono i passi giusti, uno dopo l’altro. Io li leggo e voi li ritrovate nelle figure.»',
  'Fai finta di lavarti i denti cominciando dal risciacquo. Che cosa non va? Ditelo nell’ordine giusto. Poi leggi i passi del foglio, due volte.',
  'Il bambino fa i gesti mentre tu rileggi e si ferma a ogni figura. Al posto dei numeri può mettere dei puntini: uno, due, tre, quattro.');
add('K:tell-an-experience', 'K-927',
  '«Una mano può raccontare: ogni dito fa una domanda. Ascoltate che cosa è successo a un bambino e poi rispondete, un dito alla volta.»',
  'Leggi il racconto con calma, una volta sola. Poi tocca un dito per ogni domanda: con chi, dove, quando, che cosa, e com’è finita.',
  'Rileggi soltanto la frase in cui sta la risposta. Un dito alla volta basta.');

// --- la mano che si prepara a scrivere
const LINE = 'Ripassate una riga nell’aria con il braccio intero, poi con un dito sul foglio, poi con la matita. Mostra tu dov’è il punto di partenza.';
add('K:pre-writing-strokes', 'K-425',
  '«Il disegno c’è già, ma è fatto di trattini. La vostra matita ci passa sopra piano e lo fa comparire. È gennaio, ma sul foglio è già primavera.»',
  'Scegliete insieme da dove cominciare e seguite un pezzetto con il dito. Quando è tutto ripassato si colora come si vuole.',
  'Il bambino sceglie una cosa sola del disegno e la finisce. Il resto può aspettare un altro giorno.');
add('K:pre-writing-strokes', 'K-386',
  '«Un cerchio non ha punte, un quadrato ne ha quattro. Il punto arancione dice dove si parte e la freccia da che parte si va.»',
  'Cercate nella sezione una cosa rotonda e una con gli angoli e seguitene il bordo con il dito. Poi la prima forma del foglio.',
  'A ogni angolo la matita si ferma, conta uno e riparte. Così la punta viene bene.');
add('K:pre-writing-strokes', 'K-385',
  '«Le linee stanno in piedi, si piegano oppure si incrociano. Partite dal punto arancione e fate un segno alla volta.»',
  'Fate le linee con il corpo: dritti come un palo, poi inclinati, poi con le braccia a croce. Dopo tocca al foglio.',
  'Il bambino segue due volte con il dito, poi con la matita. Se esce un po’, continua da dove è arrivato.');
add('K:pre-writing-strokes', 'K-245',
  '«La matita oggi va sulle onde: su e giù, senza alzarsi dal foglio. Parte dal punto arancione.»',
  LINE,
  'Dite piano «suuu… e giù…» mentre la linea sale e scende. La voce va lenta e la mano la segue.');
add('K:pre-writing-strokes', 'K-246',
  '«Queste linee fanno le capriole. Partono, girano e continuano il viaggio senza staccarsi dal foglio.»',
  'Disegnate un ricciolo grande nell’aria con un nastro o con il dito. Poi seguite la prima linea e guardate dove si incrocia.',
  'Nel punto in cui la linea incrocia sé stessa il bambino si ferma, guarda la freccia e poi va avanti.');
add('K:pre-writing-strokes', 'K-424',
  '«Una spirale è una strada che gira e gira. Seguite i trattini senza fretta, dall’inizio alla fine.»',
  'Tutti in piedi, un dito in alto: girate in tondo, ogni giro un po’ più piccolo. Poi scegliete il primo disegno del foglio.',
  'Se la linea è lunga, il bambino la divide in due viaggi e si riposa in mezzo.');
add('K:pre-writing-strokes', 'K-431',
  '«Il mare è fatto di linee lunghe: vanno sempre avanti, da questa parte a quella. Prima si ripassa l’acqua e dopo il resto del disegno.»',
  'Con la mano piatta fate il mare nell’aria, da sinistra a destra. Mostra tu il punto di partenza della prima linea.',
  'Un dito dell’altra mano tiene fermo il foglio. Il bambino fa una linea, respira e fa la successiva.');
add('K:pre-writing-strokes', 'K-430',
  '«Qui dentro si nascondono tante forme. Cercatele con il dito, poi ripassatele e alla fine colorate soltanto i cerchi.»',
  'Quale forma riconoscete per prima? Ditene il nome e ripassate il suo bordo nell’aria.',
  'Il bambino finisce tutte le forme di un tipo e poi passa a un altro. Per trovare un cerchio chiede: «Ha delle punte?»');

// --- guardare bene, labirinti, quadretti, disegno guidato
add('K:grid-copy', 'K-286',
  '«Da una parte c’è un disegno fatto di quadretti, dall’altra la griglia è vuota. Colorate gli stessi quadretti, una fila per volta.»',
  'Fate insieme la prima fila: quanti quadretti restano bianchi all’inizio? E quanti sono colorati? Contateli con il dito.',
  'Una striscia di carta sotto la fila copre il resto. Quando è finita, la striscia scende di un gradino.');
add('K:mazes', 'K-406',
  '«C’è una strada larga e qualcuno deve arrivare in fondo. Prima cammina il dito, poi la matita, piano piano.»',
  'Trovate insieme la partenza e l’arrivo. Tutti fanno il viaggio nell’aria con il dito e poi sul foglio.',
  'A ogni curva la matita si può fermare. Se va fuori strada, si riparte da lì senza cancellare.');
add('K:mazes', 'K-407',
  '«Questa volta si viaggia sull’acqua. Cercate la strada giusta con il dito e solo dopo tirate la linea.»',
  'Dove comincia il viaggio e dove finisce? Dite insieme «partenza» e «arrivo» toccandoli con il dito.',
  'Si può cominciare anche dall’arrivo e tornare indietro. È un trucco permesso.');
add('K:mazes', 'K-405',
  '«Certe strade sono chiuse. Se il dito trova un muro, torna indietro e ne prova un’altra: succede a tutti.»',
  'Andate avanti insieme con il dito fino al primo incrocio. Da che parte si potrebbe andare?',
  'Il bambino mette una crocetta piccola sulla strada chiusa. Così sa che di lì è già passato.');
add('K:mazes', 'K-242',
  '«Si parte dall’alto e si scende fino al traguardo. Il dito fa l’esploratore, la matita viene dopo.»',
  'Appoggiate il dito sulla partenza. Scendete fino al primo bivio e scegliete insieme dove provare.',
  'Il bambino copre con una mano la parte di labirinto che non gli serve ancora.');
add('K:mazes', 'K-413',
  '«Trovate la strada e coloratela tutta. Alla fine si vede bene da lontano.»',
  'Fate il percorso con il dito, poi scegliete un colore per la strada. Il resto del disegno si colora se c’è tempo.',
  'Con la matita il bambino mette dei puntini dove vuole passare. Dopo li unisce colorando.');
add('K:same-different-visual', 'K-044',
  '«In ogni fila c’è la stessa figura tante volte, ma una è più grande o più piccola. Trovatela e cerchiatela.»',
  'Metti in fila tre matite lunghe uguali e una corta. Quale è diversa? Come avete fatto a vederlo?',
  'Il bambino misura con due dita la prima figura e poi porta le dita sulle altre.');
add('K:shadow-closure', 'K-069',
  '«Qualcuno ha coperto quasi tutto e se ne vede solo un pezzetto. Che cosa sarà? Cercatelo intero.»',
  'Nascondi un oggetto dietro un libro e fanne spuntare una parte. Che cosa lo fa riconoscere: la forma, il colore?',
  'Il dito resta sul pezzetto. Il bambino cerca lo stesso colore e la stessa linea nelle figure intere.');
add('K:spot-the-difference', 'K-397',
  '«I due disegni sembrano uguali, ma sotto è cambiato qualcosa di grande. Cercate con calma e cerchiate quello che trovate.»',
  'Un bambino si mette in posa davanti a tutti. Gli altri chiudono gli occhi e lui cambia una cosa. Quale?',
  'Si guarda un angolo per volta: sopra, sotto, e poi l’angolo accanto. La mano copre il resto.');
add('K:spot-the-difference', 'K-398',
  '«Sotto sono cambiate cinque cose. Qualcuna ha perso un pezzo, qualcuna ha un altro colore. Ogni volta che ne trovate una, fate una crocetta.»',
  'La prima la cercate insieme. Chi l’ha vista non la dice: racconta soltanto in quale parte del foglio guardare.',
  'In due si trova meglio: un bambino nomina quello che vede sopra, l’altro controlla se sotto c’è.');
add('K:same-different-visual', 'K-039',
  '«In ogni fila c’è un intruso. Guardate tutte le figure, una dopo l’altra, e cerchiate quella che non è come le altre.»',
  'Quattro bambini in fila con le braccia in alto e uno con le braccia larghe: chi è l’intruso? Poi la prima fila del foglio, senza dirlo subito.',
  'Il dito passa piano: «uguale… uguale…» e si ferma quando la voce non può più dire uguale.');
add('K:shadow-closure', 'K-057',
  '«Ogni cosa ha perso la sua ombra. Guardate bene i contorni: riportate ogni ombra al suo padrone.»',
  'Apri la mano davanti a una finestra o a una lampada. Quali dita si vedono? Che cosa invece sparisce nell’ombra? Poi la prima figura.',
  'Il bambino cerca una sola cosa speciale: le orecchie, un manico, una punta. Quella resta anche nell’ombra.');
add('K:spot-the-difference', 'K-399',
  '«Sotto manca qualcosa. Cercate il posto rimasto vuoto e cerchiatelo.»',
  'Metti cinque cose in fila. Tutti chiudono gli occhi, tu ne togli una e lasci il buco. Che cosa c’era lì?',
  'Un dito sul disegno di sopra e uno su quello di sotto, sempre nello stesso posto. Le due mani viaggiano insieme.');
add('K:spot-the-difference', 'K-400',
  '«In ogni riga ci sono due figure quasi gemelle. C’è una cosa sola che non torna: dov’è?»',
  'Due bambini si mettono nella stessa posa, uno però tiene un braccio piegato. Che cosa cambia? Poi la prima coppia del foglio.',
  'Coprite metà delle due figure. Se da quella parte sono uguali, la differenza sta nell’altra metà.');
add('K:matrix-logic', 'K-068',
  '«In ogni fila le figure vanno d’accordo tra loro, ma c’è un buco. Quale pezzo lo riempie?»',
  'Un gessetto, un gessetto, un posto vuoto, un gessetto: che cosa metto qui? «Come fate a saperlo?»',
  'Il bambino dice che cosa hanno di uguale le figure della fila. Poi prova un pezzo alla volta con il dito nel buco.');
const DRAW = 'Il disegno non deve essere uguale al modello. Se una linea non piace, si lascia e se ne fa un’altra accanto.';
add('K:how-to-draw', 'K-396',
  '«Il disegno nasce un passo alla volta. Guardate il primo riquadro piccolo e fate soltanto quello.»',
  'Fate il primo passo tutti insieme nell’aria. Poi sul foglio, grande, in mezzo allo spazio.',
  DRAW);
add('K:how-to-draw', 'K-401',
  '«Le forme per cominciare ci sono già. Le ripassate e poi aggiungete le linee nuove, un passo dopo l’altro.»',
  'Quali forme riconoscete? Ripassatene una con il dito e dite come si chiama.',
  'Il bambino copre con la mano i passi che vengono dopo e ne guarda uno solo.');
add('K:how-to-draw', 'K-402',
  '«Prima la matita impara la strada sul disegno grigio. Poi ci prova da sola nello spazio vuoto.»',
  'Seguite il contorno grigio con il dito, senza fermarvi. Da dove conviene cominciare?',
  'Per la seconda volta basta la forma più grande. Gli occhi e gli altri particolari arrivano dopo.');
add('K:how-to-draw', 'K-403',
  '«Uno dei due disegni è rimasto a metà. Guardate quello intero e mettete quello che manca.»',
  'Che cosa c’è nel primo e non nel secondo? Mostrate con il dito dove dovrebbe stare.',
  'Un pezzo per volta: il bambino ne sceglie uno, lo guarda bene e lo disegna. Poi passa al successivo.');

/** the packs of this subject in which a type stands: sub-pool.it-lit-k.js */
const { T: WEEKS, SPARE, LESSONS } = require(fs.existsSync(path.join(__dirname, 'sub-pool.it-lit-k.js')) ? './sub-pool.it-lit-k.js' : '../lists/sub-pool.it-lit-k.js');
const packs = (type) => WEEKS.filter(([, a, b], i) => [a, b, ...SPARE[i]].includes(type)).map(([w]) => 'ititak-settimana-' + w).concat(Object.entries(LESSONS).filter(([, v]) => v.some((x) => x[3] === type)).map(([k]) => 'ititak-' + k));
/** the other Italian text files. A type that a file of the school classes owns stays there, and here the text stands for my packs alone (byPack); a type that only the other files of the 5 anni (it-mathk-weeks, it-worldk-weeks) name
 *  is owned HERE: those files give way to any file that names it. */
const read = (ok) => fs.readdirSync(__dirname).filter((f) => /^it-.*-weeks\.js$/.test(f) && f !== path.basename(__filename) && ok(f)).map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8'));
const CINQUE = /^it-(math|world)k-weeks/, school = read((f) => !CINQUE.test(f)), zero = read((f) => CINQUE.test(f)), names = (list, type) => list.some((s) => s.includes("'" + type + "'"));
const points = {};
for (const [type, [point, text]] of Object.entries(T)) { const P = (points[point] = points[point] || {}), mine = packs(type), owned = names(school, type);
  if (!owned && (mine.length || names(zero, type))) (P.byType = P.byType || {})[type] = text;
  if (owned || names(zero, type)) for (const p of mine) (P.byPack = P.byPack || {})[p] = text; }
for (const p of Object.keys(points)) if (!Object.keys(points[p]).length) delete points[p];   // a text no week uses today
module.exports = { loc: 'it', points };
module.exports.ALL = T;

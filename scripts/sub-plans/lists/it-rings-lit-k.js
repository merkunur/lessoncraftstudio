/**
 * What the group does together without a sheet in the Italian substitute lessons (attività di supplenza), i discorsi e le parole, 5 anni (it-units-lit-k1, 2026-12-31): ten minutes in the circle to begin with, half a minute of
 * movement between the two sheets, ten minutes to end together. One game for every week and none twice. A game uses only what the weeks before have taught (rhymes from week 8, stories from 11, syllables from 14, first sounds from 27).
 * Nobody is out, nobody is compared, whoever wants to watch may watch, nothing asks about home, family, faith or feelings, and nothing is needed that a substitute does not find in the sezione.
 * (grade, subject, week or time of year, kind) → text or null; .pause(…) → the movement after the first sheet.
 */
'use strict';
const morning = {
  early: 'Il nome che rotola: seduti in cerchio sul tappeto, fate rotolare una palla morbida. Chi la riceve dice il suo nome e la fa rotolare a un altro. Al secondo giro si dice il nome di chi la riceverà. Chi preferisce non parlare la fa solo rotolare.',
  middle: 'Che cosa manca? Metti cinque cose della sezione su un vassoio e dite insieme i nomi. Coprile con un fazzoletto, togline una di nascosto e scopri: che cosa manca? Alla terza volta la nasconde un bambino.',
  late: 'Il sacchetto degli indizi: nascondi in un sacchetto di stoffa una cosa comune, senza punte. Dai tre indizi: com’è, dove si usa, a che cosa serve. Chi ha capito aspetta il terzo indizio con la mano sulla testa. Poi il sacchetto passa a un bambino.',
  1: 'Mi chiamo e mi muovo: comincia tu: «Mi chiamo… e faccio così», e muovi le spalle. Tutti salutano e ripetono il gesto. Poi tocca al bambino accanto. Chi vuole solo il gesto fa solo il gesto.',
  2: 'Si alza chi…: «Si alza chi ha qualcosa di blu addosso. Si alza chi oggi ha bevuto l’acqua.» Dopo qualche frase tua, sono i bambini a dirne una. Di’ solo cose che si vedono o che sono successe a scuola.',
  3: 'Il bastone della parola: chi tiene in mano un pennello grande parla, gli altri ascoltano. La domanda è facile: quale gioco della sezione ti piace? Il pennello passa anche a chi risponde soltanto indicando.',
  4: 'Voce di topo, voce di orso: dite tutti «Buongiorno, sezione!» piano piano, poi normale, poi forte una volta sola. Mostra una mano bassa, a metà o in alto: la voce segue la mano. Poi la mano la muove un bambino.',
  5: 'Orecchie al lavoro: mezzo minuto a occhi chiusi. Che cosa si sente? Una sedia, un passo, un uccello. Fate l’elenco sulle dita. Poi un bambino dietro di te fa un rumore con una cosa della sezione e gli altri indovinano.',
  6: 'Il telefono senza fili, corto: in fila da cinque, il primo dice una parola all’orecchio del secondo e così via. L’ultimo la dice forte. È cambiata? Si ride e si riprova con un’altra parola.',
  7: 'Fai due cose: «Tocca il naso e poi il ginocchio.» «Gira su te stesso e poi siediti.» Di’ ogni consegna una volta sola, senza fretta. Dopo qualche giro le consegne le inventano i bambini e le esegui anche tu.',
  8: 'Braccia in rima: di’ due parole. Se fanno rima si alzano le braccia, se non fanno rima restano sulle ginocchia. «Vento – cento.» «Vento – foglia.» «Rametto – sacchetto.» Sei coppie bastano.',
  9: 'Una filastrocca che sapete già: «Quale filastrocca mi insegnate?» I bambini te la dicono, anche con i gesti. Poi ripetetela sottovoce, poi camminando, poi lentissima come tartarughe.',
  10: 'Vedo, vedo: «Vedo una cosa rotonda che sta sul muro.» I bambini cercano con gli occhi e indovinano. Dai sempre due indizi. Poi il gioco lo guida chi ne ha voglia.',
  11: 'Il libro coperto: prendi un libro con le figure e nascondi la copertina con la mano. Scoprine un pezzetto alla volta. Chi sarà? Dove siamo? Leggetelo poi alla fine della giornata.',
  12: 'Una storia con tre cose: prendi un cucchiaio, un cappello e una scatola. Comincia tu: «C’era una volta un cucchiaio che non voleva dormire…» Ogni bambino aggiunge una frase. Devono entrare tutte e tre le cose.',
  13: 'La statua della storia: di’ una frase di una storia, «Il lupo cammina piano nel bosco», e tutti la mostrano con il corpo, poi si fermano come statue. Fatene cinque. Le ultime due le inventano i bambini.',
  14: 'I nomi a passi: di’ un nome della sezione e camminate un passo per ogni pezzetto: Tom-ma-so, tre passi. Quale nome vi porta più lontano? Va bene anche il tuo.',
  15: 'Il trenino delle parole: di’ «merenda». Il bambino accanto dice una parola che c’entra: «banana». Quello dopo ne dice una che c’entra con banana. Se il trenino si ferma, tutti fanno «ciuf» e si riparte.',
  16: 'Il cesto dei pezzetti: metti in un cestino cinque cose della sezione. Un bambino ne prende una, tutti ne dicono il nome e lo battono sulle ginocchia. Poi le cose si mettono in fila, dalla parola più corta alla più lunga.',
  17: 'Disegni nell’aria: con il dito tutti disegnano nell’aria un cerchio, una riga in piedi, una scala. Poi uno disegna e gli altri dicono che cosa hanno visto. Il disegno più piccolo si fa con la punta del naso.',
  18: 'La frase che cresce: «Il gatto dorme.» Il bambino accanto ripete e aggiunge una parola: «Il gatto dorme piano.» Quando la frase è troppo lunga per tutti, si batte le mani e se ne comincia un’altra.',
  19: 'Il direttore d’orchestra: ognuno sceglie un suono con la bocca o con le mani. Quando alzi le braccia si suona forte, quando le abbassi piano, quando chiudi il pugno silenzio. Poi dirige un bambino.',
  20: 'Chi comincia come te? Di’ un pezzetto, «ma», e chiedi parole che cominciano così: mano, matita, maglione. Raccoglietene quattro. Poi provate con «pa» e con «ca».',
  21: 'Parole incollate: un bambino porta una cosa e dice il suo nome, un altro ne porta una diversa. Unite i due nomi: «libropalla». Che cosa sarà? A che cosa serve? La spiegazione più strana è la benvenuta.',
  22: 'Tutto il contrario: «Io dico alto, voi dite…» Cominciate con i gesti: braccia larghe e braccia strette, passo lento e passo veloce. Poi soltanto con le parole.',
  23: 'Tre che stanno insieme: metti sul tappeto tre cose che c’entrano tra loro e una no. I bambini dicono quale non c’entra e perché. Se qualcuno trova un’altra ragione buona, va bene anche quella.',
  24: 'L’animale muto: un bambino fa un animale senza voce e gli altri lo indovinano. Poi si raccontano come si muoveva: strisciava, saltellava, trottava?',
  25: 'Le voci delle fiabe: dite «Chi ha mangiato la mia merenda?» come un orso, come un topolino, come una regina. Un bambino sceglie una voce senza dirlo e gli altri indovinano di chi è.',
  26: 'La stessa parola due volte: «Con la gomma si cancella. E l’altra gomma, quella sotto la bicicletta?» Il tavolo ha le gambe, e noi pure. Cercate insieme nella sezione altri nomi che valgono per due cose.',
  27: 'La valigia dei suoni: «Parto e metto in valigia una sciarpa, un sasso…» Che cosa hanno in comune? Cominciano tutte con sss. Ognuno mette in valigia una cosa e tutti dicono se può entrare.',
  28: 'La fotografia: scegli in un libro una figura grande. Tutti la guardano per qualche secondo, poi la giri. Che cosa c’era? Di che colore era il tetto? Giratela di nuovo e controllate.',
  29: 'Indovinelli della sezione: «Ha quattro gambe e non cammina, e adesso mi tiene seduto un bambino.» Fai tre indovinelli sulle cose intorno a voi. Poi li inventano i bambini a coppie.',
  30: 'Parole nuove di zecca: inventa una parola, «plinfolo», e chiedi che cosa potrebbe essere. Ogni bambino dice la sua idea. Alla fine votate con il pollice quale animale o quale cosa è diventata.',
  31: 'A caccia di scritte: camminate piano per la sezione e cercate dove c’è qualcosa di scritto: un’etichetta, un cartellone, un libro. Ogni volta fermatevi: secondo voi che cosa dice?',
  32: 'Vero o inventato? Di’ una frase: «Le rane saltano.» «Le rane guidano l’autobus.» Per il vero ci si siede, per l’inventato ci si alza. Poi le frasi le dicono i bambini.',
  33: 'Insegnami come si fa: un bambino ti spiega passo per passo come ci si lava le mani o come si mette in ordine l’angolo delle costruzioni. Tu fai soltanto quello che dice, neanche una cosa in più.',
  34: 'Ti ricordi quando…? Comincia tu con qualcosa di questa mattina: «Ti ricordi quando la palla è finita sotto l’armadio?» Ogni bambino ricorda una cosa successa a scuola, grande o piccola.',
};
const closing = {
  early: 'Il libro del cerchio: fai scegliere tra due libri con le figure e leggine uno. Fermati due volte: «Che cosa vedete?» Alla fine ognuno indica la pagina che gli è piaciuta.',
  middle: 'La storia a voce bassa: racconta una storia corta sempre più piano, così tutti ascoltano sempre meglio. All’ultima frase muovi soltanto la bocca: che cosa hai detto?',
  late: 'Il grazie del cerchio: ognuno guarda un compagno e gli dice una cosa bella fatta insieme oggi: «Mi hai passato la colla». Comincia tu. Chi non vuole dirlo fa un cenno.',
  1: 'La stessa canzone, tre volte: «Quale canzone sapete tutti?» Cantatela seduti, poi in piedi, poi sussurrando mentre andate a prendere le scarpe o la giacca.',
  2: 'Il gomitolo: seduti in cerchio, chi tiene il gomitolo di lana dice una cosa che ha fatto stamattina a scuola e lo fa rotolare. Alla fine guardate la ragnatela e riavvolgetela insieme.',
  3: 'Leggere con i gesti: leggi una pagina di un libro che conoscono. A ogni animale che nomini, tutti ne fanno il movimento restando seduti.',
  4: 'La pioggia delle mani: strofinate le mani, poi battete due dita, poi tutta la mano sulle gambe. Il temporale arriva e se ne va: fatelo al contrario, fino al silenzio.',
  5: 'Il rumore più piccolo: chi sa fare il rumore più piccolo del mondo? Uno alla volta, gli altri a occhi chiusi. Alla fine un minuto di silenzio e una pagina di un libro.',
  6: 'Come stava questa parola? Ripensate alla mattina: quale parola avete detto tante volte? Ditela allegra, stanca, misteriosa. Poi mettete insieme a posto i fogli.',
  7: 'Il massaggio del tempo: seduti in fila, con le dita sulla schiena di chi sta davanti fate sole, vento e pioggia leggera. Prima si chiede: «Va bene se ti tocco la schiena?» Chi preferisce lo fa sulle proprie gambe.',
  8: 'Le foglie cadono: ogni bambino è una foglia sul ramo. Quando soffi piano, uno alla volta scendono fino a sdraiarsi sul tappeto. Quando tutti sono a terra leggi una pagina.',
  9: 'La filastrocca bucata: di’ una filastrocca che conoscono e lascia fuori l’ultima parola di ogni verso. La dicono loro. Poi scambiatevi le parti.',
  10: 'Prima della nanna dell’orso: racconta che l’orso va in letargo e saluta tutti. Ogni bambino gli dice buonanotte a modo suo, anche in un’altra lingua.',
  11: 'La fine giusta: leggi una storia corta e fermati prima della fine. Tre bambini dicono come potrebbe finire. Poi leggi la fine del libro: anche quella è soltanto una delle fini possibili.',
  12: 'Lo spettacolo delle ombre: con la luce di una finestra o di una lampada fate le ombre con le mani sul muro. Un uccello, un cane. Che cosa si dicono?',
  13: 'La parola della settimana: scegliete insieme una parola bella sentita in un libro. Ditela a tempo, poi usatela mentre vi preparate a uscire.',
  14: 'La fila delle sillabe: per andare a lavarvi le mani, chiama i bambini con il nome a pezzetti: «So… fi… a!» Chi si riconosce si alza.',
  15: 'Raccontare all’indietro: che cosa abbiamo fatto per ultimo? E prima? E prima ancora? Tornate indietro fino al buongiorno, con un dito per ogni cosa.',
  16: 'La soluzione: racconta un piccolo problema: la scatola delle matite non si chiude più. Raccogliete tre soluzioni. Quale si può provare davvero, adesso?',
  17: 'Scrivere sulla schiena: a coppie, uno disegna con il dito sulla schiena dell’altro un cerchio o una riga. L’altro dice che cosa ha sentito. Chi non vuole usa il palmo della mano.',
  18: 'Parole in fila: tre bambini in piedi, ognuno è una parola: «la – luna – dorme». Toccali uno alla volta e la frase si sente. Se si scambiano i posti, che cosa succede?',
  19: 'Le onde del telo: tenete tutti insieme un lenzuolo o un telo leggero. Onde piccole, onde grandi, mare fermo. Sopra ci può viaggiare una palla morbida.',
  20: 'La storia di oggi: chi c’era, dove eravamo, che cosa è successo. Tre bambini, tre frasi, e la giornata è diventata una storia. Se volete, scrivila su un foglio e leggila alla maestra o al maestro che torna.',
  21: 'Grazie, oggetto: ognuno saluta una cosa della sezione che ha usato: «Grazie, forbici». Poi la rimette al suo posto.',
  22: 'Chi è andato via? I bambini chiudono gli occhi, tu ne tocchi uno che si nasconde dietro la porta aperta o dietro un mobile, dove lo vedi. Chi manca? Descrivetelo: ha una maglia a righe…',
  23: 'La torre silenziosa: uno alla volta ognuno mette un mattoncino sulla torre, senza parlare. Quando cade, si dice tutti insieme «oh!» e si ricomincia.',
  24: 'Lo specchio: a coppie, uno si muove lentamente e l’altro lo copia come uno specchio. Dopo un minuto si cambia. Finite tutti con lo stesso inchino.',
  25: 'La borsa del personaggio: che cosa avrà in tasca il lupo? E la fata? Ognuno dice una cosa e la tira fuori per finta.',
  26: 'Leggimi una figura: scegli un libro senza leggere le parole. Ogni bambino racconta una pagina. Alla fine rileggi tu e sentite che cosa è diverso.',
  27: 'Il saluto del robot: chiama i bambini tirando il primo suono: «Mmmm…arta!» Chi viene chiamato si alza a scatti, come un robot, e va a prepararsi.',
  28: 'E dopo? Mostra l’ultima figura di un libro e chiedi che cosa succederà il giorno dopo. Tre idee. Poi il libro torna sullo scaffale.',
  29: 'Il mare in sezione: sdraiati sul tappeto, respirate piano: l’onda arriva, l’onda va via. Una mano sulla pancia sente il mare che si muove.',
  30: 'L’eco: di’ una frase corta con una voce strana e la sezione la ripete uguale. Poi la frase la dice un bambino. L’ultima è un saluto.',
  31: 'Un cartello per domani: decidete insieme che cosa deve ricordare la sezione di domani. Tu scrivi le parole che ti dettano, un bambino fa il disegno e lo appendete.',
  32: 'Consigli di lettura: tre bambini mostrano un libro che piace a loro e dicono una sola frase. Leggete la prima pagina di quello più votato.',
  33: 'La ricetta della mattina: che cosa ci abbiamo messo oggi? «Due risate, una corsa, un pizzico di silenzio.» Ognuno aggiunge un ingrediente e tu mescoli.',
  34: 'Che cosa porto con me? Ognuno pensa a un gioco o a una parola di quest’anno che vuole ricordare e la dice, la mostra o la fa. Poi un grande applauso per tutti.',
};
const pause = ['In piedi! Allungatevi verso il soffitto, poi fatevi piccoli come un sasso. Tre volte, e ci si siede piano.', 'Camminate sul posto come nell’erba alta, poi come sulla sabbia che scotta.', 'Scuotete le mani, i gomiti, le spalle. Poi fermi: si sente il cuore?', 'Fate gli alberi: i piedi sono radici, le braccia sono rami nel vento. Il vento si calma e vi sedete.', 'Saltate cinque volte, leggeri come gatti. Nessuno deve sentirvi atterrare.', 'Girate le spalle avanti e indietro, poi fate una smorfia con tutta la faccia.', 'Remate seduti per terra, avanti e indietro, contando fino a dieci tutti insieme.'];
const thirds = { early: 'Tutti in piedi: camminate piano per la stanza senza toccare nessuno. Quando batti le mani, statue. Tre volte, poi si torna al tavolo.', middle: 'Fate finta di salire una scala alta: ginocchia su, braccia che tirano. In cima guardate il panorama e scendete piano.', late: 'Fate i semi: accucciati, piccoli. Poi spunta un braccio, l’altro, e crescete fino in punta di piedi. Un respiro lungo e ci si siede.' };
const POOL = () => require('./sub-pool.it-lit-k.js');
const mine = (g, s) => String(g) === 'K' && s === 'literacy', BANK = { morning, closing };
module.exports = (g, s, when, kind) => (mine(g, s) && BANK[kind] && BANK[kind][when]) || null;
module.exports.pause = (g, s, when, kind) => (mine(g, s) && POOL().FIRST[when] === kind ? thirds[when] || pause[Number(when) % pause.length] : null);
module.exports.BANK = BANK;

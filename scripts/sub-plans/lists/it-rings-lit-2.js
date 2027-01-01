/**
 * What the class does together without a sheet in the Italian substitute lessons (lezioni di supplenza), italiano, classe seconda (it-units-lit-2, 2027-01-01): ten minutes to begin with, half a minute of movement between the two
 * sheets, ten minutes to end with. One game for every week and none twice, and none of the games of the 5 anni, of class 1 or of mathematics in class 2. A game uses only what the weeks before have taught: CE CI GE GI CHI GHI and
 * SCE from week 7, MP MB CU QU and doubles from week 9, the H of avere and the apostrophe from week 10, the kinds of sentences from week 17, nouns from week 19, the present tense from week 22, adjectives from week 23, fairy tales
 * from week 25, families of words from week 28, a recipe from week 32. Nobody is out, nobody is compared, nobody has to speak, nothing asks about home, family, faith, money or feelings, and nothing is needed that a substitute does
 * not find in the classroom. (grade, subject, week or time of year, kind) → text or null; .pause(…) → the movement after the first sheet.
 */
'use strict';
const morning = {
  early: 'Il nome e una parola: ognuno dice il proprio nome e una parola che comincia allo stesso modo: «Irene, imbuto». Comincia tu. Chi ha un’iniziale difficile si fa aiutare da tutti, o sceglie una parola che gli piace e basta.',
  middle: 'Una parola sola: la classe racconta una storia, ma ognuno aggiunge una sola parola. Tu dai la prima, «Ieri», e quando la frase è finita dici «punto». Arrivate a tre frasi e ridite tutto insieme.',
  late: 'La parola proibita: descrivi una cosa dell’aula senza dire come si chiama e senza indicarla. Chi la indovina ne descrive un’altra al suo gruppo. Dopo tre giri chiedi quale indizio ha aiutato di più.',
  1: 'Come si dice buongiorno a un libro? Apri il libro di lettura a caso e leggi una riga. La classe risponde al libro con una frase gentile. Cinque righe, cinque risposte, e la più buffa si tiene per salutarsi.',
  2: 'Parole a fisarmonica: di’ una parola stringendola, «sole», poi allargandola, «sooo-leee». Le mani si aprono e si chiudono come una fisarmonica. Poi la parola la sceglie chi vuole e decide anche la velocità.',
  3: 'Il testimone: un alunno fa due gesti davanti alla classe, per esempio apre un astuccio e guarda in alto. Gli altri, a occhi aperti, poi a occhi chiusi, raccontano che cosa ha fatto. Mancava qualcosa?',
  4: 'L’albero dei pezzi: scrivi «pa» al centro della lavagna. Chi trova una parola che comincia così la viene a scrivere su un ramo: pane, patata, palestra… Quando i rami sono otto, leggetela tutta, dal tronco alle punte.',
  5: 'Che cosa so fare adesso: ognuno finisce la frase «L’anno scorso non sapevo ancora…» con una cosa di scuola. Comincia tu con una tua. Chi non vuole dirla la disegna in un angolo del quaderno.',
  6: 'La notizia sbagliata: di’ una notizia dell’aula con un errore dentro, per esempio «Oggi la lavagna è a pois». La classe la corregge con una frase intera. Poi le notizie sbagliate le preparano le coppie.',
  7: 'Duri e dolci: di’ «forchetta», «cubo», «cena», «gufo», «gelo». Suono duro: nocche sul banco. Suono dolce: dita leggere. Poi scrivi alla lavagna le due ultime parole: quale lettera faceva la differenza?',
  8: 'Il ponte delle parole: scrivi «castagna» a sinistra e «letto» a destra. Ogni parola nuova deve avere qualcosa a che fare con quella prima, anche per scherzo. In quanti passi si arriva dall’altra parte?',
  9: 'Un colpo o due: di’ «tufo» e «tuffo», «sono» e «sonno», «capello» e «cappello». La classe appoggia la mano sul banco solo quando la voce si ferma. Poi qualcuno fa una frase che le contiene tutte e due.',
  10: 'La rete dell’H: scrivi in alto HO, HAI, HA, HANNO. Leggi frasi come «Hanno finito», «Vado a scuola», «Hai freddo». Quando serve l’H, tutti la disegnano nell’aria. Le ultime tre frasi le inventa la classe.',
  11: 'Di’ una cosa di più: qualcuno comincia, «Mi piace la pioggia», e chi parla dopo ripete e aggiunge un motivo o una domanda. Dopo sei voci si cambia argomento. Chi ascolta soltanto fa un cenno con la testa.',
  12: 'Il libro al buio: nascondi un libro dietro il registro e leggi soltanto la prima riga. Di che cosa parlerà? Raccogli quattro ipotesi, leggi ancora mezza pagina e vedete quale si è avvicinata di più.',
  13: 'La finestra di carta: fai un buco in un foglio e appoggialo su una figura grande di un libro. Si vede pochissimo. Che cosa sarà? Sposta la finestra tre volte e poi scopri tutto.',
  14: 'Lettera per l’inverno: la classe detta tre frasi a un pupazzo di neve. Tu scrivi senza segni e senza maiuscole, e poi chiedi che cosa manca. Lasciatela alla lavagna per chi torna.',
  15: 'Cambia la fine: di’ «Il gatto salta sul muro» e chiedi un’altra fine, poi un’altra ancora. Dopo cinque cambiate invece l’inizio. Quale frase vi fa venire voglia di continuare?',
  16: 'Una statua al vento: tre alunni si fermano in posa. La classe non dice chi sono, dice soltanto che cosa si sente lì intorno: vento, campanelli, passi. Poi la statua si muove per cinque secondi.',
  17: 'Tre voci per una frase: scrivi alla lavagna «Sta arrivando la neve» tre volte e fai mettere tre segni diversi. Poi dividi la classe in tre e fatela sentire: una voce racconta, una domanda, una si meraviglia.',
  18: 'L’elenco impossibile: «Nello zaino di un gigante ci sono…» Ognuno aggiunge una cosa e dice «virgola». L’ultimo dice «e», la sua cosa e «punto». Ripetetelo tutti insieme, con le virgole respirate.',
  19: 'Uno o tanti: di’ «parco» e la classe risponde «parchi», di’ «amico» e risponde «amici». Poi «barca», «lago», «medico». Quali vi hanno fatto inciampare? Scrivi alla lavagna soltanto quelle.',
  20: 'Corsivo nell’aria: scrivi alla lavagna in corsivo una parola di quattro lettere, piano, di spalle alla classe. Tutti la seguono con il dito. La leggono quando la tua mano si stacca, non prima.',
  21: 'Nomi con la maiuscola: di’ «fiume», e la classe trova un fiume vero: Po, Tevere, Arno. Poi «città», «monte», «lago». Chi trova il nome si alza un momento, per fare la maiuscola.',
  22: 'Il verbo allo specchio: di’ «io corro» e fai il gesto. La classe risponde «noi corriamo» e lo fa. Poi «tu ridi», «voi…». Dopo cinque verbi il gesto e la frase li propone un alunno.',
  23: 'La cosa con tre vestiti: prendi un oggetto dal banco e cerca tre parole che dicano com’è: una per gli occhi, una per le mani, una per il rumore che fa. Poi ogni coppia prova con una cosa sua.',
  24: 'Più di, meno di: scegli due cose dell’aula, la porta e il righello. La classe le confronta in tutti i modi: più alta, meno leggero, lungo come. Quante frasi vere trovate prima di ripetervi?',
  25: 'L’oggetto fatato: la gomma che hai in mano fa una magia, ma una sola. Quale? Raccogli tre idee. Poi la classe decide a chi servirebbe in una fiaba e in che guaio si troverebbe.',
  26: 'Batti il verso: di’ «Piove piano sul portone, / piove e canta una canzone». La classe lo ripete battendo il ritmo sulle ginocchia, poi solo con le dita, poi soltanto con la voce.',
  27: 'La parola a due facce: di’ «La rete è piena di pesci» e «La palla è finita in rete». Stessa parola, due cose. Chi ne conosce un’altra? Provate con pianta e scala. Ogni volta due frasi.',
  28: 'Casa di una parola: scrivi «fiore» e disegna un tetto. Chi abita in quella casa? Fioraio, fioriera, fiorire… Chi bussa con una parola che c’entra poco deve convincere la classe.',
  29: 'Vero, vero, inventato: di’ tre frasi su un animale che conosci bene, una è inventata. La classe ne parla a coppie e poi vota. Da che cosa si capiva? Chi vuole ne prepara altre tre.',
  30: 'Un animale a pezzi: di’ «ha il becco». Quanti animali possono essere? «Non vola.» Adesso? «Vive al freddo.» A ogni indizio la classe dice chi resta e chi se ne va.',
  31: 'Fai come dico: dai tre istruzioni per piegare un foglio, e sbaglia apposta l’ordine. Dove si blocca la classe? Rimettete insieme le istruzioni nell’ordine giusto e provatele di nuovo.',
  32: 'La ricetta assurda: «Per fare una giornata di sole prendete…» La classe detta tre ingredienti e tre passi, ognuno con un verbo: mescolate, aggiungete, aspettate. Tu scrivi in un angolo della lavagna.',
  33: 'Il guaio: un personaggio semplice, un riccio in bicicletta. Che guaio gli capita? E chi lo aiuta? E come finisce? Tre domande, una risposta ciascuna, e la storia è già in piedi. Rifatela con un altro personaggio.',
  34: 'Parole in viaggio: quali parole che usiamo vengono da altre lingue? Pizza è partita dall’Italia, computer è arrivato. La classe ne cerca altre: sport, yogurt, judo… Alla lavagna due frecce: arrivate e partite.',
};
const closing = {
  early: 'Tre parole per la maestra o il maestro di domani: la classe sceglie tre parole che raccontano questa lezione. Scrivile alla lavagna e leggetele con tre voci: una seria, una lenta, una contenta.',
  middle: 'Una pagina in regalo: scegli un libro della classe e leggi due pagine senza spiegare niente. Alla fine chiedi soltanto: quale parola vi è rimasta in mente? Raccoglietene sei.',
  late: 'Che cosa insegneresti? Ognuno pensa a una cosa di questa lezione e la spiega al vicino in due frasi. Poi due coppie la spiegano a tutti, e la classe dice che cosa si capiva meglio.',
  1: 'La riga preferita: ognuno apre il quaderno o un libro e sceglie una riga che gli piace. Chi vuole la legge, gli altri ascoltano senza commentare. Una lettura dopo l’altra, come una poesia.',
  2: 'Il silenzio che parla: di’ una frase muovendo solo le labbra: «Aprite il quaderno». Chi l’ha capita la fa. Poi una frase muta la dice un alunno, e la classe la esegue.',
  3: 'Torna indietro: la classe racconta la lezione a partire dall’ultima cosa fatta. «Prima di questo?» Arrivate fino all’inizio di questa lezione. Che cosa avevate dimenticato?',
  4: 'La parola in maschera: scrivi una parola alla lavagna e cancella due lettere. La classe la legge lo stesso. Quante se ne possono togliere prima che diventi un mistero?',
  5: 'Domanda in viaggio: fai una domanda semplice: «Qual è il posto più silenzioso della scuola?» Chi risponde ne fa un’altra al compagno accanto. Dopo otto domande fermatevi e scegliete la più curiosa.',
  6: 'Le parole con il cappello: di’ una parola e chiedi dove va l’accento quando si legge: «perché», «caffè», «tavolo». La mano batte forte in quel punto. Per ultime, tre parole scelte dalla classe.',
  7: 'Scatola di parole dolci: la classe cerca parole con CE, CI, GE, GI: gelato, cinema, cerotto, girotondo. Ogni parola si dice come se fosse una caramella. Quando arrivate a dodici, la scatola è piena.',
  8: 'La pagina che si legge in cinque: cinque alunni leggono una frase a testa della stessa pagina, senza lasciare vuoti in mezzo. Sembra una voce sola? Ci riprovano, e poi altri cinque.',
  9: 'Mezza parola: scrivi alla lavagna «om…», «am…», «im…» e chiedi come possono continuare: ombra, ambulanza, impasto. Che cosa notate nella lettera che viene subito dopo?',
  10: 'Il grazie preciso: «Grazie perché mi hai prestato la riga.» Ognuno pensa a una cosa piccola successa oggi a scuola e ringrazia con una frase intera. Chi preferisce la scrive su un foglietto.',
  11: 'D’accordo, in parte, no: di’ un’idea leggera: «La merenda va mangiata in piedi.» Chi è d’accordo alza una mano, chi no la appoggia. Ascoltate un perché per parte. Qualcuno ha cambiato idea?',
  12: 'Il segnalibro: leggi una pagina e fermati a metà di una frase. Come potrebbe finire? Tre finali dalla classe, poi quello vero. Infila un foglietto nel libro per chi vorrà andare avanti.',
  13: 'Nella testa ho visto: leggi lentamente quattro righe con tanti particolari. I bambini tengono gli occhi dove vogliono. Poi ognuno dice un colore o una cosa che ha visto, anche se nel libro non c’era.',
  14: 'La storia con la neve sopra: racconta in quattro frasi una storia e al posto di una parola di’ sempre «neve». «Ho messo la neve nell’astuccio.» La classe rimette a posto le parole vere.',
  15: 'L’ultima parola fa la prima: di’ «Ho visto un treno». Chi continua comincia dalla fine: «Un treno passava sul ponte». E poi il ponte… Arrivate a sei frasi e fermatevi dove vi piace.',
  16: 'Il dettato dei gesti: fai tre gesti e la classe li traduce in una frase: bussi, apri, saluti. Poi un gruppetto prepara la sua frase senza parole e gli altri la scrivono.',
  17: 'Domanda o meraviglia: leggi un dialogo da un libro senza cambiare voce. È noioso? Rileggilo con la classe, che ti indica quando salire, quando fermarti, quando spalancare gli occhi.',
  18: 'La frase elastica: scrivi «Il cane corre». A ogni giro la classe la allunga un po’: dove? quando? come? Quando non sta più su una riga, leggetela in un fiato. Poi tornate alla frase corta.',
  19: 'Gruppi con un nome solo: se dico «stormo», quanti uccelli ci sono? E in un gregge? E in una squadra? La classe cerca altre parole così, che da sole valgono per tanti.',
  20: 'La firma: ognuno scrive il proprio nome in corsivo su un foglietto, come se firmasse un quadro. Poi i foglietti si guardano sul banco, girando tra le file in silenzio. Nessuna firma è uguale a un’altra.',
  21: 'Chi lo fa? Di’ un verbo solo: «abbaiamo», «nuotano», «brilla». Chi potrebbe essere? La classe trova il personaggio: i cani, i pesci, la stella. Ogni tanto più risposte vanno bene: ditele tutte.',
  22: 'Ieri, oggi, domani: di’ «oggi leggo» e fai un passo indietro: «ieri…» La classe finisce. Poi un passo avanti: «domani…» Cambiate verbo quattro volte, e i passi li fa un alunno.',
  23: 'Il colore del tempo: se oggi fosse un colore, quale? Ognuno sceglie e aggiunge una parola: azzurro calmo, grigio chiacchierone. Tu ne scrivi alcune e le leggete come i colori di una scatola di tempere.',
  24: 'Saltare dentro una fiaba: leggi o racconta l’inizio di una fiaba che tutti conoscono e fermati prima del guaio. Che consiglio dareste al personaggio? Poi raccontate insieme come è andata davvero.',
  25: 'La marcia dei versi: leggi due volte quattro versi di una poesia del libro. La terza volta la classe dice con te l’ultima parola di ogni verso. La quarta volta tu ti fermi, e loro continuano.',
  26: 'Parole da tenere in tasca: ognuno sceglie una parola sentita oggi che non vuole perdere. La scrive piccola su un pezzetto di carta e la ripone nell’astuccio. Chi vuole la mostra al vicino.',
  27: 'Togli e metti: scrivi «utile» e poi «inutile»; «fare» e poi «rifare». Che cosa è arrivato davanti? La classe prova con altre parole: legare, cucire, vedere. Alcune nascono davvero, altre fanno ridere.',
  28: 'L’intervista al disegno: scegli un cartellone appeso e fagli due domande. La classe risponde al suo posto: «Da quando sei qui? Chi guardi di più?» Poi le domande le fa un gruppetto.',
  29: 'Un titolo in tre parole: racconta un fatto buffo capitato in un’aula qualunque, una finestra che canta con il vento. Che titolo avrebbe sul giornale? Solo tre parole. Votate il più svelto.',
  30: 'La scheda volante: la classe sceglie un animale e tu disegni cinque righe: dove vive, che cosa mangia, com’è, che cosa sa fare, una curiosità. Riempitele con quello che sapete. Dove resta vuoto, scrivete una domanda.',
  31: 'Il robot ubbidiente: tu sei un robot e fai solo quello che la classe ti dice, alla lettera: «Disegna una casa» non basta. Da dove comincio? Quanto lunga? Arrivate a un quadrato con il tetto.',
  32: 'Prima, poi, infine: un alunno mima come si fa una cosa di tutti i giorni a scuola, per esempio temperare una matita. La classe la racconta in tre frasi, e ogni frase comincia in un modo diverso.',
  33: 'Consiglio a un libro: pensate a una storia letta insieme quest’anno. Che cosa cambiereste? Un personaggio in più, un finale diverso, un titolo. Tre consigli, ognuno con il suo perché.',
  34: 'Ciao in tasca: in quante lingue sapete dire ciao o grazie? Ognuno che vuole ne insegna una alla classe, che la ripete due volte. L’ultima la usate tutti insieme per salutarvi.',
};
const pause = [
  'In piedi accanto al banco: crescete come una C, chiudetevi come una O, allungatevi come una I. Poi giù, piano.',
  'Dita a riposo: fatele correre sul banco come gocce, prima poche, poi un temporale, poi più niente.',
  'Camminate sul posto e fermatevi al mio battito di mani. Tre partenze, tre frenate, e seduti.',
  'Scrivete un punto interrogativo con il naso, grandissimo. Poi con il gomito. Poi con il mento, piccolissimo.',
  'Spalle su fino alle orecchie, e giù. Ancora due volte. Poi scrollate via le parole dalle mani.',
  'Saltate a piedi uniti senza fare rumore, come su un cuscino. Cinque salti e un inchino.',
  'Palmi contro palmi: spingete, contate fino a cinque, lasciate. Sentite le braccia leggere? Un’altra volta.',
  'Seguite con gli occhi il mio dito, senza muovere la testa: una esse lunga, un cerchio, una linea che va via.',
  'Seduti, alzatevi in dieci tempi, come al rallentatore. Poi tornate giù in un tempo solo, senza un tonfo.',
  'Remate: lago calmo, fiume veloce, mare mosso. Siete arrivati: tirate su i remi e respirate.',
  'Su un piede, come una gru. Contate fino a sette. Cambiate piede. Chi traballa si appoggia al banco.',
];
const thirds = {
  early: 'In piedi: raccogliete foglie immaginarie, una alta, una bassa, una dietro di voi. Poi lasciatele cadere tutte e sedetevi.',
  middle: 'Strofinate le mani finché sono calde, appoggiatele sugli occhi chiusi e respirate tre volte. Poi si riparte.',
  late: 'Siete un prato: il vento arriva da destra, da sinistra, da tutte le parti. Poi si ferma, e il prato si siede.',
};
const POOL = () => require('./sub-pool.it-lit-2.js');
const mine = (g, s) => String(g) === '2' && s === 'literacy', BANK = { morning, closing };
module.exports = (g, s, when, kind) => (mine(g, s) && BANK[kind] && BANK[kind][when]) || null;
module.exports.pause = (g, s, when, kind) => (mine(g, s) && POOL().FIRST[when] === kind ? thirds[when] || pause[Number(when) % pause.length] : null);
module.exports.BANK = BANK;

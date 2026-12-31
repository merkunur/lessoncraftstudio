'use strict';
/**
 * Italian substitute lessons, matematica, classe prima: the texts by worksheet type (it-units-trial, 2026-12-29). Every text is true of ALL pages of its type (easier, basic, harder):
 * no answer and no picture of one page. The substitute is spoken to as «tu»; « … » is what is said to the class. A type stands in one text file of the language only.
 */
const T = {}, add = (point, type, say, first, stuck) => { ((T[point] = T[point] || { byType: {} }).byType)[type] = { say, first, stuck }; };

// --- autunno
add('K:matrix-logic', 'K-068',
  '«In ogni fila c’è sempre la stessa immagine. In una fila manca un pezzo: quale? Cercatelo tra le tre immagini e cerchiatelo.»',
  'Metti in fila sulla cattedra tre matite, e sotto tre gomme. Sotto ancora metti una penna, lascia uno spazio vuoto e metti un’altra penna. Che cosa va nello spazio?',
  'Leggete insieme la fila ad alta voce, con il dito su ogni immagine, e fermatevi davanti al vuoto.');
add('K:compare-groups', 'K-641',
  '«Unite ogni figura della fila di sopra a una figura della fila di sotto. Qualcuna resta senza compagna? Allora cerchiate la fila che ne ha di più. Se nessuna resta sola, colorate la stella.»',
  'Fai venire davanti cinque bambini e metti tre sedie. Ogni bambino cerca una sedia: chi resta in piedi? «I bambini sono di più.» Poi fate insieme la prima riga della scheda, una linea alla volta.',
  'Fai mettere un dito su una figura di sopra e un dito su una di sotto, e poi tirare la linea. Alla fine chiedi: «Chi è rimasto solo?»');
add('K:count-sides', 'K-075',
  '«Passate il dito sul bordo di ogni figura. Quando il dito gira, comincia un altro lato. Quanti lati ha la figura? Scrivete il numero.»',
  'Disegna alla lavagna il contorno di una grossa L. Fai un segno sul lato da cui parti e conta con la classe, un lato per ogni pezzo dritto. Sono sei.',
  'Fagli mettere un puntino sul lato da cui comincia: quando ci torna, ha finito. Può anche fare un trattino su ogni lato già contato.');
add('1:mazes', 'G1-423',
  '«Ogni filo parte da una figura in basso e sale fino in alto. Seguitelo con il dito, senza staccarlo. Poi scrivete il numero di quella figura nella casella in cima.»',
  'Disegna alla lavagna due linee che si incrociano, con 1 e 2 in basso. Un bambino segue la prima con il dito. All’incrocio si va dritti: non si cambia filo.',
  'Fagli ripassare un solo filo con una matita colorata, sempre partendo dal basso. Poi l’altro con un colore diverso.');
// --- inverno
add('1:picture-sudoku', 'G1-158',
  '«In ogni fila, in ogni colonna e in ogni riquadro ci vanno tutte e quattro le immagini, una volta sola. Disegnate quelle che mancano, anche in modo molto semplice.»',
  'Cercate insieme il punto dove ci sono già più immagini: lì è più facile. Quali immagini vedete? Quale non può andare in quella casella, perché nella fila c’è già?',
  'Di’ con l’alunno i nomi delle quattro immagini sotto la griglia. Quelle che nella fila ci sono già si coprono con un dito. Che cosa resta?');
add('1:make-10', 'K-457',
  '«Nel cerchio c’è scritto quanti sono in tutto. Contate quelli che si vedono. Gli altri sono sotto il bicchiere: quanti sono? Scrivete il numero nella casella.»',
  'Conta con la classe sei gessetti, poi coprine alcuni con un foglio e lasciane in vista quattro. «Erano sei. Quanti ce ne sono sotto?» Due bambini spiegano come l’hanno trovato.',
  'Fagli disegnare un pallino alla volta accanto a quelli che vede, contando avanti fino al numero nel cerchio. I pallini nuovi sono quelli nascosti.');
add('1:bar-graphs', 'G1-144',
  '«Ogni barra racconta quanti sono. Qual è la barra più alta? Cerchiate qui sotto la sua immagine. Poi raccontate al compagno che cosa dicono le altre barre.»',
  'Chiedi chi preferisce il rosso, chi il giallo e chi il blu. Alla lavagna disegna una barra per ogni colore, un quadretto per ogni mano alzata. Che cosa si vede subito, senza contare?',
  'Fagli appoggiare il righello sopra le barre e farlo scendere piano. La prima barra che tocca è la più alta.');
add('K:dot-to-dot-sequence', 'K-285',
  '«Cercate l’1: si parte da lì. Seguite i numeri in ordine, senza saltarne nessuno. Che cosa compare?»',
  'Contate insieme fino a 20. Poi cercate sulla scheda l’1 e il 2 e tirate tutti insieme la prima linea.',
  'Fagli barrare nella striscia in fondo ogni numero già unito. Il primo che non è barrato è quello da cercare.');
// --- primavera
add('1:picture-analogies', 'G1-157',
  '«Guardate la prima coppia: che cosa è cambiato? La seconda coppia deve cambiare nello stesso modo. Cerchiate l’immagine giusta.»',
  'Disegna alla lavagna un cerchio grande e uno piccolo. Accanto disegna un quadrato grande e un punto di domanda. Che cosa ci va? E perché non un altro cerchio?',
  'Copri le risposte con la mano. «Com’era prima? E dopo?» Quando ha detto che cosa cambia, scopri le risposte.');
add('1:true-false-equations', 'G1-443',
  '«Calcolate e confrontate. Se prima e dopo l’uguale c’è lo stesso numero, è vero: cerchiate il segno di spunta. Se i numeri sono diversi, è falso: cerchiate la croce.»',
  'Scrivi alla lavagna due uguaglianze, una vera e una falsa: 8 + 6 = 14 e 15 = 7 + 9. Chi dice «vero» alza la mano, chi dice «falso» incrocia le braccia. Il risultato può stare anche prima dell’uguale.',
  'Fagli scrivere il risultato, piccolo, sotto il calcolo. Poi confronta i due numeri: sono uguali?');
add('1:measure-length-units', 'G1-140',
  '«Contate quanti quadretti è lungo ogni oggetto. Poi scrivete 1 accanto al più corto, 2 a quello di mezzo e 3 al più lungo.»',
  'Prendi tre cose da un astuccio e mettile sulla cattedra in ordine, dalla più corta alla più lunga, tutte con un capo sulla stessa riga. Sulla scheda si contano solo i quadretti che stanno sotto il disegno.',
  'Fagli scrivere accanto a ogni disegno, in piccolo, quanti quadretti misura. Poi si confrontano quei tre numeri.');
add('1:mazes', 'G1-421',
  '«Cercate la strada nelle gallerie, prima con il dito e poi con la matita. Non si attraversa la terra.»',
  'Fai trovare a tutti la partenza, dove c’è la freccia, e l’arrivo, dove c’è la bandierina. Chi vuole può studiare la strada anche al contrario.',
  'Se la galleria è chiusa, si torna all’ultimo bivio e si prova dall’altra parte. Copri con un foglio la zona già provata.');
module.exports = { loc: 'it', points: T };

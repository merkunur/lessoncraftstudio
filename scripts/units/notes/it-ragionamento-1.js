'use strict';
/** Note per l'insegnante, ragionamento in classe prima: indizi, percorsi e codici (31 dicembre 2026). Scritte in italiano, non tradotte. */
module.exports = {
  loc: 'it',
  points: {
    '1:find-the-differences': {
      title: 'Quante differenze ci sono?',
      objective: 'L’alunno confronta due immagini un pezzo alla volta, trova le differenze e controlla di averle contate tutte.',
      routine: 'Una bambina e un bambino davanti alla classe, fermi come statue. Guardateli bene. Tutti chiudono gli occhi e i due cambiano tre cose: una manica tirata su, un laccio sciolto, un elastico spostato. «Aprite!» Le prime due le trovano al volo, la terza no. Come si fa a essere sicuri di aver guardato dappertutto? Nasce un’idea: dalla testa ai piedi, un pezzo alla volta. Poi le statue si guardano allo specchio, e la mano che si alza è l’altra. È una differenza, oppure no?',
      note: {
        mistake: 'Salta da un punto all’altro del disegno, cerchia quello che gli piace, trova due volte la stessa differenza e dice di averne trovate due.',
        words: '«Da dove hai cominciato?» «Questo pezzo l’hai già controllato?»',
        watch: 'Un foglio che copre metà immagine calma subito chi si agita. Nella scheda con lo specchio le cose girate non contano, e si controlla piegando sulla linea. Non è una gara: chi trova tutto in due minuti dica al vicino una strategia, non una risposta.',
      },
    },
    '1:mazes': {
      title: 'La strada più breve',
      objective: 'L’alunno confronta più strade possibili e dimostra, contando i pezzi, qual è la più breve.',
      routine: 'Dal banco alla porta si può andare in tanti modi. Fatene provare tre, ognuno con i suoi passi contati ad alta voce, e scrivete i numeri. Il più breve passa tra due file, ma il primo che era venuto in mente a tutti girava intorno. Poi stendete tre gomitoli sul pavimento, ben intrecciati, con un pupazzo a ogni capo: di chi è il filo giallo? Il dito lo segue senza mai staccarsi, anche dove un altro filo gli passa sopra.',
      note: {
        mistake: 'La prima strada che arriva è quella giusta: è arrivato, quindi ha finito. Che ce ne possa essere una più corta non lo immagina, perché nei labirinti di solito la strada è una sola.',
        words: '«Ce n’è un’altra?» «Quanti pezzi fa questa? E questa?»',
        watch: 'Fai tracciare la prima strada con un colore chiaro e la seconda con un altro. Il numero dei pezzi è la prova, e «mi sembra più corta» non basta. Agli incroci dei fili bisogna andare dritti: chi gira cambia filo senza accorgersene.',
      },
    },
    '1:picture-sudoku': {
      title: 'Sudoku di figure',
      objective: 'L’alunno completa un sudoku con quattro figure ragionando su file, colonne e riquadri.',
      routine: 'Una griglia di quattro per quattro con il nastro adesivo, sul pavimento, e sedici oggetti: quattro matite, quattro gomme, quattro tappi, quattro foglie. In ogni fila devono esserci tutti e quattro. Facile! Adesso anche in ogni colonna, e il primo gruppo deve spostare metà delle cose. Il secondo giorno parti da una griglia quasi piena e chiedi: «Chi manca qui? Come fai a saperlo?». Si mette un oggetto soltanto quando si può dire il perché.',
      note: {
        mistake: 'Controlla la fila e scrive. Alla colonna non ha pensato, e quando i conti non tornano cancella l’ultima casella invece di quella sbagliata.',
        words: '«Chi c’è già in questa fila? E nella colonna?» «Dove manca uno solo?»',
        watch: 'Fai cominciare sempre dalla fila o dal riquadro più pieno. Chi disegna a fatica usa il numero della figura oppure dei cartoncini da appoggiare, e così spostare non costa niente. A chi vuole ancora: togli un oggetto dalla griglia finita, se ne può togliere un altro senza che diventi un indovinello?',
      },
    },
    '1:logic-picture-clues': {
      title: 'Leggo gli indizi: chi è?',
      objective: 'L’alunno usa indizi che dicono sì e no, elimina le possibilità e arriva a una sola risposta.',
      routine: 'Quattro oggetti sulla cattedra: tazza, chiave, pallina, guanto. Ne ho scelto uno e non dico quale. «Non serve per bere.» Chi si alza a togliere la tazza? «Non rotola.» Via la pallina. Restano in due, e un indizio solo basta: «Apre». Ognuno di quei «non» ha lavorato quanto un sì. Rifate il gioco con la classe che dà gli indizi e tu che indovini, poi disegnate insieme una griglia piccola alla lavagna e barrate le caselle che un indizio esclude.',
      note: {
        mistake: 'Vede il nome e il disegno nello stesso indizio e li mette insieme, senza badare alla barra: il pallone sbarrato diventa proprio il suo.',
        words: '«Questo indizio dice sì o no?» «Che cosa possiamo escludere?»',
        watch: 'Fai leggere ogni indizio come una frase intera: Luca non ha il pallone. Barrare nella griglia sembra perdere tempo e invece è il ragionamento, chi tira a indovinare qui se ne accorge. La scheda più facile ha solo indizi che dicono sì.',
      },
    },
    '1:secret-code': {
      title: 'Codice segreto: i numeri diventano lettere',
      objective: 'L’alunno legge e scrive parole in codice con una chiave e ne costruisce una nuova seguendo una regola.',
      routine: 'Alla lavagna stamattina ci sono soltanto numeri: 3 9 1 13. Non spieghi niente e appendi una striscia con le lettere dell’alfabeto e un numero sotto ciascuna. Il primo che capisce non dice la parola, ne scrive un’altra. Il giorno dopo cambiate la chiave: la A non è più 1, è 4, e le altre seguono. Il messaggio di ieri adesso non vuol dire più niente! A coppie si inventa una chiave, la si dà soltanto a un’altra coppia, e il resto della classe può guardare i numeri quanto vuole.',
      note: {
        mistake: 'Legge 13 come 1 e 3, e nella parola compaiono una A e una C che non c’entrano. Uno spazio tra i numeri è troppo poco per chi scrive ancora grande.',
        words: '«Un numero, una lettera.» «Che regola segue la chiave?» «Senza la chiave non si legge.»',
        watch: 'Tra un numero e l’altro fai mettere un trattino. L’alfabeto qui è quello italiano di 21 lettere: chi ha una K o una Y nel nome lo scoprirà subito, e deciderete insieme quale numero dare alla sua lettera.',
      },
    },
  },
};

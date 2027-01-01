'use strict';
/** Note per l'insegnante, logica e strategie in classe terza (1 gennaio 2027). Scritte in italiano, non tradotte. */
module.exports = {
  loc: 'it',
  points: {
    '3:two-attribute-sort': {
      title: 'Classifico in due cerchi',
      objective: 'L’alunno sistema elementi in due cerchi che si intersecano e spiega dove va chi ha tutte e due le caratteristiche.',
      routine: 'Due cerchi grandi fatti in palestra con due corde, in parte uno sull’altro. «Chi ha una maglia con le righe a sinistra, chi ha le scarpe con i lacci a destra.» Qualcuno si ferma a metà strada con un piede di qua e uno di là: ha ragione, il suo posto è proprio nel mezzo. E chi non ha né righe né lacci? Resta fuori, ma fa parte del gioco. In classe si ripete con i numeri: pari e minori di venti.',
      note: {
        mistake: 'Chi va bene per tutti e due i cerchi lo mette nel primo e lo dimentica, perché una cosa sta in un posto solo, e la parte comune resta vuota.',
        words: '«Va bene per questo? E anche per quello?» «Nel mezzo: tutte e due le cose.»',
        watch: 'La consegna del foglio è lunga: leggila tu, e indica i quattro posti sulla pagina mentre li nomini. Un’immagine è grande o piccola soltanto rispetto alla sua gemella. Chi finisce cerca una terza domanda per dividere gli stessi disegni in un altro modo.',
      },
    },
    '3:logic-grids': {
      title: 'Molti indizi, una soluzione',
      objective: 'L’alunno combina più indizi in una griglia, esclude quello che non può essere e trova l’unica soluzione.',
      routine: 'Tre zaini, tre ganci, tre colori, e tu dai gli indizi uno per volta. «Lo zaino verde non è al primo gancio.» Dopo ogni indizio la classe decide che cosa si può cancellare, e niente si indovina. Il terzo indizio sembra inutile, ma tornando indietro rende utile il primo. Mostra la griglia: una croce dove è impossibile, un segno dove è sicuro. Quando in una riga resta un posto solo, quello è trovato, anche se nessun indizio lo ha detto.',
      note: {
        mistake: 'Usa ogni indizio una volta e poi si blocca. Rileggerli tutti dopo ogni scoperta gli sembra tornare indietro.',
        words: '«Questo non può essere.» «Resta un posto solo: è sicuro.» «Rileggo gli indizi.»',
        watch: 'Gli indizi del foglio hanno piccoli disegni dentro le frasi: leggine due insieme prima di cominciare. Lavorare in coppia qui è quasi necessario, perché ragionare ad alta voce aiuta. L’altro foglio, con tre griglie collegate, è per un altro giorno e per chi ci ha preso gusto.',
      },
    },
    '3:latin-square-sudoku': {
      title: 'Il grande sudoku di figure',
      objective: 'L’alunno completa un sudoku sei per sei controllando riga, colonna e riquadro e racconta come ha trovato una figura.',
      routine: 'Comincia con una sola riga sulla lavagna e sei figure: ne mancano due, e le caselle vuote sono due. Chi sta dove non si può sapere. Aggiungi una colonna che incrocia la prima casella, e la risposta salta fuori. Ecco tutto il gioco: una riga da sola non basta, le due insieme sì. La classe continua a coppie, e ogni volta che si scrive una figura bisogna saper dire perché proprio quella. «Mi sembrava» non vale, «le altre ci sono già» vale.',
      note: {
        mistake: 'Controlla la riga, è contento e scrive. La colonna la guarda dopo, quando la stessa figura c’è già due volte.',
        words: '«Riga, colonna, riquadro: poi scrivo.» «Dove manca una figura sola?»',
        watch: 'Sempre a matita, e la gomma vicina. Nel foglio «Sudoku con le figure 6 × 6» ogni figura ha già la sua lettera, e basta scrivere quella. Nell’altro, con gli animali, le lettere datele voi: disegnare è troppo lungo. Chi si blocca riparte dalla riga più piena.',
      },
    },
    '3:magic-squares': {
      title: 'Quadrati magici e gabbie di numeri',
      objective: 'L’alunno completa un quadrato di numeri usando le somme e controlla righe e colonne.',
      routine: 'Scrivi i numeri da 1 a 9 su nove cartoncini e posali in tre file da tre, a caso. Le somme delle righe vengono tutte diverse. Si possono scambiare due cartoncini alla volta: la classe propone, tu sposti, tutti ricalcolano. L’obiettivo è quindici in ogni riga, e dopo qualche scambio ci si arriva. Con le colonne è più difficile, e forse oggi non ci riuscite. Lascia i cartoncini in un angolo con un biglietto: chi trova il quadrato completo ci scrive sotto il nome.',
      note: {
        mistake: 'Aggiusta una riga e rovina la colonna che la attraversa: ogni numero lavora due volte, e lui ne controlla una.',
        words: '«Quanto manca per arrivare a quindici?» «Controllo anche la colonna.» «Ne scambio due.»',
        watch: 'Nel foglio dei quadrati magici il numero magico è scritto nel cerchio accanto al quadrato, e c’è una versione sola per tutti. L’altro foglio, con le gabbie, si spiega da sé se si comincia dal primo esercizio. Chi non ama le somme può controllare quelle degli altri: è un lavoro vero.',
      },
    },
    '3:choose-a-strategy': {
      title: 'Disegno, provo, faccio una tabella, parto dalla fine',
      objective: 'L’alunno sceglie una strategia per un problema insolito, la usa e racconta perché l’ha scelta.',
      routine: 'In un cortile ci sono galline e conigli: otto teste, ventidue zampe. Dieci minuti, e ogni gruppo lavora come vuole. Poi si guardano i fogli appesi, e non le risposte: questo ha disegnato otto cerchi e aggiunto le zampe, quello ha provato con quattro e quattro e ha corretto, un altro ha fatto una tabella ordinata. Date un nome a ogni strada. Un problema può averne più di una, e la classe sceglie quella che le sarebbe piaciuto trovare.',
      note: {
        mistake: 'Prende i due numeri del testo e li somma o li moltiplica, e consegna subito. Qui nessuna operazione, da sola, risponde alla domanda.',
        words: '«Che cosa posso disegnare?» «Provo, guardo, correggo.» «Parto dalla fine e torno indietro.»',
        watch: 'Le quattro strategie sul foglio hanno una lettera, e basta scrivere quella. Con gli alberi in fila il trabocchetto è negli spazi: lascia che ci caschino e fai il disegno dopo. Chi arriva con una quinta strada, tutta sua, la presenta alla classe.',
      },
    },
    '3:always-sometimes-never': {
      title: 'Sempre, a volte o mai?',
      objective: 'L’alunno decide se una frase di matematica è vera sempre, a volte o mai e lo mostra con un esempio o con un controesempio.',
      routine: 'Tre cartelli in tre punti della lavagna. «La somma di due numeri pari è pari.» Ognuno prova con due esempi suoi prima di alzare la mano, e i cartelli si riempiono di foglietti. Basta un solo caso contrario per staccare un foglietto da «sempre» e portarlo su «a volte». Continuate con «un triangolo ha due angoli retti» e con «se aggiungo un numero, il risultato è più grande». Su quest’ultima lasciate litigare la classe: qualcuno prima o poi penserà allo zero.',
      note: {
        mistake: 'Trova un esempio che va bene e decide per «sempre». Un esempio solo non basta; un controesempio solo, invece, sì.',
        words: '«Trovo un caso in cui non va bene?» «Vale per tutti i numeri?»',
        watch: 'Nel foglio si scrivono un esempio che va bene e uno che non va bene, e un trattino se non esiste. Le frasi inventate da loro, all’ultima riga, sono materiale prezioso: conservale per cinque minuti liberi. Se due bambini non sono d’accordo, prima gli esempi e poi le ragioni.',
      },
    },
    '3:invent-word-problems': {
      title: 'Invento un problema per 24 : 4',
      objective: 'L’alunno inventa un problema adatto a un’operazione, con dati, domanda e risposta.',
      routine: 'Alla lavagna c’è soltanto 28 : 7. «Questa operazione ha perso la sua storia.» In coppia se ne inventa una, a voce, in due minuti, e chi ascolta ha un compito solo: dire se l’operazione è davvero quella. Alcune storie saranno perfette fino alla domanda, che manca. Altre dividono ventotto caramelle fra sette bambini, e una, forse, mette sette caramelle per sacchetto, che è un’altra storia per lo stesso calcolo. Scrivetene due in bella e consegnatele alla classe seconda come regalo.',
      note: {
        mistake: 'Scrive una storia con il 28 e il 7 in cui non si divide niente: «Ho 28 figurine, ne regalo 7»; i numeri ci sono, l’operazione no.',
        words: '«Qual è la domanda?» «Si fanno parti uguali?» «I dati bastano?»',
        watch: 'Sul foglio le parole da usare stanno in un riquadro, e servono tutte. Accetta storie assurde se la matematica regge: draghi, astronavi, una giraffa con sette sciarpe. Chi scrive poco detta al compagno. L’errore più frequente è una storia senza domanda.',
      },
    },
    '3:four-representations': {
      title: 'La stessa moltiplicazione in quattro modi',
      objective: 'L’alunno mostra la stessa moltiplicazione con oggetti, disegno, parole e operazione e riconosce quando non si corrispondono.',
      routine: 'Quattro angoli di un cartellone: oggetti, disegno, parole, operazione. Nascondi 4 × 7 in uno solo di questi, per esempio in un mucchietto di tappi a file, e chiedi ai gruppi di riempire gli altri tre. Poi si gira. Il gruppo che riceve un cartellone pieno cerca se le quattro parti dicono la stessa cosa, perché tu in uno hai messo di nascosto un intruso. «Quattro scatole con sette tappi» e sette scatole con quattro: fa lo stesso totale, ma è la stessa storia?',
      note: {
        mistake: 'Disegna sette file da quattro e racconta quattro scatole da sette; il totale è uguale, e non vede che i due quadri non raccontano la stessa cosa.',
        words: '«Quante file? Quanti in ogni fila?» «Il primo numero dice quante volte.»',
        watch: 'Qui si legge 4 × 7 come quattro volte sette, quattro file da sette; se il vostro libro fa il contrario, dillo e restate fedeli a una lettura sola. L’ultima domanda del foglio chiede un perché, e una frase con «file» dentro basta.',
      },
    },
  },
};

'use strict';
/** Note per l'insegnante, matematica in classe prima: gli euro; dati, sequenze e caso (31 dicembre 2026). Scritte in italiano, non tradotte. */
module.exports = {
  loc: 'it',
  points: {
    // ---------- Gli euro: monete e banconote (settimana 33)
    '1:coins': {
      title: 'Riconosco le monete e le conto',
      objective: 'L’alunno riconosce le monete da 1, 2, 5 e 10 centesimi e conta quanto valgono insieme.',
      routine: 'Una busta con monete vere da pochi centesimi, una per coppia, e una lente se c’è. Che cosa c’è scritto? Quale è dorata, quale color rame? La più grande vale di più? Mettetele in ordine di grandezza e poi in ordine di valore: le due file non coincidono, perché quella da 10 è più piccola di quella da 5. Poi un borsellino finto. Si contano prima le monete da 10, poi le altre, spostandole una alla volta e dicendo il totale, mai quante sono.',
      note: {
        mistake: 'Conta i pezzi: tre monete, tre centesimi. È la regola che ha usato tutto l’anno per tappi e bottoni, e con le monete per la prima volta non funziona.',
        words: '«Quanto vale questa?» «Comincia da quella che vale di più.» «Due monete, ma dodici centesimi.»',
        watch: 'Sulle schede «cent» vuol dire centesimi: dillo una volta all’inizio. Restituite e contate le monete vere alla fine, davanti a tutti. Chi non riesce ad andare avanti da 10 le sostituisca con i cubetti, uno per centesimo. Domani arrivano gli euro.',
      },
    },
    '1:change-money': {
      title: 'Monete e banconote: pago in modi diversi',
      objective: 'L’alunno riconosce monete e banconote da 1 a 20 euro e trova modi diversi per pagare lo stesso prezzo.',
      routine: 'Un cartellino con scritto 11 € e un mazzetto di soldi finti in mezzo a ogni gruppo. «Pagatelo.» I gruppi appoggiano quello che hanno trovato: undici monete da 1, oppure 5, 5 e 1, oppure 5, 2, 2 e altre due monete. Fate il giro dei tavoli in silenzio, come in un museo. Chi ha usato meno pezzi di tutti? Si potrebbe fare con ancora meno? Poi parlate della differenza tra una moneta e una banconota, che per molti è soltanto una questione di carta.',
      note: {
        mistake: 'Per pagare 11 cerca un pezzo da 11. Non c’è? Allora non si può pagare. A ogni prezzo, crede, corrisponde un soldo suo.',
        words: '«Quale banconota prendo per prima?» «Un altro modo?» «Moneta, banconota.»',
        watch: 'Nella scheda si disegna: rettangolo per la banconota, tondo per la moneta, e il numero dentro. Ogni modo che dà il totale va bene, ma qui si cerca quello con meno pezzi. Chi trova più in fretta provi a dire perché conviene cominciare dal taglio più grande.',
      },
    },
    '1:coins#quale-portafoglio-vale-di-piu': {
      title: 'Quale portafoglio vale di più?',
      objective: 'L’alunno confronta il valore di due portafogli e non si lascia ingannare dal numero dei pezzi.',
      routine: 'Due buste chiuse. Dentro la prima si sentono tante monete, la seconda fa appena un fruscio. Quale scegliete? Votazione per alzata di mano, e quasi tutti vogliono quella che fa rumore. Aprite: sette monete da 1 euro da una parte, una banconota da 10 dall’altra. Silenzio. Lasciate che qualcuno lo spieghi con le sue parole, poi ogni coppia prepara due buste per ingannare un’altra coppia, tante monete contro pochi pezzi, e si gioca finché non ci casca più nessuno.',
      note: {
        mistake: 'Sceglie il portafoglio più pieno. Tanti pezzi, tanti soldi: a vista gli sembra ovvio, e il numero scritto sulle monete non lo guarda.',
        words: '«Quanti pezzi? E quanti euro?» «Vale di più, anche se è uno solo.»',
        watch: 'I due totali vanno scritti prima di cerchiare. Per chi si perde nel contare cambiate insieme cinque monete da 1 con una banconota da 5, davvero, sul banco. Un portafoglio pieno o vuoto è solo un gioco: tenete fuori i soldi di casa di ciascuno.',
      },
    },
    '2:shopping-money#al-mercatino-compro-e-calcolo-il': {
      title: 'Al mercatino: compro e calcolo il resto',
      objective: 'L’alunno calcola quanto costano insieme due cose e quanto resto riceve pagando con una banconota.',
      routine: 'I banchi diventano un mercatino: oggetti della classe con il cartellino, prezzi interi fino a 10 euro. Metà vende e metà compra, poi si cambia. Chi compra dà una banconota e aspetta. Chi vende non fa la sottrazione, conta in avanti mentre mette i soldi in mano al cliente: «Costa 3 euro. Quattro, cinque, sei, sette, otto, nove, dieci». Il resto sono quelle sette monete. Fate vedere a tutti questo modo di contare, che è lo stesso della linea dei numeri, e poi scrivete anche la sottrazione.',
      note: {
        mistake: 'Dà il resto più il prezzo, oppure ridà indietro il prezzo stesso: costa 3, tieni 3. Non vede che una parte della banconota è già stata spesa.',
        words: '«Quanto costa tutto insieme?» «Quanto manca per arrivare a venti?» «Ecco il resto.»',
        watch: 'La scheda ha due passi: prima il totale, poi il resto. Chi si ferma al primo ha fatto comunque un pezzo di strada, diglielo. Per chi fatica restino il prezzo solo e la banconota da 10. Alla cassa più affollata, con due clienti insieme, mettici chi si diverte.',
      },
    },
    // ---------- Dati, sequenze e caso (settimana 34)
    '2:bar-graphs#il-grafico-della-nostra-classe': {
      title: 'Il grafico della nostra classe',
      objective: 'L’alunno raccoglie le risposte dei compagni con le stanghette e ne costruisce un grafico.',
      routine: 'Si comincia da una domanda che interessa davvero: quale gioco facciamo all’ultimo intervallo dell’anno? Quattro proposte, non di più. Ognuno vota una volta sola, mettendo una stanghetta sul cartellone, e alla quinta si chiude il mazzetto. Quanti voti ci sono in tutto? Tanti quanti siamo oggi, e se il conto non torna qualcuno ha votato due volte. Dalle stanghette si passa ai quadretti colorati e poi si gioca, per una volta, a quello che ha vinto.',
      note: {
        mistake: 'Chiede a chi gli sta simpatico, e magari due volte, finché vince la figura che piace a lui. Contare ogni persona una volta sola? Una regola inventata dagli adulti.',
        words: '«A chi non hai ancora chiesto?» «Una persona, una stanghetta.»',
        watch: 'Con la scheda in mano girano per l’aula e domandano a dieci compagni: una lista di nomi da spuntare li aiuta a non perdersi. I risultati saranno tutti diversi e tutti giusti, perché hanno chiesto a persone diverse. Fallo notare alla fine.',
      },
    },
    '1:picture-graphs-sort-count#conto-disegno-il-grafico-confronto': {
      title: 'Conto, disegno il grafico, confronto',
      objective: 'L’alunno conta le cose di un disegno, le mette in un grafico e dice quante in più o in meno ce ne sono.',
      routine: 'In cortile con un foglio e una matita, dieci minuti: quante panchine, quanti alberi, quanti cestini. Chi conta due volte trova lo stesso numero? Rientrati, i gruppi confrontano i conti e scoprono che gli alberi cambiano da un gruppo all’altro. Uno ha contato anche quello oltre il cancello. Mettetevi d’accordo, poi disegnate il grafico insieme alla lavagna e fate a turno una domanda che cominci con «Quanti in più…?».',
      note: {
        mistake: 'Alla domanda «quante palle in più delle corde?» conta la colonna delle palle dalla base. Ha trovato la colonna giusta e gli sembra che la risposta stia lì, tutta intera.',
        words: '«Dove finisce la colonna più bassa? Da lì in su.» «Quanti in tutto?»',
        watch: 'Mentre contano nel disegno, un segno su ogni cosa contata. Per il confronto basta una riga sottile tirata all’altezza della colonna bassa. Inventare una domanda a cui questo grafico non sa rispondere è più difficile di quanto sembri, e piace.',
      },
    },
    '1:patterns-missing': {
      title: 'Ne mancano due: trovo la regola',
      objective: 'L’alunno trova la regola di una sequenza e la usa per sapere quali figure mancano nel mezzo.',
      routine: 'Rosso, blu, blu, rosso, blu, blu: una fila di pennarelli in piedi sulla cattedra. La classe chiude gli occhi e tu ne togli due, non gli ultimi, due nel mezzo. Quali? Chi dice il colore deve anche dire perché. Leggete la fila ad alta voce battendo più forte sul rosso, e dove manca un pennarello lasciate un silenzio: la bocca lo riempie da sola. Poi un gruppo prepara la fila per l’altro e decide quale pezzo rubare.',
      note: {
        mistake: 'Guarda soltanto la figura accanto al buco e ne mette una uguale, oppure la alterna: rosso, blu, rosso, blu. Il pezzo che si ripete non lo ha ancora cercato.',
        words: '«Qual è il pezzo che si ripete?» «Leggi da capo fino al vuoto.»',
        watch: 'Sulla scheda ci sono più immagini dei posti vuoti, e due non servono: avvisa la classe prima, altrimenti cercano dove metterle. Prima il lavoro con la voce, poi le righe da tracciare.',
      },
    },
    '2:chance-certain-possible#certo-possibile-impossibile': {
      title: 'Certo, possibile, impossibile',
      objective: 'L’alunno decide se un fatto è certo, possibile o impossibile guardando quello che c’è nel sacchetto.',
      routine: 'Un sacchetto non trasparente e dei bottoni che tutti vedono entrare: quattro bianchi e due neri. Pesco un bottone, che colore sarà? Nessuno può esserne sicuro. Ma se chiedo un bottone verde? Ridono. E se prima tolgo i due neri? Adesso è certo. Pescate molte volte, rimettendo sempre il bottone dentro, e segnate che cosa esce. Per finire, un filo con tre cartelli e delle frasi da appendere: domani piove, dopo martedì c’è mercoledì, un gatto mi telefona.',
      note: {
        mistake: 'Dice impossibile quando vuol dire «difficile», e certo quando lo desidera tanto. Se è uscito il nero due volte, è convinto che adesso tocchi al bianco.',
        words: '«Può succedere? Per forza?» «Possibile non vuol dire sicuro.»',
        watch: 'Prima di segnare la casella fai dire che cosa c’è nel sacchetto, tutto, anche quello che non interessa. «Certo» vale solo se ci sono gettoni tutti uguali. Provate anche a rovescio: com’è fatto un sacchetto dal quale non può uscire un gettone rosso?',
      },
    },
  },
};

/** unit 9 of it-world-3: Sole, Terra e Luna, le stagioni, gli italiani nello spazio */
'use strict';
module.exports = (K) => {
  const P = [];
  P.push({ id: 'G3-916', title: 'Il Sole, la Terra e la Luna: un modello', but: 'Uso un modello per spiegare i movimenti della Terra e della Luna e so dove il modello sbaglia.', breve: 'capire i movimenti di Terra e Luna',
    ins: ['Chi fa il Sole, chi la Terra, chi la Luna? Scrivi e rispondi.', 'Quale movimento? Quanto dura? Unisci e completa.', 'Che cosa non è vero nel modello? Rispondi e spiega.'],
    goal: 'La Terra gira su sé stessa in 24 ore e intorno al Sole in un anno. La Luna gira intorno alla Terra in circa un mese.',
    how: ['Aula in penombra: una lampada senza paralume, un mappamondo, una pallina. Si fa girare piano il mappamondo.', 'Tre bambini recitano: Sole fermo, Terra che gira, Luna attorno alla Terra.', 'Con una Terra di 13 centimetri la Luna è una pallina di 3 centimetri e mezzo, a circa 4 metri.'],
    talk: 'Quando in Italia è giorno, dov’è notte?', know: 'Terra: diametro circa 12.700 km. Luna: circa 3.500 km, distanza circa 384.000 km. La Luna non fa luce: riflette quella del Sole.', safe: 'Il Sole non si guarda mai direttamente. La lampada accesa scotta.',
    lv: (lv, c) => { const L = c.un([['B', 'C', 'A'], ['C', 'A', 'B'], ['A', 'C', 'B'], ['B', 'A', 'C'], ['C', 'B', 'A']]);
      if (lv === 1) return [
        c.grand('Il modello sul tavolo: lampada, mappamondo, pallina.', 'lampada', [440, 180], L, { min: 200, max: 236 }),
        c.lettres('Chi è nel modello? Scrivi la lettera.', [['il Sole', L[0], 'il Sole'], ['la Terra', L[1], 'la Terra'], ['la Luna', L[2], 'la Luna']]),
        c.q('Rispondi. Segna con una X.', [['Che cosa fa luce da solo?', 'il Sole', ['la Luna', 'la Terra']], ['Qual è la più piccola dei tre?', 'la Luna', ['la Terra', 'il Sole']], ['Quando vediamo meglio le stelle?', 'di notte', ['a mezzogiorno', 'al mattino']]], 2),
        c.vf('Vero o falso? Cerchia V o F.', ['La Terra gira su sé stessa.', 'La Luna gira intorno alla Terra.', 'Il Sole è una stella.'], ['Il Sole gira intorno alla Terra.', 'La Terra sta sempre ferma.', 'La Luna è più grande del Sole.'], 2)];
      if (lv === 2) return [
        c.relie('Quanto dura? Unisci.', [[null, 'La Terra fa un giro su sé stessa.', null, '24 ore'], [null, 'La Luna fa un giro intorno alla Terra.', null, 'circa un mese'], [null, 'La Terra fa un giro intorno al Sole.', null, 'un anno']], 3, { min: 56, max: 70, lw: 340, rw: 170 }),
        c.buchi('Completa con le parole.', c.un([['La parte della Terra verso il Sole ha il {giorno}, l’altra la {notte}. La Luna non fa luce: riflette quella del {Sole}.'], ['La Terra gira: la parte illuminata dal {Sole} ha il {giorno}. Dall’altra parte c’è la {notte}.']]), { plus: ['una stella'] }),
        c.q('Rispondi. Segna con una X.', [['Quanti giorni ci sono in un anno?', '365', ['24', '30']], ['Quante volte gira su sé stessa la Terra in una settimana?', '7', ['1', '24']], ['Hai 9 anni. Quanti giri intorno al Sole ha fatto la Terra da quando sei nato?', '9', ['24', '365']]].map((x, i) => (i === 2 ? ['Una bambina compie 9 anni. Quanti giri intorno al Sole ha fatto?', '9', ['24', '365']] : x)), 2),
        c.scrivi([['A Roma è mattina, a Sydney è sera. Spiega perché.', '', 'per esempio: L’Australia è dall’altra parte della Terra. Quando il Sole illumina noi, lì è buio.'], ['La mattina il Sole sorge, la sera tramonta. Che cosa si muove davvero?', '', 'per esempio: Si muove la Terra, che gira su sé stessa. Il Sole sembra muoversi nel cielo.']], 2)];
      return [
        { ...c.testo('Leggi.', ['Nel modello la pallina è vicina al mappamondo. In realtà la Luna è lontanissima. Se la Terra fosse una palla di 13 centimetri, la Luna sarebbe una pallina di 3 centimetri e mezzo, a circa 4 metri di distanza.'], null) },
        c.vf('Vero o falso nella realtà? Cerchia V o F.', ['La Luna è più piccola della Terra.', 'Tra la Terra e la Luna c’è molto spazio.', 'Il Sole è molto più grande della Terra.'], ['Sulla Luna si respira come sulla Terra.', 'La Terra è grande come il Sole.', 'La Luna è vicina come una nuvola.'], 3),
        c.scrivi([['«La Luna fa luce da sola.» Correggi la frase e spiega.', '', 'per esempio: La Luna non fa luce. La vediamo perché riflette la luce del Sole.'], ['«Di notte il Sole si spegne.» Correggi la frase e spiega.', '', 'per esempio: Il Sole è sempre acceso. Di notte illumina l’altra parte della Terra.']], 2),
        c.scrivi([['Che cosa mostra bene il modello? Che cosa sbaglia?', '', 'per esempio: Mostra bene chi gira intorno a chi. Sbaglia le grandezze e le distanze.'], ['A che cosa serve un modello, anche se non è perfetto?', '', 'per esempio: Serve a capire i movimenti di cose troppo grandi e lontane.']], 2),
        c.scrivi([['Nel cortile tu sei la Luna e un compagno è la Terra. Come vi muovete?', '', 'per esempio: Il mio compagno gira su sé stesso. Io cammino piano intorno a lui.']], 2)];
    } });
  P.push({ id: 'G3-082', title: 'Perché cambiano le stagioni?', but: 'Spiego le stagioni con l’inclinazione della Terra e non con la distanza dal Sole.', breve: 'capire perché cambiano le stagioni',
    ins: ['Estate o inverno? Guarda il Sole e l’ombra e rispondi.', 'Guarda le due Terre, scrivi le lettere e completa.', 'Vero o falso? Rispondi e spiega con la torcia.'],
    goal: 'L’asse della Terra è inclinato. Da noi è estate quando il nostro emisfero è rivolto verso il Sole: raggi più diritti e giornate più lunghe.',
    how: ['Si misura l’ombra di un bastone a mezzogiorno in autunno, in inverno e in primavera.', 'Un mappamondo inclinato gira intorno a una lampada, sempre con l’asse nella stessa direzione.', 'Torcia diritta sul foglio: macchia piccola e forte. Torcia inclinata: macchia larga e debole.'],
    talk: 'Quale stagione ti piace di più e che cosa cambia nel cielo?', know: 'La Terra è più vicina al Sole all’inizio di gennaio. Le date di inizio delle stagioni possono cambiare di un giorno.',
    lv: (lv, c) => {
      if (lv === 1) return [
        c.relie('Quale stagione è? Unisci.', [['!t-ombra#estate', 'a mezzogiorno il Sole è alto', null, 'estate: ombra corta'], ['!t-ombra#inverno', 'a mezzogiorno il Sole è basso', null, 'inverno: ombra lunga']], 2, { min: 96, max: 118, lw: 330, rw: 210 }),
        c.tri('Estate o inverno in Italia? Cerchia.', ['estate', 'inverno'], [['Il Sole tramonta tardi.', 'Le giornate sono lunghe.', 'I raggi del Sole scaldano molto.'], ['Il Sole tramonta presto.', 'Le giornate sono corte.', 'I raggi del Sole scaldano poco.']], 4, { min: 46, max: 56 }),
        c.q('Rispondi. Segna con una X.', [['In quale mese comincia l’estate?', 'giugno', ['marzo', 'dicembre']], ['In quale mese comincia l’inverno?', 'dicembre', ['giugno', 'settembre']], ['Quante sono le stagioni?', '4', ['2', '12']]], 1),
        c.vf('Vero o falso? Cerchia V o F.', ['Dopo la primavera viene l’estate.', 'L’asse della Terra è inclinato.', 'Una stagione dura circa tre mesi.'], ['Dopo l’estate viene la primavera.', 'In inverno il Sole si spegne un po’.', 'Le stagioni cambiano ogni settimana.'], 2)];
      if (lv === 2) { const L = c.un([['A', 'B'], ['B', 'A'], ['A', 'B'], ['B', 'A'], ['A', 'B']]); return [
        c.grand('N è il Polo Nord: l’Italia è nella metà nord della Terra.', 'stagioni', [440, 190], L, { min: 194, max: 236 }),
        c.lettres('Guarda N: quale Terra è? Scrivi la lettera.', [['in Italia è estate', L[0], 'estate'], ['in Italia è inverno', L[1], 'inverno']]),
        c.relie('Unisci la data e la giornata.', [[null, 'circa 21 giugno', null, 'il giorno più lungo dell’anno'], [null, 'circa 21 dicembre', null, 'il giorno più corto dell’anno'], [null, 'circa 21 marzo e 23 settembre', null, 'luce e buio durano lo stesso tempo']], 3, { min: 42, max: 54, lw: 280, rw: 280 }),
        c.buchi('Completa con le parole.', c.un([['L’asse della Terra è {inclinato}. In estate i raggi arrivano più {diritti} e le giornate sono più {lunghe}.'], ['In estate le giornate sono più {lunghe} e i raggi più {diritti}. Succede perché l’asse della Terra è {inclinato}.'], ['L’asse della Terra è {inclinato}. In estate le giornate sono più {lunghe} e i raggi arrivano più {diritti}.']]), { plus: ['corte'] })]; }
      return [
        c.vf('Vero o falso? Cerchia V o F.', ['Al Polo Nord c’è un’estate.', 'In estate il Sole è più alto nel cielo.', 'La Terra gira intorno al Sole in un anno.'], ['D’estate la Terra è più vicina al Sole.', 'L’inverno arriva perché il Sole è meno caldo.', 'Le stagioni cambiano perché la Terra gira su sé stessa.'], 3),
        c.scrivi([['Punti la torcia diritta e poi inclinata sul foglio. Che cosa vedi?', '', 'per esempio: Diritta fa una macchia piccola e forte. Inclinata fa una macchia larga e più debole.'], ['Che cosa mostra la torcia inclinata sul foglio? A quale stagione somiglia?', '', 'per esempio: La luce si allarga ed è più debole. Somiglia ai raggi del Sole in inverno.']], 2),
        c.scrivi([['A Natale in Argentina si va in spiaggia. Spiega perché.', '', 'per esempio: L’Argentina è nell’altra metà della Terra. A dicembre quella metà è rivolta verso il Sole.'], ['Perché in gennaio da noi fa freddo? Spiega con i raggi del Sole.', '', 'per esempio: In gennaio i raggi arrivano inclinati e le giornate sono corte. Il terreno si scalda poco.']], 2),
        c.scrivi([['Che cosa succederebbe con l’asse della Terra diritto?', '', 'per esempio: Non ci sarebbero le stagioni. Le giornate avrebbero sempre la stessa durata.']], 2)];
    } });
  P.push({ id: 'G3-220', title: 'Gli italiani nello spazio: linea del tempo', but: 'Ordino i viaggi nello spazio su una linea del tempo e racconto come si vive lassù.', breve: 'usare una linea del tempo',
    ins: ['Metti in ordine i viaggi nello spazio e rispondi.', 'Scrivi le lettere sulla linea del tempo e calcola.', 'Leggi come si vive sulla stazione spaziale e rispondi.'],
    goal: 'Una linea del tempo mette i fatti in ordine: a sinistra i più vecchi, a destra i più recenti.',
    how: ['Si leggono gli anni e si cerca il più piccolo.', 'Ogni casella vale dieci anni. Si guarda in quale decennio cade l’anno.', 'Si guarda un filmato dell’ESA o dell’ASI con un adulto e si prepara una domanda vera.'],
    talk: 'Che cosa porteresti con te nello spazio?', know: 'Samantha Cristoforetti è rimasta nello spazio 199 giorni nel primo viaggio (2014-2015). Nel 2022 è stata la prima europea a comandare la stazione.',
    lv: (lv, c) => {
      const E = [['!t-capsula', '1961: Jurij Gagarin è il primo essere umano nello spazio.', 'Gagarin'], [null, '1969: due astronauti camminano sulla Luna.', 'sulla Luna'], [null, '1992: Franco Malerba è il primo italiano nello spazio.', 'Malerba'], [null, '2014: parte Samantha Cristoforetti.', 'Cristoforetti'], ['!t-stazione', '2022: Cristoforetti comanda la stazione spaziale.', 'comanda']];
      if (lv === 1) return [
        c.etapes('Scrivi i numeri da 1 a 4: dal più vecchio al più recente.', c.un([[0, 1, 2, 3], [0, 1, 2, 4], [0, 2, 3, 4], [1, 2, 3, 4], [0, 1, 3, 4]]).map((i) => [null, E[i][1], E[i][2]]), { min: 50, max: 62 }),
        c.q('Rispondi. Segna con una X.', [['Chi viaggia nello spazio?', 'l’astronauta', ['l’archeologo', 'il palombaro']], ['Da che parte della linea del tempo stanno i fatti più vecchi?', 'a sinistra', ['a destra', 'in mezzo']], ['Perché nella stazione le cose galleggiano?', 'non sentono il peso', ['sono di carta', 'c’è molto vento']], ['Con che cosa si parte per lo spazio?', 'con un razzo', ['con una mongolfiera', 'con un elicottero']]], 3),
        c.vf('Vero o falso? Cerchia V o F.', ['Il 1950 viene prima del 1960.', 'Astronauti italiani hanno viaggiato nello spazio.', 'Un decennio dura dieci anni.'], ['Il 1980 viene prima del 1971.', 'Sulla Luna vive un popolo.', 'Un decennio dura cento anni.'], 2)];
      if (lv === 2) return [
        c.linea('Dove va ogni fatto? Scrivi la lettera sulla linea.', [['1960–1969', '1961: Jurij Gagarin è il primo nello spazio.'], ['1970–1979', null], ['1980–1989', null], ['1990–1999', '1992: Franco Malerba è il primo italiano nello spazio.'], ['2000–2009', '2001: Umberto Guidoni entra nella stazione spaziale.'], ['2010–2019', '2014: parte Samantha Cristoforetti.'], ['2020–2029', '2022: Cristoforetti comanda la stazione.']], { fs: 14 }),
        c.numeri('Quanti anni passano? Arriva alla decina, poi conta di 10 in 10.', c.un([[['da Gagarin a Malerba', 31], ['da Malerba a Guidoni', 9]], [['da Guidoni alla partenza di Cristoforetti nel 2014', 13], ['da Gagarin a Malerba', 31]], [['da Malerba alla partenza di Cristoforetti nel 2014', 22], ['da Malerba a Guidoni', 9]], [['da Gagarin a Guidoni', 40], ['da Malerba alla partenza di Cristoforetti nel 2014', 22]], [['da Gagarin a Malerba', 31], ['da Guidoni alla partenza di Cristoforetti nel 2014', 13]]]).map((x) => [null, ...x]), { unit: 'anni', min: 84, max: 100, bw: 62 }),
        c.q('Rispondi. Segna con una X.', [['Quanti anni vale ogni parte della linea?', '10', ['1', '100']], ['In quale decennio non c’è nessun fatto?', '1970–1979', ['1990–1999', '2010–2019']]], 1),
        c.scrivi([['Nel 1969 due persone sono sulla Luna. Dove lo metti? Spiega.', '', 'per esempio: Lo metto nella prima parte, perché il 1969 è tra il 1960 e il 1969.']], 1)];
      return [
        c.testo('Leggi.', ['Sulla stazione spaziale tutto galleggia. Gli astronauti dormono in un sacco a pelo legato alla parete. Ogni giorno fanno circa due ore di ginnastica, perché senza peso i muscoli diventano deboli. L’acqua è preziosa: anche il sudore viene pulito e usato di nuovo.'], '!t-stazione', { size: 96 }),
        c.q('Rispondi. Segna con una X.', [['Perché il sacco a pelo è legato?', 'per non volare via', ['per stare caldi', 'per fare spazio']], ['Perché fanno ginnastica?', 'per tenere forti i muscoli', ['per vincere una gara', 'per scaldare la stazione']], ['Che cosa si usa di nuovo?', 'l’acqua', ['il cibo', 'la carta']]], 2),
        c.scrivi([['Come mangeresti una minestra nello spazio? Spiega.', '', 'per esempio: La berrei da una busta chiusa con una cannuccia, perché le gocce galleggiano.'], ['Che cosa non puoi fare nello spazio come a casa? Spiega.', '', 'per esempio: Non posso fare la doccia, perché l’acqua non cade: resta in gocce nell’aria.']], 2),
        c.scrivi([['Scrivi due domande per un’astronauta.', '', 'per esempio: Che cosa vedi dalla finestra? Che cosa ti manca di più della Terra?']], 2),
        c.scrivi([['Ti piacerebbe partire? Scrivi perché.', '', 'per esempio: Sì, perché vorrei vedere la Terra da lontano.']], 1)];
    } });
  return P;
};

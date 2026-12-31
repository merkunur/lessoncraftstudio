/** unit 6 of it-world-3: circuito, corrente sicura, torcia, fonti di energia, programmi, testo al computer */
'use strict';
module.exports = (K) => {
  const P = [];
  /* ---- G3-723 */
  P.push({ id: 'G3-723', title: 'Il circuito elettrico: si accende o no?', but: 'Riconosco un circuito chiuso e spiego perché una lampadina non si accende.', breve: 'capire il circuito elettrico',
    ins: ['Segui i fili: la lampadina si accende? Rispondi.', 'Trova il guasto in ogni circuito e completa.', 'Quale materiale fa passare la corrente? Rispondi, spiega e disegna.'],
    goal: 'La lampadina si accende solo se il circuito è chiuso: la corrente parte da un polo della pila, passa nella lampadina e torna all’altro polo.',
    how: ['Il dito segue il filo da una linguetta della pila alla lampadina e ritorno. Se il giro è completo, la lampadina si accende.', 'Si cerca un guasto alla volta: fili, poli, interruttore.', 'Si lascia uno spazio tra due fili e si chiude con oggetti diversi. Anche la mina di grafite fa passare un po’ di corrente.'],
    talk: 'Quali oggetti di casa funzionano con le pile?', know: 'I materiali che fanno passare la corrente si chiamano conduttori, gli altri isolanti.', safe: 'Si lavora solo con la pila da 4,5 volt, mai con la presa di casa. I due poli non si uniscono direttamente con un filo.',
    lv: (lv, c) => {
      const SI = [c.no % 2 ? ['4:ci-ferme-e', 'Due fili uniscono la pila e la lampadina.', 1] : ['4:ci-unfil-e', 'La lampadina tocca un polo, il filo tocca l’altro.', 1]], NO = [['4:ci-manque', 'C’è un filo solo.'], ['4:ci-coupe', 'Un filo è tagliato.'], ['4:ci-memeborne', 'I due fili sono sullo stesso polo.'], ['4:ci-ouvert', 'L’interruttore è aperto.']];
      if (lv === 1) return [
        c.q('La lampadina si accende? Segna con una X.', c.melange([...SI, NO[c.no % 3], NO[(c.no + 1) % 3]]).map((x) => [x[1], x[2] ? 'sì' : 'no', [x[2] ? 'no' : 'sì'], x[0]]), 3, { figMax: 88 }),
        c.relie('Che cosa fa? Unisci.', [['4:pileplate', 'la pila', null, 'dà l’energia'], ['4:ampouleoff', 'la lampadina', null, 'fa luce'], ['4:interouvert', 'l’interruttore', null, 'apre e chiude il circuito'], ['!L-koperdraad', 'il filo di rame', null, 'porta la corrente']], 4, { min: 56, max: 68, lw: 210, rw: 250 }),
        c.forse(c.vf('Vero o falso? Cerchia V o F.', ['La pila ha due poli.', 'Se il circuito è aperto, la lampadina resta spenta.'], ['La lampadina fa luce anche senza pila.', 'La corrente può passare in un filo tagliato.'], 2))];
      if (lv === 2) return [
        c.relie('Quale guasto vedi? Unisci.', [['4:ci-manque', '', null, 'Manca un filo.'], ['4:ci-coupe', '', null, 'Un filo è tagliato.'], ['4:ci-memeborne', '', null, 'I fili sono sullo stesso polo.'], ['4:ci-ouvert', '', null, 'L’interruttore è aperto.']], 4, { min: 66, max: 90, lw: 130, rw: 280 }),
        c.buchi('Completa con le parole.', c.un([['La corrente parte da un {polo} della pila, passa nella {lampadina} e torna alla pila. Il circuito è {chiuso}.'], ['Con l’interruttore il circuito si apre: la {lampadina} si spegne. Premo ancora: il circuito è {chiuso} e la luce torna. Un {polo} della pila è segnato con il più.']]), { plus: ['tagliato'] }),
        c.scrivi([['Una lampadina non si accende. Che cosa controlli?', '', 'per esempio: Controllo che nessun filo sia staccato. Poi controllo se la pila è scarica.'], ['A che cosa serve l’interruttore? Spiega.', '', 'per esempio: L’interruttore apre e chiude il circuito. Così accendo e spengo la luce senza staccare i fili.']], 2)];
      return [
        c.tri('Con la pila: metto l’oggetto tra due fili. La lampadina si accende? Segna.', ['sì', 'no'], [['il chiodo di ferro', 'il cucchiaio di metallo', 'il foglio di alluminio', 'la moneta', 'la graffetta di metallo'], ['la gomma', 'il bastoncino di legno', 'il righello di plastica', 'la perlina di vetro', 'il nastro di stoffa']], 6, { table: true, min: 42, max: 48, colW: 80 }),
        { ...c.dessine('Disegna un circuito chiuso: pila, due fili, lampadina.'), key: 'un filo dal primo polo alla lampadina, un altro filo dalla lampadina al secondo polo' },
        c.scrivi([['Perché i fili sono di rame ma coperti di plastica? Spiega.', '', 'per esempio: Il rame fa passare la corrente. La plastica non la fa passare e protegge le mani.'], ['Con la pila e la lampadina: come provi se una chiave fa passare la corrente?', '', 'per esempio: Metto la chiave tra due fili del circuito con la pila. Se la lampadina si accende, la corrente passa.']], 2)];
    } });
  /* ---- G3-724 */
  P.push({ id: 'G3-724', title: 'I pericoli della corrente elettrica', but: 'Riconosco i pericoli della corrente in casa e fuori e so chi chiamare.', breve: 'usare la corrente in sicurezza',
    ins: ['È sicuro o pericoloso? Cerchia e rispondi.', 'Unisci ogni pericolo alla cosa giusta da fare.', 'Un’emergenza: ordina le azioni e spiega.'],
    goal: 'Acqua e corrente non vanno mai insieme. Un cavo rovinato non si tocca: si avverte un adulto.',
    how: ['Si parla di casa propria senza dare voti: ogni famiglia può controllare i cavi insieme.', 'Prima il pericolo, poi l’azione: mi fermo, non tocco, chiamo.', 'Si prova a voce la telefonata al 112: via e città, che cosa è successo, chi parla.'],
    talk: 'A che cosa serve il salvavita? Chi lo può toccare?', know: 'Il salvavita è un interruttore nel quadro elettrico: toglie la corrente quando c’è un guasto.', safe: 'Con la presa di casa non si fa nessuna prova, nemmeno con un adulto.',
    lv: (lv, c) => {
      if (lv === 1) return [
        c.tri('È sicuro o pericoloso? Cerchia.', ['sicuro', 'pericoloso'], [['Asciugo le mani e poi accendo la luce.', 'Un adulto spegne la luce e cambia la lampadina.', 'Con lo straccio asciutto tolgo la polvere dalla lampada spenta.', 'Tolgo la spina senza tirare il cavo.'], ['L’asciugacapelli è vicino alla vasca piena.', 'Il cavo della lampada è rotto.', 'Tante spine sono in una sola ciabatta.', 'La radio è sul bordo della vasca.']], 6, { min: 50, max: 58, colW: 100 }),
        c.q('Rispondi. Segna con una X.', [['Che cosa dice il cartello giallo con il fulmine?', 'pericolo, corrente', ['sta per piovere', 'qui c’è una pila']], ['Vedi un cavo rovinato. Che cosa fai?', 'chiamo un adulto', ['lo aggiusto', 'lo tocco']], ['Perché asciughi le mani prima di accendere la luce?', 'acqua e corrente sono pericolose', ['la luce si bagna', 'così faccio più luce']]], 2),
        c.vf('Vero o falso? Cerchia V o F.', ['L’acqua fa passare la corrente.', 'Le prese di casa non sono un gioco.', 'Una ciabatta ha un numero massimo di spine.'], ['La corrente si vede passare nel cavo.', 'Nelle prese di casa c’è la stessa forza di una pila.'], 2)];
      if (lv === 2) return [
        c.relie('Che cosa faccio? Unisci.', [[null, 'Il cavo è rovinato.', null, 'Non lo tocco e avverto un adulto.'], [null, 'Le mani sono bagnate.', null, 'Le asciugo prima di accendere la luce.'], [null, 'Il pane resta nel tostapane.', null, 'Un adulto stacca la spina e lo toglie.'], [null, 'L’aquilone vola vicino ai fili della luce.', null, 'Lo lascio andare e mi allontano.'], [null, 'La ciabatta è piena di spine.', null, 'Non ne aggiungo altre.']], 4, { min: 62, max: 76, lw: 270, rw: 310 }),
        c.buchi('Completa con le parole.', c.un([['Il cartello giallo con il {fulmine} dice: pericolo. In casa il {salvavita} toglie la corrente se c’è un guasto. Per un’emergenza chiamo il {112}.'], ['Per un’emergenza chiamo il {112}. Dove vedo il cartello con il {fulmine} non entro. Un adulto controlla il {salvavita} nel quadro elettrico.']]), { plus: ['il pallone'] }),
        c.scrivi([['Perché non si usa l’asciugacapelli vicino alla vasca piena? Spiega.', '', 'per esempio: Se cade nell’acqua, la corrente passa nell’acqua. Chi la tocca può farsi molto male.'], ['Scrivi una regola per la corrente e il suo perché.', '', 'per esempio: Non tocco la presa con le mani bagnate, perché l’acqua fa passare la corrente.']], 2)];
      return [
        { ...c.testo('Leggi.', ['Un operaio lavora in cortile. Tocca un cavo rovinato e trema, non riesce a staccarsi. Nadia e suo zio lo vedono dalla finestra.'], '!L-codegeel', { size: 80 }) },
        c.etapes('Che cosa fanno Nadia e lo zio? Scrivi i numeri da 1 a 4.', [[null, 'Nadia e lo zio si fermano: nessuno tocca l’operaio.', 'nessuno tocca'], [null, 'Lo zio toglie la corrente dal quadro elettrico.', 'toglie la corrente'], [null, 'Con la corrente spenta chiamano il 112.', 'chiamano il 112'], [null, 'I soccorsi arrivano: aprono il cancello.', 'aprono ai soccorsi']], { min: 44, max: 54 }),
        c.scrivi([['Perché nessuno deve toccare l’operaio? Spiega.', '', 'per esempio: La corrente passa anche in chi lo tocca. Così ci sono due persone in pericolo.'], ['Che cosa dice Nadia al 112? Scrivi due frasi.', '', 'per esempio: Siamo in via Roma 5, a Lecce. Un operaio ha preso la scossa.']], 2),
        c.scrivi([['Una casetta ha il cartello con il fulmine. La palla è finita dentro. Che cosa fai?', '', 'per esempio: Non entro. Avverto un adulto, che chiama chi si occupa della casetta.'], ['Quale controllo farai a casa con un adulto? Perché?', '', 'per esempio: Guarderemo i cavi delle lampade, perché un cavo rovinato è pericoloso.']], 2)];
    } });
  /* ---- G3-428 */
  P.push({ id: 'G3-428', title: 'Come funziona una torcia elettrica?', but: 'Conosco le parti di una torcia e di un campanello e scrivo come funzionano.', breve: 'spiegare come funziona una torcia',
    ins: ['Guarda la torcia aperta: scrivi le lettere e rispondi.', 'A che cosa serve ogni parte? Unisci e rispondi.', 'La torcia non funziona: ordina i controlli e scrivi.'],
    goal: 'La torcia è un circuito: le pile danno energia, l’interruttore chiude il circuito, la lampadina fa luce, lo specchietto la manda avanti.',
    how: ['Si apre una vera torcia su un vassoio e si ordinano le parti.', 'Si toglie una parte alla volta, a parole: che cosa succede senza?', 'Si controlla prima la cosa più semplice.'],
    talk: 'Quale oggetto di casa vorresti aprire per vedere com’è fatto?', know: 'Molte torce di oggi hanno un led al posto della lampadina: consuma meno e dura di più.', safe: 'Si prova solo con la pila, mai con la presa di casa. Le pile scariche vanno nel contenitore apposito, mai nel fuoco e mai in bocca.',
    lv: (lv, c) => { const L = c.un([['C', 'A', 'E', 'B', 'D'], ['B', 'D', 'A', 'E', 'C'], ['E', 'C', 'B', 'D', 'A'], ['D', 'B', 'C', 'A', 'E'], ['A', 'E', 'D', 'C', 'B']]);
      if (lv === 1) return [
        c.grand('La torcia vista da dentro.', 'torcia', [440, 190], L, { min: 210, max: 250 }),
        c.lettres('Quale lettera ha? Scrivi.', [['le pile', L[0], 'pile'], ['l’interruttore', L[1], 'interruttore'], ['la lampadina', L[2], 'lampadina'], ['lo specchietto', L[3], 'specchietto'], ['il vetro', L[4], 'vetro']]),
        c.q('Rispondi. Segna con una X.', [['Quale parte dà l’energia?', 'le pile', ['il vetro', 'lo specchietto']], ['Quale parte premi con il dito?', 'l’interruttore', ['il vetro', 'la pila']], ['Che cosa premi per far suonare un campanello?', 'il pulsante', ['la suoneria', 'il filo']]], 1),
        c.vf('Vero o falso? Cerchia V o F.', ['La torcia funziona con le pile.', 'Dentro la torcia c’è un circuito.', 'Il vetro protegge la lampadina.'], ['La torcia fa luce anche senza pile.', 'La torcia misura il tempo.', 'La torcia si attacca alla presa di casa.'], 2)];
      if (lv === 2) return [
        c.relie('Che cosa fa ogni parte della torcia? Unisci.', [[null, 'le pile', null, 'danno l’energia'], [null, 'l’interruttore', null, 'apre e chiude il circuito'], [null, 'la lampadina', null, 'trasforma l’energia in luce'], [null, 'lo specchietto', null, 'manda la luce in avanti'], [null, 'il vetro', null, 'protegge la lampadina']], 5, { min: 48, max: 60, lw: 220, rw: 280 }),
        c.q('Come funziona un campanello? Segna con una X.', [['Che cosa succede quando premi il pulsante?', 'il circuito si chiude', ['il circuito si apre', 'il filo si taglia']], ['Quale parte avvisa chi è in casa?', 'la suoneria', ['il pulsante', 'il filo']], ['Che cosa porta la corrente da una parte all’altra?', 'il filo', ['il vetro', 'la porta']], ['Quale parte c’è nella torcia e non nel campanello?', 'lo specchietto', ['il filo', 'il pulsante']]], 3),
        c.scrivi([['Lo specchietto della torcia è molto sporco. Che cosa succede?', '', 'per esempio: La luce che esce è più debole, perché lo specchietto sporco non la riflette bene.'], ['In che cosa si somigliano la torcia e il campanello?', '', 'per esempio: Tutti e due hanno un circuito che si chiude quando premi.']], 2)];
      return [
        c.etapes('La torcia non si accende. In quale ordine controlli? Scrivi i numeri da 1 a 4.', [[null, 'Controllo se l’interruttore è su «acceso».', 'interruttore'], [null, 'Apro la torcia: le pile sono nel verso giusto?', 'verso delle pile'], [null, 'Le pile sono girate bene, ma è ancora buio: metto pile nuove.', 'pile nuove'], [null, 'È buio anche con le pile nuove: un adulto cambia la lampadina.', 'lampadina']], { min: 46, max: 56 }),
        c.ecris('Funziona così. Continua la spiegazione in tre frasi.', 3, 'Premo', 'per esempio: Premo l’interruttore e il circuito si chiude. La corrente passa dalle pile alla lampadina. La lampadina si accende e lo specchietto manda la luce avanti.'),
        c.scrivi([['Si è rotto solo il vetro. Compri una torcia nuova? Perché?', '', 'per esempio: No, cambio solo il vetro. Così spendo meno e faccio meno rifiuti.'], ['Dove porti le pile scariche? Perché?', '', 'per esempio: Le porto nel contenitore delle pile, perché dentro hanno sostanze pericolose.']], 2)];
    } });
  /* ---- G3-725 */
  P.push({ id: 'G3-725', title: 'Fonti di energia rinnovabili e non rinnovabili', stampa: ['Fonti di energia', 'rinnovabili e non rinnovabili'], but: 'So da dove viene la corrente e distinguo le fonti rinnovabili da quelle che finiscono.', breve: 'distinguere le fonti di energia',
    ins: ['Da dove viene l’energia? Unisci e rispondi.', 'Rinnovabile o non rinnovabile? Segna con una X e conta.', 'Aiuta il paese a scegliere: leggi e rispondi.'],
    goal: 'L’acqua dei fiumi, il sole, il vento e il calore della Terra si rinnovano: sono fonti rinnovabili. Carbone, petrolio e gas un giorno finiscono.',
    how: ['Si parte dalla lampada di classe e si va indietro: filo, centrale, fonte.', 'Si chiede: tra cento anni ce ne sarà ancora? Si forma di nuovo in fretta?', 'Ogni fonte ha vantaggi e problemi: si confrontano senza gara.'],
    talk: 'Quali impianti per la corrente hai già visto?', know: 'A Larderello, in Toscana, si produce corrente con il calore della Terra da più di cento anni. Il disegno delle cento caselle ha numeri di esempio.',
    lv: (lv, c) => {
      const A = ['su/wasserkraftwerk', 'l’acqua dei fiumi'], S = ['su/solaranlage', 'il sole'], V = ['su/windrad', 'il vento'], N = [['su/kohle', 'il carbone'], ['su/erdoel', 'il petrolio'], ['su/erdgas', 'il gas']];
      if (lv === 1) return [
        c.relie('Quale fonte usa? Unisci.', [[A[0], 'la diga', null, 'l’acqua'], [S[0], 'i pannelli sul tetto', null, 'il sole'], [V[0], 'la pala eolica', null, 'il vento'], [N[2][0], 'il fornello', null, 'il gas']], 4, { min: 58, max: 88, lw: 250, rw: 180 }),
        c.tri('Questa fonte si rinnova da sola? Segna con una X.', ['sì', 'no'], [[A, S, V], N], 4, { table: true, min: 50, max: 66, colW: 80 }),
        c.q('Rispondi. Segna con una X.', [['Che cosa esce da una centrale a carbone?', 'il fumo', ['la neve', 'il profumo']], ['Quando un pannello solare non produce corrente?', 'di notte', ['a mezzogiorno', 'in estate']], ['Come arriva la corrente nelle case?', 'con i cavi', ['con i camion', 'con i tubi dell’acqua']]], 1)];
      if (lv === 2) { const n = c.un([35, 28, 42, 45, 31]); return [
        c.tri('Rinnovabile o non rinnovabile? Segna con una X.', ['rinnovabile', 'non rinnovabile'], [['l’acqua dei fiumi', 'la luce del sole', 'il vento', 'il calore della Terra'], ['il carbone', 'il petrolio', 'il gas naturale']], 5, { table: true, min: 42, max: 54, colW: 120 }),
        c.grand('Esempio: 100 parti di corrente, quelle verdi sono rinnovabili.', 'cento', [300, 150], n, { min: 130, max: 150 }),
        c.numeri('Conta e calcola.', [[null, 'Quante parti di corrente vengono da fonti rinnovabili?', n], [null, 'Quante parti vengono da fonti non rinnovabili?', 100 - n]], { min: 78, max: 92, bw: 62 }),
        c.forse(c.q('Rispondi. Segna con una X.', [['Dove si usa il calore della Terra?', 'a Larderello, in Toscana', ['in mezzo al mare', 'sulle nuvole']]], 1))]; }
      return [
        { ...c.testo('Leggi.', ['Un piccolo paese vuole produrre la corrente da solo. Vicino c’è una collina dove soffia spesso il vento. In fondo alla valle scorre un fiume. Il gas non arriva.'], 'su/windrad', { size: 90 }) },
        c.coche('Quali due fonti ha vicino il paese? Fai due X.', ['il vento', 'l’acqua del fiume'], ['il gas', 'il petrolio', 'il calore di un vulcano'], 2, 2, { cols: 2, min: 42, max: 50 }),
        c.scrivi([['Scrivi un vantaggio e un problema del vento.', '', 'per esempio: Il vento non finisce e non sporca l’aria. Però non soffia sempre.'], ['Scrivi un vantaggio e un problema del sole.', '', 'per esempio: Il sole non finisce mai. Di notte però i pannelli non danno corrente.']], 2),
        c.scrivi([['Come può il paese usare meno corrente? Scrivi due cose.', '', 'per esempio: Spegne i lampioni che non servono. Usa lampadine che consumano poco.'], ['Come risparmi corrente a scuola? Scrivi due cose.', '', 'per esempio: Spengo la luce quando usciamo. Non lascio acceso il computer.']], 2),
        c.scrivi([['Perché carbone e petrolio non sono rinnovabili?', '', 'per esempio: Si formano in milioni di anni e noi li consumiamo molto più in fretta.']], 1)];
    } });
  /* ---- G3-222 */
  P.push({ id: 'G3-222', title: 'Se… allora…: le macchine e i programmi', but: 'Capisco e scrivo regole «se… allora…» che comandano una macchina.', breve: 'scrivere regole se… allora…',
    ins: ['Che cosa fa la macchina? Unisci e rispondi.', 'Completa le regole «se… allora…» e segui il programma.', 'Che cosa non sa la macchina? Scrivi la regola che manca.'],
    goal: 'Un programma è una lista di regole scritte da persone. La macchina fa solo quello che dicono le regole.',
    how: ['Un bambino fa la macchina, l’altro dice la regola: «Se batto le mani, allora ti fermi».', 'Si legge prima la condizione, poi l’azione.', 'Si cercano i casi a cui nessuno ha pensato: lì serve una regola nuova.'],
    talk: 'Quali macchine a casa o a scuola seguono un programma?', know: 'Anche un assistente vocale segue programmi e può sbagliare: la risposta si controlla con un adulto o su un libro.',
    lv: (lv, c) => {
      if (lv === 1) return [
        c.relie('Se… allora… Unisci.', [[null, 'Se premo il pulsante del semaforo,', null, 'allora arriva il verde per i pedoni.'], [null, 'Se arriva qualcuno,', null, 'allora la porta si apre.'], [null, 'Se il bucato è finito,', null, 'allora la lavatrice si ferma.'], [null, 'Se fa troppo freddo in casa,', null, 'allora il termosifone si accende.']], 4, { min: 62, max: 74, lw: 270, rw: 290 }),
        c.q('Rispondi. Segna con una X.', [['Chi scrive il programma di una macchina?', 'una persona', ['la macchina da sola', 'nessuno']], ['La porta automatica non vede nessuno. Che cosa fa?', 'resta chiusa', ['si apre', 'suona']], ['Quale di questi oggetti segue un programma?', 'la lavatrice', ['il martello', 'la scopa']]], 2),
        c.vf('Vero o falso? Cerchia V o F.', ['Una macchina segue le sue regole.', 'Un programma è una lista di istruzioni.', 'Una macchina può sbagliare.'], ['Una macchina ha fame.', 'La lavatrice sceglie da sola che cosa le piace.'], 2)];
      if (lv === 2) { const T = c.un([[17, 21, 18, 22], [16, 20, 18, 23], [15, 22, 18, 20], [18, 21, 17, 20], [16, 23, 17, 21]]); return [
        { ...c.testo('Il programma del termosifone.', ['Se fa più freddo di 19 gradi, allora il termosifone si accende.', 'Se ci sono 19 gradi o di più, allora il termosifone si spegne.'], 'around the house/heater', { size: 78 }) },
        c.tri('Segui il programma: acceso o spento? Segna.', ['acceso', 'spento'], [[`In casa ci sono ${T[0]} gradi.`, `Ora ci sono ${T[2]} gradi.`, 'È notte: ci sono 14 gradi.'], [`Entra il sole: ${T[1]} gradi.`, `Adesso ci sono ${T[3]} gradi.`, 'A mezzogiorno ci sono 24 gradi.']], 4, { table: true, min: 40, max: 48, colW: 90 }),
        c.aperte('Completa le regole.', c.un([[['Se piove, allora le tende da sole…', 'per esempio: si chiudono.', 1], ['Se la porta dell’ascensore tocca una persona, allora…', 'per esempio: si riapre.', 1]], [['Se è buio, allora i lampioni…', 'per esempio: si accendono.', 1], ['Se il frigorifero resta aperto, allora…', 'per esempio: suona un avviso.', 1]]])),
        c.scrivi([['Scrivi una regola «se… allora…» per la porta della scuola.', 'Se', 'per esempio: Se suona la campanella delle otto, allora la porta si apre.'], ['Scrivi una regola «se… allora…» per una sveglia.', 'Se', 'per esempio: Se sono le sette, allora la sveglia suona.']], 1)]; }
      return [
        { ...c.testo('Leggi.', ['Un robot pulisce il pavimento. La sua regola è: «Se trovo una cosa piccola sul pavimento, allora la aspiro». Sul pavimento c’è il disegno di Gaia. Il robot si avvicina.'], '!t-robotto', { size: 84 }) },
        c.q('Rispondi. Segna con una X.', [['Che cosa farà il robot?', 'proverà ad aspirare il disegno', ['lo appenderà al muro', 'chiederà a Gaia']], ['Che cosa non sa il robot?', 'il disegno è prezioso', ['c’è qualcosa sul pavimento', 'deve pulire']]], 1),
        c.scrivi([['Quale regola manca al robot? Scrivila.', 'Se', 'per esempio: Se trovo un foglio, allora mi fermo e suono.'], ['Che cosa può fare Gaia, senza cambiare il robot?', '', 'per esempio: Raccoglie i disegni prima di accendere il robot.']], 1),
        c.scrivi([['Un assistente vocale dà una risposta strana. Che cosa fai?', '', 'per esempio: Non mi fido subito. Controllo la risposta su un libro insieme a un adulto.'], ['Il navigatore manda l’auto in una strada chiusa. Chi decide? Spiega.', '', 'per esempio: Decide chi guida. Il navigatore può sbagliare e la persona guarda i cartelli.']], 2),
        c.scrivi([['Una macchina decide da sola. Scrivi una cosa buona e un rischio.', '', 'per esempio: Non si stanca e lavora in fretta. Però può sbagliare se manca una regola.']], 2)];
    } });
  /* ---- G3-129 */
  P.push({ id: 'G3-129', title: 'I tasti del computer e come salvare un file', stampa: ['I tasti del computer', 'e come salvare un file'], but: 'Uso i tasti giusti, correggo gli errori e salvo il testo con un nome chiaro.', breve: 'usare la tastiera del computer',
    ins: ['Guarda la tastiera: scrivi le lettere e rispondi.', 'Trova i quattro errori e riscrivi il testo.', 'Scegli il nome del file e prepara il tuo testo.'],
    goal: 'Prima si scrive, poi si rilegge e si corregge, alla fine si salva con un nome che si ritrova.',
    how: ['Senza computer si usa una tastiera di carta e si «preme» con il dito.', 'Si rilegge tre volte: maiuscole, punti, parole.', 'Un nome chiaro dice anno, argomento e classe.'],
    talk: 'Che cosa succede se non salvi il tuo lavoro?', know: 'Le immagini trovate in rete hanno un autore: si usano solo se è permesso. Un disegno fatto da te va sempre bene.',
    lv: (lv, c) => { const L = c.un([['C', 'A', 'E', 'B', 'D'], ['B', 'D', 'A', 'E', 'C'], ['E', 'C', 'B', 'D', 'A'], ['D', 'B', 'C', 'A', 'E'], ['A', 'E', 'D', 'C', 'B']]);
      if (lv === 1) return [
        c.grand('Guarda i tasti gialli. Le lettere da scrivere sono nei cerchi.', 'tastiera', [440, 180], L, { min: 210, max: 240 }),
        c.lettres('Quale lettera ha? Scrivi.', [['il tasto per la maiuscola', L[0], 'maiuscola'], ['la barra per lo spazio', L[1], 'spazio'], ['il tasto Invio: vai a capo', L[2], 'Invio'], ['il tasto che cancella', L[3], 'cancella'], ['le frecce per spostarti', L[4], 'frecce']]),
        c.q('Rispondi. Segna con una X.', [['Come si chiama la lineetta che lampeggia nel testo?', 'il cursore', ['il mouse', 'lo schermo']], ['Che cosa metti alla fine di una frase?', 'un punto', ['una virgola', 'un trattino']], ['Hai sbagliato una lettera. Che cosa fai?', 'la cancello e la riscrivo', ['spengo il computer', 'cambio tastiera']]], 1),
        c.vf('Vero o falso? Cerchia V o F.', ['Con la tastiera si scrivono i numeri.', 'Un testo salvato si può riaprire.', 'Un file ha un nome.'], ['Il computer corregge da solo tutti gli errori.', 'Se spengo senza salvare, il testo resta sempre.', 'Il mouse stampa il foglio.'], 2)];
      if (lv === 2) { const T = c.un([[['Ieri siamo andati al musseo.', 'abbiamo visto un vaso antico', 'Tutti erano contento.'], 'Ieri siamo andati al museo. Abbiamo visto un vaso antico. Tutti erano contenti.', ['museo', 'Abbiamo', 'punto dopo antico', 'contenti']], [['Lunedì è venuto un archeologo', 'ci ha portato una scatola.', 'Dentro cerano due monete antiche.', 'La classe era contento.'], 'Lunedì è venuto un archeologo. Ci ha portato una scatola. Dentro c’erano due monete antiche. La classe era contenta.', ['punto dopo archeologo', 'Ci', 'c’erano', 'contenta']], [['Sabato abbiamo piantato un albbero.', 'la terra era morbida', 'I bambini erano stanco.'], 'Sabato abbiamo piantato un albero. La terra era morbida. I bambini erano stanchi.', ['albero', 'La', 'punto dopo morbida', 'stanchi']]]); return [
        { ...c.testo('Leggi il testo: ci sono quattro errori.', T[0], null), plain: true },
        c.coche('Che cosa correggi? Fai quattro X.', ['una maiuscola', 'un punto che manca', T[2][0].startsWith('punto') ? 'un apostrofo' : 'una lettera di troppo', 'una parola al plurale'].map((x) => (T[2][3] === 'contenta' && /plurale/.test(x) ? 'una parola al femminile' : x)), ['il colore delle lettere', 'il nome della via'], 4, 2, { cols: 2, min: 42, max: 50 }),
        { ...c.ecris('Riscrivi il testo senza errori.', 4, '', T[1] + ' (' + T[2].join(' · ') + ')') }]; }
      const F = c.un([['2027-gita-museo-3A', ['cosa', 'documento1']], ['2027-orto-scuola-3B', ['nuovo', 'aaa']], ['2027-intervista-nonni-3A', ['testo', 'mio']], ['2027-fagiolo-diario-3C', ['ultimo', 'xx7']], ['2027-gita-fiume-3A', ['compito', 'nuovo2']]]);
      return [
        c.q('Quale nome ritrovi più facilmente tra un anno? Segna con una X.', [['Il nome del file', F[0], F[1]]], 1),
        c.forse(c.q('Rispondi. Segna con una X.', [['Quale immagine puoi usare sempre?', 'un mio disegno', ['una foto presa in rete', 'la foto di un altro bambino']], ['Quando salvi il testo?', 'spesso, mentre scrivo', ['mai', 'solo a fine anno']]], 1)),
        c.scrivi([['Perché quel nome è più utile degli altri? Spiega.', '', 'per esempio: Dice l’anno, l’argomento e la classe. Così trovo subito il testo che cerco.'], ['Vuoi usare la foto fatta da Omar. Che cosa fai prima?', '', 'per esempio: Chiedo il permesso a Omar. Poi scrivo il suo nome sotto la foto.']], 2),
        c.scrivi([['Scrivi l’inizio del tuo testo: un titolo e tre frasi. Poi copialo al computer.', '', 'per esempio: La gita al museo. Ieri abbiamo visto un vaso antico. Era decorato con figure nere. Vorrei tornarci.'], ['Scrivi tre frasi per il giornale della classe. Poi copiale al computer.', '', 'per esempio: Nell’orto è nato il primo pomodoro. Lo abbiamo bagnato ogni giorno. Domani faremo un disegno.']], 3),
        c.coche('Che cosa controlli prima di salvare? Fai quattro X.', ['le maiuscole', 'i punti', 'le doppie', 'il nome del file'], ['il colore del mouse', 'la marca del computer', 'il rumore dei tasti'], 4, 2, { cols: 2, min: 40, max: 46 })];
    } });
  return P;
};

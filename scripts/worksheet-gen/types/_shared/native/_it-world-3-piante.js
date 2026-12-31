/** unit 7 of it-world-3: dal fiore al frutto, la crescita, una chiave per le piante */
'use strict';
module.exports = (K) => {
  const P = [];
  /* ---- G3-126 */
  P.push({ id: 'G3-126', title: 'Come nasce una ciliegia? Il frutto e le sue parti', but: 'Racconto come un fiore di ciliegio diventa una ciliegia e so dove si trova il seme.', breve: 'capire come nasce un frutto',
    ins: ['Metti in ordine la storia di una ciliegia. Poi rispondi.', 'Guarda la ciliegia aperta, scrivi le lettere e completa.', 'È un frutto o no? Cerca i semi e spiega.'],
    goal: 'Dopo l’impollinazione i petali cadono e l’ovario cresce: diventa il frutto. Dentro il frutto ci sono i semi.',
    how: ['Si osserva un rametto fiorito o una serie di foto, senza strappare i fiori.', 'Si apre un frutto con l’insegnante e si cerca il seme.', 'La prova è sempre la stessa: ci sono i semi? Allora viene da un fiore ed è un frutto.'],
    talk: 'Quale frutto ha tanti semi? Dove sono?', know: 'In cucina il pomodoro è una verdura; per chi studia le piante è un frutto, perché nasce da un fiore e contiene i semi.', safe: 'I noccioli non si mordono e non si inghiottono.',
    lv: (lv, c) => {
      if (lv === 1) return [
        c.ordre('Scrivi i numeri da 1 a 5.', [['!t-ciliegio#1', 'la gemma'], ['!t-ciliegio#2', 'il fiore'], ['!t-ciliegio#3', 'i petali cadono'], ['!t-ciliegio#4', 'il frutto è piccolo e verde'], ['!t-ciliegio#5', 'la ciliegia è matura']], { cols: 5, min: 170, max: 230 }),
        c.q('Rispondi. Segna con una X.', [['Chi porta il polline da un fiore all’altro?', 'le api', ['le lumache', 'i lombrichi']], ['Quale parte del fiore diventa il frutto?', 'l’ovario', ['i petali', 'la foglia']], ['Che cosa c’è dentro il nocciolo?', 'il seme', ['il polline', 'un petalo']], ['Quanti semi ci sono di solito in una ciliegia?', 'uno', ['nessuno', 'dieci']]], 3),
        c.vf('Vero o falso? Cerchia V o F.', ['Gli uccelli mangiano le ciliegie.', 'Dal nocciolo piantato nasce a volte un ciliegio.', 'Il ciliegio ogni anno fa nuovi fiori.'], ['Il ciliegio fiorisce in pieno inverno.', 'I petali sono verdi e duri.', 'Tutti i fiori diventano mele.'], 2)];
      if (lv === 2) { const L = c.un([['C', 'A', 'D', 'B'], ['B', 'D', 'A', 'C'], ['D', 'C', 'B', 'A'], ['A', 'B', 'C', 'D'], ['B', 'C', 'D', 'A']]); return [
        c.grand('Una ciliegia aperta.', 'ciliegia', [300, 200], L, { min: 200, max: 230 }),
        c.lettres('Quale lettera ha? Scrivi.', [['la buccia', L[0], 'buccia'], ['la polpa', L[1], 'polpa'], ['il nocciolo', L[2], 'nocciolo'], ['il seme', L[3], 'seme']]),
        c.buchi('Completa con le parole.', c.un([['Un insetto porta il {polline} sul fiore. I {petali} cadono e l’{ovario} cresce: diventa il frutto.'], ['L’{ovario} è la parte del fiore che diventa frutto. Prima l’insetto porta il {polline}, poi i {petali} cadono.']]), { plus: ['la radice'] }),
        c.q('Rispondi. Segna con una X.', [['Che cosa protegge il seme della ciliegia?', 'il nocciolo', ['il picciolo', 'la foglia']], ['Perché un uccello che mangia ciliegie aiuta il ciliegio?', 'porta lontano i semi', ['taglia i rami', 'beve l’acqua']], ['Quale parte della ciliegia mangiamo?', 'la polpa', ['il nocciolo', 'il picciolo']]], 1)]; }
      return [
        c.tri('Per chi studia le piante è un frutto? Segna con una X.', ['sì', 'no'], [[['vegetables/tomato', 'il pomodoro'], ['vegetables/cucumber', 'il cetriolo'], ['vegetables/pumpkin', 'la zucca'], ['fruits/cherry', 'la ciliegia']], [['vegetables/carrot', 'la carota'], ['vegetables/lettuce', 'la lattuga'], ['vegetables/onion', 'la cipolla']]], 5, { table: true, min: 54, max: 64, colW: 80 }),
        c.scrivi([['La melanzana è un frutto? Scrivi la prova.', '', 'per esempio: Sì. Apro la melanzana e trovo i semi. Quindi viene da un fiore.'], ['Il peperone è un frutto? Scrivi la prova.', '', 'per esempio: Sì, perché dentro il peperone ci sono i semi e il peperone viene da un fiore.']], 2),
        c.scrivi([['Una notte di gelo arriva quando il ciliegio è in fiore. Che cosa succede?', '', 'per esempio: Il gelo rovina molti fiori. A giugno ci saranno poche ciliegie.'], ['In primavera piove sempre e le api non volano. Che cosa succede ai frutti?', '', 'per esempio: Poche api portano il polline. Allora nascono pochi frutti.']], 2),
        c.scrivi([['Quale parte della carota mangiamo?', '', 'per esempio: Mangiamo la radice.'], ['Quale parte della lattuga mangiamo?', '', 'per esempio: Mangiamo le foglie.']], 1)];
    } });
  /* ---- G3-127 */
  P.push({ id: 'G3-127', title: 'La crescita di una pianta di fagiolo: il grafico', but: 'Leggo e completo il grafico della crescita di una pianta e lo racconto con frasi.', breve: 'leggere il grafico di una pianta',
    ins: ['Leggi il grafico: quanto è alta la pianta? Scrivi.', 'Completa il grafico con i punti che mancano e rispondi.', 'Confronta due piante: una al sole e una all’ombra.'],
    goal: 'Il grafico a linea mostra come cambia una misura nel tempo. Dove la linea sale di più, la pianta è cresciuta di più.',
    how: ['Il dito parte dalla settimana, sale fino al punto e va a sinistra fino ai centimetri.', 'Ogni riga sottile vale 1 centimetro. I punti si uniscono con il righello.', 'Si misura una pianta vera ogni lunedì, sempre dal terreno alla cima.'],
    talk: 'Come misuri una pianta senza rovinarla?', know: 'Le misure della scheda sono di esempio: la tua pianta può crescere in modo diverso. All’ombra il fagiolo all’inizio si allunga in fretta per cercare la luce: è più alto, ma pallido e debole.',
    lv: (lv, c) => { const V = c.un([[0, 3, 9, 18, 26, 30], [0, 2, 8, 17, 25, 28], [0, 4, 10, 20, 27, 31], [0, 3, 8, 18, 26, 29], [0, 2, 7, 16, 24, 28]]);
      if (lv === 1) return [
        c.grand('L’altezza di una pianta di fagiolo.', 'crescita', [440, 224], { val: V }, { min: 260, max: 300 }),
        c.numeri('Quanto è alta? Leggi il grafico e scrivi.', c.un([[1, 2, 3], [2, 3, 4], [1, 3, 5], [2, 3, 5], [1, 2, 4]]).map((i) => [null, `nella settimana ${i + 1}`, V[i]]), { unit: 'cm', min: 84, max: 100, bw: 62 }),
        c.q('Rispondi. Segna con una X.', [['Che cosa c’è sulla linea in basso?', 'le settimane', ['i centimetri', 'i litri']], ['Che cosa fa la pianta settimana dopo settimana?', 'diventa più alta', ['diventa più bassa', 'resta uguale']], ['Quanto è alta nella prima settimana?', '0 cm', ['3 cm', '10 cm']]], 1),
        c.vf('Vero o falso? Cerchia V o F.', ['La linea sale perché la pianta cresce.', 'La pianta è più alta nella settimana 6 che nella 2.', 'Ogni punto del grafico è una misura.'], ['La pianta è più alta nella settimana 2 che nella 5.', 'Il grafico mostra anche il peso della pianta.', 'Più la linea sale, più la pianta è bassa.'], 2)];
      if (lv === 2) { const m = c.un([[2, 4], [1, 3], [2, 5], [3, 4], [1, 4]]), ved = [0, 1, 2, 3, 4, 5].filter((i) => !m.includes(i)); return [
        c.tab('Le misure.', ['settimana', '1', '2', '3', '4', '5', '6'], [['altezza (cm)', ...V.map(String)]], { min: 44, max: 52, cw: 76 }),
        { ...c.grand('Segna i due punti che mancano e unisci tutti i punti.', 'crescita', [440, 224], { val: V, vedi: ved }, { min: 256, max: 296 }), plain: false, key: m.map((i) => `settimana ${i + 1}: ${V[i]} cm`).join(' · ') },
        c.q('Rispondi. Segna con una X.', [['Tra quali settimane cresce di più?', 'tra la 3 e la 4', ['tra la 1 e la 2', 'tra la 5 e la 6']], ['Tra quali settimane cresce di meno?', V[1] - V[0] < V[5] - V[4] ? 'tra la 1 e la 2' : V[1] - V[0] > V[5] - V[4] ? 'tra la 5 e la 6' : 'tra la 1 e la 2', ['tra la 3 e la 4', 'tra la 4 e la 5']]].slice(0, 1), 1),
        c.numeri('Calcola.', [[null, `Quanti centimetri cresce tra la settimana 2 e la 5?`, V[4] - V[1]]], { unit: 'cm', min: 66, max: 80, bw: 62 }),
        c.forse(c.ecris('Che cosa misuri ogni settimana?', 1, '', 'per esempio: Misuro l’altezza dal terreno alla cima.'))]; }
      const O = c.un([[0, 4, 12, 20, 22, 22], [0, 3, 11, 19, 21, 21], [0, 5, 13, 21, 23, 23], [0, 4, 11, 20, 22, 22], [0, 3, 10, 18, 20, 20]]);
      return [
        c.grand('Punti tondi: pianta al sole. Quadrati: pianta all’ombra.', 'crescita', [440, 224], { val: V, val2: O }, { min: 204, max: 260 }),
        c.q('Rispondi. Segna con una X.', [['Quale pianta è più alta alla fine?', 'quella al sole', ['quella all’ombra']], ['Quale pianta è più alta nella settimana 2?', 'quella all’ombra', ['quella al sole']], ['Quale pianta è più alta nella settimana 3?', 'quella all’ombra', ['quella al sole']]], 1),
        c.ecris('Racconta la crescita al sole in tre frasi: inizio, metà, fine.', 3, 'All’inizio', 'per esempio: All’inizio la pianta cresce piano. A metà cresce in fretta. Alla fine cresce di nuovo più piano.'),
        c.scrivi([['Perché la pianta all’ombra si ferma? Scrivi la tua ipotesi.', '', 'per esempio: Ha poca luce. Con la luce le foglie preparano il nutrimento per crescere.'], ['Che cosa avevano di uguale le due piante, per una prova giusta?', '', 'per esempio: La terra, l’acqua e il vaso erano uguali. Solo la luce era diversa.']], 2)];
    } });
  /* ---- G3-213 */
  const TAR = ['su/pflanze-loewenzahn', 'il tarassaco'], RAN = ['su/pflanze-hahnenfuss', 'il ranuncolo'], PAP = ['su/papavero', 'il papavero'], MAR = ['su/pflanze-margerite', 'la margherita'], TRI = ['su/pflanze-weissklee', 'il trifoglio bianco'];
  P.push({ id: 'G3-213', title: 'Riconoscere le piante del prato con una chiave', but: 'Uso una chiave di domande per trovare il nome di una pianta e ne preparo una mia.', breve: 'usare una chiave per le piante',
    ins: ['Segui la chiave, unisci ogni pianta al suo nome e rispondi.', 'Usa la chiave per tre piante e rispondi.', 'Prepara la tua chiave con due domande e spiega.'],
    goal: 'Una chiave è una serie di domande. A ogni risposta scelgo una strada, fino al nome della pianta.',
    how: ['Si legge una domanda alla volta, guardando il fiore. Non si salta alla fine.', 'Si parte dalla domanda 1 e si va al numero indicato, fino al nome.', 'Una buona domanda ha due risposte sicure: sì o no. «È bello?» non funziona.'],
    talk: 'Quali fiori crescono vicino alla scuola?', know: 'Per studiare una pianta non serve strapparla: bastano gli occhi, una lente e un disegno.', safe: 'Il ranuncolo è velenoso: si guarda e non si tocca con la bocca. Dopo l’uscita ci si lava le mani.',
    lv: (lv, c) => {
      const q = (x) => [x === RAN ? 'I fiori sono piccoli, gialli e lucidi.' : x === TAR ? 'Il fiore giallo ha tanti fiorellini stretti.' : x === PAP ? 'I petali sono grandi e sottili.' : x === MAR ? 'Il centro del fiore è giallo.' : 'I fiorellini formano una pallina.', x[1], [TAR, RAN, PAP, MAR, TRI].filter((y) => y !== x).map((y) => y[1]), x[0]];
      if (lv === 1) return [
        c.testo('La chiave.', ['1. Il fiore è tutto giallo? Sì: è il tarassaco. No: vai al 2.', '2. Il fiore è rosso? Sì: è il papavero. No: vai al 3.', '3. Le foglie sono divise in tre parti? Sì: è il trifoglio bianco. No: è la margherita.']),
        c.relie('Segui la chiave e unisci.', [[TAR[0], 'la pianta A', null, TAR[1]], [PAP[0], 'la pianta B', null, PAP[1]], [TRI[0], 'la pianta C', null, TRI[1]], [MAR[0], 'la pianta D', null, MAR[1]]], 4, { min: 62, max: 80, lw: 230, rw: 200 }),
        c.q('Rispondi. Segna con una X.', [['Il fiore non è tutto giallo. Dove vai?', 'alla domanda 2', ['alla domanda 1', 'al papavero']], ['Che cosa guardi per la domanda 3?', 'le foglie', ['la radice', 'il profumo']], ['Quale fiore è rosso?', 'il papavero', ['la margherita', 'il tarassaco']]], 1),
        c.vf('Vero o falso? Cerchia V o F.', ['Una chiave è fatta di domande.', 'Con la chiave si guarda bene la pianta.', 'A ogni domanda si risponde sì o no.'], ['La chiave comincia dall’ultima domanda.', 'Per il nome basta tirare a indovinare.', 'La chiave dice quanti anni ha la pianta.'], 2)];
      if (lv === 2) return [
        c.testo('La chiave.', ['1. Il fiore è tutto giallo? Sì: vai al 2. No: vai al 3.', '2. Tanti fiorellini stretti insieme? Sì: tarassaco. No, pochi petali lucidi: ranuncolo.', '3. Il fiore è rosso? Sì: papavero. No: vai al 4.', '4. Foglie divise in tre parti? Sì: trifoglio bianco. No: margherita.']),
        c.q('Come si chiama? Segna con una X.', [RAN, TAR, PAP, MAR, TRI].map((x) => { const r = q(x); return ['Questa pianta è', r[1], r[2].filter((y) => (x === RAN ? y !== PAP[1] : x === TAR ? y !== TRI[1] : x === MAR ? y !== RAN[1] : y !== TAR[1])).slice(0, 2), r[3]]; }), 3, { figMax: 84 }),
        c.q('Rispondi. Segna con una X.', [['Quale domanda va bene per una chiave?', 'Le foglie sono pelose?', ['È una pianta bella?', 'Mi piace?']], ['Un fiore è bianco. Quale domanda salti?', 'la 2', ['la 3', 'la 4']], ['Per quale pianta bastano due domande?', 'il tarassaco', ['la margherita', 'il trifoglio bianco']]], 1),
        c.scrivi([['Come distingui il ranuncolo dal tarassaco? Scrivi la differenza.', '', 'per esempio: Il tarassaco ha tanti fiorellini stretti. Il ranuncolo ha pochi petali lucidi.'], ['Come distingui la margherita dal trifoglio bianco? Scrivi la differenza.', '', 'per esempio: Il trifoglio ha le foglie divise in tre parti. La margherita ha un grande centro giallo.']], 1)];
      return [
        c.coche('Quali domande vanno bene per una chiave? Fai due X.', ['Il bordo della foglia è liscio?', 'La foglia ha le spine?', 'Il fiore è tutto giallo?', 'Le foglie crescono a due a due?'], ['La pianta è simpatica?', 'La foglia è carina?', 'Ti piace il profumo?'], 2, 2, { cols: 2, min: 44, max: 52 }),
        { ...c.dessine('Raccogli da terra tre foglie diverse e disegnale.', ['1', '2', '3']), key: 'tre foglie con forme diverse' },
        c.scrivi([['Scrivi due domande che separano le tue tre foglie.', '', 'per esempio: La foglia ha il bordo liscio? La foglia è più lunga di un dito?'], ['Scrivi due domande con risposta sì o no per le tue foglie.', '', 'per esempio: La foglia è a punta? La foglia è divisa in più parti?']], 2),
        c.scrivi([['Una pianta non c’è nella chiave. Che cosa fai?', '', 'per esempio: La disegno e cerco il nome in un libro. Un adulto può aiutarmi con un’app.'], ['Perché non strappi la pianta per studiarla?', '', 'per esempio: Così la pianta continua a vivere e altri possono vederla.']], 2)];
    } });
  return P;
};

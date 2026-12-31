/** unit 4 of it-world-3: il corpo umano, il cibo e il riposo */
'use strict';
module.exports = (K) => {
  const P = [], GIRI = [['A', 'B', 'C', 'D', 'E'], ['C', 'E', 'A', 'B', 'D'], ['D', 'A', 'E', 'C', 'B'], ['B', 'D', 'C', 'E', 'A'], ['E', 'C', 'B', 'A', 'D']];
  /* ---- G3-215 */
  P.push({ id: 'G3-215', title: 'Lo scheletro e i muscoli: come ci muoviamo', but: 'Nomino le ossa principali, so che cosa proteggono e spiego come lavorano i muscoli.', breve: 'conoscere ossa e muscoli',
    ins: ['Guarda lo scheletro, scrivi le lettere e rispondi.', 'Unisci ogni osso al suo compito, completa e rispondi.', 'Guarda il braccio, rispondi e spiega come lavorano i muscoli.'],
    goal: 'Le ossa sostengono e proteggono il corpo. I muscoli tirano le ossa: così ci muoviamo.',
    how: ['Le ossa si toccano sul proprio corpo: testa, schiena, costole, ginocchio.', 'Prima si dice a voce che cosa c’è sotto ogni osso.', 'Si piega e si stende il braccio con una mano sul muscolo: si sente quale diventa corto e duro.'],
    talk: 'Che cosa succederebbe senza le ossa?', know: 'Un adulto ha circa 206 ossa. I muscoli sanno solo tirare: per questo lavorano spesso in coppia.',
    lv: (lv, c) => {
      if (lv === 1) { const L = GIRI[(c.no - 1) % 5]; return [
        c.grand('Guarda lo scheletro.', 'ossa', [300, 250], L, { min: 268, max: 310 }),
        c.lettres('Quale lettera ha? Scrivi.', [['il cranio', L[0], 'cranio'], ['le costole', L[1], 'costole'], ['la colonna vertebrale', L[2], 'colonna vertebrale'], ['il femore', L[3], 'femore'], ['la rotula', L[4], 'rotula']]),
        c.vf('Vero o falso? Cerchia V o F.', ['Le ossa crescono insieme a noi.', 'Le ossa rotte si possono saldare di nuovo.', 'Le ossa sostengono il corpo.'], ['Un neonato non ha ossa.', 'Le ossa si piegano come la gomma.', 'Abbiamo un solo osso.'], 3)]; }
      if (lv === 2) return [
        c.relie('Che cosa fa? Unisci con una linea.', [[null, 'il cranio', 'body parts/brain', 'protegge il cervello'], [null, 'la gabbia toracica', 'body parts/heart', 'protegge cuore e polmoni'], [null, 'il femore', '2:springa', 'porta il peso quando corri'], [null, 'la colonna vertebrale', 'su/sitzen-gut', 'tiene dritta la schiena']], 4, { min: 66, max: 86, lw: 240, rw: 330 }),
        c.buchi('Completa con le parole.', c.un([['I {muscoli} si accorciano e tirano le ossa. I {tendini} li uniscono alle ossa. Dove due ossa si incontrano c’è un’{articolazione}, come il gomito.'], ['Il ginocchio è un’{articolazione}: lì la gamba si piega. I {tendini} uniscono i muscoli alle ossa. Quando camminiamo, i {muscoli} tirano le ossa.']]), { plus: ['i denti'] }),
        c.q('Rispondi. Segna con una X.', [['Che cosa rende forti le ossa?', 'il movimento e il cibo sano', ['stare sempre seduti', 'le bibite zuccherate']], ['Quante ossa ha un adulto?', 'circa 206', ['circa 20', 'circa 2000']], ['Quale osso si muove quando mastichi?', 'la mandibola', ['la rotula', 'il femore']]], 1)];
      return [
        c.tab('Guarda il braccio nei due momenti.', ['il braccio', 'bicipite (davanti)', 'tricipite (dietro)'], [[['!t-bracciopiegato', 'piegato'], 'corto e gonfio', 'lungo e disteso'], [['!t-bracciosteso', 'steso'], 'lungo e disteso', 'corto e gonfio']], { min: 88, max: 100, cw: [170, 170] }),
        c.q('Rispondi. Segna con una X.', [['Pieghi il braccio. Quale muscolo tira?', 'il bicipite', ['il tricipite', 'nessuno dei due']], ['Stendi il braccio. Quale muscolo tira?', 'il tricipite', ['il bicipite', 'nessuno dei due']], ['Che cosa fa un muscolo quando lavora?', 'diventa più corto', ['diventa più lungo', 'diventa un osso']]], 2),
        c.scrivi([['Marta dice: «I muscoli spingono le ossa.» Correggi e spiega in due frasi.', '', 'per esempio: I muscoli non spingono, tirano le ossa. Per tornare indietro serve un altro muscolo.'], ['Perché per il braccio servono due muscoli? Spiega in due frasi.', '', 'per esempio: Un muscolo sa solo tirare. Uno piega il braccio e l’altro lo stende.']], 2),
        c.scrivi([['Che cosa fai per avere ossa forti? Scrivi due cose.', '', 'per esempio: Corro e gioco all’aperto. Mangio latte, legumi e verdura.'], ['Perché con la bici si porta il casco?', '', 'per esempio: Il cranio protegge il cervello, ma in una caduta forte serve anche il casco.']], 2)];
    } });
  /* ---- G3-216 */
  P.push({ id: 'G3-216', title: 'Il battito del cuore: a riposo e dopo la corsa', stampa: ['Il battito del cuore:', 'a riposo e dopo la corsa'], but: 'Misuro il mio battito, calcolo i battiti in un minuto e spiego perché cambiano.', breve: 'misurare il battito del cuore',
    ins: ['Calcola i battiti in un minuto. Poi rispondi.', 'Calcola i battiti in un minuto e disegna il grafico.', 'Misura il tuo battito e spiega perché cambia.'],
    goal: 'Il cuore pompa il sangue in tutto il corpo. Quando corriamo i muscoli hanno bisogno di più ossigeno e il cuore batte più in fretta.',
    how: ['Due dita sul polso, sotto il pollice, o sul collo. L’insegnante tiene il tempo: trenta secondi.', 'I battiti contati in 30 secondi si raddoppiano. Il grafico si disegna con il righello.', 'Ognuno confronta i valori solo con i propri. Chi non può correre tiene l’orologio.'],
    talk: 'Quando hai sentito il cuore battere forte?', know: 'I numeri della scheda sono di esempio. Da bambini il cuore batte più in fretta che da adulti.', safe: 'Non si preme mai su tutti e due i lati del collo insieme.',
    lv: (lv, c) => { const N = c.un([['Leonardo', 40, 70, 45], ['Aisha', 45, 65, 50], ['Tommaso', 40, 65, 50], ['Sofia', 45, 70, 50], ['Diego', 35, 60, 40]]);
      if (lv === 1) return [
        c.numeri('Conta per 30 secondi e raddoppia: quanti battiti in un minuto?', [[ '5:poulspoignet', `A riposo: ${N[1]} battiti in 30 secondi.`, N[1] * 2], ['5:poulscou', `Dopo la corsa: ${N[2]} battiti in 30 secondi.`, N[2] * 2]], { min: 170, max: 200, bw: 66, fmax: 110, unit: 'battiti' }),
        c.q('Rispondi. Segna con una X.', [['Con che cosa misuri i secondi?', 'con un orologio', ['con un righello', 'con una bilancia']], ['Quanti secondi ha un minuto?', '60', ['30', '100']], ['Con che cosa senti il battito sul polso?', 'con due dita', ['con il righello', 'con il termometro']], ['Quando il cuore batte più in fretta?', 'dopo la corsa', ['mentre dormi', 'mentre leggi']], ['Che cosa pompa il cuore?', 'il sangue', ['l’aria', 'il cibo']]], 2),
        c.vf('Vero o falso? Cerchia V o F.', ['Il cuore batte giorno e notte.', 'Il cuore è un muscolo.', 'Dopo la corsa il battito torna piano piano come prima.'], ['Il cuore si ferma quando dormiamo.', 'Il cuore è un osso.', 'Dopo la corsa il cuore batte più lentamente.'], 2)];
      if (lv === 2) { const v = [N[1] * 2, N[2] * 2, N[3] * 2]; return [
        c.tab(`Il battito di ${N[0]}. Raddoppia e scrivi.`, ['quando', 'in 30 secondi', 'in un minuto'], [['a riposo', String(N[1]), { k: v[0] }], ['subito dopo la corsa', String(N[2]), { k: v[1] }], ['dopo 5 minuti di pausa', String(N[3]), { k: v[2] }]], { min: 48, max: 60 }),
        { ...c.grand('Disegna le tre colonne del grafico: battiti in un minuto.', 'colonne', [440, 224], { lab: ['a riposo', 'dopo la corsa', 'dopo la pausa'], val: v, vuote: [0, 1, 2], max: 160, passo: 20, sotto: 10 }, { min: 224, max: 260 }), plain: false, key: `a riposo ${v[0]} · dopo la corsa ${v[1]} · dopo la pausa ${v[2]}` },
        c.q('Rispondi. Segna con una X.', [['Che cosa succede durante la pausa?', 'il battito scende', ['il battito sale', 'il cuore si ferma']], ['Quando il battito è più alto?', 'subito dopo la corsa', ['a riposo', 'dopo la pausa']]], 1),
        c.forse(c.scrivi([['Perché si conta sempre per lo stesso tempo?', '', 'per esempio: Perché così i numeri si possono confrontare.']], 1))]; }
      return [
        c.tab('Conta per 30 secondi e raddoppia. Scrivi le tue misure.', ['quando', 'in 30 secondi', 'in un minuto'], [['a riposo', { v: 1 }, { v: 1 }], ['dopo 20 salti', { v: 1 }, { v: 1 }], ['dopo 5 minuti di pausa', { v: 1 }, { v: 1 }]], { min: 46, max: 56 }),
        c.q('Rispondi. Segna con una X.', [['Perché il cuore batte più in fretta quando corri?', 'i muscoli chiedono più ossigeno', ['i piedi fanno rumore', 'fuori fa freddo']], ['Che cosa diventa più veloce insieme al battito?', 'il respiro', ['la crescita dei capelli', 'la digestione']], ['Che cosa porta il sangue ai muscoli?', 'ossigeno e zuccheri', ['polvere', 'sapone']]], 1),
        c.scrivi([['Confronta le tue misure: scrivi due frasi con più e meno.', '', 'per esempio: Dopo i salti il battito è più veloce. Dopo la pausa è meno veloce, quasi come prima.']], 2),
        c.scrivi([['Le tue misure sono diverse da quelle di un compagno. È un errore? Perché?', '', 'per esempio: Non è un errore, perché ogni corpo è diverso.'], ['Perché dopo la corsa respiri anche più in fretta?', '', 'per esempio: Perché il corpo ha bisogno di più ossigeno, che entra con l’aria.']], 2)];
    } });
  /* ---- G3-023 */
  P.push({ id: 'G3-023', title: 'La respirazione: il viaggio dell’aria', but: 'Descrivo il viaggio dell’aria nel corpo e che cosa succede quando inspiro ed espiro.', breve: 'descrivere la respirazione',
    ins: ['Guarda il disegno, scrivi le lettere e rispondi.', 'Inspiro o espiro? Cerchia, poi guarda il modello.', 'Leggi la tabella dei respiri, confronta e spiega.'],
    goal: 'L’aria entra dal naso, passa nella trachea e nei bronchi e arriva ai polmoni. Il diaframma li aiuta a riempirsi e a svuotarsi.',
    how: ['Le mani sulle costole: si sente il torace che si allarga e si stringe.', 'Il modello si costruisce con mezza bottiglia, una cannuccia, un palloncino e un palloncino tagliato.', 'I respiri si contano a coppie: uno respira normale, l’altro conta per un minuto.'],
    talk: 'Quando ti accorgi di respirare?', know: 'Il naso scalda, bagna e pulisce l’aria. I numeri della scheda sono di esempio.', safe: 'Non si trattiene il respiro per gara.',
    lv: (lv, c) => {
      if (lv === 1) { const L = GIRI[(c.no + 1) % 5]; return [
        c.grand('Guarda il disegno.', 'respiro', [300, 230], L, { min: 246, max: 290 }),
        c.lettres('Quale lettera ha? Scrivi.', [['il naso', L[0], 'naso'], ['la trachea', L[1], 'trachea'], ['i bronchi', L[2], 'bronchi'], ['i polmoni', L[3], 'polmoni'], ['il diaframma', L[4], 'diaframma']]),
        c.q('Rispondi. Segna con una X.', [['L’aria entra dal naso. Dove passa subito dopo la gola?', 'nella trachea', ['nel diaframma', 'nello stomaco']], ['Quanti polmoni abbiamo?', 'due', ['uno', 'quattro']], ['Quale gas dell’aria serve al corpo?', 'l’ossigeno', ['il vapore', 'il fumo']], ['Che cosa fanno i polmoni quando entra l’aria?', 'si gonfiano', ['si svuotano', 'si fermano']]], 2)]; }
      if (lv === 2) return [
        c.tri('Quando succede? Cerchia.', ['inspiro', 'espiro'], [['L’aria entra.', 'Il torace si allarga.', 'I polmoni si gonfiano.', 'Annuso un fiore.'], ['L’aria esce.', 'Il torace si stringe.', 'I polmoni si svuotano.', 'Soffio su una candela.']], 4, { min: 46, max: 58 }),
        { ...c.testo('Guarda il modello.', ['Quando tiro giù il palloncino tagliato, il palloncino dentro la bottiglia si gonfia. Quando lo lascio, si sgonfia.'], '!t-modello', { size: 96 }) },
        c.relie('Che cosa rappresenta? Unisci con una linea.', [[null, 'il palloncino dentro la bottiglia', null, 'il polmone'], [null, 'il palloncino tagliato', null, 'il diaframma'], [null, 'la cannuccia', null, 'la trachea'], [null, 'la bottiglia', null, 'il torace']], 4, { min: 44, max: 58, lw: 320, rw: 200 }),
        c.forse(c.q('Rispondi. Segna con una X.', [['Che cosa succede quando il diaframma si abbassa?', 'entra l’aria', ['esce l’aria', 'si ferma il cuore']]], 1))];
      const [n, a, b] = c.un([['Ioana', 20, 36], ['Matteo', 18, 34], ['Chen', 22, 40], ['Emma', 19, 35], ['Samir', 21, 38]]);
      return [
        c.tab(`I respiri di ${n} in un minuto.`, ['quando', 'respiri in un minuto'], [['a riposo', String(a)], ['dopo 20 salti', String(b)]], { min: 44, max: 52 }),
        c.numeri('Calcola.', [[null, `Quanti respiri in più fa ${n} dopo i salti?`, b - a]], { unit: 'respiri', min: 64, max: 80, bw: 66 }),
        c.scrivi([['Confronta i respiri a riposo e dopo i salti: scrivi due frasi.', '', `per esempio: Dopo i salti ${n} respira più in fretta. A riposo fa ${a} respiri, dopo i salti ${b}.`], ['Perché dopo i salti si respira di più? Spiega in due frasi.', '', 'per esempio: I muscoli hanno lavorato. Il corpo ha bisogno di più ossigeno.']], 2),
        c.scrivi([['Perché è meglio respirare con il naso? Scrivi due motivi.', '', 'per esempio: Il naso scalda l’aria. I peli del naso fermano la polvere.'], ['Perché il fumo di sigaretta fa male ai polmoni?', '', 'per esempio: Il fumo sporca i polmoni. L’ossigeno passa con più fatica.']], 2),
        c.scrivi([['Come rendete pulita l’aria della classe? Scrivi un’idea.', '', 'per esempio: Apriamo le finestre a ricreazione, così entra aria pulita.'], ['Dove respiri aria buona? Scrivi un luogo e il perché.', '', 'per esempio: Nel bosco, perché ci sono molti alberi e nessuna auto.']], 1)];
    } });
  /* ---- G3-217 */
  P.push({ id: 'G3-217', title: 'La digestione: il viaggio di un boccone', but: 'Metto in ordine il viaggio del cibo e so che cosa succede in ogni tappa.', breve: 'raccontare la digestione',
    ins: ['Guarda il disegno, scrivi le lettere e rispondi.', 'Che cosa succede in ogni tappa? Unisci e completa.', 'Racconta il viaggio di un pezzo di pane e spiega la prova.'],
    goal: 'Il cibo passa per bocca, esofago, stomaco e intestino. Lungo il viaggio si trasforma e le sostanze buone passano nel sangue.',
    how: ['Con il dito si segue il viaggio dall’alto in basso e si dice il nome di ogni tappa.', 'Un filo di lana lungo come l’intestino tenue di un adulto, circa sei metri, stupisce tutti.', 'La prova del pane si fa con un pezzetto senza sale: si mastica a lungo e si aspetta prima di inghiottire.'],
    talk: 'Perché è meglio mangiare con calma?', know: 'Il cibo resta nello stomaco alcune ore. L’intestino tenue di un adulto è lungo circa sei metri.', safe: 'Alla prova del pane non partecipa chi ha allergie o celiachia, oppure usa pane adatto.',
    lv: (lv, c) => {
      if (lv === 1) { const L = GIRI[(c.no + 2) % 5]; return [
        c.grand('Guarda il disegno.', 'digerente', [300, 250], L, { min: 262, max: 300 }),
        c.lettres('Quale lettera ha? Scrivi.', [['la bocca', L[0], 'bocca'], ['l’esofago', L[1], 'esofago'], ['lo stomaco', L[2], 'stomaco'], ['l’intestino tenue', L[3], 'intestino tenue'], ['l’intestino crasso', L[4], 'intestino crasso']]),
        c.q('Rispondi. Segna con una X.', [['Dove comincia la digestione?', 'in bocca', ['nello stomaco', 'nel cuore']], ['Che cosa spezza il cibo?', 'i denti', ['le labbra', 'le costole']], ['Che cosa bagna il cibo in bocca?', 'la saliva', ['il sangue', 'il sudore']], ['Quale parte è lunga circa sei metri?', 'l’intestino tenue', ['l’esofago', 'la lingua']]], 2)]; }
      if (lv === 2) return [
        c.relie('Che cosa succede? Unisci con una linea.', [[null, 'la bocca', null, 'I denti spezzano il cibo.'], [null, 'lo stomaco', '2:magsack', 'Il cibo si mescola con i succhi acidi.'], [null, 'l’intestino tenue', null, 'Le sostanze buone passano nel sangue.'], [null, 'l’intestino crasso', null, 'Il corpo riprende l’acqua.']].map(([a, b, , d]) => [a, b, null, d]), 4, { min: 52, max: 70, lw: 220, rw: 370 }),
        c.buchi('Completa con le parole.', c.un([['Mastico il pane e la {saliva} lo bagna. Il boccone scende nell’{esofago} e arriva nello stomaco. Nello stomaco forti {muscoli} mescolano tutto.'], ['Nello stomaco i {muscoli} mescolano il cibo. Prima però il boccone è passato nell’{esofago}. In bocca lo aveva bagnato la {saliva}.']]), { plus: ['il naso'] }),
        c.q('Rispondi. Segna con una X.', [['Perché si mastica bene?', 'lo stomaco lavora meno', ['il cibo diventa freddo', 'i denti crescono']], ['Che cosa esce dal corpo alla fine?', 'quello che non serve', ['le vitamine', 'il sangue']], ['Che cosa aiuta l’intestino a lavorare bene?', 'acqua, frutta e verdura', ['solo caramelle', 'stare sempre fermi']]], 1),
        c.forse(c.scrivi([['Che cosa mangi che aiuta l’intestino?', '', 'per esempio: Mangio insalata, mele e pane integrale.']], 1))];
      return [
        { ...c.testo('Leggi.', ['La classe fa una prova: tutti masticano a lungo un pezzetto di pane. All’inizio il pane non è dolce, dopo un minuto diventa un po’ dolce.'], '2:brod', { size: 74 }) },
        c.q('Rispondi. Segna con una X.', [['Perché il pane diventa dolce?', 'la saliva comincia a trasformarlo', ['c’è zucchero sul banco', 'la lingua si stanca']]], 1),
        c.scrivi([['Racconta il viaggio del pezzo di pane in cinque frasi, dalla bocca in poi.', 'Sono un pezzo di pane.', 'per esempio: In bocca i denti mi spezzano e la saliva mi bagna. Scendo nell’esofago. Nello stomaco mi mescolo con i succhi. Nell’intestino tenue una parte di me passa nel sangue. Quello che non serve arriva nell’intestino crasso ed esce.']], 5),
        c.scrivi([['Perché non si corre appena finito di mangiare?', '', 'per esempio: Perché il corpo lavora per digerire e può venire mal di pancia.'], ['Che cosa succede se mangi troppo in fretta?', '', 'per esempio: Mastico poco e lo stomaco fa più fatica.']], 1)];
    } });
  /* ---- G3-086 */
  P.push({ id: 'G3-086', title: 'Le difese del corpo contro i microbi', but: 'So quali difese ha il corpo contro polvere e microbi e che cosa posso fare per aiutarlo.', breve: 'conoscere le difese del corpo',
    ins: ['Quale difesa entra in azione? Unisci e rispondi.', 'Difesa fuori o dentro il corpo? Segna e completa.', 'Leggi, metti in ordine che cosa si fa e spiega.'],
    goal: 'La pelle, le lacrime, la saliva e i peli del naso fermano i microbi fuori. I globuli bianchi li combattono dentro il corpo.',
    how: ['Si guarda la pelle della mano con la lente: dove sono le pieghe, i peli, i piccoli tagli?', 'Prima si chiede: siamo fuori o dentro il corpo?', 'I passi si recitano con un cerotto vero.'],
    talk: 'Che cosa fa il tuo corpo quando hai il raffreddore?', know: 'La febbre aiuta il corpo a combattere i microbi. I vaccini insegnano ai globuli bianchi a riconoscerli prima.', safe: 'Il sangue di un compagno non si tocca: si chiama un adulto.',
    lv: (lv, c) => {
      if (lv === 1) return [
        c.relie('Quale difesa aiuta? Unisci con una linea.', [[null, 'Respiro aria piena di polvere.', null, 'i peli del naso'], [null, 'Un moscerino va nell’occhio.', null, 'le lacrime'], [null, 'Una briciola va di traverso.', null, 'la tosse'], ['5:plaiegenou', 'Il ginocchio è graffiato.', null, 'la crosta']].map(([, a, , b]) => [null, a, null, b]), 4, { min: 58, max: 76, lw: 330, rw: 210 }),
        c.q('Rispondi. Segna con una X.', [['Qual è la difesa più grande del corpo?', 'la pelle', ['le unghie', 'i capelli']], ['Dove combattono i globuli bianchi?', 'nel sangue', ['nelle scarpe', 'nei capelli']], ['Come sono i microbi?', 'piccolissimi', ['grandi come formiche', 'pesanti come sassi']], ['Che cosa portano via l’acqua e il sapone?', 'i microbi', ['la pelle', 'le ossa']], ['Quale di questi è un microbo?', 'un batterio', ['una formica', 'un granello di sabbia']]], 2),
        c.vf('Vero o falso? Cerchia V o F.', ['Il corpo si difende anche di notte.', 'Lo starnuto manda fuori la polvere.', 'La saliva difende il corpo.'], ['La crosta va staccata subito.', 'I microbi esistono solo d’inverno.', 'Tutti i microbi sono cattivi.'], 2)];
      if (lv === 2) return [
        /* the white blood cells are asked for in the text below, so they do not stand here; three of the five outer defences, others in every copy */
        c.tri('Dove lavora la difesa? Segna con una X.', ['fuori', 'dentro'], [[0, 1, 2, 3, 4].map((i) => ['la pelle', 'i peli del naso', 'la crosta', 'le lacrime', 'le ciglia'][(i + c.no) % 5]), ['la febbre', 'gli anticorpi']], 5, { table: true, min: 44, max: 52, colW: 90, seat: { rows: [[0, 1, 0, 0, 1], [1, 0, 0, 1, 0], [0, 0, 1, 0, 1], [1, 0, 1, 0, 0], [0, 1, 0, 1, 0]], first: 3 } }),
        c.buchi('Completa con le parole.', c.un([['Se un microbo passa attraverso un taglio, arrivano i globuli {bianchi}. A volte il corpo si scalda: viene la {febbre}. Il {vaccino} prepara le difese prima della malattia.'], ['Il {vaccino} insegna al corpo a riconoscere un microbo. Quando il corpo combatte, può venire la {febbre}. I microbi li combattono i globuli {bianchi}.']]), { plus: ['il cerotto'] }),
        c.q('Rispondi. Segna con una X.', [['Che cosa aiuta le difese?', 'dormire abbastanza', ['mangiare solo dolci', 'saltare la merenda']], ['Dove si starnutisce?', 'nel fazzoletto o nel gomito', ['nella mano', 'verso i compagni']], ['Quando si lavano le mani?', 'prima di mangiare', ['solo la domenica', 'mai a scuola']]], 1)];
      return [
        { ...c.testo('Leggi.', [`${c.un(['Emma', 'Omar', 'Matteo', 'Ioana', 'Giulia'])} cade in cortile e si graffia il ginocchio. Lo dice subito alla maestra. Poi lavano il graffio con acqua e sapone, lo asciugano con una garza e mettono il cerotto.`], '5:plaiegenou', { size: 84 }) },
        c.etapes('Che cosa si fa con un graffio? Scrivi i numeri da 1 a 4.', [[null, 'Si chiama un adulto.', 'adulto'], [null, 'Si lava il graffio con acqua e sapone.', 'acqua e sapone'], [null, 'Si asciuga con una garza pulita.', 'garza'], [null, 'Si mette il cerotto.', 'cerotto']], { min: 44, max: 54 }),
        c.scrivi([['Perché non si stacca la crosta? Spiega in due frasi.', '', 'per esempio: La crosta chiude la ferita. Se la stacco, possono entrare i microbi.'], ['Perché un graffio va lavato? Spiega in due frasi.', '', 'per esempio: Il sapone porta via la terra e i microbi. Così la ferita guarisce bene.']], 2),
        c.scrivi([['Come aiuti le tue difese? Scrivi due cose che fai.', '', 'per esempio: Dormo abbastanza. Mi lavo le mani prima di mangiare.'], ['A che cosa serve il vaccino? Spiega in due frasi.', '', 'per esempio: Il vaccino fa conoscere il microbo al corpo. Così i globuli bianchi sono già pronti.']], 2)];
    } });
  /* ---- G3-419 */
  P.push({ id: 'G3-419', title: 'Leggere l’etichetta degli alimenti', but: 'Trovo sull’etichetta scadenza, peso, ingredienti e zuccheri e uso queste notizie per scegliere.', breve: 'leggere un’etichetta',
    ins: ['Leggi l’etichetta e rispondi alle domande.', 'Metti in ordine gli ingredienti e decidi chi può mangiare i biscotti.', 'Confronta le due etichette e spiega che cosa scegli.'],
    goal: 'L’etichetta dice che cosa c’è dentro, quanto pesa e fino a quando si mangia. Gli ingredienti sono in ordine: il primo è quello che pesa di più.',
    how: ['Si portano confezioni vuote e si cercano le stesse notizie.', 'Sulle confezioni vere gli allergeni sono in evidenza, in maiuscolo o in neretto: chi ha un’allergia li cerca per primi.', 'Si confronta sempre la stessa quantità: 100 grammi.'],
    talk: 'Quale notizia dell’etichetta è più importante per te? Perché?', know: 'Le etichette della scheda sono inventate. «Da consumare entro» è un limite di sicurezza; «preferibilmente entro» riguarda la qualità.',
    lv: (lv, c) => { const E = { nome: 'Biscotti dei Tre Scoiattoli', ing: ['farina di FRUMENTO, zucchero, BURRO,', 'UOVA, NOCCIOLE, sale'], peso: '300 g', data: '03/2028', zuc: '22 g' };
      const card = (h) => c.grand(h, 'etichetta', [440, 172], E, { min: 172, max: 214 });
      if (lv === 1) return [
        card('Leggi l’etichetta inventata.'),
        c.q('Che cosa dice l’etichetta? Segna con una X.', [['Quanto pesa la confezione?', '300 g', ['22 g', '100 g']], ['Fino a quando i biscotti sono al meglio?', 'marzo 2028', ['marzo 2022', 'gennaio 2030']], ['Quale ingrediente c’è?', 'le nocciole', ['le mandorle', 'il miele']], ['Quanti grammi di zuccheri ci sono in 100 g?', '22 g', ['300 g', '3 g']], ['Quale ingrediente è scritto per primo?', 'la farina', ['lo zucchero', 'il sale']]], 3),
        c.vf('Vero o falso? Cerchia V o F.', ['In questi biscotti ci sono le uova.', 'La data è sull’etichetta.', 'L’etichetta dice il peso.'], ['In questi biscotti c’è anche il cioccolato.', 'L’etichetta dice chi ha comprato i biscotti.', 'Gli ingredienti sono scritti a caso.'], 2)];
      if (lv === 2) return [
        card('Leggi l’etichetta inventata. Il primo ingrediente è quello che pesa di più.'),
        c.etapes('Dall’ingrediente che pesa di più: scrivi i numeri da 1 a 4.', [[null, 'la farina', 'farina'], [null, 'lo zucchero', 'zucchero'], [null, 'il burro', 'burro'], [null, 'le uova', 'uova']], { min: 44, max: 54, cols: 2 }),
        c.tri('Può mangiare questi biscotti? Cerchia.', ['sì', 'no'], [['Elif non mangia carne.', 'Marco è allergico alle fragole.', 'Lina è allergica al pesce.'], ['Emma è allergica al latte.', 'Diego è allergico alle nocciole.', 'Chiara è celiaca: non può mangiare il frumento.', 'Yusuf è allergico alle uova.']], 4, { min: 46, max: 56 }),
        c.scrivi([['Perché chi ha un’allergia legge sempre l’etichetta?', '', 'per esempio: Perché anche un ingrediente in piccola quantità può farlo stare male.'], ['Che cosa controlla chi è allergico al latte? Scrivi due ingredienti.', '', 'per esempio: Controlla se ci sono il burro e la panna, perché si fanno con il latte.']], 1)];
      return [
        c.tab('Due etichette inventate: valori per 100 g.', ['prodotto', 'zuccheri', 'sale', 'fibre'], [['biscotti alle nocciole', '22 g', '1 g', '3 g'], ['cracker integrali', '3 g', '2 g', '8 g']], { min: 46, max: 56 }),
        c.q('Confronta. Segna con una X.', [['Quale prodotto ha meno zuccheri?', 'i cracker', ['i biscotti']], ['Quanti grammi di zuccheri in più hanno i biscotti?', '19 g', ['25 g', '22 g']], ['Quale prodotto ha più fibre?', 'i cracker', ['i biscotti']]], 2),
        c.q('Le due scritte. Segna con una X.', [['Quale data non si può superare?', '«da consumare entro»', ['«preferibilmente entro»']], ['Che cosa vuol dire «preferibilmente entro»?', 'dopo è meno buono, ma si controlla', ['dopo è sempre velenoso', 'prima non si può aprire']]], 1),
        c.scrivi([['Che cosa scegli per la merenda di ogni giorno? Spiega con i numeri.', 'Scelgo', 'per esempio: Scelgo i cracker, perché hanno 3 g di zuccheri e più fibre. I biscotti li mangio ogni tanto.']], 2),
        c.scrivi([['Scrivi una domanda gentile a chi produce i biscotti.', '', 'per esempio: Buongiorno, da dove vengono le vostre nocciole?']], 1)];
    } });
  /* ---- G3-604 */
  P.push({ id: 'G3-604', title: 'Sonno e schermi: confronto due serate', but: 'Leggo due serate, calcolo le ore di sonno e di schermo e trovo cambiamenti utili.', breve: 'confrontare sonno e schermi',
    ins: ['Leggi le due serate, calcola le ore di sonno e rispondi.', 'Colora le ore di schermo e di sonno. Poi confronta.', 'Cambia la serata di Mattia e spiega perché.'],
    goal: 'Il corpo cresce e la mente riposa mentre dormiamo. La luce e i giochi agitati prima di dormire tengono svegli.',
    how: ['L’orario si legge riga per riga: che cosa fa Sofia alle 18?', 'Una casella vale un’ora. Prima si conta, poi si colora.', 'Si parla di Sofia e Mattia, non delle famiglie dei bambini.'],
    talk: 'Che cosa ti aiuta ad addormentarti?', know: 'Sofia e Mattia sono inventati. Tra 6 e 12 anni servono in media da 9 a 12 ore di sonno.',
    lv: (lv, c) => { const S = c.un([['parco', 'compiti'], ['compiti', 'parco'], ['calcio', 'compiti'], ['compiti', 'danza'], ['coro', 'compiti']]), FA = { parco: 'è al parco', compiti: 'fa i compiti', calcio: 'gioca a calcio', danza: 'va a danza', coro: 'canta nel coro' }, SV = c.un([7, 6, 7, 6, 7]); const orario = (h) => c.tab(h, ['', 'ore 17', 'ore 18', 'ore 19', 'ore 20', 'ore 21', 'ore 22'], [['Sofia', S[0], S[1], 'cena', 'gioco', 'dorme', 'dorme'], ['Mattia', 'tablet', 'tablet', 'cena', 'tablet', 'tablet', 'dorme']], { min: 46, max: 58, cw: 88 });
      if (lv === 1) return [
        orario('Leggi le due serate.'),
        c.numeri(`Tutti e due si svegliano alle ${SV}. Quante ore dormono?`, [[null, 'Sofia si addormenta alle 21.', SV + 3], [null, 'Mattia si addormenta alle 22.', SV + 2]], { unit: 'ore', min: 72, max: 96, bw: 62 }),
        c.q('Leggi l’orario e segna con una X.', [['Che cosa fa Sofia alle 17?', FA[S[0]], [FA[S[1]], 'guarda il tablet']], ['Che cosa fanno tutti e due alle 19?', 'cenano', ['dormono', 'giocano']], ['A che ora Sofia fa i compiti?', S[0] === 'compiti' ? 'alle 17' : 'alle 18', ['alle 20', S[0] === 'compiti' ? 'alle 18' : 'alle 17']], ['Che cosa fa Mattia alle 21?', 'usa il tablet', ['dorme', 'cena']], ['Chi si addormenta prima?', 'Sofia', ['Mattia', 'nessuno dei due']]], 2),
        c.vf('Vero o falso? Cerchia V o F.', ['Mentre dormi il corpo cresce.', 'La luce forte tiene svegli.', 'Un libro calmo aiuta ad addormentarsi.'], ['Dormire è tempo perso.', 'I bambini dormono meno degli adulti.', 'Un gioco agitato fa venire sonno.'], 2)];
      if (lv === 2) return [
        orario('Leggi le due serate. Tutti e due si svegliano alle 7.'),
        c.barre('Una casella vale un’ora. Colora.', [['Sofia, schermo', 0], ['Mattia, schermo', 4]].slice(1).concat([['Mattia, sonno', 9], ['Sofia, sonno', 10]]), { max: 12, min: 40, top: 50 }),
        c.q('Confronta. Segna con una X.', [['Quante ore di sonno in più ha Sofia?', '1 ora', ['3 ore', '4 ore']], ['Quante ore di schermo ha Sofia?', 'nessuna', ['1 ora', '4 ore']], ['Quando Mattia non usa il tablet?', 'durante la cena', ['alle 18', 'alle 20']]], 2),
        c.scrivi([['Che cosa è diverso nelle due serate? Scrivi due frasi.', '', 'per esempio: Mattia usa il tablet per quattro ore, Sofia non lo usa. Sofia dorme un’ora in più.'], ['Quale serata riposa di più? Spiega in due frasi.', '', 'per esempio: Quella di Sofia, perché dorme dieci ore. Prima di dormire non guarda schermi.']], 2)];
      return [
        orario('Leggi le due serate.'),
        c.scrivi([['Fai due cambiamenti nella serata di Mattia. Che cosa cambi e a che ora?', '', 'per esempio: Alle 17 Mattia va al parco. Alle 21 spegne il tablet e legge un libro.']], 2),
        c.scrivi([['Perché i tuoi cambiamenti aiutano Mattia? Scrivi due motivi.', '', 'per esempio: All’aperto si muove e si stanca. Senza la luce dello schermo si addormenta prima.']], 2),
        c.tri('Aiuta gli occhi e la schiena? Cerchia.', ['sì', 'no'], [['guardare lontano ogni tanto', 'stare seduti dritti', 'fare una pausa', 'tenere accesa la luce della stanza'], ['stare al buio con lo schermo', 'tenere lo schermo vicino al naso', 'non muoversi per due ore']], 3, { min: 46, max: 56 }),
        c.forse(c.scrivi([['Scrivi una regola sugli schermi che vale per tutta la famiglia.', '', 'per esempio: A tavola nessuno usa il telefono, nemmeno gli adulti.']], 1))];
    } });
  return P;
};

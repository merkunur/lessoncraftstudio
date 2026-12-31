/** unit 8 of it-world-3: carta d'identità, mimetismo, rete del bosco, inverno, lupo e cane, costa rocciosa */
'use strict';
module.exports = (K) => {
  const P = [];
  /* ---- G3-119 */
  P.push({ id: 'G3-119', title: 'Ricerca sugli animali: la carta d’identità', stampa: ['Ricerca sugli animali:', 'la carta d’identità'], but: 'Cerco i dati in un testo e completo la carta d’identità di un animale, con la fonte.', breve: 'fare la carta d’identità di un animale',
    ins: ['Leggi il testo della salamandra e segna le risposte.', 'Leggi e completa la carta d’identità del riccio.', 'Prepara la carta di un animale che vive vicino a te.'],
    goal: 'Una carta d’identità raccoglie i dati più importanti in poche parole: classe, corpo, misura, casa, cibo, abitudini.',
    how: ['Il dito indica nel testo la riga con la risposta.', 'Nella carta si scrivono parole chiave, non frasi intere.', 'La fonte si scrive sempre: titolo del libro o nome del sito, con un adulto.'],
    talk: 'Quale animale hai visto questa settimana?', know: 'La salamandra pezzata è un anfibio: i piccoli crescono nell’acqua. I suoi colori dicono «non mangiarmi». Il riccio è protetto dalla legge.', safe: 'Gli animali selvatici si guardano senza toccarli.',
    lv: (lv, c) => {
      if (lv === 1) return [
        c.testo('Leggi.', ['La salamandra pezzata è un anfibio. È lunga da 15 a 20 centimetri. La sua pelle è umida, nera con macchie gialle. Vive nei boschi umidi, vicino ai ruscelli. Di giorno sta nascosta sotto le foglie o le pietre. Esce di notte o quando piove e cerca lombrichi e insetti. I suoi piccoli crescono nell’acqua.'], '!t-salamandra', { size: 110 }),
        c.q('Cerca nel testo. Segna con una X.', [['A quale classe appartiene?', 'agli anfibi', ['ai mammiferi', 'ai pesci']], ['Di che colore è?', 'nera e gialla', ['verde e rossa', 'tutta nera']], ['Quando esce?', 'di notte o con la pioggia', ['a mezzogiorno con il sole', 'quando nevica']], ['Che cosa mangia?', 'lombrichi e insetti', ['foglie, semi e frutti', 'solo pesci']], ['Dove vive?', 'nei boschi umidi', ['nel deserto caldo', 'in mare']]], 4),
        c.vf('Vero o falso? Cerchia V o F.', ['La salamandra ha la pelle umida.', 'È più corta di un righello da 30 centimetri.', 'I piccoli crescono nell’acqua.'], ['La salamandra ha le penne.', 'La salamandra è lunga un metro.'], 2)];
      if (lv === 2) return [
        c.testo('Leggi.', ['Il riccio è un mammifero: la mamma allatta i piccoli. È lungo circa 25 centimetri e ha il dorso coperto di aculei. Vive nei boschi, nelle siepi e nei giardini. Di giorno dorme, di notte cerca insetti, lombrichi e lumache. In inverno va in letargo in un nido di foglie. Se ha paura, si chiude a palla.'], 'forest creatures/hedgehog', { size: 100 }),
        c.tab('Completa la carta d’identità con parole del testo.', ['nome', 'il riccio'], c.un([[['classe', '?mammiferi'], ['lunghezza', '?circa 25 cm'], ['che cosa mangia', '?insetti, lombrichi, lumache'], ['quando è attivo', '?di notte'], ['in inverno', '?va in letargo']], [['classe', '?mammiferi'], ['sul dorso', '?aculei'], ['dove vive', '?boschi, siepi, giardini'], ['che cosa mangia', '?insetti, lombrichi, lumache'], ['come si difende', '?si chiude a palla']]]).map(([a, b]) => [a, { k: b.slice(1), w: 400 }]), { min: 46, max: 54, cw: 420 }),
        c.q('Vertebrato o invertebrato? Segna con una X.', [['Il riccio ha la colonna vertebrale. È un animale', 'vertebrato', ['invertebrato']], ['Il lombrico non ha ossa. È un animale', 'invertebrato', ['vertebrato']]], 1)];
      return [
        c.tab('Il tuo animale: completa la carta d’identità.', ['carta d’identità', ''], ['nome', 'classe', 'misura', 'dove vive', 'che cosa mangia', 'una cosa curiosa', 'fonte: libro o sito'].map((a) => [a, { v: 1 }]), { min: 42, max: 54, cw: 420, cle: 'risposta personale, per esempio: il merlo · uccelli · circa 25 cm · boschi, parchi e giardini · vermi, insetti e bacche · il maschio ha il becco giallo · titolo del libro' }),
        c.scrivi([['Quale domanda ti resta? Scrivi quello che non hai trovato.', '', 'per esempio: Non ho trovato quanti anni vive il merlo.'], ['Perché scrivi anche la fonte? Spiega.', '', 'per esempio: Così un’altra persona può controllare se i dati sono giusti.'], ['Dove hai cercato i dati? Racconta.', '', 'per esempio: In un libro della biblioteca e sul sito di un parco.']], 1),
        c.scrivi([['Presenta il tuo animale alla classe in tre frasi.', '', 'per esempio: Il merlo è un uccello. Vive anche nei giardini della città. Il maschio è nero con il becco giallo.'], ['Scrivi tre domande sul tuo animale per i compagni.', '', 'per esempio: Che cosa mangia il merlo? Dove fa il nido? Di che colore è il becco del maschio?']], 3)];
    } });
  /* ---- G3-598 */
  P.push({ id: 'G3-598', title: 'Il mimetismo: gli animali che si nascondono', but: 'Trovo gli animali mimetizzati e spiego perché il colore giusto aiuta a vivere.', breve: 'capire il mimetismo',
    ins: ['Trova gli animali nascosti e unisci.', 'Dove si nasconde bene ogni animale? Unisci e rispondi.', 'Leggi il gioco degli stecchini e spiega.'],
    goal: 'Mimetizzarsi vuol dire somigliare all’ambiente: chi si vede poco viene mangiato meno o riesce a cacciare meglio.',
    how: ['Si guarda in silenzio per un minuto, partendo da un angolo.', 'Si parla di colore, forma e immobilità: servono tutte e tre.', 'Il gioco si fa nel prato: venti stecchini verdi e venti rossi, un minuto di tempo. Alla fine si raccolgono tutti.'],
    talk: 'Con quali vestiti ti nasconderesti in un bosco d’autunno?', know: 'La vespa fa il contrario: con il giallo e il nero avverte «pungo». I numeri del gioco sono di esempio.',
    lv: (lv, c) => {
      if (lv === 1) return [
        c.relie('Chi si nasconde? Unisci.', [['5:cachphasme', '', null, 'l’insetto stecco tra i rami'], ['5:cachsole', '', null, 'la sogliola sulla sabbia'], ['5:cachpapillon', '', null, 'la falena sul tronco'], ['5:cachgrenouille', '', null, 'la raganella tra l’erba'], ['5:cachlievre', '', null, 'la lepre nel campo']], 5, { min: 70, max: 84, lw: 150, rw: 280 }),
        c.q('Rispondi. Segna con una X.', [['Che cosa vuol dire mimetizzarsi?', 'somigliare all’ambiente', ['correre veloce', 'fare rumore']], ['Perché un animale mimetizzato sta fermo?', 'così si vede poco', ['così ha più caldo', 'così mangia il legno']], ['Dove si vede poco un insetto verde?', 'tra le foglie', ['sulla neve', 'sulla sabbia']]], 1),
        c.vf('Vero o falso? Cerchia V o F.', ['Anche alcuni pesci si mimetizzano.', 'Il mimetismo aiuta chi caccia.', 'Una farfalla può somigliare a una foglia secca.'], ['Il mimetismo serve a fare amicizia.', 'Un animale rosso si nasconde bene nell’erba.'], 2)];
      if (lv === 2) return [
        c.relie('Dove si nasconde bene? Unisci.', [[null, 'l’insetto stecco', null, 'tra i rametti sottili'], [null, 'la raganella', null, 'tra le foglie verdi'], [null, 'la falena marrone', null, 'sulla corteccia di un albero'], [null, 'la sogliola', null, 'sul fondo di sabbia'], [null, 'il geco grigio', null, 'su un muro di pietra']], 5, { min: 56, max: 68, lw: 280, rw: 260 }),
        c.buchi('Completa con le parole.', c.un([['La lepre variabile è bruna d’estate e {bianca} d’inverno. Così il suo colore somiglia alla {neve}. Chi la caccia la vede {poco}.'], ['D’inverno sui monti c’è la {neve}. La lepre variabile diventa {bianca} e si vede {poco}. In estate è di nuovo bruna.']]), { plus: ['verde'] }),
        c.scrivi([['La vespa è gialla e nera e si vede bene. Perché è utile per lei?', '', 'per esempio: I colori forti avvertono che la vespa punge. Così gli altri animali la lasciano in pace.'], ['Anche chi caccia si mimetizza. Perché gli è utile?', '', 'per esempio: La preda non lo vede arrivare. Così riesce a prenderla.']], 2)];
      const [r, v] = c.un([[16, 7], [17, 8], [15, 6], [18, 9], [14, 5]]);
      return [
        { ...c.testo('Il gioco degli stecchini.', [`La classe sparge nell’erba 20 stecchini rossi e 20 verdi. In un minuto i bambini trovano ${r} stecchini rossi e ${v} verdi.`], '!t-stecchini', { size: 90 }) },
        c.numeri('Calcola.', [[null, 'Quanti stecchini verdi restano nell’erba?', 20 - v], [null, 'Quanti rossi restano?', 20 - r]], { min: 80, max: 92, bw: 62 }),
        c.scrivi([['Che cosa ci dice il gioco sugli insetti verdi? Spiega in due frasi.', '', 'per esempio: Gli insetti verdi nell’erba si vedono poco. Gli uccelli ne trovano meno e molti restano vivi.'], ['Se giochi sulla terra rossa, che cosa cambia? Spiega in due frasi.', '', 'per esempio: Sulla terra rossa si vedono meglio gli stecchini verdi. Quelli rossi si nascondono bene.']], 2),
        c.scrivi([['La neve arriva tardi e la lepre variabile è già bianca. Che cosa succede?', '', 'per esempio: La lepre bianca si vede bene sul terreno scuro. La volpe la trova più facilmente.'], ['Inventa un insetto per il tronco di un albero. Com’è fatto?', '', 'per esempio: È marrone con righe scure come la corteccia. Ha le ali piatte e sta fermo.']], 2),
        c.scrivi([['Perché alla fine del gioco raccogliete tutti gli stecchini?', '', 'per esempio: Per non lasciare rifiuti nel prato e non far male agli animali.']], 1)];
    } });
  /* ---- G3-713 */
  P.push({ id: 'G3-713', title: 'La rete alimentare del bosco', but: 'Seguo le frecce di una rete alimentare e spiego che cosa succede se un animale manca.', breve: 'leggere una rete alimentare',
    ins: ['Chi mangia chi? Forma la catena e rispondi.', 'Mancano tre frecce: disegnale e rispondi.', 'Quest’anno ci sono pochi topi: che cosa succede? Scrivi.'],
    goal: 'Nel bosco le catene alimentari si incrociano e formano una rete. Se cambia un animale, cambiano anche gli altri.',
    how: ['Si legge la freccia a voce: «la foglia è mangiata dal bruco».', 'La freccia parte da chi è mangiato e arriva a chi mangia.', 'Si gioca con un gomitolo: se uno lascia il filo, chi lo sente?'],
    talk: 'Pasta al pomodoro con il formaggio: da quali piante e animali viene?', know: 'Le piante sono produttori: con la luce preparano il loro nutrimento. Gli animali sono consumatori. Funghi e altri piccoli esseri sono decompositori: trasformano foglie secche e resti in sostanze per il terreno.',
    lv: (lv, c) => {
      const B = ['insects and bugs/caterpillar', 'il bruco'], C = ['2:talgoxe', 'la cinciallegra'], T = ['su/topo-selvatico', 'il topo selvatico'], V = ['forest creatures/fox', 'la volpe'], Q = ['tree/oak', 'la quercia'], S = ['birds 2/hawk', 'lo sparviero'], H = ['su/ghiandaia', 'la ghiandaia'];
      if (lv === 1) return [
        c.ordre('Forma la catena: scrivi i numeri da 1 a 4. Comincia dalla pianta.', c.un([[[Q[0], 'la quercia'], B, C, S], [[Q[0], 'la quercia'], B, C, S]]), { cols: 4, min: 176, max: 220 }),
        c.q('Rispondi. Segna con una X.', [['Che cosa mangia il topo selvatico?', 'semi e ghiande', ['lo sparviero', 'la volpe']], ['Che cosa mangia la volpe?', 'il topo selvatico', ['la corteccia', 'le foglie secche']], ['Chi si nutre di foglie secche?', 'il lombrico', ['lo sparviero', 'la civetta']]], 3),
        c.vf('Vero o falso? Cerchia V o F.', ['Le piante preparano da sole il loro nutrimento.', 'I funghi vivono nel bosco.', 'La civetta caccia i topi.'], ['Lo sparviero mangia l’erba.', 'La quercia mangia gli insetti.'], 2)];
      if (lv === 2) { const N = { quercia: 'quercia', bruco: 'bruco', ghiandaia: 'ghiandaia', topo: 'topo selvatico', cincia: 'cinciallegra', sparviero: 'sparviero', civetta: 'civetta', volpe: 'volpe' }, m = c.un([['quercia-bruco', 'cincia-sparviero', 'topo-volpe'], ['bruco-cincia', 'quercia-topo', 'topo-civetta'], ['quercia-ghiandaia', 'cincia-sparviero', 'topo-civetta'], ['quercia-bruco', 'ghiandaia-sparviero', 'topo-volpe'], ['bruco-cincia', 'quercia-ghiandaia', 'topo-volpe']]);
        const f = m.map((x) => { const [a, b] = x.split('-'); return [N[a], N[b]]; }), art = { bruco: 'il bruco', ghiandaia: 'la ghiandaia', topo: 'il topo selvatico', cincia: 'la cinciallegra', sparviero: 'lo sparviero', civetta: 'la civetta', volpe: 'la volpe', quercia: 'la quercia' }, dal = { bruco: 'dal bruco', ghiandaia: 'dalla ghiandaia', topo: 'dal topo selvatico', cincia: 'dalla cinciallegra', sparviero: 'dallo sparviero', civetta: 'dalla civetta', volpe: 'dalla volpe' };
        return [
        { ...c.testo('Leggi: servono altre tre frecce.', m.map((x) => { const [a, b] = x.split('-'), t = `${art[a]} ${/^la /.test(art[a]) ? 'è mangiata' : 'è mangiato'} ${dal[b]}.`; return a === 'quercia' ? (b === 'bruco' ? 'Le foglie della quercia sono mangiate dal bruco.' : `Le ghiande della quercia sono mangiate ${dal[b]}.`) : t[0].toUpperCase() + t.slice(1); }), null), plain: true },
        { ...c.grand('Disegna le tre frecce che mancano.', 'rete', [440, 226], m, { min: 262, max: 300 }), plain: false, key: f.map(([a, b]) => `${a} → ${b}`).join(' · ') },
        c.q('Rispondi. Segna con una X.', [['Una freccia va dal bruco alla cinciallegra. Chi mangia?', 'la cinciallegra', ['il bruco', 'nessuno dei due']], ['Chi è il produttore in questa rete?', 'la quercia', ['il bruco', 'la volpe']], ['Quale animale non mangia altri animali?', 'il bruco', ['lo sparviero', 'la civetta']]], 1),
        c.ecris('Scrivi una catena della rete con tre nomi.', 1, '', 'per esempio: quercia, topo selvatico, volpe')]; }
      return [
        { ...c.testo('Leggi.', ['Quest’anno nel bosco vivono pochi topi selvatici. I topi mangiano le ghiande. La civetta e la volpe mangiano i topi. Sotto le foglie secche ci sono funghi e lombrichi.'], 'su/topo-selvatico', { size: 90 }) },
        c.tri('Produttore o consumatore? Cerchia.', ['produttore', 'consumatore'], [['la quercia', 'il muschio', 'la fragola di bosco'], ['la civetta', 'il topo selvatico', 'la volpe']], 4, { min: 44, max: 52, colW: 110 }),
        c.scrivi([['Chi avrà meno cibo quest’anno? Perché?', '', 'per esempio: La civetta e la volpe avranno meno cibo, perché mangiano i topi.'], ['Quest’anno restano più ghiande. Perché?', '', 'per esempio: Ci sono pochi topi e quindi mangiano meno ghiande.']], 2),
        c.scrivi([['Perché il bosco ha bisogno dei funghi e dei lombrichi? Spiega.', '', 'per esempio: Trasformano le foglie secche in terra fertile. Così le piante crescono.'], ['Che cosa succede se nessuno mangia le foglie secche? Spiega.', '', 'per esempio: Le foglie si accumulano ogni anno e il terreno resta povero.']], 2),
        c.scrivi([['L’anno dopo ci sono tanti topi. Chi avrà più cibo? Spiega.', '', 'per esempio: La volpe e la civetta, perché trovano più cibo per i piccoli.']], 1)];
    } });
  /* ---- G3-924 */
  P.push({ id: 'G3-924', title: 'Come passano l’inverno gli animali?', but: 'So chi parte, chi va in letargo e chi resta attivo e spiego perché.', breve: 'capire l’inverno degli animali',
    ins: ['Chi parte, chi dorme, chi resta attivo? Segna con una X.', 'Unisci ogni essere vivente al suo modo di passare l’inverno.', 'Leggi del riccio di novembre, rispondi e scrivi.'],
    goal: 'In inverno c’è poco cibo. Alcuni animali migrano, altri vanno in letargo, altri restano attivi con scorte o pelo folto.',
    how: ['Tre angoli dell’aula: migra, letargo, attivo. I bambini portano l’immagine nell’angolo giusto.', 'Si parla di come ognuno risolve il problema del cibo.', 'Si cerca con un adulto il numero del centro per animali selvatici più vicino.'],
    talk: 'Quali animali si vedono all’aperto in gennaio?', know: 'Il letargo non è un sonno normale: il corpo si raffredda e il cuore batte più piano. Anche le piante aspettano: con gemme e bulbi.',
    lv: (lv, c) => {
      const R = [['birds 2/swallow', 'la rondine'], 'migra'], I = [['forest creatures/hedgehog', 'il riccio'], 'va in letargo'], S = [['forest creatures/squirrel', 'lo scoiattolo'], 'resta attivo'], V = [['forest creatures/fox', 'la volpe'], 'resta attivo'], W = [['birds 2/robin', 'il pettirosso'], 'resta attivo'], O = ['migra', 'va in letargo', 'resta attivo'], cap = (s) => s[0].toUpperCase() + s.slice(1);
      if (lv === 1) return [
        c.q('Che cosa fa in inverno? Segna con una X.', [R, I, ...c.un([[V, S], [W, V], [S, W], [V, W], [W, S]])].map(([[f, n], a]) => [cap(n), a, O.filter((x) => x !== a), f]), 4, { figMax: 84 }),
        c.q('Rispondi. Segna con una X.', [['Che cosa vuol dire migrare?', 'partire per luoghi più caldi', ['dormire a lungo', 'cambiare colore']], ['Che cosa manca di più in inverno?', 'il cibo', ['l’aria', 'lo spazio']], ['Che cosa fa il corpo durante il letargo?', 'si raffredda', ['cresce molto', 'si scalda']]], 2),
        c.vf('Vero o falso? Cerchia V o F.', ['Il letargo dura più di una settimana.', 'In inverno alcuni uccelli restano in Italia.', 'In autunno molti animali fanno scorte.'], ['La rondine passa l’inverno nel nido.', 'Un animale in letargo mangia ogni giorno.', 'In inverno nascono più insetti che in estate.'], 2)];
      if (lv === 2) return [
        c.relie('Come passa l’inverno? Unisci.', [[R[0][0], 'la rondine', null, 'vola fino in Africa'], [I[0][0], 'il riccio', null, 'dorme per mesi sotto le foglie'], [S[0][0], 'lo scoiattolo', null, 'è attivo e cerca le sue scorte'], [null, 'la lucertola', null, 'sta ferma in una fessura del muro'], [null, 'la farfalla cavolaia', null, 'aspetta come crisalide'], [null, 'il tulipano', null, 'aspetta come bulbo sotto terra']], 6, { min: 50, max: 62, lw: 230, rw: 290 }),
        c.buchi('Completa con le parole.', c.un([['Il ghiro ha una {tana} e va in {letargo}. Prima mangia molto e mette da parte il {grasso}.'], ['Prima dell’inverno la marmotta mangia molto: il {grasso} le serve per il lungo {letargo}. Dorme in una {tana} scavata nella terra.']]), { plus: ['un ombrello'] }),
        c.scrivi([['Che cosa è uguale per tutti gli animali in inverno?', '', 'per esempio: Per tutti c’è poco cibo e fa freddo.'], ['Il pettirosso non parte. Come resiste al freddo?', '', 'per esempio: Gonfia le penne per stare caldo e cerca semi, bacche e piccoli insetti.']], 1)];
      return [
        { ...c.testo('Leggi.', ['È novembre. Di giorno, sul prato della scuola, Amina e Luca vedono un riccio piccolo e magro che cammina piano. Un riccio sano a quest’ora dorme. Amina vuole dargli del latte. Luca dice: «No, il latte gli fa male».'], 'forest creatures/hedgehog', { size: 90 }) },
        c.q('Rispondi. Segna con una X.', [['Perché il riccio è in difficoltà?', 'ha poco grasso per l’inverno', ['ha troppo caldo', 'ha già dormito']], ['Che cosa non gli dai?', 'il latte', ['un posto tranquillo', 'il tuo aiuto']], ['Che cosa ti fa capire che sta male?', 'esce di giorno', ['ha gli aculei', 'è marrone']]], 1),
        c.scrivi([['Chi chiamate per aiutare il riccio? Che cosa dite?', '', 'per esempio: Un adulto chiama il centro per animali selvatici. Dice dove siamo e come sta il riccio.'], ['Che cosa fanno Amina e Luca mentre aspettano aiuto?', '', 'per esempio: Restano lontani e fanno silenzio. Avvertono l’insegnante, che chiama il centro per animali selvatici.']], 2),
        c.scrivi([['Come può il giardino della scuola aiutare gli animali in inverno?', '', 'per esempio: Lasciamo un mucchio di foglie e rami in un angolo. Lì il riccio può dormire.'], ['La rondine torna in primavera. Perché proprio allora?', '', 'per esempio: In primavera ci sono di nuovo molti insetti per lei e per i piccoli.']], 2),
        c.scrivi([['Dormire tutto l’inverno: scrivi un vantaggio.', '', 'per esempio: Il ghiro consuma poca energia e non deve cercare cibo.']], 1)];
    } });
  /* ---- G3-928 */
  P.push({ id: 'G3-928', title: 'Il lupo e il cane: somiglianze e differenze', but: 'Confronto lupo e cane e distinguo i fatti dalle paure.', breve: 'confrontare il lupo e il cane',
    ins: ['Lupo o cane? Segna con una X e rispondi.', 'Che cosa hanno in comune? Segna, leggi i numeri e rispondi.', 'Fatti o paure? Rispondi e spiega come comportarsi.'],
    goal: 'Il cane viene dal lupo. Si somigliano molto, ma il lupo è un animale selvatico che evita le persone.',
    how: ['Si parte da quello che i bambini pensano del lupo e si controlla con i dati.', 'Prima le somiglianze, poi le differenze.', 'Si prova il comportamento giusto: fermi, passo indietro, guinzaglio corto.'],
    talk: 'Da dove viene l’idea del «lupo cattivo»?', know: 'In Italia vivono circa 3500 lupi: circa 950 sulle Alpi e circa 2550 nel resto della penisola (dati ISPRA, 2020-2021).',
    lv: (lv, c) => {
      const LU = ['animals/wolf', 'il lupo'], CA = ['animals/dog', 'il cane'];
      if (lv === 1) return [
        c.tri('Lupo o cane? Segna con una X.', ['il lupo', 'il cane'], [['Vive in un branco nei boschi.', 'Caccia per dare da mangiare ai suoi cuccioli.', 'Ulula per chiamare il branco.', 'Evita le persone.'], ['Porta il collare.', 'Mangia dalla ciotola.', 'Aiuta il pastore con le pecore.', 'Cammina al guinzaglio.']], 6, { table: true, min: 48, max: 54, colW: 100 }),
        c.q('Rispondi. Segna con una X.', [['Quando si muove di più il lupo?', 'di notte', ['a mezzogiorno', 'solo d’estate']], ['Dove nascono i piccoli del lupo?', 'in una tana', ['in un nido', 'in una stalla']], ['Quale senso usano di più il lupo e il cane?', 'l’olfatto', ['il gusto', 'il tatto']]], 2),
        c.vf('Vero o falso? Cerchia V o F.', ['Il lupo è un mammifero.', 'Il cane vive con le persone da migliaia di anni.', 'Tra gli antenati del cane c’è il lupo.'], ['Il lupo depone le uova.', 'Il lupo vive in una cuccia.', 'Il cane mangia soltanto erba.'], 2)];
      if (lv === 2) return [
        c.tri('Vale per uno solo o per tutti e due? Segna.', ['solo uno', 'tutti e due'], [['Vive in casa con le persone.', 'Caccia per nutrirsi nel bosco.', 'Impara i comandi di un padrone.', 'Porta la medaglietta con un numero.'], ['Allatta i cuccioli.', 'Ha un olfatto molto fine.', 'Ha quattro zampe e una coda.', 'Ha i denti canini a punta.']], 5, { table: true, min: 42, max: 50, colW: 100 }),
        c.tab('I lupi in Italia negli anni 2020 e 2021 (ISPRA).', ['zona', 'lupi, circa'], [['sulle Alpi', '950'], ['nel resto della penisola', '2550']], { min: 40, max: 46, cw: 160 }),
        c.scrivi([['Dove vivono più lupi? Scrivi una frase con i numeri.', '', 'per esempio: Nel resto della penisola vivono circa 2550 lupi, sulle Alpi circa 950.']], 1),
        c.scrivi([['Quale somiglianza tra il lupo e il cane ti sembra più importante? Perché?', '', 'per esempio: L’olfatto fine. Serve a tutti e due per seguire una traccia.'], ['Quale differenza tra il lupo e il cane ti sembra più importante? Perché?', '', 'per esempio: Il cane vive con le persone. Il lupo vive nel bosco e caccia per mangiare.']], 2)];
      return [
        c.vf('Fatto vero o falso? Cerchia V o F.', ['Di solito il lupo si allontana dalle persone.', 'Il lupo vive in gruppo con la sua famiglia.', 'Il lupo in Italia è protetto dalla legge.', 'Il lupo caccia soprattutto cinghiali, cervi e caprioli.'], ['Il lupo cerca i bambini.', 'Il lupo mangia solo pecore.', 'Tutti i lupi sono cattivi.'], 4),
        c.etapes('Incontri un lupo nel bosco. Scrivi i numeri da 1 a 3.', [[null, 'Ti fermi e non corri.', 'ti fermi'], [null, 'Torni indietro piano, senza voltare le spalle.', 'indietro piano'], [null, 'Sei lontano: lo racconti a un adulto.', 'lo racconti']], { min: 46, max: 54 }),
        c.scrivi([['Perché nel bosco il cane sta al guinzaglio? Spiega.', '', 'per esempio: Così non disturba gli animali selvatici. Il lupo può vedere il cane come un rivale.'], ['Come protegge le pecore un pastore? Scrivi due cose.', '', 'per esempio: Mette una rete intorno al gregge. Tiene con le pecore cani grandi e coraggiosi.']], 2),
        c.scrivi([['Un compagno dice: «Il lupo è cattivo». Che cosa rispondi?', '', 'per esempio: Non è cattivo: caccia per mangiare. È un animale selvatico e lo rispettiamo.']], 2)];
    } });
  /* ---- G3-225 */
  P.push({ id: 'G3-225', title: 'La costa rocciosa: chi vive tra le onde?', but: 'So dove vivono gli animali e le piante della scogliera e come resistono alle onde.', breve: 'conoscere la vita sulla scogliera',
    ins: ['Chi vive sulla scogliera? Unisci e rispondi.', 'Le tre zone della scogliera: scrivi le lettere e segna.', 'Come si tengono agli scogli? Rispondi e spiega.'],
    goal: 'Sulla scogliera ogni essere vivente ha la sua zona: sopra l’acqua, dove battono le onde, sempre sott’acqua.',
    how: ['Chi vive lontano dal mare lavora con le immagini o con un filmato.', 'Si parla di quanta acqua arriva: spruzzi, onde, sempre.', 'Si appoggia una ventosa bagnata su un piatto: così si tiene la patella.'],
    talk: 'Che cosa si trova su una spiaggia o su uno scoglio?', know: 'Nel Mediterraneo la marea è piccola, di solito qualche decina di centimetri; è più alta nell’Adriatico del nord.', safe: 'Gli scogli bagnati sono scivolosi: sempre con un adulto. Gli animali restano al loro posto.',
    lv: (lv, c) => {
      const PA = ['su/patella', 'la patella'], BA = ['su/balani', 'i balani'], PO = ['su/pomodoro-di-mare', 'il pomodoro di mare'], RI = ['su/riccio-di-mare', 'il riccio di mare'], PS = ['su/posidonia', 'la posidonia'], GR = ['beach/crab', 'il granchio'];
      if (lv === 1) return [
        c.relie('Come si chiama? Unisci.', [[PA[0], '', null, 'la patella: ha la forma di un cono'], [PO[0], '', null, 'il pomodoro di mare: rosso, con i tentacoli'], [RI[0], '', null, 'il riccio di mare: tutto spine'], [GR[0], '', null, 'il granchio: ha due chele'], [PS[0], '', null, 'la posidonia: una pianta con foglie lunghe']], 5, { min: 66, max: 80, lw: 130, rw: 350 }),
        c.q('Rispondi. Segna con una X.', [['Che cosa mangia la patella?', 'le alghe sullo scoglio', ['i granchi', 'la sabbia']], ['Il pomodoro di mare è', 'un animale', ['una pianta', 'un frutto']], ['Di che cosa è fatta una scogliera?', 'di roccia', ['di sabbia', 'di legno']]], 1),
        c.vf('Vero o falso? Cerchia V o F.', ['Il granchio cammina spesso di lato.', 'La posidonia ha le radici.', 'Gli scogli bagnati sono scivolosi.'], ['Nel mare vivono solo pesci.', 'Il riccio di mare vive nel bosco.'], 2)];
      if (lv === 2) { const L = c.un([['B', 'A', 'C'], ['C', 'B', 'A'], ['A', 'C', 'B'], ['C', 'A', 'B'], ['B', 'C', 'A']]); return [
        c.grand('La scogliera.', 'costa', [440, 190], L, { min: 200, max: 230 }),
        c.lettres('Quale zona è? Scrivi la lettera.', [['sopra l’acqua', L[0], 'sopra l’acqua'], ['dove battono le onde', L[1], 'dove battono le onde'], ['sempre sott’acqua', L[2], 'sempre sott’acqua']]),
        c.tri('Dove vive? Segna con una X.', ['tra le onde', 'sempre sott’acqua'], [[PA, BA, PO], [PS, RI, ['beach/starfish', 'la stella marina']]], 4, { table: true, min: 50, max: 60, colW: 130 }),
        c.forse(c.q('Rispondi. Segna con una X.', [['Perché poche piante vivono sopra l’acqua?', 'ci sono spruzzi salati', ['fa troppo buio', 'c’è troppa terra']]], 1))]; }
      return [
        c.relie('Come vive nel mare? Unisci.', [[PA[0], 'la patella', null, 'si attacca con il piede, come una ventosa'], [PO[0], 'il pomodoro di mare', null, 'si chiude quando resta all’asciutto'], [GR[0], 'il granchio', null, 'si infila nelle fessure della roccia'], [PS[0], 'la posidonia', null, 'ha le radici nella sabbia del fondo']], 4, { min: 62, max: 74, lw: 250, rw: 320 }),
        c.scrivi([['La patella resta fuori dall’acqua per qualche ora. Come fa a non seccarsi?', '', 'per esempio: Chiude il guscio contro la roccia e tiene un po’ d’acqua dentro.'], ['Perché non stacchi una patella dallo scoglio?', '', 'per esempio: È un animale vivo. Se la stacchi può morire.']], 2),
        c.scrivi([['Un bagnante dice: «Le foglie di posidonia sono sporcizia». Rispondi.', '', 'per esempio: Non sono sporcizia. Le foglie secche proteggono la spiaggia dalle onde.'], ['La posidonia vive sott’acqua. Perché è utile ai pesci?', '', 'per esempio: Tra le sue foglie i pesci piccoli si nascondono e trovano cibo.']], 2),
        c.scrivi([['Quale essere vivente della scogliera vorresti essere? Perché?', 'Vorrei essere', 'per esempio: Vorrei essere un granchio, perché mi infilo in tutte le fessure.']], 2)];
    } });
  return P;
};

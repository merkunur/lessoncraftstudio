'use strict';
/** Note per l'insegnante, il sé e l'altro, 5 anni: emozioni, tempo che passa e feste (1 gennaio 2027). Scritte in italiano, non tradotte. */
const DUTY = 'Se un bambino racconta che qualcuno gli fa del male, ascoltalo con calma e credigli, senza domande insistenti e senza promettere il segreto; scrivi subito le sue parole esatte e lo stesso giorno avvisa per iscritto il dirigente: la scuola ha l’obbligo di segnalare. Non parlarne con la persona indicata e, se i fatti riguardano la famiglia, nemmeno con la famiglia.';
module.exports = {
  loc: 'it',
  points: {
    // ---------- Come mi sento, come ti senti (settimane 8-12, novembre e inizio dicembre)
    'K:feelings': {
      title: 'Che faccia hai? Le emozioni',
      objective: 'Il bambino dà un nome a sei emozioni, le riconosce dal viso e dal corpo e accetta che un altro senta una cosa diversa.',
      routine: 'L’orso della sezione ha avuto una giornata piena. Ha costruito una torre ed è crollata; ha dimenticato la sciarpa sull’autobus; un gatto gli ha sfiorato la zampa al buio. A ogni pezzo della storia fermati e guarda i bambini: che faccia ha fatto l’orso? La fanno loro, con il viso e poi con le spalle e le mani. Le facce non sono tutte identiche, e non devono esserlo. Un altro giorno si fa il contrario: uno mostra un’emozione senza parole, gli altri la dicono e inventano che cosa può essere successo. Per la parola scritta ci sei tu, che la leggi ad alta voce.',
      note: {
        mistake: '«Uno che piange è triste.» Si piange anche di rabbia, di stanchezza, di gioia, e una faccia sola non basta per saperlo.',
        words: '«Da che cosa lo capisci?» «Nel corpo, dove la senti?» «Io mi sentirei così, tu no.»',
        watch: 'Non ci sono emozioni belle e brutte: si sente tutto, e non tutto si può fare. Alle figure rispondono in modi diversi, e ogni risposta spiegata va bene. Alcuni bambini faticano a leggere i visi o non amano guardare negli occhi: lavorate con la voce, con il corpo dell’orso, con le storie. I racconti restano su di lui. ' + DUTY,
      },
    },
    'K:feelings#come-mi-sento-oggi': {
      title: 'Come mi sento oggi?',
      objective: 'Scegliere, se lo si desidera, una faccia per il proprio momento e sapere che può cambiare nella giornata.',
      routine: 'Accanto alla porta c’è una striscia con sei facce e per ciascun bambino una molletta uguale a tutte le altre, senza nome. Chi entra la può mettere dove vuole, oppure lasciarla nel cestino. Dopo un’ora date un’occhiata insieme: si è mosso qualcosa? Chiedi all’orso che cosa lo ha fatto cambiare, lui risponde volentieri. Il disegno della propria faccia si fa in un angolo tranquillo, con uno specchio, e sotto un «perché» da dettare a te oppure da tenere per sé. C’è chi la disegna verde, e avrà le sue ragioni. I fogli non si appendono: ognuno decide dove metterlo.',
      note: {
        mistake: 'Cerchia «felice» tutte le mattine, convinto che sia la risposta che ti piace di più.',
        words: '«Oggi passo.» «Posso cambiare faccia?»',
        watch: 'È un’offerta, mai un appello: nessuno viene interrogato sulla sua molletta davanti agli altri, e il bambino che la lascia nel cestino ha già comunicato qualcosa. Se per giorni uno sceglie sempre la stessa faccia, avvicinati più tardi, a tu per tu, mentre fate altro. ' + DUTY,
      },
    },
    'K:calm-down': {
      title: 'Ritrovo la calma e chiedo aiuto',
      objective: 'Provare alcuni modi per calmarsi quando il corpo è agitato e scegliere quello che funziona per sé.',
      routine: 'Scuoti un barattolo chiuso con l’acqua e un po’ di sabbia fine: dentro è una bufera, non si vede niente. Poi appoggialo e aspettate in silenzio. Piano piano torna limpido. Anche noi, qualche volta, siamo così. Fate nascere la bufera apposta, saltando e soffiando, e provate a farla passare: spingendo contro il muro con tutta la forza, infilandosi nel guscio come una tartaruga, ascoltando una campanella finché non si sente più. Quale ti è servito? Mano sulla pancia, e controlla. Ogni bambino sceglie il suo modo preferito e lo insegna al vicino; domani il cartellone lo ricorderà a entrambi.',
      note: {
        mistake: '«Basta che mi dici calmati e mi calmo.» Ci prova, stringe i pugni e la bufera raddoppia.',
        words: '«Sono in bufera, mi serve aiuto.» «Resto qui vicino.»',
        watch: 'Questi modi si imparano quando si sta bene: nel mezzo di una crisi servono una voce bassa, poche parole e tu lì. L’angolo morbido è un posto che si sceglie, non dove si viene mandati. C’è chi si calma muovendosi e chi non vuole essere toccato. Con chi si agita spesso, annota quando succede e cerca insieme alla famiglia che cosa lo aiuta.',
      },
    },
    'K:kind-words': {
      title: 'Parole che fanno bene, parole che fanno male',
      objective: 'Il bambino ascolta che effetto fanno le parole e trova un modo gentile di dire anche quello che non gli va.',
      routine: 'Ritaglia un omino di carta e chiamalo Leo. «Uffa, arrivi sempre tu!» gli dice il primo burattino, e tu pieghi un angolo del foglio. Un’altra frase così, un’altra piega. Leo ormai è minuscolo. Adesso le parole le cercano i bambini, e a ogni parola buona si stende una piega, con il palmo, piano. Torna grande, però i segni si vedono ancora. Lasciate un momento di silenzio. Il burattino riprova, perché era davvero stanco e aveva bisogno di stare solo, e il gruppo gli suggerisce come dirlo senza piegare nessuno. Le frasi che funzionano finiscono in un barattolo, per i giorni difficili.',
      note: {
        mistake: 'Detto «scusa», la faccenda è chiusa, e si meraviglia che le pieghe sul foglio non spariscano.',
        words: '«Vieni vicino a me.» «Adesso voglio stare da solo.» «Come suonerebbe più gentile?»',
        watch: 'Le frasi che pungono le dici tu, poche e inventate, mai una sentita in sezione, e non si chiede chi le ha usate. Dire «no, non mi va» è una parola che fa bene a chi la dice: difendila. Un saluto affettuoso in un’altra lingua può entrare nel barattolo. Se le prese in giro continuano sempre contro lo stesso bambino, non basta un gioco: intervieni e parlane con tutto il gruppo degli insegnanti.',
      },
    },
    'K:solve-a-toy-problem': {
      title: 'Un gioco per due: troviamo l’accordo',
      objective: 'Cercare insieme a un altro una soluzione che vada bene a entrambi.',
      routine: 'Un mantello solo e due supereroi. Ne scegli due tra i volontari e chiedi loro di litigare per finta, dieci secondi, senza toccarsi. Fermi così! Diventano statue, e il gruppo gira intorno: che cosa vuole questo? E quello? Poi si cerca, e più idee escono meglio è, comprese quelle assurde. Un mantello in due? Uno fa il supereroe e l’altro il drago, e dopo si cambia? Le statue si sciolgono, provano un’idea e dicono se sono contente tutte e due. Se una storce il naso, si prova la successiva. Appendete vicino ai giochi il disegno delle due statue: al prossimo litigio servirà davvero.',
      note: {
        mistake: '«L’avevo prima io» è, a cinque anni, il codice civile intero. Chi lo cita non capisce perché la faccenda non sia chiusa.',
        words: '«Tu che cosa vuoi? E tu?» «Proviamo così.» «Siete contenti tutti e due?»',
        watch: 'Non fare il giudice: descrivi quello che vedi e aspetta, quindici secondi sembrano eterni e spesso bastano. Se volano mani, fermi tu e subito. Attenzione al bambino che cede sempre per avere pace: un accordo in cui perde solo lui non è un accordo. Due oggetti uguali risolvono poco, due ruoli diversi molto di più.',
      },
    },
    'K:by-accident-or-on-purpose': {
      title: 'Apposta o per sbaglio? Poi si rimedia',
      objective: 'Il bambino distingue ciò che qualcuno voleva fare da ciò che gli è capitato e cerca un modo per rimediare.',
      routine: 'Una collana di pasta si rompe e le perle corrono dappertutto. L’hai tirata tu senza accorgertene, con la manica. «Oh no!» Guardano la tua faccia. L’avevi fatto apposta? Rifai la scena: questa volta la strappi con un ghigno. Stesse perle per terra, tutto un altro film. Da che cosa si capisce? Gli occhi, le mani, che cosa fai subito dopo. I bambini recitano altre due storie, sempre in due versioni. Poi la domanda importante, che vale per entrambe: adesso che cosa serve a chi ci è rimasto male? Un aiuto a raccogliere, del filo nuovo, un po’ di compagnia.',
      note: {
        mistake: 'Se il danno è grosso, era apposta; se è piccolo, no. Guarda quante perle ci sono per terra e non la faccia di chi le ha fatte cadere.',
        words: '«Lo volevi fare?» «Non volevo, ti aiuto.» «Che cosa ti serve adesso?»',
        watch: 'Le storie sono inventate e non assomigliano a quella di stamattina. Non obbligare nessuno a chiedere scusa: una scusa a comando insegna solo a dirla. Un gesto che rimedia, invece, si può cercare insieme. Chi ha fatto male apposta non è «cattivo»; ha fatto una cosa che non va bene, e il tuo sguardo può essere fermo e affettuoso nello stesso tempo.',
      },
    },
    'K:space-bubble': {
      title: 'Prima chiedo: la mia bolla, la tua bolla',
      objective: 'Chiedere prima di toccare, riconoscere un no anche quando è detto senza parole e fermarsi subito.',
      routine: 'Un cerchio grande a testa, tenuto intorno alla vita, e si passeggia nel salone senza scontrarsi: siamo bolle di sapone. Poi i cerchi si posano e la bolla resta, invisibile. «Posso sedermi vicino a te?» Chi viene avvicinato alza una mano quando la distanza gli va bene, e ogni distanza è quella giusta. Provate anche con un «no» detto con la testa, con un passo indietro, con uno sguardo che scappa. Chi l’ha visto? Chi si è fermato? Cambiate coppia tre volte: con qualcuno la bolla è grande, con qualcun altro quasi non c’è, e domani potrebbe essere diverso.',
      note: {
        mistake: '«Ma gli voglio bene!» Un abbraccio dato con affetto, pensa, non può dare fastidio a nessuno.',
        words: '«Posso?» «Sì.» «No, non mi va.» «Va bene, mi fermo.»',
        watch: 'Vale per tutti, adulti compresi, anche per chi ci vuole bene: nessun bacio è dovuto, nemmeno ai parenti. Informa prima il dirigente e le famiglie. Aggiungi con parole semplici la regola del costume: quello che il costume copre è privato, e se qualcuno vuole toccarlo o farselo mostrare senza un motivo di cura si dice no e si racconta a un adulto di cui ci si fida. ' + DUTY,
      },
    },
    'K:keep-trying': {
      title: 'Sbaglio, ci riprovo',
      objective: 'Il bambino accetta di provare più volte una cosa difficile e dice che cosa lo ha aiutato a migliorare.',
      routine: 'Scegli qualcosa che non sai fare davvero: fischiare con due dita, tenere tre palline in aria. Provaci, sbaglia, arrabbiati un pochino. I bambini ti consigliano, e tu li ascolti. «Non ci riesco… ancora.» Poi il laboratorio delle cose difficili: schioccare le dita, stare su una gamba sola a occhi chiusi, infilare un filo in un ago grosso di plastica. Ognuno ne prende una e ci torna per qualche giorno, cambiando qualcosa a ogni prova. Non serve riuscirci. Serve poter dire: prima facevo così, adesso faccio così. Appendete un cartellone con tutti gli «ancora» della sezione, tuo compreso.',
      note: {
        mistake: '«Non so disegnare», e posa il pennarello. Per qualcuno chi è capace riesce al primo colpo, e chi sbaglia ha già ricevuto la risposta.',
        words: '«Non ancora.» «Che cosa cambio la prossima volta?»',
        watch: 'Loda quello che ha cambiato, non il talento. Ci sono compiti troppo difficili per quel giorno, e smettere è una scelta onesta: si riprende domani. Niente confronti tra chi ha imparato prima e chi dopo, e niente tabelle. Il filo nell’ago di plastica si fa seduti. Ti stupirà vedere quanto volentieri spiegano una cosa che hanno appena capito.',
      },
    },
    // ---------- Il tempo che passa: mesi, compleanni, feste (settimane 13-16, dicembre e gennaio)
    'K:yesterday-today-tomorrow': {
      title: 'Ieri, oggi, domani',
      objective: 'Raccontare una cosa già successa, una che succede adesso e una che deve ancora arrivare, con la parola giusta.',
      routine: 'Tre sedie in fila. Sulla prima si parla soltanto di quello che è già successo, su quella di mezzo di adesso, sulla terza di quello che verrà. Comincia tu e sbaglia: «Domani ho mangiato il pane con l’olio». Ti correggono in venti. Poi si alternano loro, con fatti della sezione: il pane impastato, la pioggia sul vetro, la tombola che faremo. Chi non trova le parole mima, e gli altri indicano la sedia. Alla fine alzatevi tutti, spostatevi di una sedia e dite: è passato un giorno. La tombola, adesso, dove sta?',
      note: {
        mistake: '«Ieri» copre tutto il passato, dalla colazione all’estate scorsa. «Domani» è qualsiasi cosa non sia ancora pronta.',
        words: '«È già successo o deve succedere?» «Quante notti mancano?»',
        watch: 'Parti da fatti che avete vissuto insieme, così nessuno deve raccontare il pomeriggio a casa. Accompagna le parole con un gesto, il pollice dietro la spalla, il dito per terra, il braccio in avanti: in altre lingue le tre parole sono due, o sono uguali, e il gesto salva tutti. Le sedie possono restare lì per una settimana, a disposizione di chi ha qualcosa da dire.',
      },
    },
    'K:say-the-date': {
      title: 'Che giorno è oggi?',
      objective: 'Il bambino trova sul calendario il giorno e il mese e dice la data di oggi con l’aiuto di tutti.',
      routine: 'Il calendario della sezione oggi è caduto, e i suoi pezzi sono per terra: i giorni colorati, i numeri, i mesi. Ci vuole una squadra di riparatori. Si comincia dalla filastrocca dei giorni, camminando sui cartoncini, e quando si arriva in fondo bisogna correre all’inizio. Poi si prende il numero di oggi, che sta subito dopo quello di ieri. Il mese, lo suggeriscono gli alberi fuori dalla finestra. La data intera si annuncia dal balcone, cioè da una cassetta rovesciata, con la voce di un araldo. Da domani gli araldi sono due, e cambiano ogni mattina.',
      note: {
        mistake: 'Arrivata in fondo alla fila, la settimana per lui è finita davvero, e che si torni al primo giorno lo sorprende ogni volta.',
        words: '«E dopo?» «Oggi è…» «Che giorno era ieri?»',
        watch: 'Nessuno deve leggere: il colore e il posto nella fila bastano. Cinque minuti al mattino, non venti, e chi non partecipa oggi ascolterà domani. I giorni in cui la scuola è chiusa hanno un segno diverso, ma non serve chiedere che cosa si è fatto. Qualche bambino conosce i giorni in un’altra lingua e spesso li canta: fateveli insegnare. La cassetta è bassa e sta su un tappeto.',
      },
    },
    'K:months-and-birthdays': {
      title: 'I mesi e i nostri compleanni',
      objective: 'Dire i mesi in fila, sapere in quale mese si è nati e accorgersi che l’anno ricomincia.',
      routine: 'Dodici scatole da scarpe legate con uno spago: è arrivato il treno dell’anno. Il primo giorno lo si dipinge e si decide che cosa carica ogni vagone; in uno ci sono le foglie secche, in un altro i costumi da bagno, in un altro ancora il carbone dolce. Il capotreno chiama i mesi e tutti fanno «ciuf». Il giorno dopo si sale: ogni bambino mette un biglietto con il suo segno nel vagone in cui è nato. Qualche vagone è affollato, uno è vuoto. Povero! Chi potremmo farci salire? L’orso, che un compleanno non ce l’ha.',
      note: {
        mistake: '«Il mio compleanno è quando c’è la torta», quindi oggi, se oggi c’è la torta di qualcun altro.',
        words: '«In quale vagone sali?» «Dopo l’ultimo, qual è il primo?»',
        watch: 'Prepara le date dai documenti della scuola, in modo che nessuno resti a terra. In qualche famiglia il compleanno non si festeggia e va bene così: il bambino mette il biglietto e non si aggiunge altro. Per i nati in estate, quando la scuola è chiusa, scegliete subito un giorno di festa a giugno. La fila di dodici nomi si impara cantandola tutto l’anno, non in due giorni.',
      },
    },
    'K:festivals-of-the-world#la-befana-un-racconto-dell-epifania': {
      title: 'La Befana: un racconto dell’Epifania',
      objective: 'Ascoltare una storia di tradizione, raccontarla di nuovo con parole proprie e inventarne un pezzo.',
      routine: 'Uno scialle, un cuscino sulla schiena per fare la gobba, la voce che scricchiola: «Si racconta che…». Siediti e comincia. Abbassa le luci quando arriva la notte, e lascia che i bambini facciano il vento. In un punto fermati: la vecchina si è impigliata nell’antenna di un tetto! Da qui in poi la storia è vostra. Chi la aiuta? Il gabbiano, il gatto, chi non riesce a dormire? Recitatela passandovi lo scialle, e ogni volta che passa cambia la voce. Per finire riempite una calza lunghissima di carta, con disegni di regali che non si comprano: un salto, una canzone, un posto vicino a me.',
      note: {
        mistake: '«A me ha portato poco perché sono stato monello.» Dietro uno scherzo può restare un peso vero.',
        words: '«Si racconta che…» «E poi, che cosa succede?» «Adesso la voce la fai tu.»',
        watch: 'È una figura delle storie: chi la aspetta a casa sorride, chi non la conosce ascolta una bella avventura, e non si chiede a nessuno che cosa ha ricevuto. Nessuna calza misura quanto si è stati buoni. Se qualcuno domanda se esiste davvero, rispondi «nelle storie sì» e restituisci la domanda. Le scope a cavallo si usano sul tappeto, una per volta.',
      },
    },
    'K:festivals-of-the-world': {
      title: 'Feste da noi e in altre famiglie',
      objective: 'Il bambino scopre che cosa rende una festa una festa e che famiglie diverse festeggiano giorni diversi.',
      routine: 'In una scatola con il nastro c’è soltanto una tovaglia. Di che festa è? Di nessuna, per ora: la dobbiamo inventare. Come si chiama, che cosa si canta, che cosa si mangia, chi si invita? Lavorate a gruppi, uno prepara un saluto speciale, uno una decorazione, uno un ballo di tre passi. Poi racconta tu di due feste vere, con le parole «chi la festeggia…», e mostra un oggetto o una fotografia per ciascuna. Somigliano alla vostra? In che cosa? La festa inventata si celebra sul serio prima di uscire, con la tovaglia stesa e le briciole per terra.',
      note: {
        mistake: 'Dà per scontato che tutti facciano le stesse feste, e a un compagno chiede «come, tu no?» con stupore sincero.',
        words: '«Chi la festeggia…» «Come si fanno gli auguri?»',
        watch: 'Nessun bambino rappresenta una religione o un Paese, e a nessuno si chiede che cosa si festeggia a casa. Se una famiglia ha piacere di raccontare, concorda prima che cosa e quanto. Alcune feste cambiano data ogni anno: controlla quest’anno quando cadono. Per gli assaggi valgono le regole delle allergie e di ciò che ogni famiglia mangia. Una festa che qualcuno non celebra si può comunque guardare con piacere.',
      },
    },
    'K:very-long-ago': {
      title: 'Tanto, tanto tempo fa',
      objective: 'Immaginare un tempo molto lontano e mettere alcune cose più vicine o più lontane da noi.',
      routine: 'Srotola un nastro dalla porta fino in fondo al corridoio. A un capo c’è una sedia, e chi ci si siede dice «adesso». Un passo indietro, e siamo neonati. Due passi, e al posto della scuola c’è un prato. E il mammut, dove lo portiamo? Ancora, ancora, più in là, gridano dal fondo. Ogni figura la tiene un bambino, che si sposta finché il gruppo è convinto. Poi fate gli scienziati: in una vasca di sabbia sono sepolte ossa di cartone, e con i pennelli le si libera piano. Nessuno era lì a vedere. Allora come lo sappiamo?',
      note: {
        mistake: 'Mette insieme tutto ciò che non ha mai visto: il nonno da piccolo, a suo parere, andava a scuola sul mammut.',
        words: '«Prima o dopo?» «Chi ce l’ha raccontato? Le ossa.»',
        watch: 'Lascia stare i numeri, qui bastano i passi e la faccia stupita. Se un esperto di dinosauri prende la parola, fallo parlare e poi chiedigli come lo ha scoperto. Alla domanda «sono morti tutti?» si risponde di sì, con semplicità: è successo molto prima delle persone. Se vicino a voi c’è un museo con ossa o fossili, questa è la settimana per prenotare.',
      },
    },
  },
};

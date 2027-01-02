/**
 * it-parlare.js: texts of the six Italian pages «Parlo, ascolto, dico la mia» for the last year of the scuola dell'infanzia (batch
 * it-parlare, Daily Teaching System, 2027-01-02): K-196, K-194, K-929, K-197, K-832, K-174. All read aloud by the insegnante; all our own.
 * A picture is a name of it-lit-k.js or name=reference; d:mondo-<key> is a drawing of batch it-world-k.
 */
'use strict';

/* ================================================================ K-196: perché parliamo. [figura, frase, segni sbagliati] */
const MOTIVI = {
  pace: [
    ['torre=s:pardon', '«Scusa per la tua torre. Ti aiuto a rifarla.»', 'spiegare ridere'],
    ['secchio', '«Mi dispiace, il secchio è tuo. Te lo rendo.»', 'ridere spiegare'],
    ['disegno=d:mondo-i:disegnocasa', '«Ho pestato il tuo disegno. Scusami tanto.»', 'ridere spiegare'],
    ['palla', '«Prima ho gridato e mi dispiace. Giochiamo insieme con la palla.»', 'spiegare ridere'],
  ],
  chiedere: [
    ['bambini=s:lek-alene', '«Posso giocare con voi?»', 'pace ridere spiegare'],
    ['colla', '«Mi passi la colla, per favore?»', 'ridere pace spiegare'],
    ['libro', '«Mi leggi questo libro?»', 'pace spiegare ridere'],
    ['giacca', '«Mi chiudi la giacca?»', 'spiegare ridere pace'],
  ],
  spiegare: [
    ['pianta=d:it-pianta', '«La pianta ha bisogno di acqua e di luce: per questo sta vicino alla finestra.»', 'ridere pace chiedere'],
    ['casco', '«Metto il casco: così, se cado, la testa è protetta.»', 'pace chiedere ridere'],
    ['lumaca', '«La lumaca porta la casa sulla schiena. Quando fa troppo caldo, ci entra dentro.»', 'chiedere pace ridere'],
    ['dado', '«Il gioco funziona così: prima lanci il dado, poi muovi la pedina.»', 'pace ridere chiedere'],
  ],
  ridere: [
    ['spaghetti', '«Guardate, sono il re degli spaghetti!»', 'chiedere pace'],
    ['banana', '«Pronto, pronto! Qui parla la banana!»', 'pace chiedere'],
    ['cappello', '«Aiuto, il mio cappello ha fame e mi mangia la testa!»', 'pace chiedere'],
    ['calzino', '«Ecco a voi il signor Calzino: bla, bla, bla!»', 'chiedere pace'],
  ],
};
/** livello 2: nessuna frase del livello 1 */
const FRASI = {
  ridere: ['«Ho visto una banana che salta sul tappeto!»', '«Oggi parlo come un robot: bip, bop.»', '«Ho i calzini sulle orecchie: sono un coniglio!»', '«La minestra mi ha fatto il solletico al naso!»', '«Sono un elefante e mi nascondo dietro una matita!»'],
  spiegare: ['«Il ragno ha otto zampe, la formica ne ha sei.»', '«Il ghiaccio si è sciolto perché qui fa caldo.»', '«Prima si mettono i calzini, poi le scarpe.»', '«Questa scatola si apre così: si preme qui e si tira.»', '«Le api volano sui fiori perché cercano il nettare.»'],
  chiedere: ['«Mi presti la gomma?»', '«Mi tieni la giacca un momento?»', '«Dove sono i pennelli?»', '«Mi aiuti ad aprire la merenda, per favore?»', '«Chi viene con me a saltare la corda?»'],
  pace: ['«Non l’ho fatto apposta. Prendo un fazzoletto.»', '«Ho detto una parola brutta. Mi dispiace.»', '«Non voglio più litigare. Siediti qui vicino a me.»', '«Ti ho pestato un piede, scusami tanto.»', '«Hai ragione tu, adesso tocca a te.»'],
};
/** livello 3: un litigio, due momenti. f: la cosa; a: [giusta, sbagliate] subito; b: [giusta, sbagliate] dopo */
const LITIGI = [
  { f: 'palla', t: 'Due bambini tirano la stessa palla, uno di qua e uno di là.', a: ['«Giochiamo un po’ per uno.»', '«È mia e basta!»', '«Non gioco mai più con te.»'], b: ['«Ho tirato troppo forte. Mi dispiace.»', '«Hai cominciato tu.»', '«Adesso lo dico a tutti!»'] },
  { f: 'altalena=d:mondo-k:keinu', t: 'Due bambini vogliono salire per primi sull’altalena.', a: ['«Dieci volte tu e dieci volte io.»', '«Vai via, questo posto è soltanto mio!»', '«Se sali tu, non ti parlo più.»'], b: ['«Ho gridato. Scusami.»', '«Io avevo ragione e tu no.»', '«Tu non sei capace.»'] },
  { f: 'trenino', t: 'Due bambini giocano con il trenino. Uno vuole un ponte, l’altro vuole una stazione.', a: ['«Facciamo prima il ponte e poi la stazione.»', '«Si fa come dico io!»', '«Allora rompo tutto!»'], b: ['«Ti aiuto a rimettere a posto i binari.»', '«La tua stazione era brutta lo stesso.»', '«È tutta colpa tua.»'] },
  { f: 'pennarello', t: 'C’è un pennarello solo e due bambini lo vogliono nello stesso momento.', a: ['«Finisci il fiore, poi me lo passi?»', '«Dammelo subito, lo voglio adesso!»', '«Te lo nascondo.»'], b: ['«Te l’ho strappato di mano. Scusa.»', '«Il tuo disegno non mi piace per niente.»', '«Non m’importa.»'] },
  { f: 'libro', t: 'Una bambina guarda un libro. Arriva un’altra bambina e lo vuole anche lei.', a: ['«Guardiamolo insieme!»', '«L’ho visto prima io, lascialo!»', '«Con te non ci sto.»'], b: ['«Ti ho risposto male. Mi dispiace.»', '«Smettila di fare quella faccia.»', '«Domani lo prendo ancora io e non te lo do.»'] },
];

/* ================================================================ K-194: resto sul mio racconto. [frase, quello che c'entra, quello che non c'entra] */
const PAL = 'paletta=sachunterricht/pflanzkelle', ANN = 'annaffiatoio=around__the__house/watering_can', UOVO = 'uovo=bakery/egg', GREMB = 'grembiule=bakery/apron', SLI = 'slitta=winter/sled';
const INTRUSI = [
  ['«Abbiamo lavorato nell’orto.»', `${PAL} ${ANN} lombrico`, 'pinguino'],
  ['«Ha nevicato!»', `guanto ${SLI} sciarpa`, 'costume_da_bagno=clothing/swimsuit'],
  ['«Siamo andati in campeggio.»', 'tenda torcia sacco_a_pelo=camping/sleeping_bag', 'balena'],
  ['«Abbiamo fatto la torta.»', `${UOVO} ${GREMB} cucchiaio`, 'bicicletta'],
  ['«Siamo stati al mare.»', 'secchiello=beach/bucket conchiglia stella_marina', 'sci'],
  ['«Siamo andati in biblioteca.»', 'libro bibliotecaria libreria', 'pentola'],
  ['«Pioveva forte.»', 'ombrello stivali impermeabile', 'occhiali_da_sole'],
  ['«Abbiamo festeggiato un compleanno.»', 'torta_di_compleanno palloncino regalo', 'sega'],
  ['«Abbiamo visto gli animali della fattoria.»', 'mucca gallina maialino', 'squalo'],
  ['«Abbiamo suonato tutti insieme.»', 'tamburo flauto chitarra', 'frigorifero'],
  ['«Abbiamo viaggiato in treno.»', 'treno valigia finestra', 'lavatrice=around__the__house/washing_machine'],
];
const MIEI = [
  ['«Avevo la febbre.»', 'letto termometro dottore orsacchiotto', 'scala coccodrillo'],
  ['«Ho imparato ad andare in bicicletta.»', 'bicicletta casco cerotto parco', 'pentola pesce'],
  ['«Abbiamo piantato i girasoli.»', `${PAL} ${ANN} sole girasole`, 'treno cuscino'],
  ['«Siamo andati a pescare al lago.»', 'lago canna_da_pesca barca pesce', 'sveglia forbici'],
  ['«Di sera è mancata la luce.»', 'lampada torcia candela luna', 'gelato pallone_da_spiaggia'],
];
const MODELLI = [
  [[UOVO, 'forno', 'torta'], '«Prima abbiamo rotto le uova e mescolato. Poi la torta è andata in forno. Alla fine ne abbiamo mangiata una fetta per uno.»'],
  [[PAL, ANN, 'girasole'], '«Prima abbiamo messo il seme nella terra. Poi ogni giorno gli abbiamo dato l’acqua. Alla fine è nato un girasole.»'],
  [['pioggia', 'stivali', 'arcobaleno'], '«Prima pioveva forte. Poi siamo usciti con gli stivali. Alla fine è spuntato l’arcobaleno.»'],
  [['carta', 'forbici', 'aquilone=toys/kite'], '«Prima abbiamo scelto la carta. Poi l’abbiamo tagliata con le forbici. Alla fine il nostro aquilone ha volato.»'],
  [['palla', 'albero', 'scala'], '«Prima giocavamo con la palla. Poi la palla è rimasta sull’albero. Alla fine la maestra è andata a prenderla con la scala.»'],
];

/* ================================================================ K-929: faccio una domanda e continuo */
const RISPOSTE = [
  ['Dove dormite in gita?', 'tenda', 'spazzolino gelato'], ['Chi fa il pane?', 'fornaio=occupations/baker', 'luna armadio'], ['Dove andiamo a vedere i pesci?', 'acquario', 'cappello postino'],
  ['Chi ti taglia i capelli?', 'parrucchiere=occupations/barber', 'cucchiaio nave'], ['Chi porta le lettere?', 'postino', 'nuvola limone'], ['Che cosa ti metti quando fa molto freddo?', 'berretto_di_lana', 'sedia limone'],
  ['Dove dorme l’uccellino?', 'nido', 'trattore armadio'], ['Con che cosa tagli la carta?', 'forbici', 'gatto nuvola'], ['Chi spegne il fuoco?', 'pompiere', 'palla sedia'], ['Che cosa c’è per merenda?', 'mela', 'treno lampada'],
  ['Con che cosa andate in città?', 'autobus', 'fiore gelato'], ['Dove compriamo le medicine?', 'farmacia', 'farfalla trottola'],
];
/** [figura, notizia, domanda che continua, due domande fuori posto] */
const NOTIZIE = [
  ['spiaggia', '«Ho trovato una cosa che luccica sulla spiaggia.»', '«Me la fai vedere?»', '«Oggi è martedì?»', '«Chi apparecchia?»'],
  ['torta_di_compleanno', '«Domani è il mio compleanno.»', '«Quanti anni compi?»', '«Piove?»', '«Di che colore è il tappeto?»'],
  ['dente', '«Mi è caduto un dente.»', '«Ti ha fatto male?»', '«Chi ha preso la palla?»', '«Ti piace la pasta?»'],
  ['nonno', '«Il nonno mi ha insegnato un gioco nuovo.»', '«Come si gioca?»', '«Perché le mucche hanno le corna?»', '«Dov’è il frigorifero?»'],
  ['gattino', '«Da oggi abbiamo un gattino.»', '«Come si chiama?»', '«Hai visto le mie forbici?»', '«Domani c’è il sole?»'],
  ['lumaca', '«In giardino ho visto una lumaca grandissima.»', '«Dove andava?»', '«Mi chiudi la giacca?»', '«Quanto costa il latte?»'],
  ['costruzioni', '«Ho fatto una torre altissima.»', '«Come fa a stare in piedi?»', '«Hai sonno?»', '«Dove dormono le rondini?»'],
  ['chitarra', '«So suonare una canzone con la chitarra.»', '«Ce la fai sentire?»', '«Dove sono i miei guanti?»', '«I pesci dormono?»'],
  ['bicicletta', '«Adesso vado in bicicletta senza rotelle!»', '«Chi ti ha insegnato?»', '«Che cosa c’è per merenda?»', '«Il tappeto è blu?»'],
  ['zucca', '«Nel nostro orto è cresciuta una zucca enorme.»', '«Che cosa ci farete?»', '«Hai una matita rossa?»', '«Chi sta alla porta?»'],
  ['aereo', '«Ho visto un aereo da vicino.»', '«Faceva tanto rumore?»', '«Mi passi l’acqua?»', '«Quando nevica?»'],
];

/* ================================================================ K-197: le storie su cui si dice la propria. Figure, testo (40-60 parole) */
const STORIE = [
  { t: 'L’autobus è partito', f: 'cappello autobus lumaca', s: 'Sofia e la nonna aspettano l’autobus per andare allo zoo. Il vento porta il cappello della nonna in mezzo al prato. Sofia corre a prenderlo. Quando torna, l’autobus è già partito. «Pazienza», dice la nonna, «andiamo a piedi». Lungo la strada vedono tre gatti e una lumaca.' },
  { t: 'La barca di carta', f: 'barchetta fontana=miscellaneous/fountain anatra', s: 'Omar fa una barca di carta e la mette nella fontana. La barca gira, gira e poi affonda. Omar ne fa un’altra, più grande. Questa resta a galla. Arriva un’anatra, guarda la barca e la segue. Fanno il giro della fontana, una dietro l’altra, finché la carta è tutta bagnata.' },
  { t: 'L’aquilone', f: 'aquilone=toys/kite albero scala', s: 'Giulia corre sul prato con il suo aquilone. Il filo si rompe e l’aquilone resta su un albero. Un signore con la scala lo prende. L’aquilone, però, ha un buco. Giulia ci mette una toppa a forma di stella. Adesso, quando vola, c’è una stella anche di giorno.' },
  { t: 'La torta storta', f: `${UOVO} forno fragola`, s: 'Oggi in sezione si fa la torta. Emma conta le uova, Youssef mescola. Ma dal forno esce una torta tutta storta: di qua è alta, di là è bassa. «Sembra uno scivolo!», dice Emma. Ci mettono sopra una fragola e la fragola scivola giù. Ridono tutti, e la torta è buonissima.' },
  { t: 'Il gatto della biblioteca', f: 'libro gatto topo', s: 'In biblioteca vive un gatto arancione. Dorme sempre sulla sedia più comoda. Un giorno Aisha si siede proprio lì per guardare un libro. Il gatto la fissa, poi le salta in braccio. Aisha gli racconta la storia di un topo. Quando il topo scappa, il gatto apre un occhio solo. Poi si riaddormenta.' },
  { t: 'La zucca gigante', f: 'zucca corda minestra', s: 'Nell’orto della scuola cresce una zucca. Ogni giorno è più grande. In autunno nessuno riesce ad alzarla: né la maestra, né il cuoco. Allora Chen ha un’idea: la legano con una corda e tirano tutti insieme. Uno, due, tre! La zucca arriva fino in cucina, e la minestra basta per tutta la scuola.' },
  { t: 'Lo stivale solo', f: `stivale=d:mondo-i:stivale ${ANN} fiore`, s: 'Ioana trova uno stivale accanto al cancello. È uno solo. Lo mette sul muretto, così chi l’ha perso lo vede. Passa un giorno, passa una settimana, ma non viene nessuno. Allora Ioana ci mette dentro la terra, un seme e un po’ d’acqua. In primavera dallo stivale spunta un fiore giallo.' },
  { t: 'Il concerto delle pentole', f: 'pentola cucchiaio scopa', s: 'Piove e in giardino non si può andare. Mattia prende un cucchiaio e batte su una pentola. Blessing fa suonare due coperchi. Lorenzo scuote un barattolo di riso. Che rumore! La maestra si tappa le orecchie, poi prende la scopa e balla. Quando smette di piovere, nessuno se ne accorge.' },
];
const TURNI = { 1: [0, 3, 4, 5, 6], 2: [1, 4, 5, 6, 7], 3: [2, 5, 6, 7, 3] };

/* ================================================================ K-832: questa storia mi fa venire in mente */
const RACCONTI = {
  milo: { t: 'Il bambino nuovo', f: 'porta palla scivolo', s: 'Oggi in sezione c’è un bambino nuovo. Si chiama Milo. Sta vicino alla porta e non dice niente. In giardino, vicino allo scivolo, Aisha gli tira la palla. Milo la prende e ride.' },
  re: { t: 'Il re che si annoiava', f: 'corona trenino corda', s: 'C’era una volta un re che aveva cento giocattoli e si annoiava. Un giorno dalla finestra vide due bambini. Giocavano con un pezzo di corda e ridevano tanto. Il re scese in cortile e chiese: «Posso giocare anch’io?» Quel giorno non si annoiò più.' },
  camion: { t: 'Due amici e un camion', f: 'camion strada ponte', s: 'Giulia e Tommaso vogliono lo stesso camion. Tirano, gridano, e nessuno dei due gioca. Giulia ha fatto una strada lunga, Tommaso ha fatto un ponte. Poi attaccano la strada al ponte. Adesso il camion corre sulla strada, passa sul ponte e torna indietro: giocano tutti e due.' },
  buio: { t: 'Tic, tic, tic', f: 'luna torcia rubinetto', s: 'Di notte Emma si sveglia e ha sete. Il corridoio è buio. Si sente un rumore: tic, tic, tic. Emma si ferma, il cuore le batte forte. Poi accende la torcia e guarda: è il rubinetto che gocciola! Emma beve, lo chiude bene e torna a letto.' },
  torre: { t: 'La torre che cadeva', f: 'tappeto costruzioni sedia', s: 'Leonardo costruisce una torre sul tappeto. Cade. La rifà, e cade ancora. «Basta!», dice. Poi guarda meglio: sotto ci sono i cubi piccoli. Allora mette sotto quelli grandi e ricomincia da capo. Questa volta la torre resta in piedi, alta come la sedia.' },
  orso: { t: 'L’orsacchiotto perduto', f: 'orsacchiotto siepe panchina=d:mondo-i:panchina', s: 'Al parco Lorenzo perde il suo orsacchiotto. Lo cercano sotto la panchina e dietro la siepe. Niente. Il giorno dopo sul cancello c’è un biglietto: «Ho trovato un orso». L’orsacchiotto è dal giornalaio, seduto sul banco, e aspetta Lorenzo.' },
  seme: { t: 'Il seme di Chen', f: `${ANN} sole pianta=d:it-pianta`, s: 'Chen mette un seme nella terra. Il primo giorno non succede niente. Il secondo nemmeno. Chen gli dà l’acqua e aspetta. Aspetta ancora. Una mattina di sole nella terra c’è un puntino verde. «È uscito!», grida Chen, e tutti corrono a vedere.' },
  passero: { t: 'Il passero sul balcone', f: 'passero telefono scatola', s: 'Sul balcone di Ginevra c’è un passero che non vola. Ginevra non lo tocca: chiama la mamma, e la mamma telefona a chi cura gli uccelli. Arriva una signora con una scatola. Dopo due settimane il passero sta bene. La signora apre la scatola e lui vola via.' },
};
/** livello 1: sì = assomiglia alla storia; no = non c'entra (a volte ha una parola uguale) */
const SOMIGLIA = [
  ['milo', ['«Io ho dato la mano a un bambino che era solo.»', '«In piscina una bambina mi ha detto: giochi con me?»', '«Il primo giorno anch’io non parlavo con nessuno.»'], ['«Ho visto un aereo.»', '«Le mie scarpe sono blu.»', '«La porta del bagno è verde.»']],
  ['buio', ['«Anch’io ho sentito un rumore di notte: era il gatto.»', '«Avevo paura di un’ombra, ma era la mia giacca.»', '«In tenda qualcosa grattava. Era solo un ramo.»'], ['«A pranzo ho mangiato il riso.»', '«Io bevo sempre con il bicchiere rosso.»', '«Il mio letto ha quattro gambe.»']],
  ['torre', ['«Il mio puzzle non veniva. Ho provato e riprovato, e poi è venuto.»', '«Cadevo sempre dal monopattino, ma adesso ci riesco.»', '«Ho rifatto tre volte il nodo, e alla fine ha tenuto.»'], ['«I miei cubi sono nella scatola gialla.»', '«Domani andiamo in biblioteca.»', '«Le giraffe sono alte.»']],
  ['orso', ['«Avevo perso un guanto e la maestra l’ha ritrovato.»', '«Ho trovato una chiave e l’ho portata al suo padrone.»', '«La mia palla era sparita, poi l’ha riportata un signore.»'], ['«Gli orsi dormono d’inverno.»', '«Nel parco c’è uno scivolo.»', '«Oggi ho una maglietta a righe.»']],
  ['seme', ['«Ho aspettato tanto, e poi il pulcino è uscito dall’uovo.»', '«Ogni mattina guardavo se era caduta la neve. Un giorno c’era!»', '«Ho contato i giorni fino alla gita, e finalmente siamo partiti.»'], ['«La mia matita verde è corta.»', '«Io non mangio i semi dell’anguria.»', '«Il cane del vicino abbaia.»']],
];
/** livello 2: [vita], [libro] */
const VIENE = [
  ['re', ['«Un giorno che pioveva abbiamo fatto una capanna con la coperta.»', '«Io gioco per ore con una scatola.»', '«Ieri ho chiesto a due bambini: posso giocare con voi?»'], ['«Mi viene in mente la principessa che non rideva mai.»', '«È come il re che cambia i vestiti con il pastore.»', '«C’era un drago pieno d’oro che non aveva amici.»']],
  ['passero', ['«Al parco ho visto un riccio e non l’ho toccato.»', '«Il nostro gatto è andato dalla veterinaria ed è guarito.»', '«D’inverno in giardino diamo i semi agli uccelli.»'], ['«È come il topolino che libera il leone dalla rete.»', '«Mi viene in mente la fata che cura l’ala alla rondine.»', '«C’era un gigante che teneva un nido sulla spalla.»']],
  ['orso', ['«Ho lasciato il berretto sull’autobus e l’autista l’ha tenuto.»', '«Ho messo un cartello: chi ha visto il mio trenino?»', '«Il mio coniglio di stoffa era finito dentro il cuscino.»'], ['«È come la scarpetta che il principe riporta a Cenerentola.»', '«Mi viene in mente la bambola che torna a casa a cavallo di un’oca.»', '«C’era un re che aveva perso la corona nella pancia di un pesce.»']],
  ['buio', ['«In campeggio ho acceso la torcia per andare in bagno.»', '«Una volta ho sentito la pioggia e non capivo che cosa fosse.»', '«Io di notte tengo una piccola luce accesa.»'], ['«Mi viene in mente il fantasma che aveva paura dei bambini.»', '«È come l’orso che chiede alla luna di dormire con lui.»', '«C’era un drago che non riusciva a dormire al buio.»']],
  ['torre', ['«Ho imparato a fischiare dopo tanti giorni.»', '«Il castello di sabbia è crollato, e noi l’abbiamo rifatto.»', '«La mia collana si è rotta e ho infilato di nuovo le perle.»'], ['«È come il porcellino che fa la casa di mattoni.»', '«Mi viene in mente la formica che porta una montagna, un granello alla volta.»', '«C’era una strega che sbagliava sempre la pozione.»']],
];
const INSIEME = [
  ['camion', ['«Io e mia sorella abbiamo messo insieme i mattoncini.»', '«Avevamo un pennello solo, e abbiamo dipinto un po’ per uno.»', '«Volevamo tutti e due la palla. Poi abbiamo fatto una partita.»'], ['«Il camion della spazzatura passa il lunedì.»', '«Mi piace il rosso.»', '«Sul ponte passa il treno.»']],
  ['seme', ['«Abbiamo messo un fagiolo nel cotone e ogni giorno lo guardavamo.»', '«Il dente ballava e ballava. Dopo tanti giorni è caduto.»', '«Il pane doveva crescere: abbiamo aspettato e aspettato.»'], ['«La terra si mette nei vasi.»', '«Io mi alzo presto.»', '«Il mio numero preferito è il due.»']],
  ['passero', ['«Una farfalla era rimasta in casa e abbiamo aperto la finestra.»', '«Il cane zoppicava. Ho chiamato subito un grande.»', '«Abbiamo aiutato una tartaruga a tornare nell’erba.»'], ['«Sul balcone ci sono due sedie.»', '«La mia scatola è piena di bottoni.»', '«Gli aerei volano molto in alto.»']],
  ['milo', ['«Quando sono arrivata qui, una bambina mi ha mostrato dov’è il bagno.»', '«Al mare non conoscevo nessuno. Poi abbiamo scavato una buca insieme.»', '«Al corso di nuoto un bambino mi ha fatto posto accanto a lui.»'], ['«La mia palla è a casa.»', '«In giardino c’è un albero alto.»', '«Milo è anche il nome di un cane.»']],
  ['buio', ['«Credevo che ci fosse un mostro, e invece era la tenda che si muoveva.»', '«Il tuono mi faceva paura. Poi ho capito che era lontano.»', '«Un fruscio nella siepe! Ho guardato bene: era un merlo.»'], ['«L’acqua del mare è salata.»', '«La torcia si tiene in mano.»', '«Io conto fino a dieci.»']],
];

/* ================================================================ K-174: la notizia della settimana */
const NOVITA = [
  { l: ['l’altalena nuova=d:mondo-k:keinu', 'una casa in costruzione=d:mondo-k:rakennustyo', 'i lavori in strada=d:mondo-k:tietyo', 'il mercato in piazza=d:mondo-k:tori'], a: 'qualcosa che si costruisce o si prepara' },
  { l: ['le rondini sono tornate=d:mondo-i:rondini#torna', 'un ramo è fiorito=sachunterricht/mandorlo-fiorito', 'è spuntato l’arcobaleno=weather/rainbow', 'è nato un pulcino=@pulcino'], a: 'qualcosa che succede nella natura' },
  { l: ['uno spettacolo a teatro=d:mondo-k:teatteri', 'la lettura in biblioteca=@biblioteca', 'un concerto di tromba=@tromba', 'la festa in giardino=@palloncino'], a: 'una festa o uno spettacolo' },
  { l: ['la fontana funziona di nuovo=miscellaneous/fountain', 'la panchina nuova=d:mondo-i:panchina', 'la fermata nuova=d:mondo-i:fermata', 'il semaforo nuovo=d:mondo-i:pedonale'], a: 'qualcosa di nuovo o di aggiustato nelle strade vicine' },
  { l: ['il giardiniere ha piantato i fiori=occupations/gardener', 'i pompieri sono venuti a scuola=@pompiere', 'la vigile ci ha fatto attraversare=@vigile', 'la bibliotecaria ci ha letto una storia=@bibliotecaria'], a: 'qualcosa di bello che ha fatto una persona' },
];
const ESEMPI = [
  ['altalena=d:mondo-k:keinu', 'C’è un’altalena nuova.', 'È nel parco.'],
  ['fontana=miscellaneous/fountain', 'Hanno aggiustato la fontana.', 'È in piazza.'],
  ['panchina=d:mondo-i:panchina', 'Hanno messo una panchina.', 'È davanti alla scuola.'],
  ['rondini=d:mondo-i:rondini#torna', 'Sono tornate le rondini.', 'Il nido è sotto il nostro tetto.'],
  ['bancarella=d:mondo-i:bancarella', 'Al mercato c’è un banco nuovo.', 'È vicino alla farmacia.'],
];
const ESEMPI3 = [
  ['giardiniere=occupations/gardener', 'In giardino hanno piantato un albero.', 'È vicino al cancello.', 'L’ha piantato il giardiniere.', 'Noi gli diamo l’acqua.'],
  ['lavori=d:mondo-k:tietyo', 'Stanno aggiustando la strada.', 'È la via dietro la scuola.', 'Ci lavorano gli operai.', 'Facciamo un disegno per dire grazie.'],
  ['biblioteca', 'C’è un angolo nuovo per i bambini.', 'È in biblioteca.', 'L’ha preparato la bibliotecaria.', 'Andiamo a trovarla tutti insieme.'],
  ['semaforo=d:mondo-i:pedonale', 'C’è un semaforo nuovo.', 'È all’incrocio, vicino alla scuola.', 'L’hanno messo gli operai del Comune.', 'Impariamo bene quando si passa.'],
  ['teatro=d:mondo-k:teatteri', 'I bambini della primaria hanno fatto uno spettacolo.', 'È stato nel teatro del paese.', 'Hanno recitato due classi.', 'Li invitiamo a recitare da noi.'],
];
module.exports = { MOTIVI, FRASI, LITIGI, INTRUSI, MIEI, MODELLI, RISPOSTE, NOTIZIE, STORIE, TURNI, RACCONTI, SOMIGLIA, VIENE, INSIEME, NOVITA, ESEMPI, ESEMPI3 };

/**
 * it-lit-3-parole.js: the words of the Italian pages of Batch it-lit-3 (reading, writing, speaking in class 3, 2026-12-30) that are in
 * neither it-lit-12-parole.js nor it-lit-23-parole.js. Frozen and read word by word: also sounds of comics, labels of a library shelf (BAS,
 * CON), words of dialects and sister languages (sources in SOURCES.md of the package) and the two spellings a child has to correct (perche,
 * pò). A word that is in none of the three lists stops the gate (qa/verify-it-lit-3.js).
 */
'use strict';
const PAROLE = new Set(`
  abbaiare abbassarla abbia abbracceremo abbracciarti abitarci abitato abituano accarezzerei accendemmo accendersi accendono accesero accetta acchiappa
  accoglie accompagno accorge accorgono accorto accovacciata accovacciato acerbe acini acque adattata adda ade adriatico adulta affamata affare
  affascinante afferra afferrano affidabile affluenti affondo affondò affrontò aggiungono aggiunse aggiunto aggiustare aggiustato aggrappano agita
  aironi aiutarci aiutata aiuterà aiuterò aiutiamo aiutò allaga allontanano allontanava allungate allungò all’apicoltore all’edicola all’imbrunire
  all’incrocio all’indicativo alma altrimenti alzare alzate alzato alzavano amato amava amicis amir ammaccata ammetti ammiriamo anatroccolo andarono
  andersen andrà anfiteatro angoli annaffia annaffiamo annaffiano annaffiare annaffiato annaffiatoi annoda annota annuisce annulla annuncia annusato
  annusò anziano apicoltore apicoltori appannata apparire apparse appartamento appesantisce appiccicoso applaudito applaudivano applaudono applausi
  appoggi appoggiare appoggiarono appoggiata appoggiato apposta appunto aprirmi aprirono apă aracne archeologi arcisate argomento arida arlecchino
  arrabbiare arrabbiarmi arrampicava arrampicavo arrende arriccia arricciato arrinesci arrivando arrivarci arrivargli arrivarono arriveranno arriviamo
  ascensori asciugano asciugare asciugata asciugherei asciugò ascoltarla ascoltate ascoltavano ascoltavo ascolterei ascoltò aspettavi aspettavo
  aspetteranno assaggiata assonnata astrid astucci atena atlante atlanti attaccano attaccare attilio attivi attore attorno attraversare attraversarli
  attraversava auguro automobili avanzare averle averne avesse avrei avremmo avresti avventure avvertimenti avvicinano avvicinata avvicino avvicinò
  avvita avvitare azzurre babbo bacheca bagnandosi bagnano bagnare bagnava bagni baguette bal balbetta ballarono balle bancarella bandierina barbaro
  barbieri bas basile battaglia battaglie battendo batterono battevano battitura batto battuta battuto batté bava beatrix beccano beccate beffato bei
  bellini bellissime bellissimi belluno bell’osso benedetto bentornato benvenuti bergamo berretti berta bertine beveva bevvero bia biancospino biberon
  biglia bilal binari biografia biologa biologi biologo birillo bisbiglia bisbigliato bisbigliò bisognava bleah blocco boccetta bocciolo bolletta bombi
  borbottò bordighera borgo borracce botola botteghe bottiglietta brace branchi bread brevi brillare brillato brillò brividi brocche brontola brontolare
  brontolava brot brrr bru bruciare bruni brutte brutti buchino buffi bulloni buonissimo bussava busserei bussiamo buttarla buttiamo cabina cabine
  cacciano cacciatori cachi cada caddero cadeva cadute caduti cagliata caglio cala calamai calamaio caldaia caldi calmarsi calzelunghe calzolaia
  cambiare cambiarlo cambiarsi cambiava cammelli cammelliere camminando camminassi camminata camminerei cammino campanacci campania camper can canali
  cancellale cancellare cancellata cancellato cancellino canzoncine capii capirle capiscono capitale capitoli capitolo capivi capivo capomastro
  cappuccio capraia caprioli caprone capì carico carina carino carovana carpe carretto cartellini cartellino cartiera cartoncini caruso casali casaro
  cascò caseificio caserma castagni cat cattaneo cause cavalieri caviglia caviglie cavoli cede cedere celle cellulare cenano cenerentola centimetri
  centimetro centrale cercarlo cercava cercavo cercheremo cerreto ces cespuglio chiacchierare chiamarsi chiamata chiamatemi chiamerò chiami chiare
  chiederle chiederlo chiedete chiedeva chiediamo chiedila chiedile chiedilo chiedimi chiesa chiesero chiesti chilometri chiocciole chleb christian
  ciascuno cicatrice cigolio cinghia cinquanta cinquantamila cinquant’anni ciuf ciuffi clacson clap classi clima cocco codice cognomi coincidenza
  colando colapesce coleottero collana collegamento collera collodi colomba colonne color colorala coloralo colorata colosseo colpetto colpevole
  colpisce colpiva comandano comandante comandi comando combina combinavo cominciarono cominciava cominciavano commenta commenti commento commossa
  commosso commuove commuovere comparire complete complimenti comportano comportato comprale comprarla comprati comprerà compreso compri com’erano
  concorda condividi conferma confondono congelatore conoscete conoscevano conosciamo conserva conservare conservata consigli consiglia consigliato
  consigliava consigliò consolato contadini contate contava contenitore contentissimo contenuto continuare continuava controllare controlli convince
  convinta coperchi coperti copiale copialo copiava copiavo copie copione coppa coprirono coprono coprì cor cora corpi correggere correggerlo correggono
  correndo correrei correttore corridoi corsaro corsi corteccia cortesia cos costantinopoli costato costava costellazione costi costruire costruireste
  costruirne costruiscono costruttori costruì costumi cos’era craa crash cratere crateri crea crebbe credersi crederà credeva credevano credo creduto
  cremona crepacci crescerà cresciuto creta cristalli cristo crocetta crolla cronaca crrr crunch crusca cucinano cucinate cucio culla cuoceva cuoricini
  custodia cò dall’acqua dall’altra dall’armadio dall’edicola dall’elenco dall’inizio dall’ultima danimarca darmi darne dati dea deboluccio decidere
  decidi decidono decifrare decisa decisione decisioni decora decorare dedalo dell’adamello dell’alba dell’anno dell’apertura dell’appennino
  dell’aquilone dell’arcobaleno dell’attenzione dell’autobus dell’autore dell’economia dell’esercizio dell’estate dell’inchiostro dell’isolato
  dell’italiano dell’orco dell’orto dell’ospite dell’ottovolante delta delusa delusissima deluso demetra denso dentini descrive descriveva descrivila
  descrizione dialoghi diari diavolo dica diciotto didascalia didascalie diente difende difendersi differenze dillo diluvia diluviare dimenticava
  dimenticherai dimenticò dimostra dinte dio dioniso dipinta dipinte dipinti diranno dirci direte disastro discendono discussa discussione disegnarla
  disegnata disegnate disegnino disperata disperato disperazione dispetti dispiace dispiaceva disprezziamo distanza distinti distribuisce distribuito
  distrugge disturbarla disturbo disubbidiente disubbidisce diventarono diventati diventato diventava diventerà diventi diverte divertenti divertito
  divertiva dolcemente dolcezza dolcissimi dolomiti don donati donne doppione dormirei dormirono dovevamo dovevano dovevo drais driiin drin dubitare
  dubito duca duemila durare durata durissimo d’animo d’elba d’invidia d’orta eau economia edicola editore editori edmondo effetti effetto el elastico
  elba elegge elementare elettrica elettrico elira emergere emilio emozionata emozionato emozioni entrammo entrando entriamo entusiasta er eroi eruttò
  eruzione eruzioni esagerare esaudirò esaurito esegue esemplari esercito esistono esopo esperimenti esperimento esperte esserne et etichetta etichette
  evapora evaporare evidenzia evidenziato fabbri facevano facevi facevo facili facilmente falliscono falsa famosi famoso fantasia fantastico farebbe
  farla farle farlo farsi farti fastidio fastidioso fatate fatemi fatte fattorie felpa femmine fenicotteri fenicottero fer ferita fermarsi fermate
  fermati feroci ferri fertile fessure fiati fidare fierissima figlie filastrocche filato file finali finirono finisca finisco finte fio fioca fioco
  fioriscono firmata firmava fischiarono fischiava fischietta fischietti fissi foderata foglietti fois fon fondata fonde fondò formale formano fornaia
  forni fortissima forzata forze fossero fotografie frantoio frattempo frenata freni frigoriferi frrr fuliggine fulmine fumava fumavo funzionano furiosa
  furono gabbie gal galla gamberi gar garelli gelosa geme gen genere geografica geppetto germogli germoglio gerundo gesti gettone gettò ghiacciai
  ghiacciaia ghiaia gianni giardinieri giglio giona giornate giradischi girandola giudicare giungla gladiatori gliela gliel’ho gliene gloria glu gnam
  gnocchi gocciolante gocciolare gocciolina golfo gomme gonfiare gonfiarmi gonfiarsi gonfiato gonfiò gorgoglia gra gradi graffi grafico grammatica
  grandezza grandissima grassetto grassi grat gratis gratitudine grattano grattò gre gremito gretel gridare gridava gridi grotte guaglione guance
  guardaparco guardarla guardarlo guarderei guardinga guarito guerra guidati guidi halima hand hans hassan hic hänsel icaro icona illuminato imbarazzata
  imbarazzo imbroglioni imbrunire imita immaginano immaginate immagino imparasse impedisce impigliarono impigliata importanti incantare incantato
  incantesimo incendio incerta inchina inchinò incolla incollare incolli incontrare incontrarono incontrarsi incontrato incredibili incrociate indaga
  indagare indicato indicazioni indirizzata indirizzi indizi indizio indovinano indovinare indovinate indovinato infila infilano informazioni ingannata
  ingannato inghiottite iniziale insegnano insegnare insegnate insegno intenerito interessanti interrogare intervistare intitola intreccio inventare
  inventati inventava inventore inventori invitano invitarla iride irma ivrea jasmin jua karin karl kazoo kemal labirinto lagune lait lamentava lamento
  lampadari lampeggiare lampione lampioni lancette lanciò lapte lascerò lasci lasciali lasciarono lasciati lasciava latino laurino lavarla lavati
  lavatoio lavavo lazio leccò leche legata legati legavamo leggenda leggende leggeresti leggerissimo leggetelo leghe legna leite lenticchia lentissimo
  lettore letture liberano liberato libere liguria limonata lindgren lineette linguaccia lisciò litigarono litigato litighi litigio litro livelli livio
  locale lodi lom lombardi lombardia lombrico lon londra longo lontan lorenzini lua lucchetti luccica luccicante lucio ludovico lumachella lumachina
  lume luminoso lună lupetti lupetto luz l’adda l’addome l’ammaccatura l’anatroccolo l’apicoltore l’arcipelago l’arena l’argomento l’astronoma l’atlante
  l’economia l’edicola l’effetto l’elastico l’elba l’esercito l’etichetta l’icona l’imbrunire l’immagine l’indizio l’infanzia l’intervista l’isolato
  l’obelisco l’onomatopea l’origine l’ortografia macchinetta macinano macinavano macine maddalena maestri magici maglioni magna magnifiche magra magre
  main maleducato mammiferi mammifero mancavano mancini mandarini mandata mandato mangiafuoco mangialo mangiando mangiarli mangiate mangiavano manifesti
  mantelli mantenere mantiene manzi mappe maracas marchetti marinai marini marionetta marsicani marsicano marti maschi massimo mastico mastro matei
  materassino materasso maturano max mazzo medicina melagrana mentiva merla mescolano mescolato mescolò messaggera messaggi messe messi messina mestee
  metamorfosi meteorologa metterci mettereste metterti mettete mettetevi mezz’ora miagolava miagolio mida migliorare migliorato migliori miglioro mila
  milch mina minaccia minaccioso miniere minimo minosse minuscola miracoli miraggi miraggio mirko mister misteri misurano misurato misuriamo mite miti
  mito molise mollette mollo momenti mond mongibello monopattino montagnola montato montefiore montenero moon mor morale morelli morgana morire morivo
  mormora morse morsega morto mosaici mossero mossi mostrano mostrarle mostrata mostrerei mostreresti mostrò mozzano mummia muore muoverà muoveva muovi
  murano muschi mână mão nacht nacquero nafta nanni napoletani narciso narrativa narrativo nascondere nasconderei nascondeva nascondiamo natë navigarono
  navigatore navigo nazionale negozi nell’arena nell’ottocento ner nerone nervosa nervoso nesci night nilo ninfa ninfe ninfea nobile nocciolo noche nodi
  noite notturni notturno novelle nuit numera numerati nutre nutrì nuvoletta nuvolette n’annava obbligatoria obelisco occhiacci occia odoro ofelee
  offende offendono offerte offese offeso officina offrirò ogne olanda olimpo olivi olivo ombrellone omegna oneglia onomatopea operai opinioni ordinalo
  ordinò orgoglio orgogliosa orienta originale orribile ospitare osserva ostacolo osò ottima ovidio ovunque padana padrona pag pagani pagnotte pali
  pallavolo pallida palme paludi panettone panifici panni papere par paragone paragrafi parcheggio pare pareggiato parere parisi parlatene partenope
  partenopea partenopei partenza particolari passaggi passarono passava passeggiata passeretti password pasticciere pasticcieri pattolo pavimenti pavone
  peggio pel pellegrini pelèr pendenza pendeva pennarelli pennarello pennino pensate pensava pensi pensiamo pensiero penzolano perderla perderà perdevo
  perdonato perdute perfetti pergolato pericolo pericolose pericoloso perle perodi persefone personali pesantissime pesati pesato pescate peter
  pettinano pettinava pettirossi piacenza piacere piacerebbe piaceva piaciute piaciuti pian pianerottolo piangere piani piantarono piantata piantati
  piantava pianto piastrelle piattini piattino picchi picchiare piccolissime piedibus piegare piegata piegati piegato piemonte pieni piero pietà pinze
  piomba pippi pir pizzo placa plana planetario plastica plic plop pochino pochissimo poema poesie poggia polacco polare poltrona polveri pompei
  pompiera pompon ponticello porcellino porge porpora portarono portatemi porterei portoghese portò posava poseidone possa possibilmente potevano potrai
  potrebbe potremmo potresti potter poverino povero pozzi pratica preferiscono preferiti preme premeva premiano prenda prenderne prendilo prendimi
  preoccuparsi preoccupato preparate preparavano presentata presentato presidente prestati prestiti previsione previsto preziosa primato principale
  privato problemi profondità programma promessa promesse promesso promette prometti pronunciarle propongo proposta proposte propria proprie prosciugate
  proteggerli protesse protestano protestato provala provale provano provarlo provarono provate provava proverò provi proviamo provoca pubblica
  pubblicare pubblicarla pubblicato pubblicità puliscono pulì pungere punisce punizione puntata puntate punteggiatura punteggio puntina pupo puzzolente
  pâine pão quassù quei quell’estate quell’inizio quell’ora quer querce quest’estate quinte raccoglieva raccoglievano raccolgono raccolse raccolta
  raccolte raccomanda raccontarla raccontarle raccontava raccontavano racconterebbe raddoppiare raddrizzò raggiungono ragionando raglia raglio
  rallentano rallentatore rametto rammendare rammendo randagio ranocchio rare rarissima rastrelli reagivano recensione recitavamo recitavano regalati
  regalò regga reggono registro regolari remavano renzo resina resiste respirava restarci restavano restituire restituirei restituisce revisione
  riaccende riaccese riaddormenta rialzò riaperto riascolto riassume riassunto ricade ricamo ricca ricerca ricevuto richiesta richiesto ricominciare
  ricominciò riconoscere ricorderanno ricotta ridai ridano riduce riempiamo riempiva riempì rientrata riesco riescono rifarei rifaresti riferimento
  riflesso riflette rigido rigore riguarda rimandare rimandata rimandato rimase rimasero rimbalzare rime rimpiange rincorsa ringhio ringraziamo
  ringrazio rinunciare rinunciato rinviata riparano riparavo riparazione riparo riparò ripetuto ripidissime ripido riportarla riposato riprende
  riprenditi ripresa ripreso riprovato riprovo rischiato riscritte riscrivili risero riserva risolvere rispetto risponderci rispondete rispondetemi
  rispondigli ritaglialo ritardi ritira ritirano ritmo ritrovare riuscire riusciva riuscivo riv rivalta rivedo rivedono rivela rivisto rivolto rodari
  romana romanesco romani romano romanzi romolo ronf ros rosalia rosetta rosicchia rosicchiato rosicchiò rosmarino rotolato rotoli rotolo rotolò rotte
  rovereto rovescia rovesciata rovesciava rovesciò rovina rovinano rovinare rovinato rubati ruggire ruggito rulli rumena rumene rumorose rusco russare
  sabotare sacca sacra saetta saggio said saldo salendo salgari salina saline salito saltando saltarono saltellando salute saluterei salvano salvi salvò
  sami samu sandokan sandro saper sapevi saporita sappiamo sardine sarebbero sarei saremmo sbadigliando sbadigliato sbagliare sbam sbang sbattevo
  sbrigati sbucciato scaffali scaldare scaldarsi scaldato scalderai scaldo scalpello scambiano scambiate scappate scappi scarafaggi scarafaggio
  scarrafone scavano scavi scccc scegliere scegliete sceglieva scesa scesi schegge schiacciano schiacciato schwarz sciocco sciogliersi sciolga sciolto
  scivolarono scivolò scolastico sconosciuto sconto scoperto scoppiano scopriva scoprono scosso scricchiolò scrissero scritte scritti scrittore
  scrittori scrivergli scriverne scrivilo scrollò scuolabus scuoto scuotono scure scusiamo sdraiata sdraiate sdraio seccare secchiello sedersi sedette
  sedili segare segato segnali segreteria segui seguiamo seguire seguirla seguirli seguirono seguito seimila seleziona selfie selvatiche semafori
  sembrato sembravo sembrò senta sentirlo sentirono sepolta seppellisce seppia ser serchio seria serratura servire serviva servì sessanta setaccio
  settantasette settimo sfamato sfamavano sfera sfidato sfidò sfiorarono sfortuna sgonfio sgranare sgranocchia sgrat sgridare sgridato sguardo siccome
  siciliane siepe siepi silente silenziosi simbolo similitudine similitudini sipario sirene sirenetta sistemano sistemava situazione slogata slurp
  smalto smarrita smarrito smesso smette smettere smetti smorfie snif soare soffiano sognato sognava soja sol soldato soleil solletico sollevare
  sollevata sollevato somigliano sommato sonne sopracciglia sopracciglio sorcio sorgente sorprende sorridente sospettati sospettato sospetto sospiro
  sostiene sotterraneo sottoinsù sottolineatura sottolineo sottoterra sottotitoli sottotitolo sottovaso spacca spaesata spagnola spagnolo spaiato spala
  spalava sparire spariscono spariva spasso spaventare spazzacamino spazzatura spedisce spegnerla spegnersi spegnete spegneva spegniamo spengono spero
  spettacoli spettacolo spettatori spezza spezzava spicchi spiegati spiegato spiegavano spighe spingerei spingono spinoso spinsero spioncino spiritoso
  splash spogliatoi spogliatoio sporche spostarsi spostata spostiamo sprecò spruzza spruzzi spugne spuntato spuntò sputa squic squiiik squisita staccare
  staccato staccava stambecchi stampare stampo stancò stanghetta stanghette starci starebbe starebbero starnutire starnutisco starnutito starnutì statua
  stavamo stavolta stelline stenderle stendo stendono stesa steso stirato stoffe stomaco stonata stonati stracci strappò strascicando strati strato
  strettissime stridulo strisciata strizza strizzano studiamo studiando stupide stupire stupore succedeva succedono successe succhia succhiano
  succhiavano suggerisce suggeritore sull’alluce sull’obelisco suonando suonavano suonò supera superare superò sussurrare sussurrato svanisce
  svegliatela sveglierei svelare svelato svezia svuota svuotano swahili tabelline taciturno tacque tagli tagliata tagliati tagliò talento tamburino tano
  tappa tappammo tappe tarantasio tarek teatri teiera telaio telefonare telefonata telefoniche telefonò televisioni temporali tenerezza tenerlo tenersi
  tenne tentativi tentativo terrazze terremoti tes tesa tese tesseva tessi tessitura tessé testarda testi tettoia ticchettano ticchettio ticino timbro
  tipografa tipografia tirando tirarono tiravano titoli toccare toccata toccatevi toccati toccato toccò toglili toglilo tolse tolti tolto tomas tombino
  tonde tonf toni tooth tornando tornavo torrone tosa tosca toscana toscano tovagliolo traccia tradisce tradotto traduce trampolino tranquille
  tranquillità trasferito trasformano trasformare trasformarlo trasformazione trasformò traslochi trasparente trattateli trattenne trattenuto traversa
  travestono trecento tredicesimo tredici tremando tremava tremavo tremilatrecento tremò trentino-alto trentuno trent’anni tridente triglie trilussa
  tronchi trono trote trovava trovavi troverà tubetto tuffata tuffò tullia tum tump turbo turco tuuu tò uccidono uccise ulisse umida umore undicimila
  ungherese unghie unirle unite unì un’affermazione un’associazione un’azione un’estremità un’etichetta un’icona un’immagine un’intervista un’invitata
  urlato urlo urlò usando usano usarlo usarono usate usati usava uscimmo uscirono uscirà uscivano usò uvetta vacanze vaga val valenti valere valeva
  valverde vanagloria vaniglia vanta vantaggio vaschette vecchissimo veda vedrai vedresti veleni velisti vendere venderti veneti veneto venivamo
  venivano ventosa ventose vent’anni verdure vergognano vergognavo vergogno veri versato vetrai vetraio vetrina viaggi viaggiato viaggiatore viaggiava
  viali viandante vibra vicinissima videochiamata videro vigilia vignette vil villa vinco vinse vio violoncello visitare visitatori visse vissero vito
  vivente vivi vocina vocione volarono volava voler volle voltarmi voltata voluto vorremmo vorrà vortata vostro vota voti votiamo víz water xhesika yara
  yuri zahn zampata zan zattera zeno zeus zoologa zuccheri zucchine zzz água
`.trim().split(/\s+/));
module.exports = { PAROLE };

/**
 * it-lit-23-parole.js: the words of the Italian pages of Batch it-lit-23 (spelling, grammar, words for classes 2 and 3, 2026-12-30) that
 * are not in it-lit-12-parole.js. Frozen and read word by word: forms of verbs, plurals, terms of grammar, pieces of words (syllables,
 * endings, prefixes) and the wrong spellings a child has to find. A word that is in neither list stops the gate (qa/verify-it-lit-23.js).
 */
'use strict';
const PAROLE = new Set(`
  ceno len rio ca-len-da-rio dimmi gocciola vendono messaggio entrati arrivata como gamb-e-ro gam-ber-o ga-mbe-ro cammelloca qualche filo cartel car tella cantanti musicisti dell’orso dell’elefante gam-be-ro lan-ter-na tap-pe-to pa-stel-lo bat-ta-glia ca-ne-stro salu- abba- soffit- salu abba soffit bù acquisto alunna alzata antonio ascoltiamo avanza bambu bibliobus biglie boscaiolo canestro canna capanno cappotti casseforti cercata cerchiato chiamato ciò collaboratore collaboratrice collega colline comici comico confuso darò delicato facessi finge freddissima frena frettolosa giacche giornal giustifica imprevisto infinito inganna insipida ira istrice lanterna laveremo legione lieve mezzi millesimo nacque nazione nevicava oliva palco pallini piacque regione riflessivi ringhioso riparati riportare ritmico rivedere saliti saltate scalino schiarpa seduti segreta seminato sentita serena sessant’anni soleggiata splende spuntata starò strappato torbido tornati torrente traballa trasporto travestito tremare ultime veste prestami pareggio deserta mordo alzerebbe dall’albero paniere matrimonio cervo piovoso a-lto a-pri-le a-quil-a a-spi-ra-pol-ve-re ab abastanza abb abbaiano abbaiava abbassare abbastanza abbiate abbreviazioni abbronzata abitare abitava abitazione ac-qua ac-qua-rio acacia acacie
  accelera accelerare accelerazione accendeva accenti accorda acquazzone acquolina addosso aderno adige adro affermativa affondata affrontare ag-lio agg agganciato aggettivi aggettivo aggiunta
  agi agna agnata agno aia aio aiutanti aiutavo aiuteremo al-ba al-lo-ra al-to alberghi albergi albergo alcuni alfabetico all all’acqua all’acquario all’alba all’anno all’aquila all’articolo
  all’aschensore all’entrata all’errore all’imperfetto all’improvviso all’infinito all’inizio all’insù all’ombra all’orecchio all’orizzonte all’orlo all’ovile all’uscita allacciamo allegre
  allegri allegria allenare allenarsi alleno allergia allergie allimprovviso allungala almeno alo alt-o altezze altissimo alunni alzano amadou amara ame amichi amicizia ammiraglio ana anch’io
  ancona andat andato andavamo andavano andrai andrea andremo andrò annaffio annunciano annunciò annuso ano ante antica antiche anticipo antilope aosta apostrofi apostrofo appoggio appuntita
  apr apribottiglie aprirà aprirai apriranno apriremo aprirete aprirò aprite apriva aprivamo aprivano aprivate aprivo aq-ui-la ar ar-co-ba-le-no ara archi arco arcobaleni are ario ariva arno
  arrabbiarsi arrivat arrivate arrivavano arriverà arrossisce arrotondate articolata articolate articoli articolo as asce asciugamani asciugato asciugo ascolti asparaghi asparagi asparago
  aspettarla aspettarmi aspettato aspettava aspettavano aspira aspra assaggiare assaggiarne assaggiato assaggio assomigliano astratti astratto ato attaccapanni attaccate atten attento attere
  attrezzi attrezzo attro au au-to-mo-bi-le ava avevano avevate avevi avi avo avrò avv avventuroso avverbio avviso azzone ba ba-gno ba-rca backspace bag-no bagagliaio baia balconi ball ballate
  ballava ballavamo ballavano ballavate ballavi ballavo balli balliamo bam-bi-na bambù bamda banbino banbola banci bar-ca barc-a barch bari barra barre barzellette base battere batti
  battibecco battibile battito battono be bellezza bellissimo berrò bestione betulla bevande bevibile bevuto bi bi-scot-to bibliote biciclette bilancia bino biondo bis bisce bischia biscia
  bisco biscot bisnonna bisnonno blocmaiusc blù bo bo-tto-ne bobbio bollente bolsena bolzano bombola bora borse bosci bot bot-ti-glia bot-to-ne bot-ton-e bott bott-o-ne botti bottig br
  bracciano bro brodo bruciato bucate bucati bucato bucce buccia bucherellato bufali buia buro ca ca-mpo ca-ppel-lo ca-pra ca-sta-gna ca-va-llo ca-val-lo ca-vall-o caccia cactus cadut caf-fè
  calare caldissimo calerà calme cam cam-pa-na cam-po cambiamento cambiano cambiarla cambiata cambiate cambierebbero camicie cammellumaca camminano camminavano camminiamo camminò camp camp-o
  campanile campione can-gu-ro canale canarino canc cande candeliere candelina canguriccio cannuccia canoa canpo cant cantante cantate cantava cantavamo cantavate cantavi cantavo canterai
  canteranno canteremo canterete canterò cantiamo cantino cantoni cap-pe-llo cap-pel-lo cap-pell-o cap-ra capace capanna capire capitana capodanno capp capp-el-lo cappe cappel capri car-lo
  carattere cardo caria caricare carnevale carrello carri cart cartella cartoleria cas cascata casetto cassaforte casta castag castagno castel catania cattedra causa cav-al-lo cava cavatappi
  cc cch ceci cenno cent’anni cercando cercato cercavamo cercavano cerchiale cerchiali cerchiamo cervino ceste ch chetta chiamavano chiamiamo chiuda chiudere chiudete chopin cia cibi cic
  cicale cico cie cieli ciglia cigolano cigolo cin cioc-co-la-to citta clicco clienti co co-mpi-to co-ni-glio cocomero collaboratori collare collego collettivo collezionare colo colonia
  colonna coltivare coltivazione com-pa-gno com-pi-to com-pit-o com’è com’era com’eri combattere combatto comincerà comincerai cominceranno cominceremo comincerete comincerò cominci cominciamo
  cominciano como comp-i-to compie completa completo composta composte comprano comprare comprata comprato compravano comprerò compriamo comta comtento con-chi-glia conchi concreti concreto
  condizione confondersi confronti confronto coni coniglielefante coniugo conpagno conseguenza consonanti consumata contagioso contato contavo conteremo contiene controllano controllato
  controllo conversazione conviene convoglio copiala copiato coppe coppie copriletto copriranno coraggio coraggiosa core coriandoli cornice corr corregge correggi correrà correrai correranno
  correremo correrete correrò correte corrette corretto correvamo correvano correvate correvi correvo corri corriamo corridoio corsivo cos’è coscia cosciente coscienza costruiamo costruirò
  costruisci costruisco costruito costruivo cotto cq cqu creare creazione credevo crepi cresceva cresciuta cri croc croccante croccanti crosta cu cubetto cuci cuciniamo cucire cucita cui cuneo
  cuo-co cuociono curano cursore cuschino custodisce d’identità d’inver daccordo dall’a dall’aereo dall’aggettivo dall’alto dall’alveare dall’erba dama darà dare davero dd de de-stra decide
  decido dell’ dell’acqua dell’africa dell’aggettivo dell’albergo dell’albero dell’altra dell’altro dell’anguria dell’autunno dell’elenco dell’etna dell’h dell’imperfetto dell’isola
  dell’italia dell’oca dell’olio dell’ordine dell’orologio dell’ospedale dell’ultima dell’uovo den-te dent dent-e dentifricio dentino dentista deposto derno descrivere descriverlo descrivi
  descrivo desidera desideri determinativi detta dettale dettare dettatura dette di-se-gno dialogo dicendole diciamo difetti difetto dimenticati dipingere diretto dis dischi disco discorso
  discutere dise disegn disegnala disegnavo disegneremo disegniamo disobbedire disordinato disordine dissero distinguere distinguo dite diventat divertente divertiti dividere dividi dividila
  do documento dol dolcissimo domai domamda domandò domeniche dondola doppia dorato dorm dormirai dormiranno dormiremo dormirete dormirò dormite dormito dormivamo dormivano dormivate dormivi
  dormivo dov’è du dubbio duecandele durava duri e-le-fan-te e-li-cot-te-ro ebbe eccezionale eccezione ela elefa elefarfalla elegante eletro ello elmi energie ensore entrate eo eravate ercia
  ere eri eria erno esatta esclamativa esclamativo esclamazione esclamò esercizio esisteva esperto espresso esserci esta estivo estra esulta etna etto euro eva evi evo evviva fà fa-mi-glia
  facce facendo fale falegname falla famosa fano fantasmi farai farmacie fasce fatima fatti fave fe fe-sta fedele felino femminile femminili fermò ferramenta ff fi fi-glia fi-ne-stra fiabe
  fienile figurine filone fines fingere finiamo finirà finirai finiranno finiremo finirete finirò finisci finiscono finissimo finite fior fioraio fioriera fiorire fiorisce firmo fischi fiscia
  fiscietto fissa fitto flotta fo fo-glia fo-re-sta fo-rno focacce folla fonte fonti for for-no forchet fore fores forme formo forn-o forti fosse frecce fred-do fredde frequente freschi
  freschissimo fri fri-go-ri-fe-ro frittata frittelle frontiera fu fulmini fumata fungi fuo fuoci fuor furbi furbizia furto futuro ga ga-lli-na ga-tto gabbiani gabbiano gal-li-na gal-lin-a
  gall-i-na galleggiare gallerie galli gallopotamo gambero ganba garage garda garibaldi gat gat-to gatt-o gattombrellotorta gattoo geco gelare gelat gelataio gelateria gelerà gelido gelosia
  geloso gemella generale generosità generoso geniale genio gentilezza gera geranio gesto gg gh ghi ghiac-cio ghiacciato ghirlanda gia giardin giardinetto giardiniere gie gigan gigantesca
  ginnastica giocato giocatori giocatrici giocavamo giocavano giocavate giocavi giocavo giocherà giocherai giocheranno giocherellone giocheremo giocherete giocherò gione giornalaio girasoli
  girato girerà giuste giusti giustizia glia glie gn gna gne gnoc gnocco go go-mi-to-lo go-mi-tol-o go-mit-o-lo golosa gom-i-to-lo gom-ma gommone gonne grammi granda grandinare grandine
  grandinerà grassa grattacieli grattacielo gre-ta grechi greci grigie gua guamto guardando guardarli guardaroba guardati guarderemo guardiani guideranno guiderò guini guinzaglio ia iaccianoci
  iamo iarpa ido iena iere ietto igiene igienico iglia ila illuminano illustrare illustrazione ilone im imbattibile imbevibile immia imparano impararle impaziente imperativa imperfetto
  impigliato impossibile impreciso imprudente ina inanzitutto inaugurato incapace incartare incerto inciso incollo incompleto incredibile indeterminativi indici indiretto infelice informare
  informazione ingannano ingegnere ingegneria ingiusto ingoiato ingrandisce inizi innanzitutto innocua ino insaporisce insetto insicuro insoma intelligente internet interrogativa interrogativo
  intrecciati inventate invio invisibile ioglie ione ip ip-po-po-ta-mo ire irregolari issimo ista ita italiane ito itto iva ivi ivo ivola ivolo jamal kg l’abbreviazione l’acacia l’acquazzone
  l’aggettivo l’albergo l’allegria l’apostrofo l’arbitro l’articolo l’ascia l’asparago l’azione l’eclissi l’espresso l’etna l’etto l’imbarcazione l’imperativa l’imperfetto l’infinito
  l’ingegnere l’intruso l’istruttore l’istruttrice l’olfatto l’onbrello l’operazione l’orario l’ordine l’unione la-na la-va-sto-vi-glie labbro lacci lagi lam lam-pa-da lam-pa-di-na lamp lampa
  lampadario lampone lamponi lance lanci lanciato lancio lano lanpada lanpo lape larghissimo lasciamola latt lattaio latteria latticino lavandini lavandino lavapiatti lavarsi lavastoviglie
  lavate lavato laviamo le-gno le-pre le-tto legala legare legate legga leggendo leggerà leggerai leggeranno leggeremo leggerete leggerò leggete leggevamo leggevano leggevate leggevi leggila
  legnetti lentiggini lenzuola lep-re lepri lessa lessano let-to lett-o lettori li-bro li-mo-ne li-mon-e lib-ro libellule liberi libr libraio libreria lim-o-ne limpido lince lineetta lira lis
  lisce lische lisci litiga litigano litigare livello ll llo loca lombrichi londa lontane lotto lu lu-na lucide lucidò luminosa luminose lun-a lunedi luovo luto ma-e-stra ma-sche-ri-na
  ma-ti-ta ma-tit-a macchini macchinista madre maggior maggiore magico magie mail maiusc maiuscole maiuscolo malattia malga man mancare mancata mancava mance mancia mandria mangerà mangerai
  mangeranno mangeremo mangerete mangerò mangi mangiati mangiavamo mangiavo manica maniche manico maniglia marcio marea margine marino marito marmolada marocco marroni mascera mascherina
  maschile maschili mat-i-ta mat-ti-na matematica matera materassi materiale mati matrimo matti mature maturi maturo mb mburo md me-lon-e me-tro-po-li-ta-na meccanichi meccanici meccanico
  medichi medici mei men men-ta menta mercante merli mescola mescolarle mestiere metro metterà metterai metteranno metteremo metterete metterò mettile mettili mettilo mì miagola miastanza
  micia micie milano milione millesima mine miniera minore miopanino misteriosa misterioso mm mo mo-to-ci-clet-ta mobili modello mon mon-ta-gna mont monta montag montanaro monticello montone
  morbide mortadella mosce mostrare mostrarlo mostrato mostrerò mostriamo motivo motocicletta motore movimento mp mpada mpana mt mu-cca muc-ca mucc-a mucchi musicali musicista na napoli
  nasconderà nascondi nat navigare navigazione nb nd negative nell nell’ nell’a nell’acqua nell’acquario nell’albergo nell’altra nell’armadio nell’aula nell’elenco nell’erba nell’ora nell’orto
  nemichi neretto nestra nevicare nevicherà nevicò ni nocciole noccioline noioso nonne nostalgia nostalgie np nt nte nuot nuotatore nuotava nuotavamo nuotavano nuotavate nuotavi nuotavo
  nuoteremo nuoti nuotiamo nuvoleria nze o-nda o-tto-bre obbedire oc-chio occupato oco offerto offesa offri offriamo offrire offrite offriva offro offrono oggetti oio olfatto oliera olina olo
  oltre on-da ond-a ondata one onestà onesto operare operazione oppure orale orario ordinato ordine ordini ordino ormai orologi ortiche oso ot-to-bre ot-tob-re ott-o-bre ottanta ottavia
  ottiene ovale pa pa-lla pa-ra-ca-du-te pa-ta-ta pada pagare pagava pagherà pagherai pagheranno pagheremo pagherete pagherò paghetta paghi paghiamo pagliaio paia paiolo pal pal-la palato
  pall-a pan pana pance panchine panetteria panierino panificio pannini panorama paolo papavero papera parasole parchi parci parentesi park parlassi parlate parlava parlavamo parlavano
  parlavate parlavo parlerò parlino partendo participi participio particolare partirà partirai partiranno partiremo partirete partirò partit partite partito partiva partivamo partivate partivi
  partivo parto pas pascola pasqua passat passavano passeggeri passeggia passeggiano pasticcio pattina paurosa pauroso pavoni pazza pe pe-lo-so pe-sce pedala peggiore pel-le pel-li-ca-no
  pellicano pello pelosa peloso pensare pensato penultima per-ché perche perchè percio perdono permaloso persi perù perugia pes pes-ce pesano pesanta pesanti pesavo pescara pescare pescatori
  pescecane peseremo pesi peso petalo petrolio pettina pettinata pettinato phon pi pi-ngui-no pi-ra-ta pi-rat-a pi-zza piana piantina piave piccolissimo picione pieghevoli piene piglia
  pigrizia pile pin pin-gui-no pin-guin-o ping-ui-no pinguigatto pinocchio pio piogge pioverà piovere piovono piovosa pir-a-ta pisa pischina piselli pistacchio pito pittore pittrice piz-za
  pizz pizz-a pizze pizzeria pizzica pizzico plurale plurali pò po-rta pol pollaio pompa por-ta portachiavi portafortuna portaombrelli portapenne portarlo portavo porteremo porterò portichi
  portici portico portiere posano possibile potenza potere povera pozione pozzanghere pp praticissimo pratico pre precise precisi preciso predicati predicato preferisci prefisso premo premuto
  prenderà prenderai prenderanno prenderemo prenderete prenderlo prenderò prendeva prendevamo prendevano prendevate prendevi prendevo prendiamo preparato preparava preparerà preparo
  preposizione preposizioni prepotente preside prestarmi prestato previsioni preziose prezioso pri prigione prigioniera pro profondo profumata profumate profumati profumato profumò progetto
  promise pronome propri prosciutto prossima prossimo proverbio prudente ps pu pubblico puglia pulirò pulite pullman pultroppo puo purtroppo qqu qu quà qua-der-no qua-dro quad quad-ro quade
  quader qualità qualquno qualunque quantità quarant’anni quat-tro quell’isola quell’uva quest’ quest’anno quest’hanno quì ra ra-gno rac raccoglieremo raccolgo raccolto raccontare raddoppia
  raddoppiarla radicchio rag-no ragnatele rallegro rampa ratto ravioli rè regge regioni rello remava remoto rendono restati restavamo restavo resterà resteremo resti restiamo reti rettangolare
  ri riaprire ricavo ricchi ricchissimo ricco riconosciuta riconosciuto riconosco riconoscono ricontrollo ricordare ricordarla ricucire ridiamo riempio riempita riempito rimanere rimast
  rincorre ringraziato ripetere ripeteva ripeto ripetono riportarli riposano riposare riposo riprenderla rischio riscio riscrivere riscrivi riscrivila riscrivilo riscrivo risolvo risotto
  rispondere rispondi rispondiamo rispondo rispose risposto ristorante risultato ritagliare ritagliato ritratto ritrovano ritrovato ritrovo riunione rive rno ro robusto rombo romeo ronta
  ronzano rotonde rotondi rovinata rubano rubate rubavano ruppe russano russato russava ruvida ruvido rvo sa-pon-e sab-bia sacci saldi salice saliera salirà salit salite salivamo salivano
  salivate salivi salivo salsa salt saltata salterà saltiamo salumiere salutato saluteremo salvagente sandalo sap-o-ne saperlo sarai saranno sardina saremo sarò sassari sazie sbadigliano
  sbadigliometro sbagliano sbagliarsi sbagliate sbagliati sbatte sbattono sbottonare sbuffare sc sca scalini scampagnata scappare scappat scappati scappavano scaricare sce scelgono scendevamo
  scendi scendiamo sceriffo scesero sch sche scheda schede scherma schi schiaccianoci schimmia schivolo schizzo sciacqua sciatore scie sciena scienza scienze scienziato scimmiorso scintilla
  scioglierà sciopero sciroppo sciuma scivo scivolano scivolata sco scoiattoli scopri scopro scordato scorsa scorso scotto scricchiola scricchiolano scriverà scriverai scriveranno scriveremo
  scriverete scriverò scrivete scriveva scrivevamo scrivevano scrivevate scrivevi scrivevo scriviamo scrivila scrivile scrivili scrivono scu scudi se-gna-li-bro se-ma-fo-ro se-ma-for-o
  se-maf-o-ro secca sede seggeri segnalibri segnano segnavo segneremo seguendo seguita seguite seguono sem-a-fo-ro sembravano seminava semineremo semplici sentimento sentirà sentirai
  sentiranno sentiremo sentirete sentirò sentirsi sentite sentivamo sentivano sentivate sentivi separano separate separo ser-pen-te serpe sesto set-tem-bre sfilo si-gno-ra sicuro sieda siediti
  siete significati significato silemzio silenziose sillaba sillabo simpatici simpaticissimo sinasconde sincera sincero sindachi sindaci singolare sito situazioni slegare smonta smonto
  so-ffit-to so-gno società sof sof-fi-tto sof-fit-to sof-fitt-o soff soff-it-to soffi soffierà soffre soggetto soldati solito soltanto soluzioni sopratutto soqquadro sorridere sorrido sospirò
  sostantivo sostituire soto sottinteso spade sparito spartito spaventa spaventata spaziatrice spe specchi speciali spegnere spegni spende spendere spenti speso spesso spettinati spezzare
  spezzo spi spiagge spiegala spiegazione spiegò spina spinaci splenderà splendere splendeva sporchissimo sportiva sportivo spostare spostarli sposti sposto spremo spuntava spunterà squadre
  stà staccate stadietro stagione stagna stagne stagni stampante stampato stancano stanchissima stanchissimo stellata stò stonato stormo stoviglie stra streghe stridente stringo stromboli
  strumenti strumento struzzo studiato stupisce stupisco stupito sù su-per-mer-ca-to suba subacqueo succederà succosa suffi sufficiente suffisso sughero sull sull’ sull’albero sull’erba
  suonato suora superfi superficie superlativo sussurro sussurrò svegliare svegliata svegliato svelta svelto svuotato ta tà ta-mbu-ro ta-vo-lo ta-vol-o tab tabella tablet tagliano tagliavo
  tagna tam tam-bu-ro tam-bur-o tamb tamb-u-ro tambu tanburo tango tantissimo tappi tartalumaca tasce tassi tasti tastiera tatto tav tav-o-lo tavo te-le-co-man-do te-le-fo-no te-le-fon-o
  te-lef-o-no te-tto tedeschi tedesci tedesco tel-e-fo-no telefonato tem-pe-ra-ma-ti-te tempi tenevo tenpesta tenpo tenuto ter ter-mo-si-fo-ne terrazzo terreno territorio tesca tesse testardi
  tet-to tett-o tevere tiglia timidezza timido tipi tirato tirerà tita to to-rta togli togliendo tolgo tolta tombola tommi tondi toppe tor-ta torce tore tornat tornate tornavamo tornavano
  torneremo torretta torsolo tort-a tosta tostapane tr traccio trappola trappole trario trasformo trasimeno trattino tratto treccia tremto tren-o triangolo tribu tribù trieste tristezza tro
  tronba tronbone troppe trovacalzini trucchi trucco tt tto tuffare tuffarsi tuffati tunisi turista turisti u-sci-ta udine udito ulanza ulivi umana un’antilope un’eccezione un’eclissi
  un’esclamazione uncino uniscili uniscono unità unte unto uro usala usalo usare usarle usato uschire usciamo uscit usciti useresti usiamo uter uto và va-li-gia valzer vano vasche vattene ve
  ve-nto vedete vedremo vedrò veicoli veicolo velenosi velenoso velocissimo velocità veloco ven-to vena vendeva venduto veniamo vent-o venut venute venuto ver-de verbi verbo vergogna verifica
  verranno versioni vestirsi vestita vesuvio viaggiatori vicine vincerà vinceremo vincono virgola virgolette visibile visitano visitata visitato viti vivere vivevamo vivevate vivevi vivevo vo
  vocali vol volat volata volavano volentieri voleranno volere volete volevamo vostre voto vuote vuoti yussef yusuf zappa zappava zebraffa zione zoppica zoppo zuc-che-ro zz
`.trim().split(/\s+/));
module.exports = { PAROLE };

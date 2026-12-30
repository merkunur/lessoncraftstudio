/**
 * _it-lit-1-suoni.js: G1-051, the ten sound sheets of Italian classe prima (Batch it-lit-1, 2026-12-30), small print, tappe 8 to 12:
 * closed syllables, hard and soft C and G, GN, GLI, SC, QU, CU and CQU. Level 1 the ear and the eye, level 2 the syllable of the picture,
 * level 3 the rule, writing without a choice, sentences. No «gni», no plural in -cia / -gia, no question about a sound that is said
 * differently in north and south.
 */
'use strict';
const P = require('./_it-lit-1-parti.js');
const { X, sec, b } = P;
const w = (s) => s.split(' ');
/** gaps: 'word:before|right|after|wrong|wrong' */
const G = (s) => s.split(';').map((x) => { const [n, r] = x.trim().split(':'); return [n, ...r.split('|')]; });

const U = {
  'sillabe-chiuse': { st: 8, short: 'sillabe che si chiudono',
    close: w('volpe:l tenda:n dente:n onda:n pinza:n ponte:n orso:r porta:r torta:r forno:r borsa:r verme:r tamburo:m bambola:m lampada:m'), leggi: w('volpe tenda dente onda pinza orso porta torta forno borsa verme ponte tamburo'),
    gap: G('albero:|al|bero|la;onda:|on|da|no;orso:|or|so|ro;rana:|ra|na|ar;nave:|na|ve|an;luna:|lu|na|ul;altalena:|al|talena|la;rosa:|ro|sa|or;imbuto:|im|buto|mi;matita:|ma|tita|am;ombrello:|om|brello|mo;noci:|no|ci|on'),
    trace: ['al el il ol ul', 'an en in on un', 'ar er ir or ur'], copy: w('volpe tenda dente orso forno torta verme porta borsa'),
    rule: `Prima di ${b('P')} e di ${b('B')} si scrive ${b('M')}, non N: lampo, gamba, tempo.`,
    due: { title: 'M o N? Cerchia la lettera giusta.', gap: G('tamburo:ta|m|buro|n;bambola:ba|m|bola|n;lampada:la|m|pada|n;imbuto:i|m|buto|n;tenda:te|n|da|m;ponte:po|n|te|m;dente:de|n|te|m;onda:o|n|da|m;pinza:pi|n|za|m;campana:ca|m|pana|n') },
    write: [['porta', [0]], ['dente', [0]], ['volpe', [1]], ['tamburo', [0, 2]], ['tenda', [0]], ['forno', [1]], ['orso', [1]], ['pinza', [1]], ['verme', [0]], ['torta', [1]]],
    sents: [['Un orso dorme sul monte.', 'orso'], ['La volpe salta il ponte.', 'volpe', 'ponte'], ['Il bimbo vuole la torta.', 'torta', 'bimbo'], ['La tenda è alta.', 'tenda'], ['C’è un verme nel vaso.', 'verme', 'vaso'], ['Il tamburo suona forte.', 'tamburo'], ['La porta è aperta.', 'porta'], ['Mi fa male un dente.', 'dente'], ['Un’onda alta e forte!'.replace('Un’onda', 'Che'), null], ['La borsa è di Marta.', 'borsa'], ['Il forno è caldo.'.replace('caldo', 'a gas'), null]], pool: w('orso volpe torta tenda verme tamburo porta dente borsa forno') },
  'ca-co-cu-chi-che': { st: 9, short: 'la C dura', sound: 'il suono duro della C, come in CASA', key: 'casa', heads: ['CASA'],
    yes: w('cane cubo oca chiave chiodo chitarra maschera forchetta carota corona candela barca lumaca occhio secchio'), no: w('cigno gelato sole luna pulcino forbici nave rana mela cestino noci tigre'),
    ask: 'Leggi. Cerchia le parole con CHI o CHE.', wy: w('chiodo chiave oche che chi fichi amiche barche laghi'.replace(' laghi', '')), wn: w('casa cubo cane coda oca luce lago muro corda fuoco'.replace(' luce', '').replace(' lago', '')),
    gap: G('cane:|ca|ne|co|cu;cubo:|cu|bo|co|ca;corona:|co|rona|ca|cu;chitarra:|chi|tarra|che|ca;maschera:mas|che|ra|chi|ca;forchetta:for|che|tta|chi|ca;barca:bar|ca||co|cu;oca:o|ca||co|cu;candela:|ca|ndela|co|cu;carota:|ca|rota|co|cu;lumaca:luma|ca||co|cu;chiodo:|chi|odo|che|cu'),
    leggi: w('cane cubo oca corona barca lumaca chiodo chiave carota'), trace: ['ca co cu', 'chi che'], copy: w('cane cubo barca chiodo oca lumaca chiave'),
    rule: `Per restare dura davanti a ${b('I')} e a ${b('E')}, la C ha bisogno dell’${b('H')}: chi, che.`,
    plur: [['una barca', 'due bar', 'che', 'barca'], ['una lumaca', 'due luma', 'che', 'lumaca'], ['una formica', 'due formi', 'che', 'formica'], ['una foca', 'due fo', 'che', 'foca'], ['un fico', 'due fi', 'chi', null], ['un parco', 'due par', 'chi', null], ['un fuoco', 'due fuo', 'chi', null]],
    write: [['cane', []], ['cubo', []], ['corona', []], ['lumaca', []], ['barca', []], ['carota', []], ['oca', []]],
    sents: [['La lumaca va piano.', 'lumaca'], ['Il cane dorme.', 'cane'], ['La barca va al largo.', 'barca'], ['La chiave è nuova.', 'chiave'], ['La corona è dorata.', 'corona'], ['Carlo ama la carota.', 'carota'], ['Un’oca nuota.', null], ['Il cubo è duro.', 'cubo'], ['La casa è in collina.', null], ['Chi dorme? Un orso.', 'orso'], ['La luna è alta.', 'luna'], ['C’è un topo in cantina.', 'topo'], ['Che bimbo buono!', 'bimbo']], pool: w('lumaca cane barca chiave corona carota cubo oca') },
  'ga-go-gu-ghi-ghe': { st: 9, lisa: ['tartaruga'], short: 'la G dura', sound: 'il suono duro della G, come in GATTO', key: 'gatto', heads: ['GATTO'],
    yes: w('gonna gufo lago ghianda fungo spaghetti tartaruga gallo gallina gomma righello'), no: w('giraffa gelato cane luna girasole giacca mela nave pera orso casa topo'),
    ask: 'Leggi. Cerchia le parole con GHI o GHE.', wy: w('ghiro funghi laghi righe aghi maghi larghe'), wn: w('gufo lago gola riga gara fungo sugo diga'),
    gap: G('gonna:|go|nna|ga|gu;gufo:|gu|fo|go|ga;spaghetti:spa|ghe|tti|ghi|ga;lago:la|go||ga|gu;fungo:fun|go||ga|gu;tartaruga:tartaru|ga||go|gu;gomma:|go|mma|ga|gu;gallina:|ga|llina|go|gu;righello:ri|ghe|llo|ghi|ga;gallo:|ga|llo|go|gu;ghianda:|ghi|anda|ghe|gu'),
    leggi: w('gufo lago ago fungo ghianda tartaruga'), trace: ['ga go gu', 'ghi ghe'], copy: w('gufo lago ghiro fungo riga gola'),
    rule: `Per restare dura davanti a ${b('I')} e a ${b('E')}, la G ha bisogno dell’${b('H')}: ghi, ghe.`,
    plur: [['un lago', 'due la', 'ghi', 'lago'], ['un fungo', 'due fun', 'ghi', 'fungo'], ['una riga', 'due ri', 'ghe', null], ['una tartaruga', 'due tartaru', 'ghe', 'tartaruga'], ['un mago', 'due ma', 'ghi', null], ['un ago', 'due a', 'ghi', 'ago'], ['una diga', 'due di', 'ghe', null], ['un albergo', 'due alber', 'ghi', null]],
    write: [['gufo', []], ['lago', []], ['ago', []], ['fungo', []], ['tartaruga', [0]]],
    sents: [['Il gufo vola di sera.', 'gufo'], ['La tartaruga va piano.', 'tartaruga'], ['Vedo un fungo!', 'fungo'], ['Il lago è fermo.', 'lago'], ['La ghianda cade dal ramo.', 'ghianda'], ['Il lupo fa una gara.', 'lupo'], ['Il topo è un mago.', 'topo'], ['La rana salta la riga.', 'rana']], pool: w('gufo ago tartaruga fungo lago ghianda') },
  'ci-ce-cia-cio-ciu': { st: 10, short: 'la C dolce', sound: 'il suono dolce della C, come in PULCINO', key: 'pulcino', heads: ['PULCINO'],
    yes: w('cigno cestino ciabatte cioccolato bicicletta forbici noci cintura cicogna arancia cipolla'), no: w('cane chiave gelato oca casa chiodo maschera barca cubo corona'),
    ask: 'Leggi. Cerchia le parole con la C dolce.', wy: w('cena cibo cera luce bacio ciao dieci dolce'), wn: w('cane cubo coda oca chiodo che corda chiave'),
    gap: G('cestino:|ce|stino|ci|cia;pulcino:pul|ci|no|ce|cio;ciabatte:|cia|batte|cio|ciu;cioccolato:|cio|ccolato|cia|ciu;forbici:forbi|ci||ce|cio;arancia:aran|cia||cio|ciu;cigno:|ci|gno|ce|cia;cipolla:|ci|polla|ce|cia;cintura:|ci|ntura|ce|cia;bicicletta:bi|ci|cletta|ce|cia'),
    leggi: w('noci forbici arancia cintura pulcino'), trace: ['ci ce', 'cia cio ciu'], copy: w('cena bacio luce ciao dieci noci'),
    rule: `Davanti ad A, O e U la C dolce ha bisogno della ${b('I')}: cia, cio, ciu.`,
    sentoI: [['pulcino', true], ['cigno', true], ['cintura', true], ['cicogna', true], ['cipolla', true], ['ciabatte', false], ['arancia', false], ['cioccolato', false]],
    write: [['noci', []], ['pulcino', []], ['forbici', [0]], ['cintura', [2]], ['arancia', [0]]],
    sents: [['Il pulcino dice pio pio.', 'pulcino'], ['Le forbici sono nuove.', 'forbici'], ['Le noci sono dure.', 'noci'], ['La cintura è nuova.', 'cintura'], ['Il cibo è in tavola.', null], ['Un’arancia matura.', null], ['Luca va in bici.', 'bicicletta'], ['Ciao, luna!', 'luna'], ['Luca saluta con la mano.', 'mano'], ['La cena del topo è un pane.', null], ['Cade la neve.', null], ['Il cibo del cane è finito.', 'cane'], ['C’è una luce in casa.', 'casa']], pool: w('pulcino forbici noci cintura bicicletta arancia') },
  'gi-ge-gia-gio-giu': { st: 10, short: 'la G dolce', sound: 'il suono dolce della G, come in GELATO', key: 'gelato', heads: ['GELATO'],
    yes: w('giraffa girasole giacca orologio formaggio giornale vigile'), no: w('gatto gufo righello fungo gonna lago tartaruga gallina casa mela'),
    ask: 'Leggi. Cerchia le parole con la G dolce.', wy: w('gelo giro gita pagina gente vigile fagioli'), wn: w('gufo gola lago riga gara ghiro fungo'),
    gap: G('gelato:|ge|lato|gi|gia;giraffa:|gi|raffa|ge|gia;giacca:|gia|cca|gio|giu;orologio:orolo|gio||gia|ge;girasole:|gi|rasole|ge|gia;formaggio:formag|gio||gia|giu;giornale:|gio|rnale|gia|giu;vigile:vi|gi|le|ge|gio'),
    leggi: w('gelato giornale vigile girasole orologio').concat(['un giro in moto|moto', 'una gita in barca|barca', 'gira la luna|luna']), trace: ['gi ge', 'gia gio giu'], copy: w('gelo giro gita gente gelato pagina'),
    rule: `Davanti ad A, O e U la G dolce ha bisogno della ${b('I')}: gia, gio, giu.`,
    due: { title: 'GI o GHI? GE o GHE? Cerchia il pezzo giusto.', gap: G('giraffa:|gi|raffa|ghi;gelato:|ge|lato|ghe;spaghetti:spa|ghe|tti|ge;righello:ri|ghe|llo|ge;ghianda:|ghi|anda|gi;girasole:|gi|rasole|ghi;vigile:vi|gi|le|ghi') },
    write: [['gelato', []], ['vigile', []], ['giornale', [2]], ['girasole', [2, 3]], ['orologio', [0, 1]]],
    sents: [['Il gelato è finito.', 'gelato'], ['Il girasole è alto.', 'girasole'], ['Il vigile alza la mano.', 'vigile', 'mano'], ['Il nonno apre il giornale.', null], ['Papà ha un giornale in mano.', null], ['Il mio orologio va bene.', 'orologio'], ['Luigi sfoglia il giornale.', null], ['Il giornale è di papà.', 'giornale'], ['La rana gira nel lago.', 'rana'], ['Il topo mangia il pane.', null], ['Il lupo gira da solo.', 'lupo'], ['La luna gira nel cielo.', 'luna']], pool: w('gelato girasole vigile orologio giornale') },
  gn: { st: 11, short: 'gn', sound: 'il suono GN, come in GNOMO', key: 'gnomo', heads: ['GNOMO'],
    yes: w('ragno cigno pigna montagna castagna lavagna agnello cicogna'), no: w('nave luna gatto giraffa nuvola mano cane naso limone gonna'),
    ask: 'Leggi. Cerchia le parole con GN.', wy: w('ragno bagno legno sogno pugno segno pigna'), wn: w('luna mano nido pino cane lana sono nave'),
    gap: G('ragno:ra|gno||gna|gne;cigno:ci|gno||gna|gne;pigna:pi|gna||gno|gni;montagna:monta|gna||gno|gni;castagna:casta|gna||gno|gni;lavagna:lava|gna||gno|gni;gnomo:|gno|mo|gna|gne;cicogna:cico|gna||gno|gni;agnello:a|gne|llo|gna|gno'),
    leggi: w('ragno cigno pigna montagna lavagna gnomo'), trace: ['gna gno gne', 'gnomo'], copy: w('ragno cigno bagno legno sogno pigna'),
    rule: `${b('GN')} è un suono solo e resta unito nella sillaba: ba-gno, le-gno.`,
    due: { title: 'GN oppure N? Cerchia quello giusto.', gap: G('ragno:ra|gn|o|n;luna:lu|n|a|gn;cigno:ci|gn|o|n;cane:ca|n|e|gn;pigna:pi|gn|a|n;mano:ma|n|o|gn;lavagna:lava|gn|a|n;limone:limo|n|e|gn;castagna:casta|gn|a|n;rana:ra|n|a|gn') },
    write: [['ragno', []], ['cigno', []], ['pigna', []], ['montagna', [0]], ['lavagna', []]],
    sents: [['Il ragno sogna una montagna.', 'ragno', 'montagna'], ['Il cigno fa il bagno.', 'cigno'], ['La lavagna è pulita.', 'lavagna'], ['La pigna cade dal pino.', 'pigna'], ['La montagna è alta.', 'montagna'], ['Il mio gnomo ha la barba.', 'gnomo'], ['Un segno rosso'.replace('Un segno rosso', 'La rana fa il bagno.'), 'rana'], ['Il lupo sogna la luna.', null], ['La casa è di legno.', 'casa'], ['Il mio cane sogna un osso.'.replace(' un osso', ''), 'cane'], ['Ogni sera canta un gufo.', 'gufo']], pool: w('ragno cigno lavagna pigna montagna gnomo') },
  gli: { st: 11, short: 'gli', sound: 'il suono GLI, come in FOGLIA', key: 'foglia', heads: ['FOGLIA'],
    yes: w('coniglio aglio bottiglia conchiglia maglione maglietta'), no: w('gallo palla luna gufo lampada lupo gatto mela sole libro'),
    ask: 'Leggi. Cerchia le parole con GLI.', wy: w('figlio foglio maglia aglio foglie paglia moglie'), wn: w('sole mela lago filo mulo gola lana pala'),
    gap: G('foglia:fo|glia||lia|gliu;coniglio:coni|glio||lio|gliu;aglio:a|glio||glia|glie;bottiglia:botti|glia||glio|gliu;conchiglia:conchi|glia||glio|gliu;maglione:ma|glio|ne|glia|glie;maglietta:ma|glie|tta|glia|glio'),
    leggi: w('foglia coniglio aglio maglione conchiglia').concat(['voglio una mela|mela', 'taglio la torta|torta', 'il figlio del lupo|lupo', 'voglio un cane|cane', 'voglio un leone|leone']), trace: ['glia glio glie', 'gli'], copy: w('foglia foglio maglia aglio figlio paglia'),
    rule: `${b('GLI')} è un suono solo e resta unito nella sillaba: fo-glia, ma-glia.`,
    due: { title: 'L o GLI? Cerchia quello giusto.', gap: G('foglia:fo|gli|a|l;coniglio:coni|gli|o|l;bottiglia:botti|gli|a|l;conchiglia:conchi|gli|a|l;maglione:ma|gli|one|l;aglio:a|gli|o|l;sole:so|l|e|gli;mela:me|l|a|gli;balena:ba|l|ena|gli;tavolo:tavo|l|o|gli') },
    write: [['foglia', []], ['coniglio', []], ['aglio', []], ['maglione', []], ['conchiglia', [0]]],
    sents: [['La foglia cade dal ramo.', 'foglia'], ['Il coniglio dorme al sole.', 'coniglio', 'sole'], ['Il maglione è di lana.', 'maglione'], ['La conchiglia è in riva al mare.', 'conchiglia'], ['Mio figlio taglia un aglio.', 'aglio'], ['Il topo dorme nella paglia.'.replace('nella', 'su un po’ di').replace('su un po’ di', 'tra la'), null], ['La moglie del re vuole una rosa.', 'rosa'], ['Voglio una mela.', 'mela'], ['È il figlio del lupo.', 'lupo'], ['Voglio la luna!', 'luna']], pool: w('foglia coniglio maglione conchiglia aglio') },
  sc: { st: 11, short: 'sci, sce e schi, sche', sound: 'il suono dolce SC, come in PESCE', key: 'pesce', heads: ['PESCE'], lisa: w('scala scopa scudo maschera scuola fischio scatola mosca bosco tasca pesca scale disco esca'),
    yes: w('sciarpa scivolo sci cuscino piscina'), no: w('scala scopa scudo maschera scheletro fischietto scoiattolo sole sedia serpente'),
    ask: 'Cerchia le parole con il suono SC di PESCE.', wy: w('uscita sciame liscio pesci scena fascia ruscello'.replace(' ruscello', '')), wn: w('scala scopa bosco tasca mosca disco scudo'),
    gap: G('scivolo:|sci|volo|sce|schi;sciarpa:|scia|rpa|sca|sce;pesce:pe|sce||scia|sche;maschera:ma|sche|ra|sce|schi;scala:|sca|la|scia|sco;fischietto:fi|schi|etto|sci|sche;scopa:|sco|pa|scio|sca;scudo:|scu|do|sciu|sco;cuscino:cu|sci|no|sce|schi;piscina:pi|sci|na|sce|schi;scheletro:|sche|letro|sce|schi'),
    leggi: w('pesce sciarpa scivolo cuscino piscina scala scopa').concat(['la rana esce|rana', 'lascia la torta|torta']), trace: ['sci sce', 'scia scio sciu'], copy: w('pesce uscita liscio sciarpa cuscino'),
    rule: `Davanti a I e a E, ${b('SC')} è dolce. Con l’${b('H')} resta duro: schi, sche.`,
    rooms: { title: 'Come suona SC? Come in PESCE o come in SCALA?', heads: ['pesce', 'scala'], items: [['cuscino', 0], ['scopa', 1], ['uscita', 0], ['scudo', 1], ['piscina', 0], ['fischio', 1], ['liscio', 0], ['bosco', 1], ['sciarpa', 0], ['mosca', 1], ['scena', 0], ['fascia', 0], ['disco', 1]] },
    write: [['pesce', []], ['cuscino', []], ['piscina', []], ['sciarpa', []], ['scivolo', []]],
    sents: [['Il pesce esce la sera.', 'pesce'], ['Lo scivolo è liscio.', 'scivolo'], ['La sciarpa è di lana.', 'sciarpa'], ['La piscina è piena.', 'piscina'], ['Il cuscino è morbido.', 'cuscino'], ['Un topo esce dal buco.', 'topo'], ['La rana esce dal lago.', 'rana'], ['Lascia qui la torta!'.replace('qui ', ''), 'torta'], ['La casa ha due uscite.', 'casa']], pool: w('pesce scivolo sciarpa piscina cuscino') },
  qu: { st: 12, short: 'qu', sound: 'QU, come in QUADRO', key: 'quadro', heads: ['QUADRO'], lisa: ['quadro', 'quattro', 'squalo', 'questo', 'questa', 'questi'],
    yes: w('quaderno aquilone cinque quindici quattro squalo'), no: w('cubo cane gufo casa corona oca lago nave gatto cavallo'),
    ask: 'Leggi. Cerchia le parole con QU.', wy: w('quando questo quale quasi cinque dunque qui'), wn: w('cane cubo coda che chi cosa come cura'),
    gap: G('quaderno:|qua|derno|que|qui;cinque:cin|que||qua|qui;quindici:|qui|ndici|que|qua;aquilone:a|qui|lone|que|qua;quadro:|qua|dro|que|qui;quattro:|qua|ttro|que|qui;squalo:s|qua|lo|que|qui'),
    leggi: ['questo cane|cane', 'questa mela|mela', 'questa casa|casa', 'questo topo|topo', 'questa luna|luna', 'questo pesce|pesce', 'questa torta|torta', 'questo lupo|lupo'], trace: ['qua que qui', 'quo'], copy: w('quando questo cinque quale qui quaderno'),
    rule: `La ${b('Q')} non sta mai da sola: accanto ha sempre la ${b('U')} e poi un’altra vocale.`,
    parole: { title: 'Quale parola manca? Cerchia quella giusta.', items: [['___ anni hai?', 'Quanti', 'Quando', 'Questo'], ['Vieni ___!', 'qui', 'quale', 'quanti'], ['___ piove, resto a casa.', 'Quando', 'Quanti', 'Quale'], ['___ è il mio zaino.', 'Questo', 'Quando', 'Quanti'], ['___ gusto vuoi: limone o fragola?', 'Quale', 'Quando', 'Questi'], ['___ è il tuo compleanno?', 'Quando', 'Quanti', 'Questa'], ['Sono le dieci, è ___ ora di merenda.', 'quasi', 'quale', 'questi'], ['Metti ___ il tuo libro.', 'qui', 'quale', 'quando']] },
    write: [['quaderno', [2]], ['cinque', []], ['aquilone', [3]], ['quindici', [1, 2]]],
    sents: [['Questa è la mia casa.', 'casa'], ['Qui dorme il cane.', 'cane'], ['Quale mela vuoi?', 'mela'], ['Quando esce la luna?', 'luna'], ['Questo topo è goloso.', 'topo'], ['Qui nuota un pesce.', 'pesce'], ['Questa torta è buona.', 'torta'], ['Quante uova!'.replace('Quante uova!', 'Quasi quasi leggo il giornale.'), null]], pool: w('casa cane mela luna topo pesce torta') },
  'cu-cqu': { st: 12, short: 'cu e cqu', lisa: w('scuola acquerello acquazzone subacqueo quadro questa questo'), family: true,
    chips: [['cuore', 'cu', 'qu', 'cqu'], ['cuoco', 'cu', 'qu', 'cqu'], ['scuola', 'cu', 'qu', 'cqu'], ['acqua', 'cqu', 'cu', 'qu'], ['acquario', 'cqu', 'cu', 'qu'], ['quaderno', 'qu', 'cu', 'cqu'], ['cinque', 'qu', 'cu', 'cqu'], ['aquilone', 'qu', 'cu', 'cqu'], ['quadro', 'qu', 'cu', 'cqu']],
    ask: 'Leggiamo insieme. Cerchia le parole figlie di ACQUA.', wy: w('acquario acquazzone acquerello subacqueo'), wn: w('cuoio cuocere cubo cura custode cucina'),
    gap: G('cuore:|cu|ore|qu|cqu;quaderno:|qu|aderno|cu|cqu;acqua:a|cqu|a|cu|qu;cuoco:|cu|oco|qu|cqu;aquilone:a|qu|ilone|cu|cqu;acquario:a|cqu|ario|cu|qu;scuola:s|cu|ola|qu|cqu;cinque:cin|qu|e|cu|cqu;quadro:|qu|adro|cu|cqu'),
    leggi: w('cuore cuoco acqua acquario quaderno'), trace: ['cuo', 'acqua'], copy: w('cuore cuoco acqua cuoio acquario'),
    rule: `Con ${b('CU')}: cuoio, scuola, cuocere. Con ${b('CQU')}: acqua, subacqueo, acquazzone.`,
    parole: { title: 'Quale parola manca? Cerchia quella giusta.', items: [['Il ___ taglia le patate.', 'cuoco', 'cuore', 'cuoio'], ['Le scarpe sono di ___.', 'cuoio', 'cuoco', 'cuore'], ['Quando corro, il ___ batte forte.', 'cuore', 'cuoio', 'cuoco'], ['I pesci nuotano nell’___.', 'acquario', 'acquerello', 'acquazzone'], ['Con il vento vola l’___.', 'aquilone', 'acquario', 'acquerello'], ['Dipingo il cielo con l’___.', 'acquerello', 'acquazzone', 'acquario'], ['Bevo un bicchiere d’___.', 'acqua', 'acquerello', 'acquazzone'], ['Che ___! Siamo tutti bagnati.', 'acquazzone', 'acquerello', 'scuola'], ['Mi piace andare a ___.', 'scuola', 'acqua', 'cuoio'], ['La mia cintura è di ___.', 'cuoio', 'acqua', 'scuola']] },
    write: [['cuoco', []], ['acquario', [2]], ['cuore', []], ['aquilone', [3]], ['quaderno', [2]], ['cinque', []]],
    sents: [['La torta cuoce nel forno.', null], ['La rana salta in acqua.', 'rana', 'acqua'], ['Nina beve tanta acqua.', 'acqua', 'cane'], ['Questa mela è cotta.'.replace('cotta', 'mia'), 'mela'], ['Il topo va a scuola.', 'topo', 'scuola'], ['Il cuoco beve acqua.', 'cuoco', 'acqua'], ['Nel mio acquario c’è un pesce.', 'acquario', 'pesce'], ['Il quaderno è a quadretti.', null], ['Luca disegna un cuore.', 'cuore'], ['La mia acqua è finita.', 'acqua'], ['La scuola è vicina.', 'scuola'], ['Questa luna è piena.', 'luna'], ['Il mio quaderno è nuovo.', 'quaderno']], pool: w('cuoco acquario cuore acqua quaderno') },
};
const okS = (D) => D.sents.filter((q) => q[1]);

function sound(k, { level, v }, rng) {
  const D = U[k]; let h = '';
  const read = D.leggi.map((q) => (q.includes('|') ? q.split('|') : [q, q]));
  const leggi = (l, o) => P.leggi(rng, l.map((q, i) => [q[0], q[1], ...X.vuoro(read.map((z) => z[1]).filter((z) => z !== q[1]), 2, v + i, 'l' + q[1])]), { fs: 24, h: 62, sz: 46, ...o });
  if (level === 1) {
    const nl = D.wy ? 2 : 3, rl = X.vuoro(read, nl, v, 'r1'), txt = rl.map((q) => q[0]), wy = D.wy ? P.libere(D.wy, Math.min(3 + (v % 2), D.wy.filter((q) => !txt.includes(q)).length), v, 'wy', txt) : [], wn = D.wy ? P.libere(D.wn, 8 - wy.length, v, 'wn', txt) : [], via = txt.concat(wy, wn);
    if (D.close) {
      h += sec('Di’ il nome della figura. Quale lettera chiude la prima sillaba?', () => P.chips(rng, P.libere(D.close, 6, v, 'cl', via, (q) => q.split(':')[0]).map((s, i) => { const [n, r] = s.split(':'); return [n, r, ...X.vuoro('lnrm'.split('').filter((q) => q !== r && !(r === 'n' && q === 'm') && !(r === 'm' && q === 'n')), 2, v + i, n)]; }), { h: 68, sz: 52, minW: 44, calc: 'chiude' }));
      X.note('Diciamo la parola a sillabe: vol-pe. L’ultimo suono di «vol» è la L.');
    } else if (D.family) h += sec('CU, QU o CQU? Cerchia le lettere che servono.', () => P.chips(rng, P.libere(D.chips, 6, v, 'ch', via), { h: 68, sz: 52, minW: 50, fs: 19, calc: 'famiglia' }));
    else h += X.row(X.cream(X.row(P.pc(D.key, 44) + X.t(D.key.toUpperCase(), 21, { read: false }), 10, 'justify-content:center;width:100%'), 200, 58) + X.cream(`<div class="no-p" data-dk-box data-c3-fit="1" style="font-size:18px;line-height:24px;width:430px">Ascolta ${P.esc(D.sound)}.</div>`, 465, 58, 'padding:0 16px;'), 10)
      + sec('Di’ il nome delle figure. Cerchia quelle con questo suono.', () => { const a = P.libere(D.yes, Math.min(5, D.yes.filter((q) => !via.some((t) => P.tok(t).includes(q))).length), v, 'y', via), n = P.libere(D.no, 10 - a.length, v, 'n', via), k1 = a.length < 4 ? 1 + (v % 2) : v % 2 ? a.length - 2 : 2; return X.col([[a.slice(0, k1), n.slice(0, 5 - k1)], [a.slice(k1), n.slice(5 - k1)]].map(([y, z], i) => P.rowOf(i, () => `<div style="flex:1 1 auto">${P.picMulti(rng, y, z, { sz: 58, justify: 'space-between', wrap: false, calc: 'suona' })}</div>`, 76)).join(''), 6); });
    if (D.wy) h += sec(D.ask, () => { const all = X.unpat(rng, wy.map((q) => ({ text: q, right: true })).concat(wn.map((q) => ({ text: q, right: false }))), (c) => c.right); return X.multi(all, { h: 38, minW: 150, fs: 20, justify: 'space-between', gap: 8, read: D.family ? false : undefined, calc: 'parole' }); });
    h += sec(D.leggi.some((q) => q.includes('|')) ? 'Leggi e cerchia la figura giusta.' : 'Leggi la parola e cerchia la sua figura.', () => leggi(rl));
    h += sec('Ripassa e continua sulla riga.', () => X.col(X.vuoro(D.trace, 2, v, 'tr').map((q) => P.rigaDi(q, { trace: 1, space: 34 })).join(''), 3));
    return h;
  }
  if (level === 2) {
    const two = D.gap[0].length < 6, rl = k === 'gli' ? X.vuoro(read.slice(0, 5), 1, v, 'r2').concat(X.vuoro(read.slice(5), 2, v, 'r3')) : X.vuoro(read, k === 'qu' ? 2 : 3, v, 'r2'), gs = P.libere(D.gap, 6, v, 'g', rl.map((q) => q[0])), cp = P.libere(D.copy, 2, v, 'cp', gs.map((q) => q[0]));
    h += sec(D.family ? 'Che cosa manca? Cerchia le lettere giuste.' : 'Quale pezzo manca? Cerchia quello giusto.', () => P.gap(rng, gs, { n: two ? 2 : 3, h: 84, sz: 50, cs: two ? 20 : 18 }));
    h += sec(D.leggi.some((q) => q.includes('|')) ? 'Leggi e cerchia la figura giusta.' : 'Leggi la parola e cerchia la sua figura.', () => leggi(rl));
    h += sec('Leggi la parola e copiala.', () => X.col(cp.map((q) => P.rigaDi(q, { trace: 1 })).join(''), 3));
    return h;
  }
  const wr = X.vuoro(D.rooms ? D.write.filter((q) => !D.rooms.heads.includes(q[0])) : D.write, 4, v, 'w'), ww = wr.map((q) => q[0]), pl = D.plur ? P.libere(D.plur, 4, v, 'pl', ww, (q) => q[0]) : [], pa = D.parole ? P.libere(D.parole.items, 3, v, 'pa', ww, (q) => q.join(' ')) : [];
  const duL = D.due ? D.due.gap.filter((q) => !ww.includes(q[0])) : [], du = !D.due ? [] : /^(?:sillabe-chiuse|gli)$/.test(k) ? (([p, q]) => X.vuoro(duL.filter((z) => z[2] === p), 2, v, p).concat(X.vuoro(duL.filter((z) => z[2] === q), 2, v, q)))(k === 'gli' ? ['gli', 'l'] : ['m', 'n']) : P.libere(D.due.gap, 4, v, 'du', ww);
  const rm = D.rooms ? P.libere(D.rooms.items.filter((q) => !q[1]), 2 + (v % 2), v, 'ra', ww).concat(P.libere(D.rooms.items.filter((q) => q[1]), 4 - (v % 2), v, 'rb', ww)) : [];
  const fr = P.frasi(okS(D), D.parole || D.plur ? 2 : 3, v, 's', ww.concat(pl.map((q) => q[1].replace(/^due /, '') + q[2]), du.map((q) => q[0]), pa.map((q) => q[1])));
  h += P.regola(D.rule, 50);
  if (D.plur) h += sec('Da uno a due: scrivi la sillaba che manca.', () => { const l = pl; return X.grid(l.map((q, i) => P.rowOf(i, () => X.row(X.t(q[0] + ',', q[0].length > 11 ? 17 : 20, { read: false }) + `<span style="width:4px"></span>` + X.t(q[1], q[0].length > 11 ? 17 : 20, { read: false }) + X.ans(q[2], { w: 58, h: 38, calc: 'plurale:' + q[0], keyText: q[1].replace(/^due /, '') + q[2], write: q[2] }), 3), 56, P.H2)), 2); });
  if (D.sentoI) h += sec('Di’ il nome piano. Nella sillaba con la C, senti la I?', () => { const n = 1 + (v % 3), l = X.unpat(rng, P.libere(D.sentoI.filter((q) => q[1]), n, v, 'si', ww).concat(X.vuoro(D.sentoI.filter((q) => !q[1]), 4 - n, v, 'no')), (q) => q[1]); P.say(l.map((q) => q[0])); X.note('In pulcino la I si sente; in ciabatta c’è solo per rendere dolce la C.'); return X.grid(l.map((q, i) => P.rowOf(i, () => P.pc(q[0], 48) + X.pick(['sì', 'no'], q[1] ? 0 : 1, { h: 34, minW: 56, fs: 18, calc: 'sentoi:' + q[0] }), 60, P.H2)), 2); });
  if (D.due) h += sec(D.due.title, () => P.gap(rng, /^(?:sillabe-chiuse|gli)$/.test(k) ? X.unpat(rng, du, (q) => q[2] === du[0][2]) : du, { n: D.due.gap[0].length - 3, h: 84, sz: 50 }));
  if (D.rooms) h += sec(D.rooms.title, () => { return P.stanze(rng, D.rooms.heads, rm, { h: 48, minW: 60 }); });
  if (D.parole) h += sec(D.parole.title, () => { const l = pa, pos = X.positions(rng, 3, 3); return X.col(l.map((q, i) => { const n = X.num(i); return X.card(X.col(X.row(n + X.t(q[0].replace('___', '______'), 19, { read: false }), 10) + `<div style="padding-left:30px">${P.wpick(rng, q[1], q.slice(2), pos[i], { fs: 18, h: 33, minW: 70, read: false, calc: 'manca:' + q[0] })}</div>`, 4), P.W, 76, 'padding:0 12px;'); }).join(''), 6); });
  h += sec('Scrivi il nome della figura: una sillaba per casella.', () => P.scrivi(wr, { h: 66, sz: 50, bw: 60, bh: 40 }));
  h += sec('Leggi la frase e cerchia la figura giusta.', () => P.leggi(rng, fr.map((q, i) => [q[0], q[1], ...X.vuoro(D.pool.filter((z) => z !== q[1] && z !== q[2] && !P.tok(q[0]).includes(z)), 2, v + i, 'q' + q[1])]), { fs: 20, h: 60, sz: 46 }));
  return h;
}
const AIM = {
  1: (s) => `Riconosce ${s} nelle parole che ascolta e in quelle che legge.`, 2: (s) => `Sceglie il pezzo giusto e legge parole con ${s}.`, 3: (s) => `Usa la regola, scrive parole con ${s} da solo e legge frasi.`,
};
const PAGES = {};
for (const k of Object.keys(U)) PAGES['G1-051:' + k] = { stage: U[k].st, lisa: U[k].lisa, short: U[k].short, fn: (a, rng) => sound(k, a, rng), aim: [1, 2, 3].map((l) => (l === 2 && U[k].family ? AIM[2](U[k].short).replace('il pezzo giusto', 'le lettere giuste') : AIM[l](U[k].short))), hint: ['Diciamo le parole a voce alta, piano, e poi battiamo le sillabe.', 'Chi finisce cerca altre parole con questo suono in un libro della classe.', 'Mettiamo le parole trovate su un cartellone dei suoni.'] };
module.exports = { PAGES, build: P.builder(PAGES), U };

/**
 * sv-3a-texts.js — the texts of Batch SV-3a (Daily Teaching System Stage F-3, 2026-12-09), Swedish årskurs 3: every
 * story, fable, folk tale, myth, poem, fact text and comic the 22 pages print. All written for this batch in Swedish
 * (the folk tales, Askungen, Rodopis and the Norse myths are retold in our own words). Every word a child reads is a
 * word of the reading scope at its end (stage 15): no ch (och is a hjärteord), no -tion, no é, no c spoken k, no
 * loanword spelling. School print draws no colon, no quotes and no digits: a replik is a paragraph that begins with
 * "– " (the page draws the dash), years are printed as labels by the page.
 *
 * Paragraphs: a story is a list of paragraphs; a paragraph that begins with "– " is a replik (a new line and a dash).
 * In FLOW texts "|" marks the phrase groups read together (läsbågar).
 */
'use strict';

/* ================================================================ G3-737 Läsa med flyt och inlevelse */
const FLOW = [
  {
    title: 'Nyckeln i snön',
    part1: [
      'Det var en kall morgon | i januari. | Ella och Sam | gick till skolan | genom parken. | Snön knarrade | under stövlarna. | Det var så kallt | att det rök | ur munnen | när de pratade.',
      '– Titta, | något blänker | i snön! | ropade Sam.',
      'Han böjde sig ner | och grävde | med vanten. | Det var en liten | blank nyckel.',
      '– Vems kan den vara? | frågade Ella.',
      '– Ingen aning. | Kanske tappade någon den | i går, | svarade Sam.',
    ],
    part2: [
      'De tittade sig omkring. | Vid en bänk | stod en gammal man | och letade | i alla fickor. | Han såg ledsen ut.',
      '– Har du tappat något? | frågade Ella | försiktigt.',
      '– Ja, | nyckeln till mitt hus, | sa mannen. | Jag har letat | i en hel timme.',
      'Sam höll upp nyckeln. | Mannen log | så att hela ansiktet | lyste. | Han stoppade nyckeln | i fickan | med blixtlåset.',
      '– Tack ska ni ha! | Ni är riktiga hjältar, | sa han.',
      'Ella och Sam | sprang vidare | till skolan. | De kom lite sent, | men det gjorde ingenting. | De hade en bra sak | att berätta.',
    ],
    who: [
      { say: 'Titta, något blänker i snön!', by: 'Sam' },
      { say: 'Vems kan den vara?', by: 'Ella' },
      { say: 'Har du tappat något?', by: 'Ella' },
      { say: 'Jag har letat i en hel timme.', by: 'mannen' },
      { say: 'Ni är riktiga hjältar.', by: 'mannen' },
      { say: 'Kanske tappade någon den i går.', by: 'Sam' },
    ],
    people: ['Ella', 'Sam', 'mannen'],
  },
  {
    title: 'Hunden som ville följa med',
    part1: [
      'Varje morgon | när Noah gick | till bussen | satt hunden Bruno | vid grinden | och tittade efter honom. | Bruno var en liten, | brun hund | med en vit fläck | på nosen.',
      '– Hej då, Bruno! | Vi ses | i eftermiddag, | sa Noah.',
      'Men en dag | var grinden öppen. | Bruno smet ut | och sprang efter Noah | hela vägen | till busshållplatsen.',
      '– Bruno! | Du kan inte | följa med! | ropade Noah.',
      'Bruno viftade | på svansen | och hoppade upp | på bussen | före alla andra.',
    ],
    part2: [
      '– Är det din hund? | frågade föraren.',
      '– Ja, | han heter Bruno. | Han vill nog | gå i skolan, | svarade Noah | och skrattade lite.',
      'Föraren väntade | medan Noah ringde | till pappa. | Fem minuter senare | kom pappa springande | med kopplet | i handen.',
      '– Kom nu, | ditt lilla busfrö, | sa pappa | och skakade | på huvudet.',
      'Bruno fick gå hem | med pappa. | Noah vinkade | genom fönstret. | Han tyckte | att det var lite synd. | Det hade varit roligt | med en hund | i klassen.',
    ],
    who: [
      { say: 'Hej då, Bruno!', by: 'Noah' },
      { say: 'Du kan inte följa med!', by: 'Noah' },
      { say: 'Är det din hund?', by: 'föraren' },
      { say: 'Kom nu, ditt lilla busfrö.', by: 'pappa' },
      { say: 'Han vill nog gå i skolan.', by: 'Noah' },
    ],
    people: ['Noah', 'föraren', 'pappa'],
  },
];

/* ================================================================ G3-738 Svaret står i texten eller mellan raderna */
// kind 'text': the answer stands in the text (a magnifier); kind 'think': the answer is found between the lines (a thought
// bubble). right: the answer; wrong: two answers the text rules out or gives no ground for; clue: the sentence to underline.
const QSTORY = [
  {
    title: 'Morfars båt',
    text: [
      'Varje sommar bor Lisa en vecka hos morfar vid havet. Morfar har en gammal träbåt som heter Måsen. Den är blå och vit och har en liten motor.',
      'På måndagen ville Lisa åka ut och fiska. Morfar tittade upp mot himlen och rynkade pannan.',
      '– I dag stannar vi på land, sa han.',
      'Lisa suckade, men hon sa ingenting. På eftermiddagen blåste det så mycket att flaggan smällde mot stången. Vågorna var höga och vita på toppen.',
      '– Nu förstår jag, sa Lisa.',
      'Morfar nickade och lade in mer ved i spisen.',
      'På tisdagen var havet blankt som en spegel. De bar ner matsäck och flytvästar till bryggan. Lisa fick styra båten själv en liten bit. Hon höll hårt i rodret och tittade rakt fram.',
      'Ute vid en ö stängde morfar av motorn. Allt var tyst, bara måsarna skrek. Lisa kastade ut kroken och väntade länge. Plötsligt drog det i linan.',
      '– Jag har fått något! skrek hon.',
      'Det var en stor abborre med randig rygg. På kvällen stekte de abborren i smör. Lisa åt upp allt på tallriken och tog en bit till.',
      '– Det här är den godaste fisken i hela världen, sa hon.',
      'Morfar skrattade.',
      '– Det beror nog på vem som har fångat den, sa han.',
      'Innan Lisa somnade skrev hon ett vykort till mamma och pappa. Hon ritade en fisk på kortet.',
    ],
    qs: [
      { kind: 'text', q: 'Vad heter morfars båt?', right: 'Måsen', wrong: ['Abborren', 'Vågen'], clue: 'Morfar har en gammal träbåt som heter Måsen.' },
      { kind: 'text', q: 'Vilken fisk fick Lisa?', right: 'en abborre', wrong: ['en strömming', 'en lax'], clue: 'Det var en stor abborre med randig rygg.' },
      { kind: 'text', q: 'Vad gjorde de med fisken på kvällen?', right: 'De stekte den i smör.', wrong: ['De släppte ut den i havet.', 'De gav den till en katt.'], clue: 'På kvällen stekte de abborren i smör.' },
      { kind: 'text', q: 'Vad ritade Lisa på vykortet?', right: 'en fisk', wrong: ['morfars båt', 'en mås'], clue: 'Hon ritade en fisk på kortet.' },
      { kind: 'think', q: 'Varför ville morfar stanna på land på måndagen?', right: 'Han såg att det skulle blåsa.', wrong: ['Båten hade ingen bensin kvar.', 'Han ville aldrig fiska.'], clue: 'Morfar tittade upp mot himlen och rynkade pannan.' },
      { kind: 'think', q: 'Vad förstod Lisa på eftermiddagen?', right: 'Att det blåste för mycket för att fiska.', wrong: ['Att man måste träna länge för att styra båten.', 'Att det finns mest fisk i havet på kvällen.'], clue: '– Nu förstår jag, sa Lisa.' },
      { kind: 'think', q: 'Hur kände sig Lisa när hon fick fisken?', right: 'glad', wrong: ['rädd', 'arg'], clue: '– Jag har fått något! skrek hon.' },
      { kind: 'think', q: 'Varför smakade fisken så gott, tror morfar?', right: 'Lisa hade fångat den själv.', wrong: ['Morfar hade köpt den i en affär.', 'Den var stekt i mycket olja.'], clue: '– Det beror nog på vem som har fångat den, sa han.' },
    ],
  },
  {
    title: 'Den nya klassen',
    text: [
      'Amir hade flyttat till en ny stad. Den första dagen i den nya skolan stod han länge utanför klassrummet. Han höll så hårt i ryggsäcken att knogarna blev vita.',
      'Fröken Karin öppnade dörren och log.',
      '– Välkommen, Amir! Du ska sitta bredvid Vera, sa hon.',
      'Vera hade glasögon med röda bågar och en lång fläta. Hon flyttade sina böcker så att Amir fick plats.',
      'På matten skulle de räkna med pengar. Amir visste svaret på alla tal, men han räckte inte upp handen en enda gång.',
      'På rasten stod han vid staketet och tittade på de andra. Några barn spelade fotboll och några hoppade hopprep. Då kom Vera fram med två innebandyklubbor.',
      '– Kan du spela innebandy? frågade hon.',
      '– Lite, svarade Amir.',
      'Han var mycket bättre än lite. Han gjorde tre mål på en enda rast. Efter rasten pratade alla om hans mål.',
      '– Du får vara i vårt lag i morgon också, sa en pojke som hette Leo.',
      'På eftermiddagen skulle klassen läsa högt. Den här gången räckte Amir upp handen först av alla.',
      'När han gick hem visslade han hela vägen. Mamma stod och väntade i porten.',
      '– Hur var det? frågade hon.',
      '– Bra, sa Amir. I morgon vill jag gå dit tidigt.',
    ],
    qs: [
      { kind: 'text', q: 'Vem fick Amir sitta bredvid?', right: 'Vera', wrong: ['Karin', 'Leo'], clue: '– Välkommen, Amir! Du ska sitta bredvid Vera, sa hon.' },
      { kind: 'text', q: 'Vilken färg hade bågarna på Veras glasögon?', right: 'röd', wrong: ['blå', 'grön'], clue: 'Vera hade glasögon med röda bågar och en lång fläta.' },
      { kind: 'text', q: 'Hur många mål gjorde Amir på rasten?', right: 'tre', wrong: ['två', 'fem'], clue: 'Han gjorde tre mål på en enda rast.' },
      { kind: 'text', q: 'Vem väntade på Amir i porten?', right: 'mamma', wrong: ['pappa', 'Vera'], clue: 'Mamma stod och väntade i porten.' },
      { kind: 'think', q: 'Hur kände sig Amir utanför klassrummet?', right: 'nervös', wrong: ['uttråkad', 'arg'], clue: 'Han höll så hårt i ryggsäcken att knogarna blev vita.' },
      { kind: 'think', q: 'Varför räckte Amir inte upp handen på matten?', right: 'Han var blyg.', wrong: ['Han hade ingen penna.', 'Han kunde inte räkna.'], clue: 'Amir visste svaret på alla tal, men han räckte inte upp handen en enda gång.' },
      { kind: 'think', q: 'Varför räckte Amir upp handen först på eftermiddagen?', right: 'Han hade fått kompisar och var inte blyg längre.', also: 'Han kände sig trygg.', wrong: ['Fröken hade lovat honom en ny bok om han läste högt.', 'Han ville bli klar fort och gå hem till mamma.'], clue: ['Efter rasten pratade alla om hans mål.', '– Du får vara i vårt lag i morgon också, sa en pojke som hette Leo.'] },
      { kind: 'think', q: 'Vad tycker Amir om den nya skolan nu?', right: 'Han tycker om den.', wrong: ['Han vill flytta igen.', 'Den är tråkig.'], clue: '– Bra, sa Amir. I morgon vill jag gå dit tidigt.' },
    ],
  },
];

/* ================================================================ G3-739 Vad tänker och känner personerna? */
const FEELINGS = ['orolig', 'besviken', 'stolt', 'lättad'];
// three points (början, mitten, slut); each the feeling the text shows (never named in the text), the sentence that
// shows it, and two sentences of the same text that do not show it (the choices of level 1)
const FEEL = [
  {
    title: 'Sigge är borta',
    text: [
      'När Tove vaknade låg katten Sigge inte i hennes säng som han brukade. Hon letade under sängen och i garderoben. Hon ropade i trädgården. Hon kunde inte äta en enda bit av frukosten.',
      'Efter skolan ringde grannen.',
      '– Jag tror att jag har sett er katt vid ladan, sa han.',
      'Tove sprang dit så fort hon kunde. Men katten vid ladan var svart och vit. Det var inte Sigge. Tove satte sig på trappan och tittade ner i marken.',
      'På kvällen hörde pappa ett jamande från garaget. Där satt Sigge på en hylla! Han hade blivit inlåst när pappa tog ut cykeln. Tove andades ut. Det var som om en tung sten föll från hennes hjärta. Hon bar in Sigge och höll honom i famnen länge.',
    ],
    points: [
      { at: 'början', feel: 'orolig', sent: 'Hon kunde inte äta en enda bit av frukosten.', other: ['Tove sprang dit så fort hon kunde.', 'Efter skolan ringde grannen.'] },
      { at: 'mitten', feel: 'besviken', sent: 'Tove satte sig på trappan och tittade ner i marken.', other: ['Efter skolan ringde grannen.', 'På kvällen hörde pappa ett jamande från garaget.'] },
      { at: 'slut', feel: 'lättad', sent: 'Det var som om en tung sten föll från hennes hjärta.', other: ['Han hade blivit inlåst när pappa tog ut cykeln.', 'Tove sprang dit så fort hon kunde.'] },
    ],
  },
  {
    title: 'Simprovet',
    text: [
      'I dag skulle Jonas simma tvåhundra meter för att få sitt simmärke. Han hade övat hela hösten. I omklädningsrummet pirrade det i magen, och han satte på sig badbyxorna bak och fram.',
      'Han hoppade i och simmade. Först gick det bra, men efter halva sträckan blev armarna tunga. Till sist fick han hålla i kanten. Han hade inte klarat det. Jonas drog mössan över ögonen och gick tyst till bilen.',
      'Hela veckan tränade han varje kväll. På lördagen försökte han igen. Den här gången simmade han lugnt och jämnt, längd efter längd, ända till slutet.',
      'Simläraren gav honom ett tygmärke med en blå våg på. Jonas gick rak i ryggen hela vägen hem och visade märket för alla han mötte.',
    ],
    points: [
      { at: 'början', feel: 'orolig', sent: 'I omklädningsrummet pirrade det i magen, och han satte på sig badbyxorna bak och fram.', other: ['Han hade övat hela hösten.', 'På lördagen försökte han igen.'] },
      { at: 'mitten', feel: 'besviken', sent: 'Jonas drog mössan över ögonen och gick tyst till bilen.', other: ['Han hoppade i och simmade.', 'Hela veckan tränade han varje kväll.'] },
      { at: 'slut', feel: 'stolt', sent: 'Jonas gick rak i ryggen hela vägen hem och visade märket för alla han mötte.', other: ['Han hade övat hela hösten.', 'Han hoppade i och simmade.'] },
    ],
  },
];

/* ================================================================ G3-740 Budskapet i berättelsen */
const FABLE = [
  {
    title: 'Räven och haren',
    text: [
      'I en stor skog bodde en räv och en hare. Räven var listig och sov på dagen. Haren var snabb och vaken på dagen. De hälsade aldrig på varandra, för de tyckte att de var alldeles för olika.',
      'En vinter kom det så mycket snö att haren fastnade i en driva. Hon sparkade och sparkade, men hon kom inte loss.',
      '– Hjälp! ropade hon.',
      'Räven hörde henne. Han grävde med sina starka tassar tills haren var fri.',
      'En vecka senare satt räven fast med tassen under en gren som hade blåst ner. Haren hittade honom. Hon sprang snabbt till björnen och väckte honom. Björnen lyfte grenen, och räven kom loss.',
      'Sedan den dagen hälsar räven och haren alltid på varandra. Om dagen vaktar haren rävens lya, och om natten vaktar räven harens bo.',
    ],
    msgs: ['Vänner kan vara olika.', 'Det lönar sig att vara snabb.', 'Man ska vara försiktig i snön.'],
    proof: 'Sedan den dagen hälsar räven och haren alltid på varandra.',
  },
  {
    title: 'Myrorna och bäcken',
    text: [
      'På en äng låg en stor myrstack. En dag hittade en myra en söt jordgubbe på andra sidan bäcken.',
      '– Den ska jag hämta själv, sa myran.',
      'Hon klättrade ut på ett strå, men strået böjde sig och hon ramlade i vattnet. Hon kom upp på land, blöt och trött.',
      'Då kom de andra myrorna. Tillsammans bar de fram löv och pinnar. De lade dem bredvid varandra tills det blev en bro över bäcken.',
      'Alla myrorna gick över bron och bar hem jordgubben. Den räckte till hela stacken i en vecka.',
    ],
    msgs: ['Tillsammans klarar man mer.', 'Man ska klara sig själv.', 'Det lönar sig att vara snabb.'],
    proof: 'Tillsammans bar de fram löv och pinnar.',
  },
];

/* ================================================================ G3-742 Verb i futurum */
// inf: the infinitive; pret: dåtid (i går); pres: nutid (i dag); irr: an irregular (strong) verb
const VERBS = [
  { inf: 'leka', pret: 'lekte', pres: 'leker' }, { inf: 'hoppa', pret: 'hoppade', pres: 'hoppar' }, { inf: 'måla', pret: 'målade', pres: 'målar' },
  { inf: 'baka', pret: 'bakade', pres: 'bakar' }, { inf: 'spela', pret: 'spelade', pres: 'spelar' }, { inf: 'cykla', pret: 'cyklade', pres: 'cyklar' },
  { inf: 'titta', pret: 'tittade', pres: 'tittar' }, { inf: 'bada', pret: 'badade', pres: 'badar' }, { inf: 'dansa', pret: 'dansade', pres: 'dansar' },
  { inf: 'läsa', pret: 'läste', pres: 'läser' }, { inf: 'köra', pret: 'körde', pres: 'kör' }, { inf: 'städa', pret: 'städade', pres: 'städar' },
  { inf: 'springa', pret: 'sprang', pres: 'springer', irr: true }, { inf: 'äta', pret: 'åt', pres: 'äter', irr: true }, { inf: 'skriva', pret: 'skrev', pres: 'skriver', irr: true },
  { inf: 'sova', pret: 'sov', pres: 'sover', irr: true }, { inf: 'gå', pret: 'gick', pres: 'går', irr: true }, { inf: 'se', pret: 'såg', pres: 'ser', irr: true },
  { inf: 'sitta', pret: 'satt', pres: 'sitter', irr: true }, { inf: 'dricka', pret: 'drack', pres: 'dricker', irr: true }, { inf: 'flyga', pret: 'flög', pres: 'flyger', irr: true },
  { inf: 'sjunga', pret: 'sjöng', pres: 'sjunger', irr: true }, { inf: 'ta', pret: 'tog', pres: 'tar', irr: true }, { inf: 'bära', pret: 'bar', pres: 'bär', irr: true },
];
// sentences in nutid to write in framtid (the future is ska + infinitive or kommer att + infinitive)
const TO_FUTURE = [
  ['Vi badar i sjön.', 'Vi ska bada i sjön.'], ['Mira bakar bullar.', 'Mira ska baka bullar.'], ['Jag läser en bok.', 'Jag ska läsa en bok.'],
  ['Pappa målar staketet.', 'Pappa ska måla staketet.'], ['Leo cyklar till skolan.', 'Leo ska cykla till skolan.'], ['Vi spelar fotboll.', 'Vi ska spela fotboll.'],
  ['Katten sover i soffan.', 'Katten ska sova i soffan.'], ['Saga skriver ett brev.', 'Saga ska skriva ett brev.'], ['Jag går till affären.', 'Jag ska gå till affären.'],
  ['Barnen äter glass.', 'Barnen ska äta glass.'],
];

/* ================================================================ G3-743 Jaga ordklasser i en text */
// every word of the text with its class: s substantiv, v verb, a adjektiv, p pronomen, - another class (not coloured)
const POS_TEXTS = [
  {
    title: 'Elsas katt',
    sents: [
      'Elsa/s har/v en/- liten/a katt/s.', 'Katten/s är/v grå/a och/- mjuk/a.', 'Den/p sover/v i/- en/- stor/a korg/s.',
      'På/- morgonen/s springer/v den/p ut/- i/- trädgården/s.', 'Där/- jagar/v den/p en/- snabb/a fjäril/s.', 'Elsa/s ropar/v på/- katten/s.',
      'Hon/p ger/v den/p mat/s i/- en/- röd/a skål/s.', 'Sedan/- leker/v de/p tillsammans/- i/- gräset/s.',
    ],
  },
  {
    title: 'Kojan i skogen',
    sents: [
      'Ali/s och/- Mira/s bygger/v en/- hög/a koja/s i/- skogen/s.', 'De/p hämtar/v långa/a pinnar/s och/- mjuk/a mossa/s.', 'Mira/s bär/v en/- tung/a sten/s.', 'Den/p är/v svår/a att/- lyfta/v.',
      'Ali/s hittar/v ett/- gammalt/a rep/s.', 'Han/p knyter/v fast/- taket/s med/- repet/s.', 'Plötsligt/- kommer/v en/- kall/a regnskur/s.',
      'Barnen/s kryper/v in/- i/- kojan/s.', 'De/p äter/v smörgåsar/s och/- lyssnar/v på/- regnet/s.',
    ],
  },
];

/* ================================================================ G3-744 En inledning som väcker intresse */
const OPENINGS = [
  { story: 'Spökhuset', items: [['Det gamla huset på kullen var mörkt och tomt.', 'miljö'], ['Pang!', 'ljud'], ['Har du någonsin sett ett spöke?', 'fråga'], ['Ella var den modigaste i klassen.', 'person']] },
  { story: 'Under bryggan', items: [['Solen gassade över den varma stranden.', 'miljö'], ['Plask!', 'ljud'], ['Vet du vad som bor under bryggan?', 'fråga'], ['Omar var den enda som inte kunde simma.', 'person']] },
];

/* ================================================================ G3-745 Beskriva miljön */
const SCENES = [
  { place: 'skogen', pic: 'skog', ser: ['höga granar', 'grön mossa', 'röda svampar'], hor: ['fåglar som sjunger', 'vinden i träden', 'en bäck som porlar'], kanner: ['mjuk mossa', 'stickiga barr', 'sval luft'], luktar: ['kåda', 'svamp', 'blöt jord'] },
  { place: 'stranden', pic: 'strand', ser: ['blå vågor', 'ett parasoll', 'två solstolar'], hor: ['måsar som skriker', 'vågor som slår', 'barn som leker'], kanner: ['varm sand', 'sval vind', 'kallt vatten'], luktar: ['tång', 'solkräm', 'salt hav'] },
  { place: 'köket', pic: 'kök', ser: ['en stor kastrull', 'rutigt golv', 'ett fönster'], hor: ['det puttrar', 'kylen brummar', 'en klocka tickar'], kanner: ['varmt från ugnen', 'ett kallt glas', 'mjöl på fingrarna'], luktar: ['nybakat bröd', 'kanel', 'soppa'] },
];

/* ================================================================ G3-746 Sambandsord */
const LINK_BANK = ['först', 'sedan', 'när', 'efter en stund', 'medan', 'plötsligt', 'då', 'till slut', 'därför', 'men'];
// each sentence: [linking word, the rest]; a sentence whose linking word stands inside: [before, word, after]
const LINK_STORIES = [
  {
    title: 'På badet',
    sents: [['Först', 'packade Leo ryggsäcken.'], ['Sedan', 'cyklade han till badet med sin kompis.'], ['När', 'de kom fram var det kö i kassan.'], ['Efter en stund', 'fick de gå in.'],
      ['De hoppade från trampolinen', 'medan', 'badvakten tittade på.'], ['Plötsligt', 'tappade Leo sina glasögon i vattnet.'], ['Då', 'dök kompisen ner och hämtade dem.'], ['Till slut', 'cyklade de hem, trötta och glada.']],
  },
  {
    title: 'Snögubben',
    sents: [['Först', 'rullade Saga en stor snöboll.'], ['Sedan', 'gjorde hon en mindre boll till magen och en liten boll till huvudet.'], ['När', 'huvudet var klart hämtade hon en morot.'], ['Saga letade efter stenar till ögonen', 'medan', 'hunden nosade i snön.'],
      ['Plötsligt', 'nappade hunden åt sig moroten.'], ['Efter en stund', 'hittade Saga en ny morot i kylen.'], ['Då', 'tryckte hon fast den ordentligt.'], ['Till slut', 'stod snögubben färdig i trädgården.']],
  },
];
const SEDAN_ROWS = [
  ['Sedan åt vi frukost.', 'Sedan gick vi ut.', 'Sedan började det regna.', 'Sedan sprang vi hem.'],
  ['Sedan packade vi bilen.', 'Sedan åkte vi till mormor.', 'Sedan åt vi pannkakor.', 'Sedan somnade jag.'],
];
const JOIN = [
  ['Mira vaknade.', 'Hon var hungrig.', 'Hon åt gröt.', 'Hon borstade tänderna.', 'Hon gick till skolan.'],
  ['Det ringde på dörren.', 'Hunden skällde.', 'Mormor stod där.', 'Hon hade en tårta.', 'Vi åt tårtan.'],
];

/* ================================================================ G3-747 Repliker */
// cue: what the drawing shows (shout: lines round the bubble, ask: a question, whisper: a dashed bubble, say: a plain one)
const COMICS = [
  {
    title: 'Fågelungen',
    a: 'Ella', b: 'Omar',
    panels: [
      { who: 'Ella', say: 'Kom hit!', cue: 'shout', verb: 'ropade' },
      { who: 'Omar', say: 'Vad har du hittat?', cue: 'ask', verb: 'frågade' },
      { who: 'Ella', say: 'En fågelunge. Var tyst.', cue: 'whisper', verb: 'viskade' },
      { who: 'Omar', say: 'Vi säger det till fröken.', cue: 'say', verb: 'sa' },
    ],
  },
  {
    title: 'Bullarna',
    a: 'Saga', b: 'Leo',
    panels: [
      { who: 'Saga', say: 'Vad luktar så gott?', cue: 'ask', verb: 'frågade' },
      { who: 'Leo', say: 'Jag bakar bullar!', cue: 'shout', verb: 'ropade' },
      { who: 'Saga', say: 'Mamma sover, vi måste vara tysta.', cue: 'whisper', verb: 'viskade' },
      { who: 'Leo', say: 'Ta två bullar.', cue: 'say', verb: 'sa' },
    ],
  },
];
const SPEECH_VERBS = ['sa', 'frågade', 'ropade', 'viskade', 'svarade'];

/* ================================================================ G3-748 Från plan till text */
const SERIES = [['flicka', 'nyckel', 'dörr'], ['hund', 'skog', 'stuga']];
const PIC_TITLES = [
  { pic: 'drake', titles: ['Draken som var rädd för mörker', 'Drakägget', 'Den sista draken'] },
  { pic: 'spöke', titles: ['Spöket på vinden', 'Ett snällt spöke', 'Spöket som ville ha en vän'] },
];

/* ================================================================ G3-749 Bearbeta texten */
// a student's text: sentences, each with the tool it needs (null: none; bort: ta bort, byt: byt ord) and the part the tool
// works on; the last fault is always the missing ending (till: lägg till), shown after the text
const REVISE = [
  {
    title: 'I djurparken',
    text: [
      ['I lördags var vi i djurparken.', null, ''], ['Vi såg apor och sedan åt vi glass och sedan såg vi lejon.', 'bort', 'och sedan'],
      ['Lejonen var bra.', 'byt', 'bra'], ['Aporna var roliga.', null, ''], ['Glassen var också bra.', 'byt', 'bra'], ['Sedan gick vi till bilen.', null, ''],
    ],
  },
  {
    title: 'Bakdagen',
    text: [
      ['I söndags bakade jag och mormor.', null, ''], ['Vi bakade bullar och sedan bakade vi kakor och sedan bakade vi en tårta.', 'bort', 'och sedan'],
      ['Det var jättemysigt.', null, ''], ['Degen var kul att knåda.', 'byt', 'kul'], ['Mormor sa att jag var en riktig bagare.', null, ''], ['Sedan ringde det på dörren.', null, ''],
    ],
  },
];

/* ================================================================ G3-750 Respons */
const CHECKS = [
  ['inledning', 'Tydlig inledning'], ['handling', 'Handling'], ['avslutning', 'Avslutning'], ['stor', 'Stor bokstav och punkt'], ['stava', 'Vanliga ord rätt stavade'],
];
// a classmate's text: miss = the one point of the checklist it does not meet yet
const PEER = [
  { title: 'Selma i rabatten', miss: 'avslutning', text: ['Min hund heter Selma.', 'Hon är brun och har långa öron.', 'I går sprang hon in i grannens trädgård.', 'Där grävde hon ett stort hål i en rabatt.', 'Grannen kom ut och blev jättearg.'] },
  { title: 'Hopptornet', miss: 'stor', text: ['I går var jag på badhuset med pappa.', 'vi gick upp i det höga hopptornet', 'Det pirrade i magen när jag tittade ner.', 'jag hoppade ändå och det plaskade jättemycket.', 'Efteråt fick vi en varm bulle.'] },
  { title: 'Kalaset', miss: 'inledning', text: ['Hon blåste ut alla ljusen på en gång.', 'Alla klappade händerna.', 'Sedan lekte vi kurragömma i hela huset.', 'Jag gömde mig bakom gardinen.', 'När det var dags att gå hem fick alla en påse godis.'] },
  { title: 'Fotbollen', miss: 'stava', text: ['I lördags spelade mitt lag fotboll mot Vikingarna.', 'Dom andra var jättesnabba.', 'Jag å Leo gjorde varsitt mål.', 'Vi vann med två mål mot ett.', 'Efteråt fick alla en medalj.'] },
];

/* ================================================================ G3-751 Folksagans kännetecken */
// traits: gang (Det var en gång), tre (three of something), gottont (good and evil), trolldom (magic), slut (a happy end);
// each the sentence of the tale that shows it
const TALES = [
  {
    title: 'Bordet duka dig',
    text: [
      'Det var en gång en skräddare som hade tre söner. Den äldsta sonen blev snickare. Av sin mästare fick han ett litet bord. När han ställde ner bordet sa han de magiska orden.',
      '– Bordet, duka dig!',
      'Då blev bordet fullt av god mat. På vägen hem sov sonen på ett värdshus. Den elaka värden bytte i hemlighet bordet mot ett vanligt bord.',
      'Den mellersta sonen fick en åsna som spottade guldpengar. Men samma elaka värd bytte bort åsnan.',
      'Den yngsta sonen fick en säck med en käpp i. På natten försökte värden stjäla säcken. Då ropade sonen.',
      '– Käpp, ut ur säcken!',
      'Käppen hoppade ut och slog värden tills han lämnade tillbaka bordet och åsnan. Sedan levde skräddaren och hans söner lyckligt i alla sina dagar.',
    ],
    traits: { gang: 'Det var en gång en skräddare som hade tre söner.', tre: ['Den äldsta sonen blev snickare.', 'Den mellersta sonen fick en åsna som spottade guldpengar.', 'Den yngsta sonen fick en säck med en käpp i.'], gottont: 'Den elaka värden bytte i hemlighet bordet mot ett vanligt bord.', trolldom: 'Då blev bordet fullt av god mat.', slut: 'Sedan levde skräddaren och hans söner lyckligt i alla sina dagar.' },
    three: 'tre söner', magic: 'ett bord som dukar sig själv', evil: 'den elaka värden',
  },
  {
    title: 'De tre fjädrarna',
    text: [
      'Det var en gång en kung som hade tre söner. Den yngsta kallades Dumbom av de andra. Kungen var gammal och ville veta vem som skulle få riket. Han blåste tre fjädrar upp i luften.',
      '– Den som hittar den finaste mattan får riket, sa han.',
      'En fjäder flög åt öster och en flög åt väster. Men Dumboms fjäder föll rakt ner på marken. Där fanns en lucka. Dumbom gick ner för en trappa. Där nere bodde en stor, tjock padda. Den gav honom en matta som var vackrare än något annat.',
      'De elaka bröderna skrattade åt Dumbom och tog bara med sig gamla trasor. Två gånger till gav kungen sönerna nya uppdrag, och båda gångerna hjälpte paddan Dumbom.',
      'Till sist förvandlade paddan sig till en vacker flicka. Dumbom fick riket och gifte sig med flickan, och de levde lyckligt i alla sina dagar.',
    ],
    traits: { gang: 'Det var en gång en kung som hade tre söner.', tre: 'Han blåste tre fjädrar upp i luften.', gottont: 'De elaka bröderna skrattade åt Dumbom och tog bara med sig gamla trasor.', trolldom: 'Till sist förvandlade paddan sig till en vacker flicka.', slut: 'Dumbom fick riket och gifte sig med flickan, och de levde lyckligt i alla sina dagar.' },
    three: 'tre söner och tre fjädrar', magic: 'en padda som blir en flicka', evil: 'de elaka bröderna',
  },
];

/* ================================================================ G3-752 Sagor från olika delar av världen */
const ASKUNGEN = [
  'Det var en gång en flicka som kallades Askungen. Hon bodde med sin elaka styvmor och två elaka styvsystrar. Hon fick göra allt arbete i huset.',
  'En dag bjöd prinsen till bal på slottet. Askungen fick inte följa med. Då kom en god fe. Med sin trollstav gjorde hon en vagn av en pumpa och en vacker klänning av Askungens trasor.',
  '– Du måste vara hemma när klockan slår tolv, sa fen.',
  'På balen dansade prinsen bara med Askungen. När klockan slog tolv sprang hon därifrån och tappade en glasko i trappan. Prinsen letade i hela riket. Skon passade bara Askungen. Prinsen och Askungen gifte sig och levde lyckligt.',
];
const RODOPIS = [
  'För länge sedan bodde en flicka som hette Rodopis. Hon kom från Grekland, men sjörövare tog henne och sålde henne som slav i Egypten. De andra flickorna i huset retade henne varje dag.',
  'En dag gav hennes husbonde henne ett par skor av rött guld. Medan Rodopis badade i floden kom en falk. Den tog en av skorna och flög iväg.',
  'Falken släppte skon i knät på farao, Egyptens kung. Farao blev nyfiken. Han reste genom hela Egypten för att hitta flickan som skon passade. Till slut kom han till Rodopis. Skon passade bara henne. Farao gifte sig med Rodopis, och hon blev drottning.',
];
// [statement, where it is true: askungen | rodopis | bada]
const VENN = [
  ['Hon har en elak styvmor.', 'askungen'], ['En god fe hjälper henne.', 'askungen'], ['Hon måste vara hemma klockan tolv.', 'askungen'], ['Hon dansar på en bal.', 'askungen'],
  ['En falk tar hennes sko.', 'rodopis'], ['Hon är slav i ett annat land.', 'rodopis'], ['Hennes skor är av rött guld.', 'rodopis'], ['Hon gifter sig med farao.', 'rodopis'],
  ['Andra är elaka mot henne.', 'bada'], ['En sko passar bara henne.', 'bada'], ['Någon letar i hela landet efter henne.', 'bada'], ['Till sist gifter hon sig med en kung eller prins.', 'bada'],
];

/* ================================================================ G3-753 Skriva en egen saga */
const HEROES = [['flicka', 'räv', 'igelkott'], ['mus', 'flicka', 'räv']];
const ENEMIES = [['drake', 'varg'], ['varg', 'spöke']];
const PLACES = [['skog', 'berg', 'sjö'], ['stuga', 'bro', 'ö']];
const OBJECTS = [['trollstav', 'ring', 'nyckel'], ['krona', 'nyckel', 'trollstav']];
const SAGA_OPEN = ['Det var en gång', 'För länge sedan', 'I ett land långt borta', 'Det var en gång för länge sedan'];
const SAGA_END = ['Och så levde de lyckliga i alla sina dagar.', 'Snipp, snapp, snut, så var sagan slut.', 'Och om de inte har dött, så lever de än i dag.'];

/* ================================================================ G3-754 Nordiska myter */
const GODS = {
  Tor: { kan: 'kan få det att åska', sak: 'hammaren Mjölner', ar: 'stark' },
  Oden: { kan: 'kan se ut över hela världen', sak: 'spjutet Gungner', ar: 'klok' },
  Loke: { kan: 'kan förvandla sig', sak: 'det första fiskenätet', ar: 'listig' },
};
const MYTHS = [
  {
    title: 'Varför det åskar',
    text: [
      'Tor var den starkaste av alla gudar. Han åkte i en vagn som drogs av två bockar. När vagnen rullade över himlen dånade det. Det var åskan som människorna hörde.',
      'Tor hade en hammare som hette Mjölner. När han kastade den mot jättarna blixtrade det. Sedan flög hammaren alltid tillbaka till hans hand.',
      'Oden var den klokaste guden. Från sin höga stol kunde han se ut över hela världen. Han hade ett spjut som hette Gungner.',
      'Loke var listig och kunde förvandla sig till vad han ville. Det var Loke som gjorde det första fiskenätet. Ibland hjälpte han gudarna, och ibland lurade han dem.',
    ],
    explains: 'Myten förklarar varför det åskar och blixtrar.',
  },
  {
    title: 'Hur Tor fick sin hammare',
    text: [
      'En natt klippte Loke av allt hår på Tors fru Siv. Tor var stark men blev lätt arg. Han blev så arg att Loke lovade att skaffa nytt hår av guld.',
      'Loke var listig. Han gick till två dvärgar som var skickliga smeder. De gjorde håret av guld, och dessutom ett spjut till Oden. Spjutet hette Gungner och träffade alltid. Oden var den klokaste av gudarna, och från sin höga stol kunde han se ut över hela världen.',
      'Sedan slog Loke vad om sitt huvud med två andra dvärgar, Brokk och Sindre. De gjorde en hammare till Tor. Loke ville att de skulle förlora. Han kunde förvandla sig, så han blev en fluga och stack en av dvärgarna i ögat. Därför blev skaftet på hammaren lite för kort.',
      'Men hammaren Mjölner blev ändå gudarnas bästa vapen. När Tor slog med den blev det åska. Det var också Loke som gjorde det första fiskenätet.',
    ],
    explains: 'Myten förklarar varför Tors hammare har ett kort skaft.',
  },
];

/* ================================================================ G3-755 Dikter */
// a rhyming poem (pairs: the rhyme words; claps: the syllables of line 1) and a poem without rhyme
const POEMS = [
  {
    rim: { title: 'Musen', lines: ['En liten mus i ett stort hus', 'gick ut en natt med sitt ljus.', 'Hon letade efter ost och bröd', 'men hittade en morot röd.', 'Hon tuggade i hela natt', 'och sen sov hon som en katt.'], pairs: [['mus', 'hus', 'ljus'], ['bröd', 'röd'], ['natt', 'katt']], claps: 8 },
    fri: { title: 'Snöflingan', lines: ['En snöflinga faller', 'sakta, sakta', 'ner på min vante.', 'Vit som socker,', 'liten som en myra.', 'Jag blåser,', 'och den är borta.'] },
  },
  {
    rim: { title: 'Snögubben', lines: ['Vi byggde en snögubbe stor', 'vid huset där mormor bor.', 'Hans näsa var en morot röd,', 'hans ögon två bitar av bröd.', 'Till sist låg där bara en hatt.', 'Haren tog moroten i natt.'], pairs: [['stor', 'bor'], ['röd', 'bröd'], ['hatt', 'natt']], claps: 8 },
    fri: { title: 'Morgon vid sjön', lines: ['Dimman ligger', 'som en filt', 'över sjön.', 'En and simmar', 'tyst, tyst.', 'Solen kommer', 'och dimman går hem.'] },
  },
];

/* ================================================================ G3-756 Skriva en egen dikt */
const ACROSTICS = [['VÅR', ['Vitsippor i skogen', 'Åkrar som blir gröna', 'Regn som luktar gott']], ['SNÖ', ['Snöflingor dansar', 'Nu är allt vitt', 'Öronen fryser']]];
const WINTER_BANKS = [['snö', 'is', 'kall', 'vit', 'glittrar', 'faller', 'knarrar', 'frost'], ['vinter', 'kälke', 'mössa', 'mörk', 'tyst', 'åker', 'fryser', 'lyser']];
const RHYME_BANKS = [[['snö', 'sjö'], ['hus', 'ljus'], ['sol', 'stol'], ['katt', 'natt']], [['bil', 'pil'], ['mus', 'sus'], ['hatt', 'skatt'], ['boll', 'troll']]];

/* ================================================================ G3-757 Astrid Lindgren och Elsa Beskow */
// facts as the fact box prints them; born / died are printed as numbers (labels); books in school print
const AUTHORS = [
  {
    name: 'Astrid Lindgren', born: 1907, died: 2002, place: 'Vimmerby', near: true,
    books: ['Pippi Långstrump', 'Emil i Lönneberga', 'Ronja Rövardotter'],
    figure: 'Pippi Långstrump', figureSays: 'Pippi är världens starkaste flicka.',
    special: 'Barnen i böckerna är modiga och busiga.',
    text: ['Astrid Lindgren föddes på en gård nära Vimmerby i Småland.', 'Hon skrev många böcker för barn.', 'Några av de mest kända är Pippi Långstrump, Emil i Lönneberga och Ronja Rövardotter.', 'Pippi är världens starkaste flicka och bor i Villa Villekulla med en häst och en apa.', 'Barnen i böckerna är modiga och busiga, och de bestämmer ofta själva.', 'Böckerna är roliga, men de kan också vara sorgliga och spännande.'],
  },
  {
    name: 'Elsa Beskow', born: 1874, died: 1953, place: 'Stockholm',
    books: ['Tomtebobarnen', 'Puttes äventyr i blåbärsskogen', 'Tant Grön, tant Brun och tant Gredelin'],
    figure: 'Putte', figureSays: 'Putte blir så liten att han kan plocka blåbär med Blåbärskungens pojkar.',
    special: 'Hon skrev sagorna och ritade alla bilder själv.',
    text: ['Elsa Beskow föddes i Stockholm.', 'Hon skrev sagor och ritade alla bilder själv.', 'Hennes böcker handlar ofta om naturen och om små varelser i skogen.', 'Några kända böcker är Tomtebobarnen, Puttes äventyr i blåbärsskogen och Tant Grön, tant Brun och tant Gredelin.', 'I Puttes äventyr blir Putte så liten att han kan plocka blåbär med Blåbärskungens pojkar.', 'Bilderna är fulla av blommor, bär och små djur.'],
  },
];
const LIVING = { name: 'Martin Widmark', born: 1961, books: ['LasseMajas detektivbyrå'] };

/* ================================================================ G3-758 Serier och bilderböcker */
// a ready comic: each panel's speech bubble, thought bubble and sound word (kind), with who and the drawn thing
const STRIPS = [
  {
    title: 'Sixten badar',
    panels: [
      { who: 'Ella', look: 0, prop: 'hund', scene: 'lake', items: [['speech', 'Kom, Sixten!'], ['sound', 'VOFF']] },
      { who: 'Ella', look: 0, prop: 'hund', scene: 'lake', items: [['thought', 'Han vill bada.']] },
      { who: 'Ella', look: 0, prop: 'hund', scene: 'splash', items: [['sound', 'PLASK']] },
      { who: 'Ella', look: 0, prop: 'hund', scene: 'wet', items: [['speech', 'Nu är du blöt!'], ['thought', 'Han är glad.']] },
    ],
  },
  {
    title: 'Tornet',
    panels: [
      { who: 'Omar', look: 1, prop: 'katt', scene: 'tower', items: [['speech', 'Titta, ett högt torn!']] },
      { who: 'Omar', look: 1, prop: 'katt', scene: 'tower', items: [['thought', 'Katten är nyfiken.']] },
      { who: 'Omar', look: 1, prop: 'katt', scene: 'fall', items: [['sound', 'BRAK']] },
      { who: 'Omar', look: 1, prop: 'katt', scene: 'rebuilt', items: [['sound', 'MJAU'], ['speech', 'Vi bygger ett nytt!']] },
    ],
  },
];

module.exports = {
  FLOW, QSTORY, FEELINGS, FEEL, FABLE, VERBS, TO_FUTURE, POS_TEXTS, OPENINGS, SCENES, LINK_BANK, LINK_STORIES, SEDAN_ROWS, JOIN,
  COMICS, SPEECH_VERBS, SERIES, PIC_TITLES, REVISE, CHECKS, PEER, TALES, ASKUNGEN, RODOPIS, VENN, HEROES, ENEMIES, PLACES, OBJECTS,
  SAGA_OPEN, SAGA_END, GODS, MYTHS, POEMS, ACROSTICS, WINTER_BANKS, RHYME_BANKS, AUTHORS, LIVING, STRIPS,
};

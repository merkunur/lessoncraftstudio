/**
 * sv-2a-texts.js — the texts of Batch SV-2a's reading-strategy pages (läsfixarna, G2-710 … G2-716), written in Swedish
 * for this batch by its builder (2026-12-08). Every text a child reads is within stage 11 of the reading scope (no ng, sj,
 * tj, soft k / g / sk, no hj / lj / dj / gj, no lg / rg, no c except before e i y, no ch, é, digits or quotation marks),
 * true where it tells facts (the hedgehog, the perch, the jellyfish), and at åk-2 length.
 *
 * GIT-IGNORED (data/): commit with `git add -f`.
 */
'use strict';

/* ================================================================ G2-710 läsa med flyt: texts in phrase groups ("|") */
const FLOW = [
  { title: 'Ekorren', text: [
    'I parken | bor en liten ekorre.', 'Den har en yvig svans | och små spetsiga öron.', 'Ekorren är snabb | och klättrar | upp och ner | i träden.', 'Varje dag | hoppar den ner | från sin gran.',
    'Den letar efter nötter | och kottar | under buskarna.', 'Ibland | gräver den ner maten | i marken.', 'Då har den mat | när det blir kallt.',
    'Men ekorren | glömmer ofta | var den grävde ner nötterna.', 'Till våren | kan det växa upp | en liten hasselbuske | där en nöt låg.',
  ] },
  { title: 'Bussen', text: [
    'Varje dag | åker Sara buss | till skolan.', 'Bussen är röd | och har stora fönster.', 'Sara sitter | alltid fram, | nära föraren.', 'Föraren heter Bo | och har en blå mössa.', 'Han säger hej | till alla barn.', 'Bussen stannar | vid sex hållplatser.', 'Vid den sista | kliver Sara av.', 'Sedan går hon | en liten bit | till skolan.', 'Där väntar hennes bästa kompis, | Noa.',
  ] },
  { title: 'Kakan', text: [
    'I dag | ska Omar och mormor | baka en kaka.', 'Mormor tar fram | mjöl, socker | och ägg.', 'Omar rör om | i en stor skål.',
    'Sedan häller de smeten | i en form.', 'Kakan gräddas | en stund.', 'Hela huset | luktar gott.', 'Mormor säger | att Omar | är en bra bagare.',
    'När kakan är klar | får den svalna | på ett galler.', 'Sedan dricker Omar och mormor | varm saft | och äter | var sin bit.',
  ] },
  { title: 'Snögubben', text: [
    'Det har snöat | hela natten.', 'Nu är gården | alldeles vit.', 'Elsa och Leo | går ut | med varma vantar.',
    'De rullar | tre stora snöbollar | och lägger dem | på varandra.', 'Elsa hämtar | en morot | till näsa.', 'Leo letar fram | två svarta stenar | till ögon.',
    'Till sist | får snögubben | en gammal hatt.', 'Nu står han | mitt på gården | och tittar på huset.', 'Elsa och Leo | är nöjda | med sin snögubbe.',
  ] },
  { title: 'Hunden Bus', text: [
    'Bus är en liten hund | med bruna fläckar.', 'Han bor hos Ali | i ett gult hus.', 'Varje dag | går de en runda | i parken.',
    'Bus nosar | på varje sten | och varje buske.', 'Ibland | ser han en ekorre | i ett träd.', 'Då blir han ivrig | och viftar | med svansen.',
    'Men ekorren | sitter kvar | högt uppe | och tittar ner på honom.', 'Sedan går Bus och Ali hem | och vilar | i soffan.',
  ] },
];

/* ================================================================ G2-711 Spågumman: a story in three parts */
const PREDICT = [
  { title: 'Vart tog Misse vägen?', pic: 'katt', parts: [
    'Ida har en katt som heter Misse. Misse är grå och vit och har en liten rosa nos. Varje dag sover Misse på en kudde vid fönstret. Men en dag är kudden tom. Ida letar i hela huset. Hon tittar under soffan och bakom dörren. Hon tittar i badrummet och i garderoben. Misse är inte där. Ida blir ledsen. Hon går ut på gården och ropar på Misse. Då hör hon ett svagt mjau. Det kommer från ett ställe där hon inte har letat.',
    'Ida går till boden där pappa har sina verktyg. Dörren står på glänt. Inne i boden är det mörkt. Ida tänder lampan. Nu hörs mjauet igen, högt uppe. Ida tittar upp. Högst upp på en hylla står en gammal låda. Lådan rör sig lite. Ida hämtar en stege och ställer den mot hyllan. Hon klättrar upp, steg för steg. Försiktigt tittar hon ner i lådan.',
    'Där ligger Misse! Men Misse är inte ensam. Vid hennes mage ligger tre små nyfödda kattbebisar. De är alldeles små och blinda. Ida ropar på pappa. Pappa kommer och tittar. Han ler och säger att nu vet de varför Misse har varit så trött och ätit så mycket mat. De bär ner lådan och ställer den i Idas rum. Där får Misse och kattbebisarna bo tills de blir stora.',
  ], teacher: ['Före läsningen: rubriken och bilden (katten) — vart kan Misse ha tagit vägen?', 'Efter del 1: var kan mjauet komma ifrån?', 'Efter del 2: vad finns i lådan?'] },
  { title: 'Lådan med hålen', pic: 'låda', parts: [
    'Det är sommarlov. Elsa och Oskar är hos mormor på landet. De leker på gården när en bil stannar vid grinden. En bonde kliver ur bilen med en stor låda. Lådan har små runda hål på alla sidor. Bonden ställer lådan på trappan och säger att den är till mormor. Sedan åker han iväg. Elsa lägger örat mot ett av hålen. Hon hör något som krafsar. Sedan hör hon ett pip.',
    'Barnen bär in lådan i hallen. De vill öppna den, men de får inte. Mormor är i affären. De sätter sig på golvet och väntar. Det krafsar och piper i lådan hela tiden. Efter en stund kommer mormor hem. Hon ler när hon ser lådan. Hon säger att hon har väntat på den i flera veckor. Mormor bär lådan och barnen följer med ut till det lilla huset bakom ladan. Där öppnar hon locket försiktigt.',
    'I lådan sitter fyra små hönor. De är bruna och har röda kammar. Mormor lyfter ut dem en i taget och sätter dem i hönshuset. Hönorna sprätter i halmen och pickar i sig korn. Mormor säger att hönorna ska värpa ägg. Varje dag ska barnen få leta efter ägg i halmen. Elsa och Oskar tittar på varandra. Det här blir det bästa lovet av alla.',
  ], teacher: ['Före läsningen: rubriken och bilden (lådan) — vad kan finnas i en låda med hål?', 'Efter del 1: vad piper i lådan?', 'Efter del 2: vad finns i lådan, och vad ska de göra i det lilla huset?'] },
];

/* ================================================================ G2-712 Detektiven: texts with words to find out */
/** a text in sentences; `words`: the marked words, each { w, right, wrong: [two], pic? } (pic: a picture clue at level 1) */
const DETECT = [
  { title: 'I skogen', text: [
    'Leo och Moa går in i skogen.', 'Det är tidig kväll och lite mörkt.', 'Moa har en lykta som lyser.', 'Snart kommer de fram till en glänta.', 'Där växer det inte några träd och de ser himlen.',
    'Bakom en stor sten hör de något som prasslar i löven.', 'Leo darrar lite.', 'Han är rädd.', 'Men Moa är nyfiken.', 'Hon vill veta vad det är.',
    'Hon lyser med lyktan.', 'Då ser de en liten igelkott med vassa taggar.',
  ], words: [
    { w: 'lykta', right: 'en lampa att bära', wrong: ['en stor sten', 'en liten väska'], pic: 'lykta' },
    { w: 'glänta', right: 'en öppen plats', wrong: ['en mörk grotta', 'en liten bäck'] },
    { w: 'prasslar', right: 'låter som torra löv', wrong: ['luktar gott som blommor', 'lyser i mörkret'] },
    { w: 'darrar', right: 'skakar lite', wrong: ['skrattar högt', 'somnar snabbt'] },
    { w: 'nyfiken', right: 'vill veta mer', wrong: ['vill gå hem fort', 'är trött och sur'] },
    { w: 'taggar', right: 'vassa spetsar', wrong: ['mjuka fjädrar', 'små runda öron'], pic: 'igelkott' },
  ] },
  { title: 'På stranden', text: [
    'Elsa och pappa går på stranden.', 'Vågorna brusar mot klipporna.', 'Elsa hittar en vit snäcka i sanden.', 'Den är skrovlig på ena sidan och slät på den andra.',
    'En mås skriker och dyker ner i vattnet.', 'Den kommer upp med en fisk i näbben.', 'Pappa pekar på en röd manet som flyter nära stranden.',
    'Den ser ut som en mjuk, röd skål med tunna trådar.', 'Elsa vill röra den, men pappa säger att den kan bränna.',
  ], words: [
    { w: 'brusar', right: 'låter starkt', wrong: ['är helt stilla', 'lyser i mörkret'] },
    { w: 'snäcka', right: 'ett hårt skal', wrong: ['en mjuk boll', 'en liten fisk'], pic: 'snäcka' },
    { w: 'skrovlig', right: 'sträv och ojämn', wrong: ['slät och fin', 'mjuk som ull'] },
    { w: 'mås', right: 'en havsfågel', wrong: ['en fisk med fenor', 'en liten båt'], pic: 'mås' },
    { w: 'dyker', right: 'går ner i vattnet', wrong: ['flyger högt upp', 'sover på en sten'] },
    { w: 'manet', right: 'något som lever i havet', wrong: ['en rund sten på botten', 'en liten båt av plast'], pic: 'manet' },
  ] },
  { title: 'Snögubben', text: [
    'Det har snöat hela natten.', 'Nu är allt vitt och glittrar i solen.', 'Omar tar på sig sina vantar och går ut.', 'Snön knarrar under hans skor.',
    'Han rullar en stor snöboll och sedan en till.', 'Snart står en snögubbe på gården.', 'Omar sätter en morot som näsa och två stenar som ögon.',
    'Vid taket sitter en vass istapp.', 'Omar huttrar lite.', 'Det är kallt!', 'Han går in och dricker varm blåbärssoppa.',
  ], words: [
    { w: 'glittrar', right: 'glimmar och lyser', wrong: ['är mörk och grå', 'smälter bort fort'] },
    { w: 'vantar', right: 'varma handskar', wrong: ['skor för snön', 'en varm mössa'], pic: 'vante' },
    { w: 'knarrar', right: 'låter när man går', wrong: ['är varm och mjuk', 'luktar som gran'] },
    { w: 'snögubbe', right: 'en figur av snö', wrong: ['en som skottar', 'en vit hare'], pic: 'snögubbe' },
    { w: 'istapp', right: 'en spets av is', wrong: ['en liten fågel', 'en sten på taket'], pic: 'istapp' },
    { w: 'huttrar', right: 'fryser och skakar', wrong: ['skrattar högt', 'sover på soffan'] },
  ] },
];

/* ================================================================ G2-713 Konstnären: descriptions to draw */
/** six sentences each; marks: the colour, size and place words (the teacher's answers) */
const DESCRIBE = [
  { title: 'Rummet', text: [
    'I rummet står en stor, blå soffa.', 'Framför soffan ligger en rund, röd matta.', 'På mattan sitter en liten, svart katt.',
    'Bakom soffan finns ett högt fönster med gula gardiner.', 'Under fönstret står en låg hylla med tre böcker.', 'På hyllan står en grön kruka med en vit blomma.',
  ], color: ['blå', 'röd', 'svart', 'gula', 'grön', 'vit'], size: ['stor', 'liten', 'högt', 'låg'], place: ['i rummet', 'framför soffan', 'på mattan', 'bakom soffan', 'under fönstret', 'på hyllan'] },
  { title: 'Ugglan', text: [
    'Ugglan sitter på en gren i ett högt träd.', 'Hon har stora, gula ögon och en liten, brun näbb.', 'Hennes fjädrar är grå med vita prickar.',
    'Bredvid ugglan sitter två mindre ugglor.', 'Under trädet ligger en stor, grå sten.', 'Ovanför trädet lyser en rund, gul måne.',
  ], color: ['gula', 'brun', 'grå', 'vita', 'gul'], size: ['högt', 'stora', 'liten', 'mindre', 'stor'], place: ['på en gren', 'i ett högt träd', 'bredvid ugglan', 'under trädet', 'ovanför trädet'] },
  { title: 'Stranden', text: [
    'På stranden står ett litet, rött hus.', 'Framför huset ligger en stor, grå båt.', 'I båten sitter en hund med svarta öron.',
    'Bakom huset växer tre höga, gröna träd.', 'Uppe på taket sitter en vit mås.', 'Ute på havet syns en liten, gul segelbåt.',
  ], color: ['rött', 'grå', 'svarta', 'gröna', 'vit', 'gul'], size: ['litet', 'stor', 'höga', 'liten'], place: ['på stranden', 'framför huset', 'i båten', 'bakom huset', 'uppe på taket', 'ute på havet'] },
  { title: 'Trädgården', text: [
    'I trädgården står ett stort äppelträd med röda äpplen.', 'Under trädet står en liten, gul cykel.', 'Bredvid cykeln ligger en röd spade.',
    'På gräset sitter en stor, brun hare.', 'Uppe i trädet sitter två svarta fåglar.', 'Bakom trädet syns ett vitt staket.',
  ], color: ['röda', 'gul', 'röd', 'brun', 'svarta', 'vitt'], size: ['stort', 'liten', 'stor'], place: ['i trädgården', 'under trädet', 'bredvid cykeln', 'på gräset', 'uppe i trädet', 'bakom trädet'] },
];

/* ================================================================ G2-714 Reportern and G2-715 Cowboyen: stories */
/**
 * q: questions, kind 'text' (Svaret står i texten: the answer is written in it) or 'think' (Jag tänker själv: the text
 * gives clues, the answer is not written in it); pic: a picture of what the question is ABOUT (level 1), never its answer.
 * lasso: for each field the right keyword and two wrong ones (level 1).
 */
const STORIES = [
  { title: 'Ellas första fisk', pic: 'fisk', text: [
    'En varm dag i juli går Ella och morfar till ån.', 'De har med sig två spön, en burk med maskar och en matsäck.', 'Morfar visar hur man sätter en mask på kroken.',
    'Sedan kastar de ut.', 'De sitter tysta på en sten och väntar.', 'Solen värmer och vattnet glittrar.', 'En trollslända flyger förbi.',
    'Det tar tid.', 'Flötet ligger stilla på vattnet.', 'Plötsligt åker Ellas flöte ner under ytan.', 'Ella drar i spöet.', 'Det drar och rycker!',
    'Morfar håller i spöet tillsammans med henne.', 'Till slut kommer en stor abborre upp ur vattnet.', 'Den har röda fenor och svarta ränder.',
    'Ella blir så glad att hon skrattar högt.', 'Morfar tar ett foto av Ella och fisken.', 'Sedan släpper de tillbaka abborren i ån.',
    'Den simmar snabbt iväg.', 'Ella vill gå hem och berätta allt för mormor.',
  ], q: [
    { q: 'Vem fiskar med Ella?', kind: 'text', a: 'morfar' },
    { q: 'Var fiskar de?', kind: 'text', a: 'i ån' },
    { q: 'Vad har de i burken?', kind: 'text', a: 'maskar' },
    { q: 'Hur ser abborrens fenor ut?', kind: 'text', a: 'röda', pic: 'fisk' },
    { q: 'Vad händer med abborren till sist?', kind: 'text', a: 'släpper tillbaka den', pic: 'fisk' },
    { q: 'Varför sitter de tysta på stenen?', kind: 'think', a: 'för att inte skrämma fiskarna', pic: 'sten' },
    { q: 'Hur mår Ella när flötet åker ner?', kind: 'think', a: 'spänd, glad' },
    { q: 'Varför släpper de tillbaka fisken?', kind: 'think', a: 'den ska få leva', pic: 'fisk' },
    { q: 'Vad tror du att mormor säger?', kind: 'think', a: 'eget svar' },
  ], lasso: {
    vem: ['Ella och morfar', 'Ella och mormor', 'Ella och pappa'], var: ['vid ån', 'vid havet', 'i en båt'],
    vad: ['Ella får en stor abborre', 'Ella tappar sitt spö', 'Morfar ramlar i ån'], slut: ['De släpper tillbaka fisken', 'De äter upp fisken', 'Fisken hoppar ur burken'],
  } },
  { title: 'Mössan som flög', pic: 'mössa', text: [
    'Det blåser hårt en dag i november.', 'Ali går hem från skolan med sin syster Sara.', 'Ali har en ny röd mössa med en tofs.',
    'Plötsligt tar vinden tag i mössan.', 'Den flyger upp i luften och landar högt uppe i ett träd.', 'Ali sträcker upp armarna, men mössan sitter för högt.',
    'Sara hoppar och hoppar, men hon når inte heller.', 'Mössan var en present från farmor.',
    'Då kommer en man med en hund.', 'Han heter Olle och bor i huset bredvid.', 'Olle ser vad som har hänt.',
    'Han hämtar en hög stege och ställer den mot trädet.', 'Sedan klättrar han upp och tar mössan.', 'Han lämnar tillbaka mössan till Ali.',
    'Ali tackar och sätter på sig mössan.', 'Nu håller han i den med ena handen hela vägen hem.', 'Hemma berättar barnen om mössan som flög.',
    'Farmor skrattar och säger att hon ska sy ett band under mössan.',
  ], q: [
    { q: 'Vem går hem med Ali?', kind: 'text', a: 'Sara, hans syster' },
    { q: 'Hur ser Alis mössa ut?', kind: 'text', a: 'röd med en tofs', pic: 'mössa' },
    { q: 'Var landar mössan?', kind: 'text', a: 'i ett träd' },
    { q: 'Vad hämtar Olle?', kind: 'text', a: 'en hög stege' },
    { q: 'Vem fick Ali mössan av i present?', kind: 'text', a: 'farmor', pic: 'mössa' },
    { q: 'Hur mår Ali när mössan sitter i trädet?', kind: 'think', a: 'ledsen, orolig' },
    { q: 'Varför håller Ali i mössan på vägen hem?', kind: 'think', a: 'så att den inte flyger iväg igen', pic: 'mössa' },
    { q: 'Varför vill farmor sy ett band under mössan?', kind: 'think', a: 'så att den sitter fast när det blåser' },
    { q: 'Hur tror du att Ali mår när Olle kommer med mössan?', kind: 'think', a: 'glad' },
  ], lasso: {
    vem: ['Ali, Sara och Olle', 'Sara och hennes mamma', 'Sara och en katt'], var: ['på vägen hem från skolan', 'på stranden', 'i en stor affär mitt i staden'],
    vad: ['Vinden tar Alis mössa', 'Ali tappar sin väska', 'Hunden tar mössan'], slut: ['Olle tar ner mössan', 'Mössan blir kvar i trädet', 'Ali får en ny mössa'],
  } },
  { title: 'Igelkotten i trädgården', pic: 'igelkott', text: [
    'En kväll i maj ser Maja något som rör sig i trädgården.', 'Det är en liten igelkott.', 'Den nosar i gräset och letar efter mat.',
    'Maja vill att igelkotten ska stanna.', 'Hon frågar mamma vad en igelkott äter.', 'Mamma säger att den äter maskar, sniglar och insekter.',
    'Den tycker också om kattmat.', 'Men mjölk är farligt för en igelkott.', 'Maja ställer en skål med kattmat och en skål med vatten under en buske.',
    'Sedan sätter hon sig vid fönstret och väntar.', 'Det blir mörkt.', 'Igelkotten kommer tillbaka och äter upp all mat.',
    'Varje kväll ställer Maja fram mat.', 'En kväll har igelkotten med sig tre små igelkottar.', 'Maja kallar dem Pip, Pelle och Prick.',
    'När hösten kommer bygger igelkottarna ett bo av löv.', 'Där sover de hela vintern.',
  ], q: [
    { q: 'Vad ser Maja i trädgården?', kind: 'text', a: 'en igelkott' },
    { q: 'Vad äter en igelkott?', kind: 'text', a: 'maskar, sniglar, insekter, kattmat', pic: 'igelkott' },
    { q: 'Vad är farligt för en igelkott?', kind: 'text', a: 'mjölk', pic: 'igelkott' },
    { q: 'Var ställer Maja skålarna?', kind: 'text', a: 'under en buske', pic: 'skål' },
    { q: 'Vad bygger igelkottarna sitt bo av?', kind: 'text', a: 'löv', pic: 'igelkott' },
    { q: 'Varför väntar Maja vid fönstret?', kind: 'think', a: 'hon vill se igelkotten' },
    { q: 'Varför kommer igelkotten tillbaka varje kväll?', kind: 'think', a: 'den vet att det finns mat' },
    { q: 'Hur mår Maja när hon ser de små igelkottarna?', kind: 'think', a: 'glad' },
    { q: 'Varför sover igelkottarna hela vintern?', kind: 'think', a: 'det är kallt och det finns ingen mat' },
  ], lasso: {
    vem: ['Maja och igelkottarna', 'Maja och en katt', 'Pappa och en ekorre i ett träd'], var: ['i trädgården', 'i skogen', 'i parken bakom skolan'],
    vad: ['Maja ställer fram mat', 'Maja tar in igelkotten', 'Igelkotten äter mjölk'], slut: ['Igelkottarna sover i ett bo av löv', 'Igelkottarna flyttar till skogen', 'Maja får en hund'],
  } },
];

/* ================================================================ G2-716 författare och illustratörer */
/** role: 'både' (wrote and drew), 'författare', 'illustratör'; books: titles a teacher can read aloud */
const CREATORS = [
  { name: 'Gunilla Bergström', role: 'både', books: ['God natt, Alfons Åberg', 'Raska på, Alfons Åberg!', 'Alfons och hemlige Mållgan'] },
  { name: 'Astrid Lindgren', role: 'författare', books: ['Emil i Lönneberga', 'Pippi Långstrump', 'Alla vi barn i Bullerbyn'] },
  { name: 'Sven Nordqvist', role: 'både', books: ['Pannkakstårtan', 'Rävjakten', 'Kackel i trädgårdslandet'] },
  { name: 'Ilon Wikland', role: 'illustratör', books: ['Lotta på Bråkmakargatan', 'Jul i Bullerbyn', 'Mio, min Mio'] },
];
/** the four statements to tick Ja / Nej: three the class checks in the books, one the child's own opinion (roliga) */
const CREATOR_STATEMENTS = ['Bilderna har massor av små detaljer.', 'Huvudpersonen är ett barn.', 'Böckerna är roliga.', 'I böckerna finns figurer som pratar.'];

module.exports = { FLOW, PREDICT, DETECT, DESCRIBE, STORIES, CREATORS, CREATOR_STATEMENTS };

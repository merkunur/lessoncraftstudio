/**
 * sv-last.js: what the Swedish picture pages of årskurs 2 and 3 say (batch sv-units-last, Daily Teaching System, 2026-12-22).
 * Written in Swedish for Swedish classes (Lgr22, bild, centralt innehåll årskurs 1-3). The facts and their addresses are in
 * the batch's SOURCES.md. Persons and firms are made up, except where the fact list says otherwise.
 */
'use strict';
const P = (id) => ({ pic: id }), O = (own) => ({ own });

/* ================================================================ åk 2: bild till sagan */
/** t: the moment, in our own words · ja: what the picture needs · nej: what does not belong · near/far: two suggestions */
const SAGA = { stunder: [
  { namn: 'Bockarna Bruse', t: ['Den minsta bocken gick ut på bron. Tripp, trapp! Under bron satt ett stort troll med lång näsa.', '– Vem är det som trampar på min bro? röt trollet.'], ja: ['bocken', 'bron', 'trollet'], nej: ['bussen', 'snögubben', 'tältet', 'datorn'], k: 'bocken, bron och trollet' },
  { namn: 'Rödluvan', t: ['Rödluvan gick på stigen i skogen med en korg på armen. Bakom en gran stod vargen och tittade på henne.', '– Vart ska du gå? frågade han.'], ja: ['Rödluvan', 'korgen', 'vargen'], nej: ['båten', 'roboten', 'snögubben', 'cykeln'], k: 'Rödluvan, korgen och vargen' },
  { namn: 'Guldlock', t: ['De tre björnarna kom hem från skogen. I den minsta sängen låg en flicka med gult hår och sov.', '– Där är hon! ropade Lillbjörn.'], ja: ['björnarna', 'flickan', 'sängen'], nej: ['bussen', 'trollet', 'båten', 'draken'], k: 'björnarna, flickan och sängen' },
  { namn: 'De tre små grisarna', t: ['Vargen blåste så hårt att huset av halm föll ihop. Den lilla grisen sprang så fort den kunde till sin brors hus av tegel.', 'Vargen sprang efter.'], ja: ['grisen', 'vargen', 'halmen'], nej: ['bilen', 'båten', 'snögubben', 'prinsessan'], k: 'grisen, vargen och halmen' },
  { namn: 'Den fula ankungen', t: ['Ankungen var ensam på sjön. Då kom tre vita svanar simmande.', 'Han tittade ner i vattnet. Där såg han sin egen bild. Han var också en svan!'], ja: ['ankungen', 'svanarna', 'spegelbilden'], nej: ['bussen', 'tältet', 'vargen', 'trappan'], k: 'ankungen, svanarna och spegelbilden' },
],
  djup: [[P('farm animals/goat'), 'geten', P('tree/oak'), 'trädet'], [P('pets/cat'), 'katten', P('vehicles/bus'), 'bussen'], [P('beach/bucket'), 'hinken', P('vehicles/tractor'), 'traktorn'], [P('flowers/tulip'), 'tulpanen', P('tree/pine'), 'tallen'], [P('pets/dog'), 'hunden', P('toys/car'), 'bilen']],
};

/* ================================================================ åk 2: material och verktyg */
const MATERIAL = {
  gor: [[[O('l-pensel'), 'penseln'], 'måla'], [[P('classroom/pencil'), 'pennan'], 'teckna'], [[P('classroom/scissors'), 'saxen'], 'klippa'], [[P('classroom/glue'), 'limmet'], 'klistra'], [[O('l-lera'), 'leran'], 'forma en figur'], [[O('l-kamera'), 'kameran'], 'fotografera']],
  ja: ['Vattenfärg behöver vatten.', 'Lera går att forma med händerna.', 'En krita gör bredare streck än en vass penna.', 'Penseln ska tvättas efter målningen.', 'En figur av lera kan man titta på från alla håll.', 'Man kan sudda streck av en vanlig blyertspenna.'],
  nej: ['Saxen är till för att måla himlen.', 'Man tecknar med lim.', 'Lera blir hårdare när man häller vatten på den.', 'Vattenfärg är torr så fort man har målat.', 'En kamera behöver pensel.', 'Det går bara att teckna med en svart penna.'],
  teckna: [[P('classroom/pencil'), 'blyertspenna'], [O('l-fargpenna'), 'färgpenna'], [P('classroom/crayon'), 'krita'], [O('l-kol'), 'kol']],
  mala: [[O('l-pensel'), 'pensel'], [O('l-vattenfarg'), 'vattenfärg'], [O('l-palett'), 'palett med färg']],
  forma: [[O('l-lera'), 'lera'], [O('l-pinne'), 'modellerpinne'], [P('kitchen tools/rolling_pin'), 'kavel till leran']],
  foto: [[O('l-kamera'), 'kamera'], [P('classroom/tablet'), 'kamera i surfplatta'], [O('l-stativ'), 'kamera på stativ']],
  fraga: [
    { q: 'Du vill göra en igelkott som man kan titta på från alla håll. Vad väljer du?', a: 'lera', w: ['blyertspenna', 'kamera'] },
    { q: 'Snögubben smälter snart. Du vill visa precis hur den ser ut i dag. Vad väljer du?', a: 'kamera', w: ['lera', 'krita'] },
    { q: 'Himlen ska vara ljusblå och färgen ska få flyta ut. Vad väljer du?', a: 'vattenfärg', w: ['blyertspenna', 'lera'] },
    { q: 'Du ska rita tunna streck som går att sudda. Vad väljer du?', a: 'blyertspenna', w: ['tuschpenna', 'vattenfärg'] },
    { q: 'Du vill göra en skål som håller ihop när den har torkat. Vad väljer du?', a: 'lera', w: ['kol', 'kamera'] },
    { q: 'Bilden ska synas bra på långt håll. Vad gör du?', a: 'målar stort med tjock färg', w: ['ritar smått med blyertspenna', 'ritar tunna streck med krita'] },
  ],
  regel: ['Teckna: man gör streck med något torrt eller med en penna.', 'Måla: man stryker ut färg med pensel.'],
  prova: ['ett löv', 'en fisk', 'ett hus', 'en katt', 'ett träd'],
};

/* ================================================================ åk 2: kollage */
const KOLLAGE = {
  papper: { tidning: 'en tidning', karta: 'en karta', noter: 'ett blad med noter', rutor: 'ett rutigt papper', present: 'ett presentpapper', blommor: 'ett papper med blommor' },
  delar: { fisk: 'fisken', fagel: 'fågeln', hus: 'huset' },
  tema: ['en fisk som ingen har sett förut', 'ett hus på månen', 'en fågel med konstig svans', 'en båt i storm', 'ett djur från en annan planet'],
  steg: ['Leta fram gamla bilder och papper.', 'Klipp ut bitarna som du vill ha.', 'Lägg bitarna på plats och prova dig fram.', 'Klistra fast bitarna.', 'Låt limmet torka och häng upp kollaget.'],
  fraga: [
    { q: 'Vad är ett kollage?', a: 'en bild av hopklistrade bitar', w: ['en bild som man målar med vatten', 'ett foto som man tar ute'] },
    { q: 'Varför lägger man bitarna på plats innan man klistrar?', a: 'för att kunna flytta dem', w: ['för att de ska torka', 'för att limmet ska räcka'] },
    { q: 'Vilken bild får du klippa i?', a: 'en i en gammal tidning från läraren', w: ['en i en bok från biblioteket', 'en som en kompis har ritat'] },
    { q: 'Två bitar ska ligga på varandra. Vilken klistrar du först?', a: 'den som ligger underst', w: ['den som ligger överst', 'den som är störst'] },
  ],
  nytt: [
    [{ pic: 'animals/elephant', g: 'himmel' }, 'Elefanten kommer från en gammal tidning om Afrika.', 'elefanten'],
    [{ pic: 'animals/penguin', g: 'stad' }, 'Pingvinen kommer från en affisch om Antarktis.', 'pingvinen'],
    [{ pic: 'toys/car', g: 'hav' }, 'Bilen kommer från en gammal katalog med leksaker.', 'bilen'],
    [{ pic: 'animals/rabbit', g: 'rymd' }, 'Kaninen kommer från ett påskkort.', 'kaninen'],
    [{ pic: 'animals/giraffe', g: 'sno' }, 'Giraffen kommer från en karta över en djurpark.', 'giraffen'],
    [{ pic: 'pets/cat', g: 'rymd' }, 'Katten kommer från en påse med kattmat.', 'katten'],
    [{ pic: 'animals/swan', g: 'stad' }, 'Svanen kommer från en gammal almanacka.', 'svanen'],
  ],
};

/* ================================================================ åk 3: fotouppdrag */
const TING = { blomkruka: 'blomkrukan', snogubbe: 'snögubben', mugg: 'muggen', hink: 'hinken', stovel: 'stöveln' };
const vy = (v) => Object.keys(TING).map((t) => [{ osc: `l-${t}-${v}` }, TING[t]]);
const FOTO = {
  nara: vy('nara'), langt: vy('langt'), upp: vy('upp'),
  jakt: ['något som är runt', 'något som är grönt', 'ett mönster', 'en skugga', 'något uppifrån', 'något litet, på nära håll', 'något som liknar en bokstav', 'något som är långt borta', 'något mjukt', 'två saker som liknar varandra'],
  steg: ['Välj vad fotot ska visa.', 'Håll surfplattan stilla med båda händerna.', 'Tryck på knappen.', 'Titta på fotot. Blev det bra?', 'Spara fotot i klassens mapp.', 'Skriv ut fotot eller visa det på tavlan.'],
  fel: [['Fotot är suddigt.', 'Håll kameran stilla och ta om fotot.'], ['Myran syns knappt.', 'Gå närmare.'], ['Halva huset saknas.', 'Backa några steg.'], ['Ansiktet är nästan svart, för solen är bakom personen.', 'Ställ dig så att solen lyser på ansiktet.'], ['Ett finger täcker hörnet.', 'Flytta handen från linsen.']],
  fraga: [
    { q: 'Du vill visa hela skolgården på ett foto. Hur fotar du?', a: 'från långt håll', w: ['riktigt nära', 'rakt ner i marken'] },
    { q: 'Du vill visa de små håren på ett blad. Hur fotar du?', a: 'på nära håll', w: ['på långt håll', 'i mörker'] },
    { q: 'Du vill visa mönstret på ett runt bord. Hur fotar du?', a: 'uppifrån', w: ['underifrån', 'på långt håll'] },
    { q: 'En elev i en annan klass råkar synas på ditt foto. Vad gör du?', a: 'frågar eleven och säger till läraren', w: ['lägger ut fotot på nätet direkt', 'sparar fotot utan att säga något'] },
    { q: 'Du har tagit tolv foton. Vad gör du sedan?', a: 'väljer det bästa', w: ['skriver ut alla', 'tar bort alla'] },
  ],
  serie: ['ett äpple som äts upp', 'från tomt papper till färdig teckning', 'en leksak som har rymt', 'ett torn av klossar som rasar', 'en liten pinne på äventyr'],
};

/* ================================================================ åk 3: bilder då och nu */
const DANU = { par: [
  { id: 'fam', a: ['l-famda', 'Familjefoto från omkring år 1900'], b: ['l-famnu', 'Familjefoto från vår tid'],
    gammal: ['Fotot är brunt, inte i färg.', 'Alla står stilla framför ett hus.', 'Kvinnan har en lång kjol.'], ny: ['Solen skiner över havet.', 'Flera av dem håller upp en arm.', 'Mannen har skägg.'], bada: ['Både vuxna och barn är med.', 'Alla tittar mot kameran.'],
    ser: ['Det är tre barn på det gamla fotot.', 'Det ligger en boll på stranden.', 'De står framför ett hus på det gamla fotot.', 'Det finns fyra personer på det nya fotot.'], tror: ['Familjen bor i huset.', 'De har åkt bil till stranden.', 'Barnen tycker att det är tråkigt att stå stilla.', 'Bollen är barnens.'] },
  { id: 'klass', a: ['l-klassda', 'Klassfoto från omkring år 1900'], b: ['l-klassnu', 'Klassfoto från vår tid'],
    gammal: ['En vuxen står bredvid barnen.', 'Barnen är inomhus.', 'En stor tavla hänger på väggen.'], ny: ['Barnen hoppar.', 'Barnen är utomhus.', 'Barnens kläder har olika färger.'], bada: ['Flera barn är med på fotot.', 'Barnen tittar mot kameran.'],
    ser: ['Det är nio barn på det gamla fotot.', 'Det är fem barn på det nya fotot.', 'Det finns granar på det nya fotot.', 'Kvinnan på det gamla fotot har glasögon.'], tror: ['Kvinnan är barnens lärare.', 'Barnen på det nya fotot har rast.', 'Fotografen har sagt: Stå stilla!', 'Det är sommar på det nya fotot.'] },
  { id: 'rist', a: ['l-ristning', 'Hällristning från bronsåldern, avtecknad'], b: ['l-farja', 'En färja i vår tid'],
    gammal: ['Bilden är inhuggen i sten.', 'Människor sträcker upp armarna.', 'Skeppen är gjorda av bara streck.'], ny: ['Man ser fönster på båten.', 'Man ser vågor och moln.', 'Båten har en gul skorsten.'], bada: ['Man ser något som man kan åka med på vatten.'],
    ser: ['Det finns två skepp på stenen.', 'Ristningen är röd.', 'Färjan har många fönster.', 'Två människor på stenen sträcker upp armarna.'], tror: ['Skeppen var viktiga för dem som levde då.', 'Människorna på stenen dansar.', 'Färjan är på väg till en ö.', 'Strecken är människor som ror.'] },
  { id: 'sten', a: ['l-bildsten', 'Bildsten från Gotland, avtecknad'], b: ['l-segelbat', 'En segelbåt i vår tid'],
    gammal: ['Bilden finns på en stor sten.', 'Fyra personer sitter i båten.', 'Seglet har ett rutigt mönster.'], ny: ['Båten har två segel.', 'Bara en person är ombord.', 'Det finns moln på himlen.'], bada: ['Båten har mast och segel.', 'Man ser vågor.'],
    ser: ['Seglet på stenen är rutigt.', 'Det är fyra personer i båten på stenen.', 'Den nya båten är röd.', 'Den nya båten har två segel.'], tror: ['Den som gjorde stenen kunde segla.', 'Stenen restes för att minnas någon.', 'Barnet i båten tycker om att segla.', 'Resan på stenen är lång.'] },
],
  om: { fam: 'De första kamerorna behövde lång tid. Man måste stå alldeles stilla, annars blev fotot suddigt. Också senare såg många allvarliga ut, för så tyckte man att en bild skulle se ut.', klass: 'På många gamla foton ser alla allvarliga ut. De första kamerorna behövde lång tid, och länge tyckte man att det hörde till att se allvarlig ut på ett foto.', rist: 'Hällristningarna i Tanum i Bohuslän är från bronsåldern. Där finns många skepp. I dag är många ristningar målade röda för att synas bättre.', sten: 'På Gotland finns omkring 700 kända bildstenar. Några visar skepp med segel. De är mer än tusen år gamla.' },
  skillnad: 'En dokumentär bild visar något som har funnits eller hänt. En konstbild får visa en känsla, en dröm eller något påhittat.',
  dok: ['ett foto i en nyhet om en översvämning', 'ett klassfoto', 'ett foto av gatan år 1910', 'en tv-bild från en fotbollsmatch i går', 'ett foto av hur ett hus byggs'],
  /** one of each stands on every page: a photograph can be a work of art, a drawing can be documentary */
  dok2: ['en teckning av gatan, ritad på plats år 1850', 'en teckning från en rättegång, ritad i salen'],
  konst2: ['ett foto av en flygande ko, gjort i datorn', 'ett foto av en skog med rosa träd, gjort i datorn'],
  konst: ['en målning av en flygande häst', 'en teckning av en dröm', 'en målning där himlen är grön', 'ett kollage av ett sjöodjur', 'en målning av ett troll'],
};

/* ================================================================ åk 3: bilder och normer */
const NORM = {
  /** cls 0 only girls, 1 only boys, 2 both */
  annons: [['l-ad-docka', 'l-ad-nalle', 'l-ad-klossar'], ['l-ad-bil', 'l-ad-robot', 'l-ad-dino'], ['l-ad-lego', 'l-ad-drake', 'l-ad-tag']],
  text: 'En norm är en oskriven regel om hur man ska vara eller vad man ska göra. Om alla bilder visar samma sak kan vi tro att det måste vara så.',
  fraga: [
    { q: 'En reklam för bilar visar bara pojkar. Vad kan den som tittar tro?', a: 'att bilar är för pojkar', w: ['att bilen är gammal', 'att bilen är dyr'] },
    { q: 'I ett spel är alla hjältar män. Vad kan den som spelar tro?', a: 'att bara män kan vara hjältar', w: ['att spelet är svårt', 'att spelet är långt'] },
    { q: 'I en film är alla gamla människor elaka. Vad kan den som tittar tro?', a: 'att gamla människor är elaka', w: ['att filmen är gammal', 'att filmen är kort'] },
    { q: 'Hur kan en reklam visa att leksaken är för alla?', a: 'med många olika barn på bilden', w: ['med större bokstäver', 'med ett lägre pris'] },
    { q: 'I en katalog städar bara flickorna. Vad kan den som tittar tro?', a: 'att bara flickor ska städa', w: ['att städning är roligt', 'att katalogen är ny'] },
  ],
  katalog: ['År 2008 tittade en klass i årskurs 6 i Växjö i en leksakskatalog. Pojkarna på bilderna lekte och rörde sig. Flickorna satt eller stod stilla.', 'Klassen tyckte att det var orättvist. De skrev till Reklamombudsmannen, som granskar reklam. Året efter fick klassen rätt: bilderna var orättvisa.'],
  kfraga: [
    { q: 'Vad gjorde pojkarna på bilderna?', a: 'De rörde sig.', w: ['De satt stilla.', 'De syntes inte.'] },
    { q: 'Vad gjorde klassen?', a: 'klagade på reklamen', w: ['slängde katalogen', 'köpte leksaker'] },
    { q: 'Vad gör Reklamombudsmannen?', a: 'granskar reklam', w: ['säljer leksaker', 'trycker kataloger'] },
    { q: 'Hur gick det?', a: 'Klassen fick rätt.', w: ['Klassen fick inte rätt.', 'Ingen svarade.'] },
  ],
  /** counted in a made-up catalogue: [girls active, girls still, boys active, boys still] */
  rakna: [[3, 9, 11, 2], [2, 8, 9, 1], [4, 10, 12, 3], [3, 7, 10, 2], [2, 9, 8, 2]],
  bilder: ['l-ad-bil', 'l-ad-docka', 'l-ad-robot', 'l-ad-nalle', 'l-ad-dino'],
};

/* ================================================================ åk 3: får jag använda bilden? */
const LOV = {
  fraga: ['Du vill lägga ut ett foto av din kompis.', 'Du vill ha med Elsas teckning i skoltidningen.', 'Du vill skicka vidare en bild av din lillebror.', 'Du vill klippa i en kompis teckning.', 'Du vill använda en fotografs bild på klassens webbplats.', 'Du vill visa ett foto av klassen för andra på nätet.'],
  okej: ['Du vill sätta upp din egen teckning på väggen.', 'Du vill rita av ett träd i parken.', 'Du vill fota din egen sko.', 'Du vill titta på bilderna i en biblioteksbok.', 'Du vill måla en drake som du har hittat på.', 'Du vill ge bort en teckning som du har ritat.'],
  ja: ['Den som har ritat en bild bestämmer över den.', 'Alla som är med på ett foto har rätt att säga nej.', 'Man får ångra sig och be någon ta bort en bild.', 'Också barn har rätt till sina teckningar.', 'En bild på nätet kan vara svår att få bort.'],
  nej: ['Alla bilder på nätet är gratis att använda.', 'Man kan ta en kompis teckning utan att fråga.', 'Bara vuxna äger sina bilder.', 'Om bilden är fin får man ta den.', 'Den som har sagt ja en gång kan inte ångra sig.'],
  text: ['Den som ritar, målar eller fotar en bild har upphovsrätt till den. Det gäller också barn. Den som vill använda någon annans bild måste fråga om lov.', 'När bilden används ska man skriva vem som har gjort den. Det kallas att ange källan. Den som syns på en bild ska också få frågan först.'],
  ord: [['Den som har gjort en bild har ___ till den.', 'upphovsrätt'], ['Man måste fråga om ___ innan man använder bilden.', 'lov'], ['Man skriver vem som har gjort bilden. Man anger ___.', 'källan'], ['Den som har till yrke att ta foton är ___.', 'fotograf'], ['Den som inte vill vara med på ett foto säger ___.', 'nej']],
  vem: [['Elsa har ritat en katt.', 'Elsa'], ['Fotografen Kim Lund har tagit ett foto av en svan.', 'Kim Lund'], ['Noa syns på ditt foto.', 'Noa, och säg till läraren'], ['Du har själv målat en båt.', 'ingen, bilden är din'], ['Klass 3B har gjort ett kollage tillsammans.', 'hela klass 3B']],
  /** pictures with what is known about them */
  kalla: [[P('animals/swan'), 'Foto av en svan. Kim Lund har tagit det. Det finns i boken Fåglar vid havet.', 'Foto: Kim Lund, ur boken Fåglar vid havet'], [P('pets/cat'), 'Teckning av en katt. Elsa Ek i klass 3A har ritat den.', 'Teckning: Elsa Ek, klass 3A'], [P('vehicles/boat'), 'Foto av en båt. Ali Berg har tagit det. Det finns i Hamnbladet.', 'Foto: Ali Berg, ur Hamnbladet'], [P('flowers/tulip'), 'Målning av en tulpan. Maja Sten i klass 3B har målat den.', 'Målning: Maja Sten, klass 3B'], [P('animals/giraffe'), 'Foto av en giraff. Leo Dahl har tagit det. Det finns i boken Djur på savannen.', 'Foto: Leo Dahl, ur boken Djur på savannen']],
  dog: [1950, 1960, 1940, 1965, 1955],
  brev: ['Elsas teckning av en katt', 'Kim Lunds foto av en svan', 'Majas målning av en tulpan', 'klass 3B:s kollage av ett sjöodjur', 'Ali Bergs foto av en båt'],
};
module.exports = { SAGA, MATERIAL, KOLLAGE, FOTO, DANU, NORM, LOV };

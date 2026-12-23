/**
 * Batch DE-SU-A (German Vorschule Sachthemen, G5c, 2026-12-16): the German texts of the English (and Swedish) types made
 * German for the Vorschule Sachthemen year, and of their German-only twins (types/_shared/su-de-k-german.js germanK /
 * germanTwin). Each text a page can print (collected over 300 seeds a level: lcs-stage-d/stage-f/vorschule-de/su/work/
 * collect.js) -> the German a Kita team writes (du-form, short; the adult reads every word aloud, the child works with
 * pictures, lines, ticks and colours). A page text missing here makes the German page refuse, never print English.
 * Titles and instructions live in i18n/strings.de.json and level-instructions.json.
 *
 * Part 1: the dk families (dk-kinder, dk-k2, dk-social-k, dk-g1-health): fixed words on picture pages.
 */
'use strict';
const path = require('path');
const WG = path.join(__dirname, '..', '..');
const platform = require('../../lib/platform/index.js');   // a data module is asked for through the platform: the makers bundle this file

const OR = { or: 'oder' };
const WL = { 'writing lines': 'Schreiblinien' };
const TRY = { 'Try 1': 'Versuch 1', 'Try 2': 'Versuch 2', 'Try 3': 'Versuch 3' };

/** a swap of a bank field for ONE build (restored in a finally by su-de-k-german.js) */
function swapField(file, field, value) {
  return () => {
    const B = platform.requireData(path.join(WG, file));
    const save = B[field];
    B[field] = typeof value === 'function' ? value(save) : value;
    return () => { B[field] = save; };
  };
}

/** two swaps for one build, undone in reverse order */
const swapBoth = (x, y) => () => { const ux = x(), uy = y(); return () => { uy(); ux(); }; };

const GERMAN = {
  /* ---------------------------------------------------------------- dk-k2 */
  'K-708': { labels: {
    'When I feel upset, I can:': 'Wenn ich wütend oder traurig bin, kann ich:',
    'smell the flower': 'an der Blume riechen', 'smell the flower,': 'an der Blume riechen,', 'blow out the candle': 'die Kerze auspusten',
    'count slowly': 'langsam', 'to 5': 'bis 5 zählen',
    'squeeze your hands,': 'die Hände fest drücken,', 'then let go': 'dann loslassen',
    'I can say:': 'Ich kann sagen:', 'I need a break, please.': 'Ich brauche bitte eine Pause.', 'Can you help me?': 'Kannst du mir helfen?',
    'Color a star each time you use this tool.': 'Male jedes Mal einen Stern an, wenn du das ausprobierst.',
    'Color a star each time you use a tool.': 'Male jedes Mal einen Stern an, wenn du einen Ruhe-Trick ausprobierst.',
    'me showing a friend a calm-down tool': 'Ich zeige einem anderen Kind einen Ruhe-Trick',
  } },
  'K-709': { labels: {
    'Kind words': 'Freundliche Worte', please: 'bitte', 'thank you': 'danke', 'Are you OK?': 'Geht es dir gut?', 'Do you want to play?': 'Willst du mit mir spielen?',
    'Color a heart each time you use a kind word.': 'Male jedes Mal ein Herz an, wenn du ein freundliches Wort sagst.',
    'trace word please': 'Nachspurwort bitte', 'trace word thank you': 'Nachspurwort danke', 'trace word Are you OK?': 'Nachspurwort Geht es dir gut?',
  } },
  'K-711': { labels: {
    'When do I wash my hands?': 'Wann wasche ich meine Hände?', 'before I eat': 'vor dem Essen', 'after I use the bathroom': 'nach der Toilette',
    'after recess': 'nach dem Spielen', 'after I blow my nose': 'nach dem Naseputzen',
    'Scrub for 20 seconds: sing “Happy Birthday” two times.': '20 Sekunden einseifen: zweimal „Zum Geburtstag viel Glück“ singen.',
    'My germ busters (with my teacher)': 'So stoppe ich Keime (mit einem Erwachsenen)', 'My germ busters': 'So stoppe ich Keime',
    'wash with soap': 'mit Seife waschen', 'cough in my elbow': 'in die Armbeuge husten', 'tissue in the trash': 'Taschentuch in den Müll',
    'after I see a rainbow': 'beim Regenbogen', 'after a story': 'nach einer Geschichte',
    'me teaching a friend to wash': 'Ich zeige einem Kind das Händewaschen',
  } },
  /* ---------------------------------------------------------------- dk-kinder */
  'K-705': { labels: {
    'I am good at': 'Das kann ich gut', 'I am learning': 'Das lerne ich gerade', 'Who helps me?': 'Wer hilft mir?', 'my family': 'meine Familie',
    'trace word I can': 'Nachspurwort Das kann ich gut', 'I can': 'Das kann ich gut',
  } },
  'K-689': { labels: { 'Day 1': 'Tag 1', 'Day 2': 'Tag 2', 'Day 3': 'Tag 3', marks: 'Striche' } },
  'K-690': { labels: {
    hot: 'heiß', rain: 'Regen', 'thermometer at 40': 'Thermometer, ganz voll', snowstorm: 'Schnee', thunderstorm: 'Gewitter',
    'Tomorrow I will bring': 'Das nehme ich morgen mit',
  } },
  'K-687': { labels: {
    ball: 'Ball', air: 'Luft', bread: 'Brot', doll: 'Puppe', water: 'Wasser', TV: 'Fernseher', 'teddy bear': 'Teddy', blocks: 'Bauklötze',
    bike: 'Fahrrad', apple: 'Apfel', carrot: 'Möhre', banana: 'Banane', 'one more food or drink': 'noch etwas zum Essen oder Trinken',
  } },
  'K-691': { labels: { 'what our class animal (or the feeder birds) ate': 'was die Vögel am Futterhaus (oder unser Gruppentier) gefressen haben' } },
  'K-692': { labels: {
    frog: 'Frosch', 'the frog’s home': 'das Zuhause vom Frosch', '✂ cut out': '✂ ausschneiden', 'a home for a frog': 'ein Zuhause für einen Frosch',
    food: 'Futter', water: 'Wasser', 'hiding place': 'Versteck',
  } },
  'K-693': { labels: { 'the change': 'die Veränderung', 'the animal': 'das Tier' } },
  'K-694': { labels: { push: 'schieben', pull: 'ziehen', 'a push I did': 'Das habe ich geschoben', 'a pull I did': 'Das habe ich gezogen' } },
  'K-695': { labels: { gentle: 'sanft', hard: 'fest', medium: 'mittel', tiles: 'Fliesen' } },
  'K-696': { labels: { ...OR, 'my ball game': 'mein Ballspiel' } },
  'K-697': { labels: {
    'My ramp': 'Meine Rampe', '✓ it worked': '✓ hat geklappt', '↻ try again': '↻ noch mal', 'My change': 'Das ändere ich',
    higher: 'höher', turned: 'gedreht', walls: 'Wände', another: 'etwas anderes', ...TRY,
  } },
  'K-698': { labels: { 'blocks that fell': 'umgefallene Klötze', ...TRY, total: 'zusammen', 'a way to make a ramp better': 'So wird die Rampe besser' } },
  'K-699': { labels: { 'our bear': 'unser Teddy', 'our boat': 'unser Boot', 'my boat': 'mein Boot', sides: 'Rand', flat: 'flach', tall: 'hoch', ...WL } },
  'K-700': { labels: {
    'After the test': 'Nach dem Test', dry: 'trocken', wet: 'nass', 'If our bear got wet: one change': 'Wenn unser Teddy nass wurde: das ändern wir',
    'a flatter bottom': 'ein flacherer Boden', 'taller sides': 'ein höherer Rand', 'my boat': 'mein Boot', 'my new boat': 'mein neues Boot',
  } },
  'K-703': { labels: { sun: 'Sonne', shade: 'Schatten', water: 'Wasser', 'thermometer at 0': 'Thermometer, leer' } },
  'K-704': { labels: {
    'I will use': 'Das nehme ich', 'my shade': 'mein Schatten', 'How much ice was left?': 'Wie viel Eis ist noch da?', all: 'alles', half: 'die Hälfte',
    none: 'nichts', 'shade 1': 'Schatten 1', 'shade 2': 'Schatten 2', 'a better shade next time': 'nächstes Mal ein besserer Schatten',
  } },
  /* ---------------------------------------------------------------- dk-social-k */
  'K-717': { labels: { ...OR, 'me with the thing I picked': 'ich mit dem, was ich ausgesucht habe' } },
  'K-721': { labels: { ...OR, 'make it fair': 'So wird es gerecht' } },
  'K-723': { labels: { N: 'N', key: 'Legende', house: 'Haus', school: 'Schule', park: 'Park', 'fire station': 'Feuerwache', store: 'Laden' } },
  'K-724': { labels: { 'what I wear outside today': 'Das ziehe ich heute draußen an' } },
  /* the German-only twins on dk-social-k */
  // K-978 (twin of K-715): the Thanksgiving dinner (a US holiday) is left out; the birthday, Diwali and the New Year with
  // the red envelope stay (three pairs at levels 2 and 3)
  'K-978': { labels: { 'a tradition my family keeps': 'Das machen wir in meiner Familie' },
    swap: swapField('data/social/dk-social-k.js', 'TRADITIONS', (all) => all.filter((t) => t.id !== 'thanksgiving')) },
  // K-979 (twin of K-718): the letter carrier's work is shown by the letter alone (library post office/letter); the US
  // roadside mailbox is left out
  'K-979': { labels: { 'a job I want to learn': 'ein Beruf, den ich lernen möchte', 'what it makes or does': 'was man in diesem Beruf macht' },
    swap: swapField('data/social/dk-social-k.js', 'WORKERS', (all) => all.map((w) => (w.id === 'mail-carrier' ? { id: 'mail-carrier', result: 'brief', resultPic: { theme: 'post office', noun: 'letter' }, makes: 'service' } : w))) },
  // K-980 (twin of K-722): the globe faces the Atlantic, Europe and Africa (data/sach/globe-europa.js); the star is Germany
  'K-980': { labels: { 'water: blue': 'Wasser: blau', 'land: green': 'Land: grün', ...OR, 'the United States': 'Deutschland' },
    // level 1's green dots for THIS globe (lcs-stage-d/stage-f/vorschule-de/su/work/land-dots-europa.js, the K-722 method):
    // North and South America, Europe and Africa, Greenland
    swap: swapBoth(swapField('data/social/dk-social-k.js', 'GLOBE_DATA', () => () => require('./globe-europa.js')),
      swapField('data/social/dk-social-k.js', 'LAND_DOTS', [
        { ring: 'americas', x: 184, y: 172, r: 22 }, { ring: 'americas', x: 236, y: 690, r: 22 },
        { ring: 'africa-eurasia', x: 744, y: 128, r: 22 }, { ring: 'africa-eurasia', x: 672, y: 406, r: 22 },
        { ring: 'greenland', x: 448, y: 52, r: 20 },
      ])) },
  /* ---------------------------------------------------------------- dk-g1-health */
  'G1-647': { labels: {
    'I washed my hands.': 'Ich habe meine Hände gewaschen.', yesterday: 'gestern', 'I drank water.': 'Ich habe Wasser getrunken.',
    'I brushed my teeth two times.': 'Ich habe zweimal Zähne geputzt.', child: 'Kind', 'I went to bed on time.': 'Ich bin rechtzeitig ins Bett gegangen.',
    'I moved my body.': 'Ich habe mich viel bewegt.', 'Every day I will': 'Jeden Tag will ich', ...WL,
  } },
};

/* ================================================================ Part 2: the Swedish-only NOSO-1 types (source: the
 * Swedish page). The teacher's page heading follows the German Vorschule pages: «Für die Erwachsenen: …». */
const SVKEY = /( · |: )/;
Object.assign(GERMAN, {
  'K-750': { labels: {
    'Rita dig själv.': 'Male dich selbst.', 'Det här är jag': 'Das bin ich', 'Rita din favoritsak och något du kan.': 'Male deine Lieblingssache und etwas, das du kannst.',
    'Min favoritsak': 'Meine Lieblingssache', 'Något jag kan': 'Das kann ich', 'Rita något du och en kompis har gemensamt.': 'Male etwas, das du und ein anderes Kind gemeinsam habt.',
    'Jag och en kompis': 'Ich und ein anderes Kind',
    'Läs uppgifterna högt. Låt barnen berätta om sina bilder för en kompis: vad är likt, vad är olikt?': 'Die Aufgaben vorlesen. Die Kinder erzählen einem anderen Kind von ihren Bildern: Was ist gleich, was ist anders?',
    'Till läraren: Jag och min kompis: lika och olika': 'Für die Erwachsenen: Ich und mein Freund: gleich und anders',
    'Ringa in färgen på ditt hår och dina ögon.': 'Kreise die Farbe deiner Haare und deiner Augen ein.', 'Mitt hår är': 'Meine Haare sind',
    ljust: 'blond', brunt: 'braun', svart: 'schwarz', rött: 'rot', 'annan färg:': 'andere:', 'Mina ögon är': 'Meine Augen sind',
    blå: 'blau', bruna: 'braun', gröna: 'grün', grå: 'grau',
    'Barnen ringar in den färg som passar bäst. Finns inte färgen, ringar barnet in «annan färg» och målar eller skriver sin egen färg där.': 'Die Kinder kreisen die Farbe ein, die am besten passt. Fehlt die Farbe, kreist das Kind „andere“ ein und malt seine eigene Farbe dazu.',
    'Rita dig själv och skriv ditt namn.': 'Male dich selbst und schreibe deinen Namen.', 'Jag heter': 'Ich heiße',
    'Skriv klart meningarna.': 'Erzähle die Sätze zu Ende.', 'En bra kompis är en som': 'Ein guter Freund ist',
    'Jag blir glad när': 'Ich freue mich, wenn', 'Jag blir ledsen när': 'Ich bin traurig, wenn', 'writing lines': 'Schreiblinien',
    'Barnen skriver klart meningarna. Den som inte kan skriva alla ord än får säga meningen och skriva det första ordet.': 'Die Kinder sagen, wie die Sätze weitergehen; ein Erwachsener schreibt mit. Wer schon möchte, schreibt ein Wort selbst.',
  } },
  // the two long German words (Kiefernzapfen, Ahornsamen) may break at their soft hyphen in level 2's three-column cards
  'K-745': { split: SVKEY, swap: swapField('data/noso/noso-sv-1.js', 'FYND', (all) => all.map((x) => (x.id === 'kotte' || x.id === 'lonnfro' ? Object.assign({}, x, { long: true }) : x))), labels: {
    'Pricka av det du hittar.': 'Kreuze an, was du findest.', kastanj: 'Kastanie', tallkotte: 'Kiefern\u00adzapfen', lönnfrö: 'Ahorn\u00adsamen', ekollon: 'Eichel',
    eklöv: 'Eichenblatt', lönnlöv: 'Ahornblatt', 'Rita det finaste du hittade.': 'Male das Schönste, was du gefunden hast.',
    'Plocka inga svampar. Smaka inte på bär.': 'Pflücke keine Pilze. Iss keine Beeren.',
    'Gå en höstpromenad. Läs varje ord högt. Barnen prickar av det de hittar och ritar det finaste fyndet.': 'Einen Herbstspaziergang machen. Jedes Wort vorlesen. Die Kinder kreuzen an, was sie finden, und malen ihren schönsten Fund.',
    Säkerhet: 'Sicherheit', 'Barnen plockar inga svampar och smakar inte på bär.': 'Die Kinder pflücken keine Pilze und essen keine Beeren.',
    'Till läraren: Samlarblad': 'Für die Erwachsenen: Sammelblatt', 'Vad är det? Kryssa vid löv eller vid frön och kottar.': 'Blatt oder Samen und Zapfen? Kreuze an.',
    löv: 'Blätter', 'frön och kottar': 'Samen und Zapfen',
    'Efter promenaden sorterar barnen fynden i två grupper: löv och sådant som har frön i sig (frön, nötter och kottar).': 'Nach dem Spaziergang sortieren die Kinder ihre Funde in zwei Gruppen: Blätter und alles, was Samen in sich hat (Samen, Nüsse und Zapfen).',
    Facit: 'Lösung', 'Vilket träd kommer det från? Dra streck.': 'Von welchem Baum kommt es? Verbinde.',
    tall: 'Kiefer', lönn: 'Ahorn', kastanjeträd: 'Kastanienbaum', ek: 'Eiche',
    'Barnen sorterar fynden och drar streck från varje fynd till trädet det kommer från. Prata om hur barnen vet det.': 'Die Kinder sortieren die Funde und verbinden jeden Fund mit dem Baum, von dem er kommt. Darüber sprechen, woran die Kinder das erkennen.',
  } },
  'K-747': { labels: {
    'Vi ställer burkar med snö inne, ute och vid fönstret.': 'Wir stellen Becher mit Schnee drinnen, draußen und ans Fenster.',
    'Var smälter snön fortast? Ringa in det du gissar.': 'Wo schmilzt der Schnee am schnellsten? Kreise ein, was du vermutest.',
    'Jag gissar:': 'Ich vermute:', inne: 'drinnen', ute: 'draußen', 'vid fönstret': 'am Fenster', 'Rita burken före och efter.': 'Male den Becher vorher und nachher.',
    före: 'vorher', efter: 'nachher', 'Bara vanlig snö och is. Ingen värme som kan bränna.': 'Nur Schnee und Eis. Nichts Heißes anfassen.',
    'Fyll tre burkar med lika mycket snö. Ställ en inne, en ute och en vid fönstret. Barnen gissar först och tittar efter en stund.': 'Drei Becher mit gleich viel Schnee füllen. Einen drinnen, einen draußen und einen ans Fenster stellen. Die Kinder vermuten zuerst und schauen nach einer Weile nach.',
    'Det finns inget rätt svar att gissa. Svaret får barnen när de tittar: oftast smälter snön fortast där det är varmast.': 'Beim Vermuten gibt es kein Richtig oder Falsch. Die Antwort finden die Kinder beim Nachschauen: Meist schmilzt der Schnee dort am schnellsten, wo es am wärmsten ist.',
    Säkerhet: 'Sicherheit', 'Bara vanlig snö och is. Ingen värmekälla som kan bränna.': 'Nur Schnee und Eis. Keine Herdplatte, keine Kerze, nichts, an dem man sich verbrennen kann.',
    'Till läraren: Undersökning: snö och is smälter': 'Für die Erwachsenen: Versuch: Schnee und Eis schmelzen',
    'Ringa in var snön smälte fortast.': 'Kreise ein, wo der Schnee am schnellsten geschmolzen ist.', 'Det blev:': 'So war es:',
    'Varför blev det så? Rita eller berätta.': 'Warum war es so? Male oder erzähle.',
  } },
  'K-749': { labels: {
    'Rita tornet du byggde.': 'Male den Turm, den du gebaut hast.', 'Rita bron mellan två torn.': 'Male die Brücke zwischen zwei Türmen.',
    'Saxar används vid bordet tillsammans med en vuxen.': 'Scheren nur am Tisch und mit einem Erwachsenen benutzen.',
    'Barnen bygger av klossar, mjölkpaket eller papper och tejp. Prata om vad som gör ett bygge stadigt: en bred botten, att det tunga ligger längst ner.': 'Die Kinder bauen mit Bauklötzen, Milchtüten oder Papier und Klebeband. Darüber sprechen, was einen Bau stabil macht: eine breite Grundfläche, das Schwere ganz unten.',
    Säkerhet: 'Sicherheit', 'Till läraren: Vi bygger torn och broar': 'Für die Erwachsenen: Wir bauen Türme und Brücken',
    'Hur högt blev tornet? Kryssa en ruta för varje våning.': 'Wie hoch ist der Turm geworden? Kreuze für jedes Stockwerk ein Kästchen an.',
    'Vad gjorde bygget stadigt? Rita.': 'Was hat den Bau stabil gemacht? Male es.',
  } },
  'K-751': { split: SVKEY, labels: {
    'Är det en rättighet som alla barn har, eller något du vill ha? Kryssa.': 'Ist es ein Recht, das alle Kinder haben, oder etwas, das du dir wünschst? Kreuze an.',
    'en rättighet': 'ein Recht', 'något du vill ha': 'ein Wunsch', 'att bli lyssnad på': 'gehört werden', 'att få en leksaksbil': 'ein Spielzeugauto bekommen',
    'att ha ett hem': 'ein Zuhause haben', 'att ha en surfplatta': 'ein Tablet haben', 'att få vila': 'sich ausruhen dürfen', 'att gå i skolan': 'in die Schule gehen',
    'Barnkonventionen är FN:s konvention om barnets rättigheter. Den är lag i Sverige sedan den 1 januari 2020. Barnkonventionens dag är den 20 november.': 'Die UN-Kinderrechtskonvention ist ein Vertrag der Vereinten Nationen über die Rechte der Kinder. In Deutschland gilt sie seit 1992. Der Tag der Kinderrechte ist der 20. November; der Weltkindertag ist in Deutschland am 20. September.',
    Facit: 'Lösung',
    'En rättighet har alla barn, var de än bor. Det man vill ha är inte en rättighet, även om det är roligt att få.': 'Ein Recht haben alle Kinder, egal wo sie wohnen. Was man sich wünscht, ist kein Recht, auch wenn man es gern bekommt.',
    'Till läraren': 'Für die Erwachsenen', Barnkonventionen: 'Kinderrechte', 'att få godis': 'Süßigkeiten bekommen', 'att leka': 'spielen dürfen',
    'att få mat': 'genug zu essen bekommen', 'att få vård': 'Hilfe vom Arzt bekommen',
    'Vilken rättighet är viktigast för dig? Rita och skriv.': 'Welches Recht ist dir am wichtigsten? Male es und erzähle.',
    'Den är viktig för att': 'Es ist wichtig, weil', 'writing lines': 'Schreiblinien',
  } },
  'K-748': { split: SVKEY, labels: {
    'Vad är saken till för? Dra streck.': 'Wofür ist das Ding da? Verbinde.', sax: 'Schere', 'bär saker': 'trägt Sachen', spade: 'Schaufel', gräver: 'gräbt',
    lampa: 'Lampe', klipper: 'schneidet', ryggsäck: 'Rucksack', lyser: 'leuchtet', 'Rita en sak du använder varje dag.': 'Male etwas, das du jeden Tag benutzt.',
    'Läs orden högt. Låt barnen visa med händerna hur saken används och vilken del som rör sig.': 'Die Wörter vorlesen. Die Kinder zeigen mit den Händen, wie man das Ding benutzt und welcher Teil sich bewegt.',
    Facit: 'Lösung', 'Till läraren': 'Für die Erwachsenen', 'Föremål i vardagen': 'Dinge im Alltag', 'ger vatten': 'gibt Wasser', paraply: 'Regenschirm',
    kran: 'Wasserhahn', 'skyddar mot regn': 'schützt vor Regen', 'Vilken del rör sig? Ringa in.': 'Welcher Teil bewegt sich? Kreise ein.', klocka: 'Uhr',
    leksaksbil: 'Spielzeugauto', 'Delen som rör sig': 'Das bewegt sich', 'vredet (handtaget)': 'der Griff', visarna: 'die Zeiger', hjulen: 'die Räder',
    'Rita en sak du vill göra bättre. Hur blir den bättre?': 'Male etwas, das du besser machen möchtest. Wie wird es besser?', 'Min uppfinning': 'Meine Erfindung',
  } },
});

/* ================================================================ Part 3: the bank-driven curr-en types. The German entry
 * (data/sach/su-de-k-banks.js) stands in the factory's bank for one build; the labels and rules below are the FRAME the
 * factory writes around the bank texts (the teacher's page, the key lines, the part heads) and the picture names. */
const BK = require('./su-de-k-banks.js');
/** the German names of the library pictures and drawings the pages name (picture alt texts and key answers) */
const PIC = {
  mosquito: 'Mücke', butterfly: 'Schmetterling', snail: 'Schnecke', comb: 'Kamm', crayon: 'Wachsmalstift', ball: 'Ball', cap: 'Kappe', beanie: 'Mütze', book: 'Buch',
  blocks: 'Bauklötze', hat: 'Hut', 'teddy bear': 'Teddy', dog: 'Hund', bandage: 'Verband', water: 'Wasser', soda: 'Cola', milkshake: 'Milchshake',
  lemonade: 'Limonade', running: 'Rennen', reading: 'Lesen', bed: 'Bett', cookie: 'Keks', 'peanut butter': 'Erdnussbutter', egg: 'Eier', apple: 'Apfel',
  carrot: 'Möhre', banana: 'Banane', broccoli: 'Brokkoli', cheese: 'Käse', fish: 'Fisch', orange: 'Orange', potato: 'Kartoffel', bread: 'Brot', pear: 'Birne',
  teacher: 'Erzieherin', bicycle: 'Fahrrad', car: 'Auto', boat: 'Boot', scarf: 'Schal', head: 'Kopf', foot: 'Fuß', hand: 'Hand', skateboard: 'Skateboard',
  armchair: 'Sessel', swing: 'Schaukel', 'life jacket': 'Schwimmweste', scooter: 'Roller', playground: 'Spielplatz', stove: 'Herd', train: 'Zug',
  sandbox: 'Sandkasten', campfire: 'Lagerfeuer', slide: 'Rutsche', lake: 'See', medicine: 'Medizin', pool: 'Schwimmbecken', house: 'Haus',
  'police officer': 'Polizist', cashier: 'Kassiererin', firefighter: 'Feuerwehrmann', chef: 'Koch', doctor: 'Arzt', hair: 'Haare',
  happy: 'fröhlich', angry: 'wütend', sad: 'traurig', excited: 'aufgeregt',
  'one cookie on a plate': 'ein Keks auf einem Teller', 'a plate piled with cookies': 'ein Teller voller Kekse', 'one slice of cake': 'ein Stück Kuchen',
  'a whole cake': 'ein ganzer Kuchen', 'one candy in a bowl': 'ein Bonbon in einer Schale', 'a bowl heaped with candy': 'eine Schale voller Bonbons',
  'peanuts in their shells': 'Erdnüsse', 'a sticking plaster': 'ein Pflaster', 'a bike helmet': 'ein Fahrradhelm', 'a buckled seat belt': 'ein geschlossener Gurt', 'a booster seat': 'ein Kindersitz', 'the lungs': 'die Lunge',
  'a can of soda': 'eine Dose Limo', 'writing lines': 'Schreiblinien',
  'office worker': 'Büro', lunchbox: 'Brotdose', basketball: 'Ballspiel', painting: 'Malen', piano: 'Klavier', 'crossing guard': 'Schülerlotsin', baker: 'Bäcker',
  florist: 'Floristin', pilot: 'Pilot', musician: 'Musiker', librarian: 'Bibliothekarin', farmer: 'Bauer', coach: 'Trainer', artist: 'Maler',
  tomato: 'Tomate', shirt: 'Hemd', dress: 'Kleid', 'video game': 'Spielkonsole', kite: 'Drachen', faucet: 'Wasserhahn', shoe: 'Schuh', robot: 'Roboter',
  balloon: 'Luftballon', candy: 'Bonbon', doll: 'Puppe', coat: 'Jacke',
  'a hand lens': 'eine Lupe', 'a hot plate': 'eine heiße Kochplatte', 'hands washed with soap and water': 'Hände mit Wasser und Seife gewaschen', sink: 'Waschbecken',
  gloves: 'Handschuhe', goggles: 'Schutzbrille', 'party hat': 'Partyhut', mitten: 'Fäustling', watch: 'Armbanduhr', ring: 'Ring', lamp: 'Lampe', fork: 'Gabel',
  strawberry: 'Erdbeere', mushroom: 'Pilz', rock: 'Stein', airplane: 'Flugzeug',
};
/** the frame of curr-en-tx1 (and of every factory built on the T3 kit's teacher page) */
const TX1F = {
  labels: {
    // the face options' marks (the answer key of a sorting card): the face the child circles
    good: 'lachendes Gesicht', not: 'trauriges Gesicht',
    'How to use the page': 'So wird das Blatt genutzt', 'Texas TEKS': 'Bildungspläne', Key: 'Lösung', 'The child’s own part': 'Der eigene Teil des Kindes',
    'A note for the teacher': 'Hinweis für die Erwachsenen', 'Listen to each question. Circle the right picture.': 'Hör dir jede Frage an. Kreise das richtige Bild ein.',
  },
  rules: [
    [/^Read the box, every card and every question aloud; the child circles a face or a picture, or writes the numbers\. /, 'Den Kasten, jede Karte und jede Frage vorlesen; das Kind kreist ein Gesicht oder ein Bild ein oder schreibt die Zahlen. '],
    [/^Read every card and every question aloud; the child circles a face or a picture, or writes the numbers\. /, 'Jede Karte und jede Frage vorlesen; das Kind kreist ein Gesicht oder ein Bild ein oder schreibt die Zahlen. '],
    [/^Circle the happy face for (.+)\. Circle the sad face for (.+)\.$/, 'Lachendes Gesicht: $1. Trauriges Gesicht: $2.'],
    [/happy face \(/g, 'lachendes Gesicht ('], [/sad face \(/g, 'trauriges Gesicht ('],
    [/ Write ([\d, ]+?),? (?:and )?(\d) in the boxes to put the \S+ in order\./g, ' Schreibe $1 und $2 in die Kästchen.'],
    [/ \(top to bottom\)/g, ' (von oben nach unten)'],
    [/^There is no wrong answer here: accept (.+)\.$/, 'Hier gibt es keine falsche Antwort. Es zählt: $1.'],
  ],
  split: /(\s*\b\d+\.\s+|\s*→\s*)/,
};
const forTitle = (en, de) => ({ ['For the teacher: ' + en]: 'Für die Erwachsenen: ' + de });
/** a bank-driven type: its German entry, the factory frame, the picture names and the teacher's-page title */
const banked = (file, entry, frame, enTitle, deTitle, extra = {}) => ({
  bank: { file, entry },
  labels: { ...PIC, ...frame.labels, ...forTitle(enTitle, deTitle), ...(extra.labels || {}) },
  rules: [...(extra.rules || []), ...frame.rules], split: frame.split, allow: [...(frame.allow || []), ...(extra.allow || [])],
});
/** curr-en-tx2: the frame of tx1, its own reading line, and the questions of the Kita plan (the room in the dative) */
const DAT = { 'Büro': 'dem Büro', 'Bücherei': 'der Bücherei', 'Essraum': 'dem Essraum', 'Turnraum': 'dem Turnraum', 'Schlafraum': 'dem Schlafraum', 'Malraum': 'dem Malraum', 'Musikraum': 'dem Musikraum', 'Garten': 'dem Garten' };
const dat = (x) => { if (!DAT[x]) throw new Error('su-de-k-german: no dative for ' + x); return DAT[x]; };
const TX2F = {
  labels: { ...TX1F.labels, 'Names to look up': 'Namen zum Nachschlagen', hallway: 'Flur' },
  allow: ['Was ist neben gegenüber vom von der auf anderen Seite Flur zwischen dem und Plan direkt links rechts'],
  rules: [
    [/^Read the box, every card and every question aloud; the child circles a face, a word you name or a picture, or writes the numbers\. /, 'Den Kasten, jede Karte und jede Frage vorlesen; das Kind kreist ein Gesicht, ein vorgelesenes Wort oder ein Bild ein oder schreibt die Zahlen. '],
    [/^What is next to the (.+)\?$/, (m, a) => 'Was ist neben ' + dat(a) + '?'],
    [/^What is just (left|right) of the (.+)\?$/, (m, w, a) => 'Was ist auf dem Plan direkt ' + (w === 'left' ? 'links' : 'rechts') + ' neben ' + dat(a) + '?'],
    [/^What is across the hall from the (.+)\?$/, (m, a) => 'Was ist gegenüber ' + dat(a).replace(/^dem /, 'vom ').replace(/^der /, 'von der ') + ', auf der anderen Seite vom Flur?'],
    [/^What is between the (.+) and the (.+)\?$/, (m, a, b) => 'Was ist zwischen ' + dat(a) + ' und ' + dat(b) + '?'],
    ...TX1F.rules,
  ],
  split: TX1F.split,
};
const TX2 = 'data/curr-en/tx2.js';
/** curr-en-tx3: its reading line, its open part, and the rock questions (the property words in German) */
const ROCKW = { big: 'groß', small: 'klein', round: 'rund', flat: 'flach', pointy: 'spitz', gray: 'grau', brown: 'braun', pink: 'rosa', black: 'schwarz', white: 'weiß', smooth: 'glatt', rough: 'rau' };
const rockw = (s) => s.split(/( and |, )/).map((w) => (w === ' and ' ? ' und ' : w === ', ' ? ', ' : (ROCKW[w] || (() => { throw new Error('su-de-k-german: no German for the rock word ' + w); })()))).join('');
const TX3F = {
  labels: { ...TX1F.labels },
  allow: ['Welcher Stein ist und Es zählt A B C', ...Object.values(ROCKW)],
  rules: [
    [/^Read the box, every card and every question aloud; the child circles a face, a word you name or a picture, or writes a number\. /, 'Den Kasten, jede Karte und jede Frage vorlesen; das Kind kreist ein Gesicht, ein vorgelesenes Wort oder ein Bild ein oder schreibt eine Zahl. '],
    [/^Accept: (.+)\.$/, 'Es zählt: $1.'],
    [/Which rock is ([a-z ]+?)\?/g, (m, a) => 'Welcher Stein ist ' + rockw(a) + '?'],
    [/\brock ([A-C]) \(([a-z, ]+)\)/g, (m, l, a) => 'Stein ' + l + ' (' + rockw(a) + ')'],
    [/\brock ([A-C])\b/g, 'Stein $1'],
    ...TX1F.rules,
  ],
  split: TX1F.split,
};
const TX3 = 'data/curr-en/tx3.js';
/** curr-en-tx4 / tx5: the reading line of their teacher's page; the milk carton drawing's word */
const TX5F = {
  labels: { ...TX3F.labels, MILK: 'MILCH' },
  allow: TX3F.allow,
  rules: [[/^Read the text, every card, every question and every answer aloud; the child circles or checks the right picture, face or word, colors, draws or writes\. /, 'Den Text, jede Karte, jede Frage und jede Antwort vorlesen; das Kind kreist das richtige Bild, Gesicht oder Wort ein oder kreuzt es an, malt aus, malt oder schreibt. '], ...TX3F.rules],
  split: TX3F.split,
};
const TX5 = 'data/curr-en/tx5.js';
const TX7B = 'data/curr-en/tx7b.js';
const TX7A = 'data/curr-en/tx7a.js';
/** curr-en-tx7a / tx7b: the read-aloud box of the pre-K pages, its rows, and the tool names */
const TX7F = {
  labels: { ...TX5F.labels, 'My guess': 'Meine Vermutung', yes: 'ja', no: 'nein', 'We tested': 'Wir haben geprüft', 'push apart': 'stoßen sich ab', 'pull together': 'ziehen sich an', 'push apart (the same ends)': 'stoßen sich ab (gleiche Enden)', 'pull together (different ends)': 'ziehen sich an (verschiedene Enden)',
    'we tested: yes (the magnet pulls it)': 'geprüft: ja (der Magnet zieht es an)', 'we tested: no (the magnet does not pull it)': 'geprüft: nein (der Magnet zieht es nicht an)',
    'Your teacher reads this aloud.': 'Ein Erwachsener liest vor.', 'Listen to each question. Your teacher reads each answer. Check the right one.': 'Hör dir jede Frage an. Die Antworten werden vorgelesen. Kreuze die richtige an.', 'The ideas:': 'Die Ideen:',
    'Thing 1': 'Ding 1', 'Thing 2': 'Ding 2', 'Read aloud': 'Zum Vorlesen', 'Texas Prekindergarten Guidelines': 'Bildungspläne' },
  allow: [...TX5F.allow, 'Lupe', 'Balkenwaage', 'Lineal', 'Messbecher', 'Zeile', 'N', 'S', 'zeigt zu'],
  rules: [[/\bRow (\d+): /g, 'Zeile $1: '], [/\b(N|S) faces (N|S)\b/g, '$1 zeigt zu $2'], ...TX5F.rules],
  split: TX5F.split,
};
const TX1 = 'data/curr-en/tx1.js';
Object.assign(GERMAN, {
  'K-800': banked(TX1, BK.TX1['K-800'], TX1F, 'Bug Bites and Head Lice: Keep Them Away', 'Zecken, Mücken und Läuse'),
  'K-801': banked(TX1, BK.TX1['K-801'], TX1F, 'Water and Just-Right Portions', 'Wasser trinken und satt werden'),
  'K-802': banked(TX1, BK.TX1['K-802'], TX1F, 'Food Allergies: Keep Friends Safe', 'Allergien: Wir passen aufeinander auf'),
  'K-803': banked(TX1, BK.TX1['K-803'], TX1F, 'Safety Gear: Seat Belt, Booster Seat and Helmet', 'Gurt, Kindersitz und Helm'),
  'K-804': banked(TX1, BK.TX1['K-804'], TX1F, 'Safe Places to Play', 'Wo kann ich sicher spielen?'),
  'K-806': banked(TX1, BK.TX1['K-806'], TX1F, 'Keep Away From Things That Harm the Body', 'Finger weg: Das schadet dem Körper'),
  'K-807': banked(TX1, BK.TX1['K-807'], TX1F, 'Making a New Friend', 'Einen neuen Freund finden'),
  'K-808': banked(TX1, BK.TX1['K-808'], TX1F, 'Bullying: Say Stop, Help and Tell', 'Stopp sagen, helfen, Bescheid sagen'),
  'K-983': banked(TX1, BK.TX1['K-983'], TX1F, 'My Address (German)', 'Meine Adresse kenne ich'),
  'K-825': banked(TX3, BK.TX3['K-825'], TX3F, 'Safe Scientists', 'Forscherregeln: sicher forschen'),
  'K-826': banked(TX3, BK.TX3['K-826'], TX3F, 'What a Model Can Show', 'Was ein Modell zeigt'),
  'K-827': banked(TX3, BK.TX3['K-827'], TX3F, 'Good Science Listeners', 'Gut zuhören beim Forschen'),
  'K-829': banked(TX3, BK.TX3['K-829'], TX3F, 'Look Closely at Rocks', 'Steine genau anschauen'),
  'K-850': banked(TX5, BK.TX5['K-850'], TX5F, 'We Use Rocks, Soil, and Water', 'Wir nutzen Steine, Erde und Wasser'),
  'K-852': banked(TX5, BK.TX5['K-852'], TX5F, 'Everyone Learns Their Own Way: Treat Friends with Dignity', 'Jeder lernt auf seine Weise'),
  'K-853': banked(TX5, BK.TX5['K-853'], TX5F, 'Foods That Help Me Grow', 'Essen, das mich wachsen lässt'),
  'K-854': banked(TX5, BK.TX5['K-854'], TX5F, 'A Screen Makes Me Feel Bad? Stop and Get Help', 'Ein Bildschirm macht mir Angst? Hilfe holen'),
  'K-896': banked(TX7A, BK.TX7A['K-896'], TX7F, 'Scientist Tools: Hand Lens, Balance, Ruler, and Cup', 'Forscherwerkzeuge: Lupe, Waage, Lineal, Messbecher'),
  'K-897': banked(TX7B, BK.TX7B['K-897'], TX7F, 'Magnets Push and Pull', 'Was zieht der Magnet an?'),
  'K-898': banked(TX7B, BK.TX7B['K-898'], TX7F, 'Bright, Dim, and Dark: Light Helps Us See', 'Licht hilft uns sehen'),
  'K-900': banked(TX7B, BK.TX7B['K-900'], TX7F, 'Solve It in Six Steps', 'Ein Problem lösen in sechs Schritten'),
  'K-901': banked(TX7B, BK.TX7B['K-901'], TX7F, 'Germs Spread, Germs Stop, Vaccines Help', 'Keime verbreiten sich, Keime stoppen'),
  'K-902': banked(TX7B, BK.TX7B['K-902'], TX7F, 'Sharp and Dangerous Things', 'Scharf und spitz: Das kann wehtun'),
  'K-982': banked(TX7B, BK.TX7B['K-982'], TX7F, 'What Is This Place Like? (German)', 'Wie ist es hier? Land, Wasser und Wetter'),
  'K-813': banked(TX2, BK.TX2['K-813'], TX2F, 'Helpers Who Keep the Rules', 'Wer passt auf die Regeln auf?'),
  'K-814': banked(TX2, BK.TX2['K-814'], TX2F, 'How Needs and Wants Are Met', 'Was brauchen wir, was wünschen wir uns?'),
  'K-981': banked(TX2, BK.TX2['K-981'], TX2F, 'Our Kita From Above (German)', 'Unsere Kita von oben'),
});

/* ================================================================ Part 4: curr-en-tx6 (the pre-K pages whose words stand in
 * data/curr-en/tx6.js and whose frame stands in the modes): the bank words, the frame and the teacher's page by labels; the
 * languages of «hello» are those a Kita in Germany hears (data swap). */
const TX6W = {
  // K-887
  cereal: 'Müsli', pancakes: 'Pfannkuchen', toast: 'Toast', eggs: 'Eier', oatmeal: 'Haferbrei', 'a banana': 'eine Banane',
  same: 'gleich', different: 'anders', 'the same': 'gleich', me: 'ich', good: 'lachendes Gesicht', not: 'trauriges Gesicht', 'my friend': 'mein Freund / meine Freundin',
  // K-888
  bread: 'Brot', milk: 'Milch', apple: 'Apfel', cupcake: 'Muffin', cookie: 'Keks', doughnut: 'Zimtschnecke', pie: 'Kuchen', baker: 'Bäcker', shopper: 'Kunde', cashier: 'Verkäuferin',
  yes: 'ja', no: 'nein', 'How to use the page': 'So wird das Blatt genutzt', Key: 'Lösung',
  // K-889
  tablet: 'Tablet', camera: 'Kamera', computer: 'Tastatur', headphones: 'Kopfhörer', 'play a learning game': 'ein Lernspiel spielen', 'take a photo': 'ein Foto machen',
  'type letters': 'Buchstaben tippen', 'listen to a story': 'eine Geschichte hören', 'Ask a grown-up first.': 'Frag zuerst einen Erwachsenen.',
  'Open only what the teacher opens.': 'Öffne nur, was die Erzieherin öffnet.', 'Tap and drag with one finger.': 'Tippe und ziehe mit einem Finger.',
  'When we are done, close it.': 'Wenn wir fertig sind, mach es zu.',
  // K-889: the marks of the two answers in the last box
  tell: 'Sag es einem Erwachsenen.', secret: 'Behalte es als Geheimnis.',
  'Hair color': 'Haarfarbe', 'Hair style': 'Frisur', 'Pants color': 'Farbe der Hose', 'Shirt color': 'Farbe vom T-Shirt',
  'Me and a friend: draw one thing that is the same and one thing that is different.': 'Ich und mein Freund: Male etwas, das gleich ist, und etwas, das anders ist.',
  'Me and a friend: draw us. Tell one thing that is the same.': 'Ich und mein Freund: Male uns beide. Erzähl, was bei uns gleich ist.',
  'We say hello in many ways! How do you say hello at home? Circle it.': 'Wir sagen auf viele Arten Hallo! Wie sagst du zu Hause Hallo? Kreise es ein.',
  'What do you eat for breakfast? Circle it. Ask a friend: the same or different?': 'Was isst du zum Frühstück? Kreise es ein. Frag ein anderes Kind: gleich oder anders?',
  'A need is something we must have. A want is nice to have.': 'Was wir brauchen, müssen wir haben. Was wir uns wünschen, ist schön, aber nicht nötig.',
  'Can you buy both? Count the dots. Circle yes or no.': 'Kannst du beides kaufen? Zähl die Punkte. Kreise ja oder nein ein.',
  'Circle the need.': 'Kreise ein, was du brauchst.', 'Circle the want.': 'Kreise ein, was du dir wünschst.',
  'My shopping card: pay one coin for each dot. Color the coins you pay.': 'Meine Einkaufskarte: Bezahle für jeden Punkt eine Münze. Male die Münzen aus, die du bezahlst.',
  'Our bakery! Circle the role you play today.': 'Unsere Bäckerei! Kreise ein, wer du heute bist.',
  'You have 5 coins:': 'Du hast 5 Münzen:', ABC: 'ABC', 'May I?': 'Darf ich?', 'Shh!': 'Pst!',
  'My tablet steps. Color a star for each step you do.': 'Meine Tablet-Schritte. Male für jeden Schritt, den du machst, einen Stern aus.',
  'Something scary or strange pops up on the screen. What do you do? Circle it.': 'Auf dem Bildschirm erscheint etwas Gruseliges oder Komisches. Was machst du? Kreise es ein.',
  'The tablet steps are mixed up. Write 1, 2, 3, 4 to put them in order.': 'Was kommt zuerst? Schreibe 1, 2, 3 und 4 in die Kästchen.',
  'What does it help us do? Draw a line.': 'Wobei hilft es uns? Zieh eine Linie.',
  "Say it kindly": "Freundlich darüber sprechen",
  "We are all alike in some ways and different in others, and every family’s ways are good. Talk about hair, clothes, foods, games and languages; keep it kind and never make one way the \"normal\" one.": "Wir sind uns in manchem ähnlich und in anderem verschieden, und jede Familie macht es auf ihre gute Weise. Über Haare, Kleidung, Essen, Spiele und Sprachen sprechen; freundlich bleiben und nie eine Art zur „normalen“ machen.",
  "Dramatic play: set up the bakery corner with play bread, cupcakes, cookies, a cash register, play coins and bags. Children take roles (baker, shopper, cashier) and act out a trip to a store: the shopper chooses, the cashier says the price, the shopper pays one coin for each dot, the cashier says \"Thank you!\" and hands over the bag. Each child circles their role. On the shopping card, the child colors one coin for each dot on the price tag. Then talk about needs (food like bread and milk) and wants (treats like a cupcake): we buy needs first.": "Rollenspiel: Die Bäckerecke mit Spielbrot, Muffins, Keksen, einer Kasse, Spielgeld und Tüten einrichten. Die Kinder übernehmen Rollen (Bäcker, Kunde, Verkäuferin) und spielen einen Einkauf: Der Kunde sucht aus, die Verkäuferin sagt den Preis, der Kunde bezahlt für jeden Punkt eine Münze, die Verkäuferin sagt „Danke!“ und gibt die Tüte. Jedes Kind kreist seine Rolle ein. Auf der Einkaufskarte malt das Kind für jeden Punkt auf dem Preisschild eine Münze aus. Dann über Brauchen (Essen wie Brot und Milch) und Wünschen (Süßes wie ein Muffin) sprechen: Was wir brauchen, kaufen wir zuerst.",
  "Dramatic play: set up the bakery corner with play bread, cupcakes, cookies, a cash register, play coins and bags. Children take roles (baker, shopper, cashier) and act out a trip to a store: the shopper chooses, the cashier says the price, the shopper pays one coin for each dot, the cashier says \"Thank you!\" and hands over the bag. Each child circles their role. With 5 coins, the shopper decides: \"Can I buy both?\" Count the dots together. Then talk about needs (food like bread and milk) and wants (treats like a cupcake): we buy needs first.": "Rollenspiel: Die Bäckerecke mit Spielbrot, Muffins, Keksen, einer Kasse, Spielgeld und Tüten einrichten. Die Kinder übernehmen Rollen (Bäcker, Kunde, Verkäuferin) und spielen einen Einkauf: Der Kunde sucht aus, die Verkäuferin sagt den Preis, der Kunde bezahlt für jeden Punkt eine Münze, die Verkäuferin sagt „Danke!“ und gibt die Tüte. Jedes Kind kreist seine Rolle ein. Mit 5 Münzen überlegt der Kunde: „Kann ich beides kaufen?“ Gemeinsam die Punkte zählen. Dann über Brauchen (Essen wie Brot und Milch) und Wünschen (Süßes wie ein Muffin) sprechen: Was wir brauchen, kaufen wir zuerst.",
  "Show the real tools one by one and name them: a tablet, a camera, a computer, headphones. Ask: \"What does this help us do?\" The children draw a line from each tool to what it helps us do. Each tool has many jobs; match the job it does best today. Read the tablet steps; before each tablet time, the children follow them and color a star for each step. Read the last box: if anything scary or strange appears, the child tells a grown-up right away, never keeps it a secret, and is never in trouble for telling. Then each child opens and moves through the interactive version of this week’s sheet with you on the tablet: tap, drag, then close it.": "Die echten Geräte nacheinander zeigen und benennen: ein Tablet, eine Kamera, eine Tastatur, Kopfhörer. Fragen: „Wobei hilft uns das?“ Die Kinder ziehen von jedem Gerät eine Linie zu dem, wobei es hilft. Jedes Gerät kann vieles; verbunden wird, was es heute am besten kann. Die Tablet-Schritte vorlesen; vor jeder Tablet-Zeit folgen die Kinder ihnen und malen für jeden Schritt einen Stern aus. Den letzten Kasten vorlesen: Erscheint etwas Gruseliges oder Komisches, sagt das Kind es sofort einem Erwachsenen, behält es nie als Geheimnis und bekommt nie Ärger, weil es davon erzählt. Danach öffnet jedes Kind mit Ihnen die Bildschirmfassung des Blatts dieser Woche auf dem Tablet: tippen, ziehen, dann zumachen.",
  "Show the real tools one by one and name them: a tablet, a camera, a computer, headphones. Ask: \"What does this help us do?\" The children draw a line from each tool to what it helps us do. Each tool has many jobs; match the job it does best today. Read the four steps in a mixed order; the children number them in order. Read the last box: if anything scary or strange appears, the child tells a grown-up right away, never keeps it a secret, and is never in trouble for telling. Then each child opens and moves through the interactive version of this week’s sheet with you on the tablet: tap, drag, then close it.": "Die echten Geräte nacheinander zeigen und benennen: ein Tablet, eine Kamera, eine Tastatur, Kopfhörer. Fragen: „Wobei hilft uns das?“ Die Kinder ziehen von jedem Gerät eine Linie zu dem, wobei es hilft. Jedes Gerät kann vieles; verbunden wird, was es heute am besten kann. Die vier Schritte durcheinander vorlesen; die Kinder nummerieren sie in der richtigen Reihenfolge. Den letzten Kasten vorlesen: Erscheint etwas Gruseliges oder Komisches, sagt das Kind es sofort einem Erwachsenen, behält es nie als Geheimnis und bekommt nie Ärger, weil es davon erzählt. Danach öffnet jedes Kind mit Ihnen die Bildschirmfassung des Blatts dieser Woche auf dem Tablet: tippen, ziehen, dann zumachen.", 'Tell a grown-up.': 'Sag es einem Erwachsenen.', 'Keep it a secret.': 'Behalte es als Geheimnis.',
};
const TX6D = 'data/curr-en/tx6.js';
const w6 = (w) => { if (!TX6W[w]) throw new Error('su-de-k-german: no German for the word ' + w); return TX6W[w]; };
const coins = (n) => n + (n === '1' ? ' Münze' : ' Münzen');
const BAKE = 'bread|milk|apple|cupcake|cookie|doughnut|pie';
const TX6KEY = {
  allow: ['Münze Münzen Kreise ein was du brauchst dir wünschst Rolle die eigene Wahl des Kindes ja nein Gruselig einem Erwachsenen sagen Schritte Karte fragen nur öffnen Erzieherin öffnet tippen und ziehen zumachen'],
  rules: [
    [new RegExp('(\\d)\\. (' + BAKE + ') \\((\\d)\\) \\+ (' + BAKE + ') \\((\\d)\\) = (\\d) coins: (yes|no)', 'g'), (m, i, a, x, b, y, s, yn) => i + '. ' + w6(a) + ' (' + x + ') + ' + w6(b) + ' (' + y + ') = ' + coins(s) + ': ' + w6(yn)],
    [new RegExp('\\b(' + BAKE + '): (\\d) coins?', 'g'), (m, a, n) => w6(a) + ': ' + coins(n)],
    [new RegExp('Circle the (need|want): (' + BAKE + ')', 'g'), (m, k, a) => (k === 'need' ? 'Kreise ein, was du brauchst: ' : 'Kreise ein, was du dir wünschst: ') + w6(a)],
    [/Role: the child’s own\./, 'Rolle: die eigene Wahl des Kindes.'],
    [/\b(tablet|camera|computer|headphones) → (play a learning game|take a photo|type letters|listen to a story)/g, (m, a, b) => w6(a) + ' → ' + w6(b)],
    [/Steps: (.*?) \(ask, open what the teacher opens, tap and drag, close\)/, (m, a) => 'Schritte: ' + a.replace(/card (\d) → (\d)/g, 'Karte $1 → $2') + ' (fragen, nur öffnen, was die Erzieherin öffnet, tippen und ziehen, zumachen)'],
    [/Scary: tell a grown-up\./, 'Gruselig: einem Erwachsenen sagen.'],
  ],
};
const LOOK_RULES = [
  [/^Look at (\w+) and (\w+) together\. For each row, ask: "Is it the same or different\?" The children circle the two matching circles for the same, the circle and the triangle for different\. /, 'Gemeinsam $1 und $2 anschauen. Bei jeder Zeile fragen: „Ist es gleich oder anders?“ Die Kinder kreisen bei „gleich“ die zwei gleichen Kreise ein, bei „anders“ den Kreis und das Dreieck. '],
  [/Then partners look at each other, draw themselves side by side, and tell one thing that is the same\.$/, 'Dann schauen sich zwei Kinder gegenseitig an, malen sich nebeneinander und erzählen, was bei ihnen gleich ist.'],
  [/Read the hellos aloud and let each child circle theirs\. Then partners draw one thing that is the same about them and one thing that is different \(a favorite food, a game, a language\)\.$/, 'Die Begrüßungen vorlesen; jedes Kind kreist seine ein. Dann malen zwei Kinder etwas, das bei ihnen gleich ist, und etwas, das anders ist (ein Lieblingsessen, ein Spiel, eine Sprache).'],
  [/Then read the hellos aloud \(say each one\): each child circles how they say hello at home \(add a language the page does not show\)\. Then talk about breakfast: families eat different foods, and all of them are good\.$/, 'Dann die Begrüßungen vorlesen (jede aussprechen): Jedes Kind kreist ein, wie es zu Hause Hallo sagt (eine Sprache, die nicht auf dem Blatt steht, dazuschreiben). Dann über das Frühstück sprechen: Familien essen Verschiedenes, und alles ist gut.'],
  [/(\d)\. (Hair color|Hair style|Pants color|Shirt color): (the same|different)/g, (m, i, a, b) => i + '. ' + TX6W[a] + ': ' + TX6W[b]],
  [/The rest: no wrong answer \(the child’s own family and friend\)\./, 'Der Rest: keine falsche Antwort (die eigene Familie und der Freund des Kindes).'],
];
/** curr-en-t1 K-752 and curr-en-t4 K-771, K-773: every printed text (the modes write them) */
const T1W = { labels: {
    "The toy bear must get across the water. It must stay dry.": "Der Spielzeugbär muss über das Wasser. Er muss trocken bleiben.",
    "The boat must float.": "Das Boot muss schwimmen.",
    "The boat must be big enough.": "Das Boot muss groß genug sein.",
    "The boat must keep water out.": "Das Boot darf kein Wasser hereinlassen.",
    "Which question helps solve the problem? Circle it.": "Welche Frage hilft, das Problem zu lösen? Kreise sie ein.",
    "What color is the bear’s bow?": "Welche Farbe hat die Schleife vom Bären?",
    "How heavy is the bear?": "Wie schwer ist der Bär?",
    "What is the bear’s name?": "Wie heißt der Bär?",
    "Ten pennies must get across the water. They must not fall in.": "Zehn Münzen sollen trocken über das Wasser.",
    "Are the pennies shiny?": "Glänzen die Münzen?",
    "How heavy are ten pennies?": "Wie schwer sind zehn Münzen?",
    "The boat must": "Das Boot muss",
    "Tell your teacher. Your teacher writes it.": "Erzähl es. Ein Erwachsener schreibt es auf.",
    "What year is on each penny?": "Welche Jahreszahl steht auf jeder Münze?",
    "floats": "schwimmt",
    "sinks": "geht unter",
    "dry inside": "innen trocken",
    "water inside": "Wasser drin",
    "big enough": "groß genug",
    "too small": "zu klein",
  }, allow: [], rules: [] };
const T4W = { labels: {
    "Our bean test: we put a bean in soil and give it water and sun.": "Unser Bohnen-Versuch: Wir legen eine Bohne in Erde und geben ihr Wasser und Sonne.",
    "I think …": "Ich vermute …",
    "(I predict)": "(meine Vermutung)",
    "It will grow.": "Sie wächst.",
    "It will not grow.": "Sie wächst nicht.",
    "I think": "Ich denke",
    "I see …": "Ich sehe …",
    "(I observe)": "(ich beobachte)",
    "Day ___": "Tag ___",
    "I found out …": "Ich weiß jetzt …",
    "(what we learned)": "(das haben wir gelernt)",
    "I found out": "Ich weiß jetzt",
    "Day 1": "Tag 1",
    "Day 5": "Tag 5",
    "Day 10": "Tag 10",
    "Our bean test: two beans in soil, in the sun. Bean A gets water. Bean B gets no water.": "Unser Bohnen-Versuch: zwei Bohnen in Erde, in der Sonne. Bohne A bekommt Wasser. Bohne B bekommt kein Wasser.",
    "Bean A: water": "Bohne A: Wasser",
    "Bean B: no water": "Bohne B: kein Wasser",
    "Bean A will grow.": "Bohne A wächst.",
    "Bean B will grow.": "Bohne B wächst.",
    "Both will grow.": "Beide wachsen.",
    "Neither will grow.": "Keine wächst.",
    "Bean A": "Bohne A",
    "Bean B": "Bohne B",
    "because": "weil",
    "Does a trusted grown-up do this?": "Macht ein Erwachsener, dem du vertraust, so etwas?",
    "Calls you mean names.": "Beschimpft dich.",
    "Checks with your family before taking you somewhere new.": "Fragt deine Familie, bevor er mit dir woanders hingeht.",
    "Tells you the truth.": "Sagt dir die Wahrheit.",
    "Asks you to go somewhere without telling your family.": "Will, dass du mit ihm mitgehst, ohne es deiner Familie zu sagen.",
    "Draw one of your trusted grown-ups.": "Male einen Erwachsenen, dem du vertraust.",
    "This is": "Das ist",
    "Asks you to keep a secret that makes you feel worried.": "Will, dass du ein Geheimnis behältst, das dir Sorgen macht.",
    "Keeps you safe.": "Passt auf, dass dir nichts passiert.",
    "Helps you when you feel sad or scared.": "Hilft dir, wenn du traurig bist oder Angst hast.",
    "Tells you not to tell your family when you get hurt.": "Sagt, du sollst deiner Familie nicht erzählen, dass du dir wehgetan hast.",
    "Listens to you when you talk.": "Hört dir zu, wenn du sprichst.",
    "Helps you when you are hurt.": "Hilft dir, wenn du dir wehgetan hast.",
    "Uses kind words with you.": "Spricht freundlich mit dir.",
    "Asks you to keep a secret about touching.": "Will, dass du Berührungen geheim hältst.",
    "Someone asks you to keep a secret, and it makes you feel worried. What can you do?": "Jemand will, dass du ein Geheimnis behältst, und das macht dir Sorgen. Was kannst du tun?",
    "Keep the secret, and do not tell anyone.": "Ich behalte es und sage es niemandem.",
    "Tell a trusted grown-up.": "Ich sage es einem Erwachsenen, dem ich vertraue.",
    "Try to forget about it.": "Ich versuche, es zu vergessen.",
    "Grandpa asks you to keep a surprise: a birthday present for your aunt. Is it OK to keep this surprise until her birthday?": "Opa sagt: „Das Geschenk für deine Tante ist eine Überraschung.“ Darfst du es bis zu ihrem Geburtstag geheim halten?",
    "No, never keep a surprise from her.": "Nein, vor ihr verheimliche ich nie etwas.",
    "No, tell her right away.": "Nein, ich sage es ihr sofort.",
    "Yes, a happy surprise is OK.": "Ja, eine schöne Überraschung darf geheim bleiben.",
    "You fell off the swing and your knee hurts. Who can you tell?": "Du bist von der Schaukel gefallen, und dein Knie tut weh. Wem kannst du es sagen?",
    "A teacher on the playground.": "Der Erzieherin auf dem Spielplatz.",
    "Nobody. Wait until it stops hurting.": "Niemandem. Warten, bis es nicht mehr wehtut.",
    "A squirrel in a tree.": "Einem Eichhörnchen im Baum.",
    "Plant one dry bean in a clear cup of soil with the children, against the side of the cup, so the children can see the root before the sprout comes up; water it and put it in the sun. Before you start, ask \"What do you think will happen? That is your prediction: you predict.\" The children circle their choice, and you write their words. On day 1, day 5, and day 10 (or every few days), look closely with a magnifying glass and say: \"Now we observe: what do you see?\" The children draw it. At the end, ask \"What did you find out?\"": "Mit den Kindern eine trockene Bohne in einen durchsichtigen Becher mit Erde legen, dicht an die Becherwand, damit die Kinder die Wurzel sehen, bevor der Keim herauskommt; gießen und in die Sonne stellen. Vorher fragen: „Was glaubst du, was passiert? Das ist deine Vermutung.“ Die Kinder kreisen ihre Wahl ein, und Sie schreiben ihre Worte auf. An Tag 1, Tag 5 und Tag 10 (oder alle paar Tage) mit der Lupe genau hinschauen und sagen: „Jetzt beobachten wir: Was siehst du?“ Die Kinder malen es. Am Ende fragen: „Was weißt du jetzt?“",
    "Words to use aloud": "Wörter zum Benutzen",
    "predict (say what you think will happen), observe (look closely and tell what you see), seed, root, sprout, soil, grow. Use the words often; the children need not say them yet.": "vermuten (sagen, was wohl passiert), beobachten (genau hinschauen und sagen, was man sieht), Samen, Wurzel, Keim, Erde, wachsen. Die Wörter oft benutzen; die Kinder müssen sie noch nicht selbst sagen.",
    "No wrong answer": "Keine falsche Antwort",
    "A prediction is never wrong: it is a guess we check. If a child’s prediction does not happen, say \"Interesting! You found out something new.\" A bean in soil that gets water usually sprouts in about a week.": "Eine Vermutung ist nie falsch: Wir prüfen sie. Passiert nicht, was ein Kind vermutet hat, sagen: „Spannend! Du hast etwas Neues herausgefunden.“ Eine Bohne in Erde, die Wasser bekommt, keimt meist nach etwa einer Woche.",
    "Plant two dry beans in two clear cups of soil, each against the side of its cup, so the children can see the root before the sprout comes up, and put both in the sun. Water bean A every day; give bean B no water. Change only the water. Before you start, ask \"What do you think will happen? That is your prediction: you predict.\" The children circle their choice, and you write their words. On day 1, day 5, and day 10 (or every few days), look closely with a magnifying glass and say: \"Now we observe: what do you see?\" The children draw it. At the end, ask \"What did you find out?\"": "Zwei trockene Bohnen in zwei durchsichtige Becher mit Erde legen, jede dicht an die Becherwand, damit die Kinder die Wurzel sehen, bevor der Keim herauskommt, und beide in die Sonne stellen. Bohne A jeden Tag gießen; Bohne B bekommt kein Wasser. Nur das Wasser ist verschieden. Vorher fragen: „Was glaubst du, was passiert? Das ist deine Vermutung.“ Die Kinder kreisen ihre Wahl ein, und Sie schreiben ihre Worte auf. An Tag 1, Tag 5 und Tag 10 (oder alle paar Tage) mit der Lupe genau hinschauen und sagen: „Jetzt beobachten wir: Was siehst du?“ Die Kinder malen es. Am Ende fragen: „Was weißt du jetzt?“",
    "A prediction is never wrong: it is a guess we check. If a child’s prediction does not happen, say \"Interesting! You found out something new.\" Bean B usually does not sprout; bean A does.": "Eine Vermutung ist nie falsch: Wir prüfen sie. Passiert nicht, was ein Kind vermutet hat, sagen: „Spannend! Du hast etwas Neues herausgefunden.“ Bohne B keimt meist nicht, Bohne A schon.",
    "Read aloud": "Zum Vorlesen",
    "A trusted grown-up is a grown-up who keeps you safe and helps you, like a parent or the grown-up who takes care of you at home, a grandparent, a teacher, or the school nurse. Read each line and ask: \"Does a trusted grown-up do this?\" The children circle the smiling face for yes and the frowning face for no. Last, each child draws one of their own trusted grown-ups, and you write who it is.": "Ein Erwachsener, dem du vertraust, passt auf dich auf und hilft dir: zum Beispiel Mama oder Papa oder wer sich zu Hause um dich kümmert, Oma oder Opa, die Erzieherin oder der Erzieher. Jede Zeile vorlesen und fragen: „Macht ein Erwachsener, dem du vertraust, so etwas?“ Die Kinder kreisen das lachende Gesicht für ja und das traurige Gesicht für nein ein. Zum Schluss malt jedes Kind einen eigenen Erwachsenen, dem es vertraut, und Sie schreiben auf, wer es ist.",
    "Say it kindly": "Freundlich darüber sprechen",
    "Surprises, like a birthday present, are fun to keep for a little while. A secret that makes you feel worried or uncomfortable is never one to keep: tell a trusted grown-up. If one grown-up does not listen, keep telling until a trusted grown-up helps. Keep the talk calm; follow your school’s policy if a child tells you something that worries you.": "Überraschungen, wie ein Geburtstagsgeschenk, darf man eine kleine Weile für sich behalten. Ein Geheimnis, das Sorgen oder ein komisches Gefühl macht, behält man nie: Man erzählt es einem Erwachsenen, dem man vertraut. Hört ein Erwachsener nicht zu, weitererzählen, bis ein vertrauter Erwachsener hilft. Ruhig sprechen; erzählt ein Kind etwas, das Sie beunruhigt, nach dem Schutzkonzept der Kita handeln.",
    "A trusted grown-up is a grown-up who keeps you safe and helps you, like a parent or the grown-up who takes care of you at home, a grandparent, a teacher, or the school nurse. Read each line and ask: \"Does a trusted grown-up do this?\" The children circle the smiling face for yes and the frowning face for no. Then read the question in the box and the three answers; the children check one. Last, each child draws one of their own trusted grown-ups, and you write who it is.": "Ein Erwachsener, dem du vertraust, passt auf dich auf und hilft dir: zum Beispiel Mama oder Papa oder wer sich zu Hause um dich kümmert, Oma oder Opa, die Erzieherin oder der Erzieher. Jede Zeile vorlesen und fragen: „Macht ein Erwachsener, dem du vertraust, so etwas?“ Die Kinder kreisen das lachende Gesicht für ja und das traurige Gesicht für nein ein. Dann die Frage im Kasten und die drei Antworten vorlesen; die Kinder kreuzen eine an. Zum Schluss malt jedes Kind einen eigenen Erwachsenen, dem es vertraut, und Sie schreiben auf, wer es ist.",
    "Surprises, like a birthday present, are fun to keep for a little while. A secret that makes you feel worried or uncomfortable is never one to keep: tell a trusted grown-up. No grown-up should ask you to keep a secret about touching; you can always tell. If one grown-up does not listen, keep telling until a trusted grown-up helps. Keep the talk calm; follow your school’s policy if a child tells you something that worries you.": "Überraschungen, wie ein Geburtstagsgeschenk, darf man eine kleine Weile für sich behalten. Ein Geheimnis, das Sorgen oder ein komisches Gefühl macht, behält man nie: Man erzählt es einem Erwachsenen, dem man vertraut. Kein Erwachsener darf verlangen, dass du ein Geheimnis über Berührungen behältst; davon darfst du immer erzählen. Hört ein Erwachsener nicht zu, weitererzählen, bis ein vertrauter Erwachsener hilft. Ruhig sprechen; erzählt ein Kind etwas, das Sie beunruhigt, nach dem Schutzkonzept der Kita handeln.",
  }, allow: ['ja nein lachendes trauriges Gesicht Bild jeder Erwachsene dem das Kind vertraut und den es nennt'], inner: 10,
  rules: [[/ yes \(smile\)/g, ' ja (lachendes Gesicht)'], [/ no \(frown\)/g, ' nein (trauriges Gesicht)'], [/Drawing: any trusted grown-up the child names\./, 'Bild: jeder Erwachsene, dem das Kind vertraut und den es nennt.']], split: /(\s*\b\d+\.\s+)/ };
const HELLOS_DE = [['Hallo!', 'Deutsch'], ['Merhaba!', 'Türkisch'], ['Cześć!', 'Polnisch'], ['Marhaba!', 'Arabisch'], ['Prywit!', 'Ukrainisch'], ['Ciao!', 'Italienisch']];
const tx6 = (enTitle, deTitle, extra = {}) => ({
  labels: { ...PIC, ...TX6W, ...forTitle(enTitle, deTitle), ...(extra.labels || {}) },
  allow: extra.allow || [], rules: extra.rules || [], split: extra.split, swap: extra.swap, inner: extra.inner,
});
Object.assign(GERMAN, {
  'K-887': tx6('Like Me, Different From Me', 'Wie ich, anders als ich', { swap: swapField(TX6D, 'HELLOS', HELLOS_DE), allow: ['Ana', 'Rosa', 'Ben', 'Omar', 'Mia', 'Lily', 'Sam', 'Kai', ...HELLOS_DE.flat()], rules: [[/^(\w+) and (\w+): the same or different\? Circle it\.$/, '$1 und $2: gleich oder anders? Kreise es ein.'], ...LOOK_RULES] }),
  'K-888': tx6('Our Pretend Bakery', 'Unsere Spielbäckerei', { ...TX6KEY, swap: swapField(TX6D, 'BAKERY', (all) => all.map((b) => (b[1] === 'doughnut' ? ['bakery/cinnamon_roll', ...b.slice(1)] : b[1] === 'pie' ? ['bakery/cake', ...b.slice(1)] : b))) }),
  'K-889': tx6('Our Tablet Time', 'Unsere Tablet-Zeit', { ...TX6KEY, swap: swapField(TX6D, 'TOOLS', (all) => all.map((t) => (t[1] === 'computer' ? ['miscellaneous/computer_keyboard', ...t.slice(1)] : t))) }),
  'K-752': tx6('What Must the Boat Do?', 'Was muss das Boot können?', T1W),
  'K-771': tx6('My Bean Journal: I Think, I See, I Found Out', 'Mein Bohnen-Tagebuch: Ich vermute, ich sehe, ich weiß', T4W),
  'K-773': tx6('What Makes a Grown-Up Trusted?', 'Wem kann ich vertrauen?', T4W),
});

/* ================================================================ the German review of 2026-12-16 (REVIEW-SUA.tsv)
 * (a) LOOKS: what the German page shows differently from the source page, changed in its finished html.
 * (b) ADULTS' PAGES: the English pages have none; a German one stands only where the adult cannot run the page without
 *     it: the experiments (K-689, 695, 697, 698, 699, 700, 703, 704) and the twin whose festivals a Kita does not know
 *     (K-978). Every other type follows the English design (its answer key is the deck's). */
const INK = '#3A3530';
/** K-723: a German school building (several storeys, flat roof, a clock, an entrance with a canopy) for the US
 * red schoolhouse with bell and flag; the door stays where the traced path ends (x 25-35, foot at y 54) */
const DE_SCHOOL = `<g data-sk-place="school"><rect x="6" y="16" width="48" height="38" fill="#E8B96A" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="3" y="11" width="54" height="6" fill="#8C8C8C" stroke="${INK}" stroke-width="1.4"/>` +
  [10, 18, 37, 45].map((x) => `<rect x="${x}" y="21" width="6" height="6" fill="#DDEFF5" stroke="${INK}" stroke-width="0.9"/>`).join('') +
  [10, 18, 37, 45].map((x) => `<rect x="${x}" y="31" width="6" height="6" fill="#DDEFF5" stroke="${INK}" stroke-width="0.9"/>`).join('') +
  [10, 45].map((x) => `<rect x="${x}" y="42" width="6" height="6" fill="#DDEFF5" stroke="${INK}" stroke-width="0.9"/>`).join('') +
  `<circle cx="30" cy="25" r="5" fill="#FFFFFF" stroke="${INK}" stroke-width="1.2"/><path d="M30,25 L30,21.8 M30,25 L32.4,26.2" stroke="${INK}" stroke-width="1" stroke-linecap="round"/>` +
  `<rect x="22" y="35" width="16" height="3" fill="#A8483A" stroke="${INK}" stroke-width="0.8"/>` +
  `<rect x="25" y="38" width="10" height="16" fill="#8B5E3C" stroke="${INK}" stroke-width="1.2" data-sk-schooldoor="1"/></g>`;
/** K-978: the scene's name under each family scene (for the adult who reads it out) */
const FEST_NAME = { birthday: 'Geburtstag', diwali: 'Diwali', 'new-year': 'Chinesisches Neujahr' };
const OBJ_NAME = { hat: 'Partyhut', diya: 'Öllämpchen', envelope: 'roter Umschlag' };
function captionScenes(h) {
  return h.replace(/(<svg[^>]*data-sk-art="tradition:([a-z-]+)"[^>]*>)([\s\S]*?)(<\/svg>)/g, (m, open, id, body, close) => {
    const vb = /viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/.exec(open);
    if (!vb || !FEST_NAME[id]) throw new Error('K-978: no caption for the scene ' + id);
    const [x, y, w, hh] = vb.slice(1).map(Number);
    const o2 = open.replace(vb[0], `viewBox="${x} ${y} ${w} ${+(hh + 24).toFixed(1)}"`);
    return `${o2}${body}<text x="${+(x + w / 2).toFixed(1)}" y="${+(y + hh + 18).toFixed(1)}" text-anchor="middle" font-family="Nunito, Arial, sans-serif" font-weight="800" font-size="16" fill="${INK}" data-de-caption="1">${FEST_NAME[id]}</text>${close}`;
  });
}
const SAFE_WATER = { label: 'Sicherheit', text: 'Kinder am Wasser nie allein lassen. Verschüttetes Wasser gleich aufwischen.' };
const ADD = {
  // K-981: the answer key names the room in German (the plan's rooms are keyed «office», «nurse» … in the bank)
  'K-981': { labels: { ...GERMAN['K-981'].labels, office: 'Büro', library: 'Bücherei', cafeteria: 'Essraum', gym: 'Turnraum', nurse: 'Schlafraum', art: 'Malraum', music: 'Musikraum', playground: 'Garten' } },
  // K-829 (row 16): never the same rock letter right three times in a row
  'K-829': { accept: (out) => !/(.)\1\1/.test((out.bodyHtml.match(/data-c3-key="rock ([A-C])"/g) || []).map((m) => m.slice(-2, -1)).join('')) },
  'K-723': { html: (h) => h.replace(/<g data-sk-place="school">[\s\S]*?<\/g>/g, DE_SCHOOL) },
  'K-979': { html: (h) => h.replace(/<g data-sk-drawn="barber-pole">[\s\S]*?<\/g>/g, '') },
  // K-897: German magnets for children: the north pole red, the south pole green
  'K-897': { html: (h) => h.replace(/(<span data-dk-box data-x7b-magnet="[NS]{2}"[\s\S]*?<\/span>)/g, (m) => m.replace(/fill="#2F6FB8"/g, 'fill="#3E9B4F"')) },
  'K-978': {
    html: captionScenes,
    adults: (lv, out) => ({ title: 'Was wir in unserer Familie machen', parts: [
      { label: 'Lösung', text: out.meta.pairs.map((p, i) => { const [o, t] = p.split('>'); return `${i + 1}. ${OBJ_NAME[o]} → ${FEST_NAME[t]}`; }).join('; ') + '.' },
      { label: 'Gut zu wissen', text: 'Diwali ist das Lichterfest, das viele Familien aus Indien feiern: sie stellen kleine Öllämpchen aus Ton auf. Zum Chinesischen Neujahr schenken Großeltern und Eltern den Kindern einen roten Umschlag mit etwas Geld darin; Rot bedeutet Glück. Zum Geburtstag gibt es einen Kuchen mit Kerzen und Partyhüte.' },
      { label: 'So geht es', text: 'Lesen Sie unter jedem Bild vor, welches Fest die Familie feiert, und erzählen Sie, was sie tut. Die Kinder verbinden jedes Ding mit seinem Fest. Fragen Sie danach, welche Feste die Familien Ihrer Gruppe feiern.' + (lv === 3 ? ' Unten malt jedes Kind, was seine Familie macht; dafür gibt es keine Lösung.' : '') },
    ] }),
  },
  'K-689': { adults: () => ({ title: 'Regenmesser: Wie viel Regen ist gefallen?', parts: [
    { label: 'So geht es', text: 'Bauen Sie mit der Gruppe einen Regenmesser: eine durchsichtige Flasche ohne Hals oder ein hohes Glas mit geraden Wänden, außen mit Strichen im gleichen Abstand (zum Beispiel alle zwei Zentimeter mit Klebeband und Stift). Stellen Sie ihn draußen frei auf, nicht unter einen Baum oder ein Dach. Nach jedem Regentag schauen die Kinder nach, bis zu welchem Strich das Wasser reicht, malen es auf dem Blatt an, und danach wird der Regenmesser ausgegossen.' },
    { label: 'Was die Kinder herausfinden', text: 'Am meisten Regen ist an dem Tag gefallen, an dem das Wasser am höchsten steht. Steht es an zwei Tagen gleich hoch, kreisen die Kinder beide ein. Was sie anmalen, hängt von Ihrem Wetter ab: dafür gibt es keine Lösung.' },
  ] }) },
  'K-695': { adults: (lv) => ({ title: 'Fester geschubst, weiter gerollt', parts: [
    { label: 'So geht es', text: `Kleben Sie auf einem glatten Boden mit Fliesen eine Startlinie. Ein Kind schubst einen Ball von der Startlinie aus an, einmal sanft und einmal fest${lv > 1 ? ' und einmal mittel' : ''}. Die Kinder schauen, wo der Ball liegen bleibt, ${lv === 3 ? 'zählen die Fliesen bis dorthin ' : ''}und malen ihn auf dem Blatt an diese Stelle.` },
    { label: 'Was die Kinder herausfinden', text: 'Je fester der Schubs, desto weiter rollt der Ball. Rollt er einmal anders, als die Kinder dachten, wiederholen Sie den Versuch: ein Schubs ist nie genau gleich.' },
  ] }) },
  'K-697': { adults: () => ({ title: 'Triff den Becher mit dem Ball', parts: [
    { label: 'So geht es', text: 'Die Kinder bauen aus einem Brett oder einer Papprolle und Bausteinen eine Rampe und stellen einen Plastikbecher ein Stück davor auf. Sie lassen einen Ball die Rampe hinunterrollen: trifft er den Becher? Wenn nicht, ändern sie eine Sache (die Rampe höher stellen, sie drehen oder Wände an die Seiten bauen) und versuchen es noch einmal.' },
    { label: 'Gut zu wissen', text: 'Es gibt keine falsche Rampe: wichtig ist, dass die Kinder nach jedem Versuch nur eine Sache ändern und schauen, was dann passiert.' },
  ] }) },
  'K-698': { adults: (lv) => ({ title: 'Welche Rampe ist besser?', parts: [
    { label: 'So geht es', text: `Bauen Sie zwei Rampen, zum Beispiel eine flache und eine steile, und stellen Sie am Ende jeder Rampe gleich viele Bauklötze auf. Ein Kind lässt einen Ball ${lv === 1 ? 'einmal' : 'dreimal'} jede Rampe hinunterrollen. Nach jedem Rollen zählen die Kinder die umgefallenen Klötze und stellen sie wieder auf.` },
    { label: 'Was die Kinder herausfinden', text: 'Besser ist die Rampe, bei der mehr Klötze umfallen; meist ist es die steilere, weil der Ball dort schneller wird. Fallen bei beiden gleich viele um, kreisen die Kinder beide ein.' },
  ] }) },
  'K-699': { adults: () => ({ title: 'Ein Boot für unseren Teddy', parts: [
    { label: 'So geht es', text: 'Füllen Sie eine Wanne mit Wasser. Die Kinder testen, was schwimmt und was untergeht, zum Beispiel ein Korken, ein Löffel, ein Stein, ein Stück Holz, ein Plastikdeckel und eine Murmel. Danach bauen sie aus Alufolie, einer Schale oder Knete ein Boot für einen kleinen Teddy.' },
    { label: 'Was die Kinder herausfinden', text: 'Was die Kinder einkreisen, hängt von Ihren Dingen ab: dafür gibt es keine Lösung. Ein Boot mit flachem, breitem Boden und hohem Rand trägt den Teddy am besten.' },
    SAFE_WATER,
  ] }) },
  'K-700': { adults: (lv) => ({ title: 'Wir testen unsere Boote', parts: [
    { label: 'So geht es', text: 'Jedes Kind setzt sein Boot mit dem Teddy in eine Wanne mit Wasser. Bleibt der Teddy trocken? Wurde er nass, überlegen die Kinder, was hilft: ein flacherer, breiterer Boden oder ein höherer Rand.' + (lv === 3 ? ' Dann bauen sie ein neues Boot mit dieser Änderung und testen es noch einmal.' : '') },
    SAFE_WATER,
  ] }) },
  'K-703': { adults: (lv) => ({ title: 'Sonne oder Schatten: Wo ist es wärmer?', parts: [
    { label: 'So geht es', text: 'Legen Sie an einem sonnigen Tag gleiche Dinge (zum Beispiel zwei Steine, zwei Löffel oder zwei Tücher) in die Sonne und in den Schatten und lassen Sie sie eine Weile liegen. Die Kinder fühlen mit der Hand, welches wärmer ist.' + (lv === 3 ? ' Legen Sie dazu zwei Thermometer aus, eins in die Sonne und eins in den Schatten, und zeigen Sie den Kindern den Strich, bis zu dem die Flüssigkeit steigt.' : '') },
    { label: 'Was die Kinder herausfinden', text: 'In der Sonne wird es wärmer als im Schatten: der Kreis beim Ding in der Sonne wird rot, der beim Ding im Schatten blau.' },
    { label: 'Sicherheit', text: 'Metall und dunkle Dinge können in der Sonne heiß werden: die Kinder fühlen erst vorsichtig mit dem Handrücken.' },
  ] }) },
  'K-704': { adults: (lv) => ({ title: 'Schatten für einen Eiswürfel', parts: [
    { label: 'So geht es', text: `Legen Sie an einem sonnigen Tag Eiswürfel auf Teller in die Sonne. Die Kinder machen mit einem Ding (zum Beispiel einem Blatt Papier, einem Tuch, einem Karton oder einem großen Blatt vom Baum) einen Schatten über ${lv === 1 ? 'einen Eiswürfel' : 'je einen Eiswürfel, mit zwei verschiedenen Dingen'}; ein Eiswürfel bleibt ohne Schatten. Nach etwa einer halben Stunde schauen alle nach, wie viel Eis noch da ist.` },
    { label: 'Was die Kinder herausfinden', text: 'Unter einem dichten Schatten schmilzt das Eis langsamer als in der Sonne. Was die Kinder anmalen, hängt von ihrem Versuch ab: dafür gibt es keine Lösung.' },
  ] }) },
};
for (const [id, x] of Object.entries(ADD)) {
  if (!GERMAN[id]) throw new Error('su-de-k-german: no spec ' + id);
  if (GERMAN[id].html && x.html) throw new Error('su-de-k-german: two looks for ' + id);
  Object.assign(GERMAN[id], x);
}

module.exports = { GERMAN, swapField, PIC };
// (Batch DE-SU-B, 2026-12-16: the frames of the curr-en factories, for the Klasse-1 types made German; read only)
Object.assign(module.exports, { TX1F, TX2F, TX3F, TX5F, TX7F, banked, forTitle, swapBoth });

/**
 * lit-de-3b.js — the German content of Batch DE-3b (Daily Teaching System Stage F-3, German Deutsch Klasse 3,
 * 2026-12-07): Sachtexte (reading strategies, three kinds of texts, sources, writing a fact text), books (choosing,
 * presenting, a literary talk, a letter to a character, an audiobook, a short talk, feedback, an interview) and poems,
 * reading aloud and theatre (story / poem / scene, rhyme and comparison, reading marks, a favourite text, freeze frames,
 * a fable play, a learning map).
 * Every text is original German written for Klasse 3. Facts are true for every case the sentence claims (checked
 * against what a German Kinderlexikon says: bats, beavers, squirrels, moles, storks, hedgehogs, honey bees, the moon).
 * The fables (the fox and the raven, the lion and the mouse, the hare and the hedgehog) are old tales told here in our
 * own words; no poem or book text is copied. Pictures are colour library pictures, named by theme/noun; each was opened
 * at print size: refused while choosing (2026-12-07): easter/egg (an Easter egg: Osterei), miscellaneous/crow (an
 * orange beak: Amsel), occupations/park_ranger (read as a police officer), every bw theme.
 * Used by types/_shared/lit-de-3b.js; checked against the gate's own facts in qa/verify-f-de-3b.js.
 */
'use strict';

/* ================================================================ G3-670 Vor dem Lesen (Fledermäuse) */
const FLEDER = {
  title: 'Fledermäuse – Jäger der Nacht',
  pics: ['forest creatures/bat', 'weather/moon'],
  // the text on the child's second page; [Zwischenüberschrift, paragraph]
  parts: [
    ['Kein Vogel', 'Fledermäuse sind keine Vögel. Sie sind Säugetiere wie Hunde, Katzen und Mäuse. Ihr Körper hat ein weiches Fell. Ihre Flügel sind aus dünner Haut. Diese Haut ist zwischen den langen Fingern und den Beinen gespannt. In Deutschland gibt es ungefähr 25 Fledermausarten.'],
    ['Schlafen am Tag', 'Am Tag schlafen Fledermäuse in Verstecken, zum Beispiel in Baumhöhlen, auf Dachböden oder hinter Fensterläden. Dabei hängen sie kopfüber. Fledermäuse bauen keine Nester.'],
    ['Jagen in der Nacht', 'In der Nacht gehen sie auf die Jagd. Unsere Fledermäuse fressen Insekten, zum Beispiel Mücken, Nachtfalter und Käfer. Fledermäuse sind nicht blind. Im Dunkeln hilft ihnen aber vor allem ihr Gehör, denn Fledermäuse hören sehr gut. Beim Fliegen rufen sie. Die meisten dieser Rufe sind so hoch, dass wir Menschen sie nicht hören. Die Rufe prallen an Bäumen und Insekten ab und kommen als Echo zurück. So finden die Fledermäuse ihren Weg und ihre Beute.'],
    ['Junge und Winterschlaf', 'Fledermäuse legen keine Eier. Im Frühsommer bekommt eine Mutter meistens ein einziges Junges. Es trinkt Milch bei ihr. Im Winter finden Fledermäuse kaum Insekten. Deshalb halten sie Winterschlaf, zum Beispiel in Höhlen oder alten Kellern. Alle Fledermäuse stehen bei uns unter Naturschutz.'],
  ],
  // Stufe 1: what I think before reading, what the text says after; [statement, picture, true by the text]
  claims: [
    ['Fledermäuse sind Vögel.', 'spring/bird', false],
    ['Fledermäuse fressen Mücken.', 'insects and bugs/mosquito', true],
    ['Fledermäuse legen Eier.', 'breakfast/boiled_egg', false],
    ['Fledermäuse bauen Nester.', 'camping/nest', false],
    ['Fledermäuse halten Winterschlaf.', 'weather/snowflake', true],
    ['Fledermäuse hören sehr gut.', 'body parts/ear', true],
    ['Fledermäuse sind blind.', 'body parts/eye', false],
    ['Fledermäuse schlafen am Tag.', 'furniture/bed', true],
  ],
  // Stufe 1: a reading goal to tick (any is right)
  goals: ['Ich will wissen, was Fledermäuse fressen.', 'Ich will wissen, wo Fledermäuse schlafen.', 'Ich will wissen, wie Fledermäuse im Dunkeln fliegen.'],
};

/* ================================================================ G3-671 Beim Lesen (Biber) */
// four parts; a chip is a word or group of words standing VERBATIM in its part; key: does it answer the reading goal
// of the part it belongs to (only the goal part has key words; the gate reads the goal itself)
const BIBER = {
  title: 'Der Biber – ein Baumeister am Wasser',
  pic: 'forest creatures/beaver',
  parts: [
    { id: 'aussehen', text: 'Der Biber ist das größte Nagetier in Europa. Er hat ein dichtes, braunes Fell. Es hält ihn auch im kalten Wasser warm. Mit seinen Nagezähnen kann er sogar dicke Bäume fällen. Die Zähne wachsen immer wieder nach. Sein Schwanz ist breit und flach. Man nennt ihn Kelle. Beim Schwimmen steuert der Biber damit. An den Hinterfüßen hat er Schwimmhäute.',
      hard: ['Nagetier', 'Kelle', 'Schwimmhäute'],
      chips: { key: ['braunes Fell', 'Nagezähnen', 'breit und flach', 'Schwimmhäute'], not: ['Europa', 'Schwimmen'] } },
    { id: 'burg', text: 'Oft wohnt eine Biberfamilie in einer Biberburg. Dafür schichten die Biber Äste und Zweige zu einem großen Haufen auf. Die Lücken stopfen sie mit Schlamm zu. Innen nagen sie eine Wohnhöhle frei. Sie liegt über dem Wasser und bleibt trocken. Der Eingang liegt unter Wasser. In der Burg wohnt die ganze Familie: die Eltern und ihre Jungen aus den letzten zwei Jahren.',
      hard: ['Biberburg', 'Wohnhöhle'],
      chips: { key: ['Äste und Zweige', 'Schlamm', 'Wohnhöhle', 'unter Wasser'], not: ['Familie', 'Jungen'] } },
    { id: 'damm', text: 'Ist das Wasser zu flach, baut der Biber einen Damm. Damit staut er einen Bach oder einen kleinen Fluss. Hinter dem Damm wird das Wasser tiefer. So bleibt der Eingang seiner Biberburg immer unter Wasser. Für den Damm nimmt er Äste, Steine und Schlamm.',
      hard: ['Damm', 'staut'],
      chips: { key: ['zu flach', 'tiefer', 'Eingang', 'unter Wasser'], not: ['Äste', 'Steine'] } },
    { id: 'futter', text: 'Der Biber ist ein Pflanzenfresser. Im Sommer frisst er Kräuter, Gräser und zarte Blätter. Im Winter nagt er die Rinde von Zweigen ab. Damit er genug Futter hat, legt er im Herbst einen Vorrat aus Zweigen unter Wasser an. Biber halten keinen Winterschlaf.',
      hard: ['Pflanzenfresser', 'Vorrat'],
      chips: { key: ['Pflanzenfresser', 'zarte Blätter', 'Rinde', 'Kräuter'], not: ['Winterschlaf', 'Sommer'] } },
  ],
  // the reading goals; each names the ONE part that answers it (no goal on the Burg: the Damm part also keeps the
  // entrance under water, so «Wie baut der Biber seine Burg?» would have two parts)
  goals: { aussehen: 'Wie sieht der Biber aus?', damm: 'Warum baut der Biber einen Damm?', futter: 'Was frisst der Biber?' },
  // Stufe 1: the second part shown beside the goal part; none of its chips answers the goal (the Burg is never beside
  // the Damm: «unter Wasser» stands in both; Äste und Zweige never beside the food goal: the Biber eats bark of Zweigen)
  partner: { aussehen: ['futter', 'burg'], damm: ['aussehen', 'futter'], futter: ['aussehen'] },
  // the teacher's explanations of the hard words
  explain: { Nagetier: 'ein Tier mit großen Nagezähnen, zum Beispiel Maus, Eichhörnchen oder Biber', Kelle: 'der breite, flache Schwanz des Bibers', Schwimmhäute: 'Haut zwischen den Zehen, mit der ein Tier gut schwimmen kann',
    Biberburg: 'die Wohnung des Bibers aus Ästen, Zweigen und Schlamm', Wohnhöhle: 'der trockene Raum in der Burg, in dem die Biber wohnen', Damm: 'eine Mauer aus Ästen und Schlamm quer durch einen Bach',
    staut: 'hält das Wasser auf, sodass es höher wird', Pflanzenfresser: 'ein Tier, das nur Pflanzen frisst', Vorrat: 'Futter, das man für später aufhebt' },
};

/* ================================================================ G3-672 Nach dem Lesen (Eichhörnchen) */
const HOERNCHEN = {
  title: 'Das Eichhörnchen',
  pic: 'forest creatures/squirrel',
  parts: [
    'Das Eichhörnchen hat ein rotbraunes bis dunkelbraunes Fell und einen hellen Bauch. Sein Körper ist etwa 20 bis 25 Zentimeter lang. Sein buschiger Schwanz ist fast genauso lang. Er hilft ihm, beim Springen das Gleichgewicht zu halten. Im Winter wachsen an seinen Ohren lange Haarbüschel. Man nennt sie Pinsel. Mit seinen scharfen Krallen kann es gut klettern. Es läuft sogar kopfüber den Stamm hinunter.',
    'Eichhörnchen fressen vor allem Nüsse, Bucheckern und die Samen aus Fichtenzapfen und Kiefernzapfen. Sie fressen aber auch Knospen, Pilze und Beeren. Mit ihren scharfen Nagezähnen knacken sie sogar harte Nussschalen. Im Herbst vergraben sie viele Nüsse in der Erde. Im Winter suchen sie diese Verstecke wieder. Nicht alle Nüsse finden sie. Aus manchen vergessenen Nüssen wachsen später neue Bäume.',
    'Das Eichhörnchen schläft in einem runden Nest aus Zweigen, Moos und Blättern. Dieses Nest heißt Kobel. Es liegt hoch oben in einem Baum, meistens dicht am Stamm. Oft hat ein Eichhörnchen mehrere Kobel. Im Frühling bekommt das Weibchen im Kobel meistens drei bis fünf Junge. Sie kommen nackt und blind zur Welt. Erst nach einigen Wochen klettern sie zum ersten Mal aus dem Kobel.',
  ],
  // one heading per part, and headings that fit no part (one of them on each copy)
  heads: ['So sieht das Eichhörnchen aus', 'Das frisst das Eichhörnchen', 'So wohnt das Eichhörnchen'],
  lures: ['Die Feinde des Eichhörnchens', 'So alt wird ein Eichhörnchen'],
  // the words of each part that carry the main point (the teacher's sample; every one stands in its part as printed)
  keywords: [['rotbraunes bis dunkelbraunes Fell', 'buschiger Schwanz', 'Pinsel', 'scharfen Krallen'],
    ['Nüsse', 'Bucheckern', 'Samen', 'Im Herbst vergraben'],
    ['Nest', 'Kobel', 'in einem Baum', 'Junge']],
};

/* ================================================================ G3-673 Texte, die informieren, anleiten oder regeln */
// [id, kind (info | anleit | regel), title, lines]; a text has the marks of its kind only (no müssen or dürfen outside
// the rules; numbered steps and the imperative only in the instructions; the information texts tell, they never ask)
const TEXTSORTEN = [
  ['igel', 'info', 'Igel', ['Der Igel ist ein kleines Säugetier. Auf seinem Rücken trägt er etwa 6000 bis 8000 Stacheln. Igel sind vor allem in der Nacht unterwegs. Sie fressen Käfer, Regenwürmer und Schnecken. Im Winter halten sie Winterschlaf.']],
  ['steckbrief', 'info', 'Tiersteckbrief: Eichhörnchen', ['Größe: Körper etwa 20 bis 25 cm', 'Fell: rotbraun bis dunkelbraun', 'Nahrung: Nüsse, Samen, Pilze', 'Lebensraum: Wälder, Parks und Gärten']],
  ['regenbogen', 'info', 'Regenbogen', ['Ein Regenbogen entsteht, wenn die Sonne scheint und es gleichzeitig regnet. Die Sonne steht dabei hinter dir. Das Sonnenlicht wird in den Regentropfen in viele Farben zerlegt: Rot, Orange, Gelb, Grün, Blau und Violett.']],
  ['flieger', 'anleit', 'So faltest du einen Papierflieger', ['1. Falte ein Blatt in der Mitte und klappe es wieder auf.', '2. Falte die oberen Ecken zur Mittellinie.', '3. Falte die neuen Kanten noch einmal zur Mitte.', '4. Klappe den Flieger in der Mitte zusammen.', '5. Knicke die Flügel nach unten.']],
  ['kuchen', 'anleit', 'Rezept: Becherkuchen', ['Du brauchst: 1 Becher Sahne, 1 Becher Zucker, 2 Becher Mehl, 3 Eier, 1 Päckchen Backpulver.', '1. Verrühre Sahne, Zucker und Eier gut.', '2. Gib Mehl und Backpulver dazu und rühre weiter.', '3. Fülle den Teig in eine gefettete Form.', '4. Backe den Kuchen mit einem Erwachsenen bei 180 Grad etwa 40 Minuten.']],
  ['kresse', 'anleit', 'So ziehst du Kresse', ['1. Lege Watte auf einen Teller.', '2. Mache die Watte mit Wasser nass.', '3. Streue die Kressesamen darauf.', '4. Stelle den Teller an ein helles Fenster.', '5. Gieße jeden Tag ein wenig Wasser nach. Nach etwa einer Woche ist die Kresse fertig.']],
  ['buecherei', 'regel', 'Regeln für unsere Schulbücherei', ['In der Bücherei ist es leise.', 'Du darfst zwei Bücher ausleihen.', 'Nach zwei Wochen musst du sie zurückbringen.', 'Essen und Trinken sind hier nicht erlaubt.']],
  ['pause', 'regel', 'Pausenordnung', ['Bei Regen bleiben alle Kinder im Klassenzimmer.', 'Fußball darf nur auf dem Sportplatz gespielt werden.', 'Auf dem Klettergerüst musst du dich gut festhalten.', 'Wenn es klingelt, müssen alle sofort in die Klasse gehen.']],
  ['schwimmbad', 'regel', 'Regeln im Schwimmbad', ['Vor dem Schwimmen musst du duschen.', 'Am Beckenrand darfst du nicht rennen.', 'Springen ist nur vom Sprungbrett erlaubt.', 'Kinder, die nicht schwimmen können, dürfen nur ins Nichtschwimmerbecken.']],
];
const TEXTSORT_KINDS = { info: 'informiert', anleit: 'leitet an', regel: 'regelt' };

/* ================================================================ G3-674 Wo finde ich Informationen? */
const QUELLEN = {
  sources: [
    { id: 'lexikon', name: 'Kinderlexikon', does: 'erklärt Sachen von A bis Z' },
    { id: 'sachbuch', name: 'Sachbuch', does: 'erklärt viel über ein Thema' },
    { id: 'zeitschrift', name: 'Kinderzeitschrift', does: 'bringt jeden Monat neue Artikel' },
    { id: 'suche', name: 'Kindersuchmaschine', does: 'findet Seiten im Internet für Kinder' },
    { id: 'radio', name: 'Radio', does: 'sendet Nachrichten von heute' },
    { id: 'expertin', name: 'Expertin', does: 'eine Försterin weiß viel über den Wald' },
  ],
  // [question, the sources that answer it well (the teacher's list; a child who names another source with a good reason
  // is right too: the teacher page says so)]
  questions: [
    ['Wie schwer ist ein Elefant?', ['lexikon', 'sachbuch', 'suche']],
    ['Was ist heute in der Welt passiert?', ['radio', 'suche']],
    ['Wie baut man ein Vogelhaus?', ['sachbuch', 'suche']],
    ['Was bedeutet das Wort „Vulkan“?', ['lexikon', 'suche']],
    ['Wie wird das Wetter morgen?', ['radio', 'suche']],
    ['Welche Bäume wachsen in unserem Stadtwald?', ['expertin']],
    ['Wie lebten die Ritter auf ihren Burgen?', ['sachbuch', 'lexikon', 'suche']],
    ['Was fressen die Rehe in unserem Wald im Winter?', ['expertin', 'sachbuch', 'lexikon', 'suche']],
    ['Welche neuen Kinderbücher gibt es in diesem Monat?', ['zeitschrift', 'suche']],
    ['Woher hat der Dienstag seinen Namen?', ['lexikon', 'suche']],
  ],
};

/* ================================================================ G3-675 Einen Sachtext schreiben */
// eight fact cards per animal, two to a branch; a card belongs to ONE branch: Aussehen (the body), Nahrung (what it
// eats), Lebensraum (where it lives and its home), Besonderes (what it can do or does, nothing of the other three)
const BRANCHES = ['Aussehen', 'Nahrung', 'Lebensraum', 'Besonderes'];
const FAKTEN = {
  eichhoernchen: { name: 'Eichhörnchen', art: 'das Eichhörnchen', cards: [
    ['Es hat ein rotbraunes bis dunkelbraunes Fell.', 'Aussehen'],
    ['Sein buschiger Schwanz ist fast so lang wie sein Körper.', 'Aussehen'],
    ['Es frisst Nüsse, Bucheckern und Samen aus Zapfen.', 'Nahrung'],
    ['Manchmal frisst es auch Pilze und Beeren.', 'Nahrung'],
    ['Es lebt in Wäldern, Parks und großen Gärten.', 'Lebensraum'],
    ['Sein Nest im Baum heißt Kobel.', 'Lebensraum'],
    ['Es kann kopfüber einen Baumstamm hinunterlaufen.', 'Besonderes'],
    ['Es springt weit von Ast zu Ast.', 'Besonderes'],
  ] },
  maulwurf: { name: 'Maulwurf', art: 'der Maulwurf', cards: [
    ['Er hat ein schwarzes, samtweiches Fell.', 'Aussehen'],
    ['Seine Vorderpfoten sind breit wie Schaufeln.', 'Aussehen'],
    ['Er frisst am liebsten Regenwürmer.', 'Nahrung'],
    ['Er frisst auch Käferlarven und Schnecken.', 'Nahrung'],
    ['Er lebt unter der Erde in Wiesen, Feldern und Gärten.', 'Lebensraum'],
    ['Sein Nest liegt in einer Höhle unter der Erde.', 'Lebensraum'],
    ['Er sieht schlecht, aber er riecht und fühlt sehr gut.', 'Besonderes'],
    ['Er hält keinen Winterschlaf.', 'Besonderes'],
  ] },
  storch: { name: 'Storch', art: 'der Weißstorch', cards: [
    ['Sein Gefieder ist weiß, die großen Flügelfedern sind schwarz.', 'Aussehen'],
    ['Sein langer Schnabel und seine Beine sind rot.', 'Aussehen'],
    ['Er frisst Frösche, Mäuse und Regenwürmer.', 'Nahrung'],
    ['Er frisst auch Insekten und kleine Fische.', 'Nahrung'],
    ['Im Sommer lebt er bei uns in der Nähe von feuchten Wiesen und Teichen.', 'Lebensraum'],
    ['Sein Nest baut er auf Dächern, Kirchtürmen oder hohen Masten.', 'Lebensraum'],
    ['Er klappert laut mit dem Schnabel.', 'Besonderes'],
    ['Er kann lange segeln, ohne mit den Flügeln zu schlagen.', 'Besonderes'],
  ] },
};

/* ================================================================ G3-676 Ein Buch auswählen */
// invented books (titles, authors and blurbs are ours); kind: sach (a Sachbuch) | geschichte (a story)
const BUECHER = [
  { id: 'insel', kind: 'geschichte', genre: 'Abenteuer', title: 'Das Geheimnis der Nebelinsel', author: 'Ida Wolkenberg', pic: 'vehicles/sailboat', color: 'teal',
    blurb: 'Nach einem Sturm landet das Segelboot von Lea und ihrem Opa auf einer kleinen Insel. Dichter Nebel liegt über dem Strand. Da entdeckt Lea Fußspuren im Sand – dabei soll die Insel doch unbewohnt sein!' },
  { id: 'fuchs', kind: 'geschichte', genre: 'Tiergeschichte', title: 'Fridolin findet nach Hause', author: 'Paul Kieselstein', pic: 'forest creatures/fox', color: 'codeGreen',
    blurb: 'Der kleine Fuchs Fridolin hat sich in der großen Stadt verlaufen. Zwischen Autos, Mülltonnen und Straßenbahnen sucht er den Weg zurück in den Wald. Zum Glück trifft er die freche Taube Rosa.' },
  { id: 'krimi', kind: 'geschichte', genre: 'Detektivgeschichte', title: 'Wer hat die Trompete geklaut?', author: 'Mira Lindenbaum', pic: 'music/trumpet', color: 'codeRed',
    blurb: 'Kurz vor dem Schulkonzert ist die Trompete von Herrn Kaya verschwunden! Emil und Lina gründen ein Detektivbüro. Sie sammeln Spuren, befragen Zeugen und kommen dem Dieb auf die Schliche.' },
  { id: 'weltraum', kind: 'sach', genre: 'Sachbuch', title: 'Reise zu den Planeten', author: 'Tom Sternfeld', pic: 'space/saturn', color: 'codeBlue',
    blurb: 'Wie groß ist die Sonne? Warum leuchtet der Mond in der Nacht? Und wie schlafen Astronautinnen und Astronauten im All? Dieses Buch erklärt mit vielen Bildern, was im Weltraum los ist.' },
];
const INTERESSEN = ['Tiere', 'Abenteuer', 'Detektive', 'Weltraum', 'Sport', 'Freundschaft', 'lustige Geschichten', 'Sachbücher'];

/* ================================================================ G3-678 Das literarische Gespräch */
const GESPRAECH = {
  title: 'Der Zettel in der Eiche',
  text: [
    'Jeden Morgen ging Ella auf dem Schulweg an der alten Eiche vorbei. Eines Tages entdeckte sie im Stamm ein kleines Loch. Darin steckte ein zusammengefalteter Zettel. Vorsichtig zog Ella ihn heraus. „Wer das liest, ist mein Freund“, stand darauf in krummer Kinderschrift. Mehr nicht. Kein Name, keine Adresse.',
    'Ella dachte den ganzen Tag an den Zettel. Am nächsten Morgen steckte sie selbst einen Zettel in das Loch: „Hallo! Ich bin Ella. Wer bist du?“',
    'Am Tag darauf war ihr Zettel weg. An seiner Stelle lag ein bunter Stein, glatt und rund wie ein Ei. Ella sah sich um. Auf der Straße war niemand. Nur eine Krähe saß auf dem Zaun und schaute sie an.',
    'So ging es zwei Wochen lang. Ella schrieb Zettel, und jeden Morgen lag etwas Neues im Baum: eine Feder, ein Bild von einem Haus mit rotem Dach, ein kleines Boot aus Papier. Einmal schrieb Ella: „Danke für den Stein! Wohnst du hier in der Nähe?“ Doch auf diese Frage kam keine Antwort. Abends erzählte sie ihrem Bruder Max davon. „Vielleicht ist es ein Geist“, sagte Max und lachte.',
    'Dann kam ein Montag, an dem das Loch leer war. Auch am Dienstag lag nichts darin. Am Mittwoch fand Ella einen letzten Zettel. Die Schrift war krakelig, als hätte jemand sehr schnell geschrieben: „Wir ziehen weg. Pass gut auf den Baum auf.“',
    'Ella blieb lange vor der Eiche stehen. Auf der anderen Straßenseite parkte ein Umzugswagen vor einem Haus mit rotem Dach. Ein Junge trug gerade eine Kiste hinaus. Er blieb stehen und sah zu ihr herüber. Er hob die Hand, als wollte er winken. Dann ließ er sie wieder sinken. Ella holte den bunten Stein aus der Jackentasche. Sie wusste nicht, was sie tun sollte.',
  ],
  impulses: ['Was hat dich überrascht?', 'Welche Figur möchtest du sein und warum?', 'Was verstehst du nicht?', 'Wie könnte es weitergehen?'],
};

/* ================================================================ G3-679 Ein Brief an eine Figur */
const FIGUR = {
  title: 'Lotta liest vor',
  name: 'Lotta',
  text: [
    'Lotta liest für ihr Leben gern, am liebsten Geschichten über Drachen. Darum hat ihre Lehrerin Frau Yilmaz sie gefragt, ob sie beim Schulfest etwas vorlesen möchte. Lotta hat Ja gesagt. Sie hat ihre Lieblingsstelle ausgesucht und jeden Abend geübt, zuerst allein in ihrem Zimmer, dann vor Mama und ihrem kleinen Bruder.',
    'Jetzt ist Schulfest. Auf dem Schulhof stehen viele Stühle. Alle sind besetzt. Hinten stehen sogar noch Eltern und Großeltern. Lotta sitzt neben der Bühne und hält ihr Buch fest. Ihre Hände sind feucht. Ihr Herz klopft so laut, dass sie glaubt, alle könnten es hören. Ihre Freundin Emma drückt ihr die Hand. „Du schaffst das!“, flüstert sie. Lotta nickt, aber sie glaubt es nicht.',
    '„Gleich bist du dran“, flüstert Frau Yilmaz.',
    'Lotta schaut auf die vielen Leute. „Was ist, wenn ich mich verlese? Was ist, wenn alle lachen?“, denkt sie. Am liebsten würde sie weglaufen.',
    'Da sieht sie in der ersten Reihe ihren Opa. Er winkt ihr zu und zeigt mit dem Daumen nach oben. Lotta atmet tief ein und wieder aus. Dann steht sie auf und geht langsam zur Bühne. Ihre Stimme zittert ein bisschen, als sie anfängt: „Es war einmal ein Drache, der Angst vor dem Feuer hatte …“',
    'Nach den ersten Sätzen wird ihre Stimme fester. Am Ende klatschen alle laut. Lotta lächelt. Sie ist froh, dass sie nicht weggelaufen ist.',
  ],
  moment: 'Lotta sitzt neben der Bühne und ist gleich dran.',
  // feeling words at that moment: fit (the text shows it) / not (the text shows nothing of it at that moment)
  fit: ['ängstlich', 'aufgeregt', 'nervös', 'unsicher'],
  notFit: ['gelangweilt', 'wütend', 'müde'],
};

/* ================================================================ G3-681 Ein Kurzreferat */
const REFERAT = [
  { id: 'igel', topic: 'Der Igel', cards: [['Aussehen', 'etwa 6000 bis 8000 Stacheln, spitze Schnauze, kurze Beine'], ['Nahrung', 'Käfer, Regenwürmer, Schnecken'], ['Leben', 'nachts unterwegs, hält Winterschlaf'], ['Wusstest du schon?', 'Bei Gefahr rollt er sich zu einer Kugel zusammen.']] },
  { id: 'biene', topic: 'Die Honigbiene', cards: [['Aussehen', 'sechs Beine, vier Flügel, die Arbeiterinnen haben einen Stachel'], ['Leben', 'im Bienenstock, eine Königin und viele Tausend Arbeiterinnen'], ['Nahrung', 'Nektar und Blütenstaub'], ['Wusstest du schon?', 'Bienen bestäuben die Blüten. So wachsen Äpfel und Kirschen.']] },
  { id: 'mond', topic: 'Der Mond', cards: [['Wo?', 'Er kreist um die Erde, eine Runde dauert ungefähr einen Monat.'], ['Licht', 'Er leuchtet nicht selbst. Die Sonne strahlt ihn an.'], ['Oberfläche', 'Staub, Steine und viele Krater'], ['Wusstest du schon?', 'Im Jahr 1969 landeten die ersten Menschen auf dem Mond.']] },
];

/* ================================================================ G3-683 Ein Interview führen */
// sample questions: open (a W-word asks; the answer is more than ja or nein) | yesno (the verb stands first)
const INTERVIEW = {
  open: ['Seit wann arbeiten Sie an unserer Schule?', 'Was gefällt Ihnen an Ihrer Arbeit am besten?', 'Warum haben Sie diesen Beruf gewählt?', 'Was machen Sie morgens als Erstes?', 'Wo haben Sie Ihren Beruf gelernt?', 'Welche Aufgabe machen Sie am liebsten?', 'Wie sieht ein ganz normaler Tag bei Ihnen aus?'],
  yesno: ['Arbeiten Sie gern an unserer Schule?', 'Haben Sie Haustiere?', 'Müssen Sie früh aufstehen?', 'Kennen Sie alle Kinder mit Namen?', 'Ist Ihre Arbeit manchmal anstrengend?', 'Waren Sie früher auch an dieser Schule?', 'Trinken Sie gern Kaffee?'],
  // Stufe 1: five questions given (all open)
  given: ['Seit wann arbeiten Sie an unserer Schule?', 'Was machen Sie an einem ganz normalen Tag?', 'Was gefällt Ihnen an Ihrer Arbeit am besten?', 'Was ist für Sie manchmal schwierig?', 'Was wollten Sie als Kind einmal werden?'],
  // Stufe 2 and 3: eight question starters (the Sie-form)
  starters: ['Seit wann …?', 'Was gefällt Ihnen …?', 'Wie …?', 'Warum …?', 'Wo …?', 'Welche …?', 'Wann …?', 'Was …?'],
  persons: ['den Hausmeister', 'die Sekretärin', 'die Schulleiterin'],
};

/* ================================================================ G3-684 Geschichte, Gedicht oder Theaterstück? */
// one content three times: a story (paragraphs, speech marks), a poem (lines, stanzas, rhymes; no speech marks) and a
// scene (role names, stage directions in brackets; no speech marks). The gate derives every feature from the text.
// Stufe 3 of G3-684: two spoken sentences of the story, each as printed in it (the child writes them as play lines)
const DREI_TEXTE_REWRITE = ['„Was für ein schöner Vogel!“, rief der Fuchs.', '„Wenn du auch so schön singen kannst, bist du der König der Vögel!“, schmeichelte er.'];
const DREI_TEXTE = [
  { id: 'rabe', title: 'Der Fuchs und der Rabe',
    story: ['Ein Rabe saß auf einem Ast. Im Schnabel hielt er ein großes Stück Käse. Da kam ein Fuchs vorbei und roch den Käse.',
      '„Was für ein schöner Vogel!“, rief der Fuchs. „Wenn du auch so schön singen kannst, bist du der König der Vögel!“, schmeichelte er.',
      'Der Rabe war stolz und öffnete den Schnabel, um zu singen. Da fiel der Käse hinunter. Der Fuchs schnappte ihn und lief lachend davon.'],
    poem: [['Ein Rabe sitzt auf einem Ast,', 'den Käse hält er fest gefasst.', 'Da schleicht ein Fuchs zum Baum heran', 'und schaut den schwarzen Vogel an.'],
      ['Er lobt ihn sehr und schmeichelt fein,', 'ein König soll der Rabe sein.', 'Der Rabe fühlt sich stolz und groß', 'und krächzt ein lautes Liedchen los.'],
      ['Da fällt der Käse ihm hinab,', 'der Fuchs, der fängt ihn – schnipp und schnapp!', 'Er lacht und rennt in den Wald hinein.', 'Der Rabe sitzt nun da allein.']],
    // [role ('' = a stage direction alone), stage direction in the line (or ''), words]
    scene: [['', '', 'Ein Rabe sitzt auf einem Ast. Er hat ein Stück Käse im Schnabel. Ein Fuchs kommt.'],
      ['Fuchs', 'schaut hoch', 'Guten Tag, schöner Vogel! Deine Federn glänzen wunderbar.'],
      ['Rabe', 'stolz', 'Mmmh!'],
      ['Fuchs', '', 'Kannst du auch so schön singen? Bitte sing mir ein Lied vor!'],
      ['Rabe', 'öffnet den Schnabel', 'Kraaah!'],
      ['', '', 'Der Käse fällt hinunter. Der Fuchs schnappt ihn.'],
      ['Fuchs', 'lachend', 'Danke für den Käse! Glaub nicht jedem, der dich lobt.']] },
];
// the features of the table; the gate derives which text has which from the texts themselves
const MERKMALE = [
  ['absaetze', 'Absätze'], ['verse', 'Verse'], ['strophen', 'Strophen'], ['reime', 'Reime'],
  ['rollen', 'Rollennamen'], ['regie', 'Regieanweisungen in Klammern'], ['rede', 'Redezeichen „ “'],
];

/* ================================================================ G3-685 Gedichte untersuchen */
// a pair: a poem in Paarreim (aabb, no comparison) and one in Kreuzreim (abab) with a comparison with «wie» and a
// repetition; [lines] per stanza
const GEDICHTE = [
  { id: 'regen',
    paar: { title: 'Der Regentag', st: [['Es tropft und klopft am Fensterglas,', 'im Garten glänzt das nasse Gras.', 'Die Katze schaut ganz traurig raus,', 'heut bleibt sie lieber hier im Haus.'], ['Ich bau mir eine Höhle hier', 'aus Decken, Kissen und Papier.', 'Dann lese ich mein Lieblingsbuch', 'und kriege später noch Besuch.']] },
    kreuz: { title: 'Der Mond', st: [['Der Mond sieht durch das Fenster rein,', 'so rund wie eine Torte.', 'Er gibt der Nacht ein wenig Schein', 'und spricht ganz sanfte Worte.'], ['Schlaf ein, schlaf ein, du kleines Kind,', 'so flüstert er ganz leise.', 'Schlaf ein, schlaf ein, es singt der Wind', 'die alte Schlummerweise.']] },
    vergleich: 'so rund wie eine Torte', wiederholung: 'Schlaf ein, schlaf ein' },
  { id: 'wind',
    paar: { title: 'Der Frosch', st: [['Ein grüner Frosch sitzt auf dem Stein,', 'er hüpft ins Wasser, platsch, hinein.', 'Er taucht hinab zum tiefen Grund', 'und hält dabei ganz fest den Mund.'], ['Er schwimmt hinauf ins Sonnenlicht', 'und quakt ein lustiges Gedicht.', 'Die Enten schwimmen schnell herbei', 'und quaken mit: eins, zwei und drei!']] },
    kreuz: { title: 'Der Wind', st: [['Der Wind bläst um das ganze Haus,', 'so stark wie hundert Riesen.', 'Er pustet alle Kerzen aus', 'und tobt auf allen Wiesen.'], ['Huhu, huhu, so heult der Wind,', 'er lässt die Drachen steigen.', 'Huhu, huhu, die Blätter sind', 'ganz wild und tanzen einen Reigen.']] },
    vergleich: 'so stark wie hundert Riesen', wiederholung: 'Huhu, huhu',
    explain: 'Ein Reigen ist ein Tanz im Kreis.' },
];
// Stufe 3: the first two lines of a stanza in Kreuzreim, and the rhyme words that fit lines 3 and 4
const KREUZ_START = [
  { lines: ['Im Garten blüht ein Rosenstrauch,', 'die Bienen summen leise.'], words: [['auch', 'Bauch', 'Rauch', 'Schlauch'], ['Reise', 'Weise', 'Kreise', 'Meise']] },
  { lines: ['Am Himmel zieht ein Vogel hin,', 'er fliegt bis an das Meer.'], words: [['Sinn', 'drin', 'Kinn', 'bin'], ['schwer', 'mehr', 'leer', 'sehr']] },
];
const VERGLEICH_START = ['so schnell wie', 'so leise wie', 'so groß wie', 'so weich wie', 'so hell wie', 'so laut wie'];
// what the repetition does: the first is right (the others are plainly false)
const WIRKUNG = ['Man merkt sich das Gedicht leichter.', 'Das Gedicht wird kürzer.', 'Das Gedicht hat keine Reime mehr.'];

/* ================================================================ G3-686 Einen Text zum Vorlesen vorbereiten */
// the text with the pause marks of Stufe 1: «|» a short pause, «||» a long pause (they stand after the word they follow)
const VORLESEN = [
  { id: 'gewitter', title: 'Gewitter im Garten', figures: ['Mia', 'Paul'],
    // a Ja-Nein question of the text (the voice rises) and a word group the child must not split (both stand in the text)
    yesNo: '„Hast du das gehört?“', group: ['Die ersten Tropfen', 'trommeln'],
    text: 'Paul und seine Schwester Mia zelten im Garten. | Es ist schon dunkel. || Paul knipst die Taschenlampe an. | Das Licht zittert an der Zeltwand. || Plötzlich hören sie ein Grollen. || „Hast du das gehört?“, | flüstert Mia. | „Nur ein Gewitter“, | sagt Paul. | Aber seine Stimme klingt nicht sehr mutig. || Dann blitzt es. | Für einen Augenblick ist das ganze Zelt hell. | Es donnert laut. | Mia hält sich die Ohren zu. | „Ich will rein!“, | ruft sie. || Die ersten Tropfen trommeln auf das Zelt, | erst leise, | dann immer lauter. || Da geht die Terrassentür auf. | „Kommt schnell herein!“, | ruft Papa. || Drinnen ist es warm und trocken. | Papa macht Kakao. | Durch das Fenster sehen sie die Blitze. || „Eigentlich“, | sagt Mia, | „ist ein Gewitter von hier aus ganz schön.“ || Paul lacht. | „Morgen zelten wir wieder“, | sagt er. || „Aber nur, | wenn die Sonne scheint!“, | ruft Mia.' },
  { id: 'katze', title: 'Wo ist Minka?', figures: ['Oma', 'Jakob'],
    yesNo: '„Oma, hast du Minka gesehen?“', group: ['Die arme Minka', 'friert'],
    text: 'Jakob sucht seine Katze Minka. | Sie ist nicht im Körbchen. || „Minka!“, | ruft er laut. | Nichts. || Er schaut unter das Sofa, | hinter den Vorhang | und in den Schrank. || Keine Minka. || „Oma, | hast du Minka gesehen?“, | fragt Jakob. | Oma schüttelt den Kopf. | „Vielleicht ist sie draußen“, | sagt sie ruhig. || Jakob läuft in den Garten. | Es ist schon kalt. | Er ruft noch einmal, | diesmal ganz leise: | „Minka, | wo bist du?“ || Da hört er ein feines Miauen. | Es kommt aus der Garage! || Jakob öffnet die Tür. | Minka sitzt auf einem Karton und blinzelt ihn an. || „Da bist du ja!“, | ruft Jakob und nimmt sie auf den Arm. | Minka schnurrt. || Oma kommt mit einer Decke. | „Die arme Minka friert bestimmt“, | sagt sie. || Jakob trägt Minka ins Haus | und setzt sie in ihr Körbchen. || Dann holt er ihr ein Schälchen Futter.' },
];

/* ================================================================ G3-688 Standbilder */
const STANDBILD = [
  { id: 'schaukel', title: 'Streit um die Schaukel', roles: ['Ben', 'Ali', 'Lea'],
    scenes: [
      'In der Pause rennen Ben und Ali gleichzeitig zur Schaukel. Beide halten die Kette fest. „Ich war zuerst da!“, ruft Ben. „Nein, ich!“, ruft Ali. Lea steht daneben und hält sich die Hände vors Gesicht.',
      'Ali zieht an der Kette, Ben zieht auch. Plötzlich lässt Ben los. Ali fällt in den Sand und hält sich das Knie. Ben steht erschrocken da. Lea rennt zu Ali.',
      'Ben hilft Ali hoch. „Tut mir leid“, sagt er leise. Ali wischt sich die Tränen ab und lächelt. „Wir schaukeln einfach abwechselnd“, sagt Lea. Ben schubst Ali an, und Lea zählt bis zwanzig.',
    ] },
  { id: 'ausflug', title: 'Der verlorene Rucksack', roles: ['Nora', 'Tim', 'Frau Berg'],
    scenes: [
      'Die Klasse macht einen Ausflug in den Wald. Am Mittag will Nora ihr Brot essen. Doch ihr Rucksack ist weg! Nora steht mitten auf dem Weg und weint. Tim legt ihr die Hand auf die Schulter.',
      'Frau Berg, die Lehrerin, ruft alle zusammen. „Wir suchen zusammen“, sagt sie. Tim läuft voraus und schaut hinter jeden Busch. Nora hält Frau Berg an der Hand und sucht auf dem Boden.',
      'Plötzlich ruft Tim: „Hier ist er!“ Der Rucksack hängt an einem Ast am Bach. Nora jubelt und umarmt Tim. Frau Berg lacht und klatscht in die Hände.',
    ] },
];
const GEFUEHLSWOERTER = ['wütend', 'traurig', 'erschrocken', 'froh', 'ängstlich', 'stolz', 'neugierig', 'erleichtert'];

/* ================================================================ G3-689 Ein kleines Theaterstück */
// [role or '' for a stage direction, direction in the line (or ''), words]
const THEATER = {
  title: 'Der Löwe und die Maus',
  sub: 'Ein Theaterstück nach einer alten Fabel',
  roles: ['Erzählerin', 'Löwe', 'Maus', 'Jäger'],
  small: 'Jäger',
  lines: [
    ['', '', 'Ein Löwe schläft unter einem Baum aus Pappe.'],
    ['Erzählerin', '', 'Es ist ein heißer Tag in der Savanne. Der Löwe, der König der Tiere, macht ein Mittagsschläfchen.'],
    ['', '', 'Die Maus kommt herein. Sie trägt eine Nuss.'],
    ['Maus', '', 'Oh, eine Nuss! Die bringe ich nach Hause.'],
    ['', '', 'Die Maus läuft herum und stolpert über den Schwanz des Löwen.'],
    ['Löwe', 'wacht auf und brüllt', 'Wer weckt mich? Dich fresse ich zum Mittagessen!'],
    ['Maus', 'zittert', 'Bitte, lieber Löwe, lass mich laufen! Ich bin doch viel zu klein für ein Mittagessen. Eines Tages helfe ich dir auch.'],
    ['Löwe', 'lacht laut', 'Du? Du bist so klein! Wie willst du mir denn helfen? Na gut, lauf!'],
    ['', '', 'Die Maus rennt hinaus.'],
    ['Erzählerin', '', 'Ein paar Tage später kommt ein Jäger in die Savanne.'],
    ['', '', 'Der Jäger kommt herein. Er trägt ein Netz.'],
    ['Jäger', 'flüstert', 'Hier wohnt ein Löwe. Ich stelle ihm eine Falle.'],
    ['', '', 'Der Jäger legt das Netz auf den Boden und geht hinaus. Der Löwe kommt, tritt in das Netz und verfängt sich darin.'],
    ['Löwe', 'brüllt', 'Hilfe! Ich hänge fest! Je mehr ich zapple, desto fester wird das Netz. Wer hilft mir?'],
    ['', '', 'Die Maus kommt angerannt.'],
    ['Maus', '', 'Keine Angst, ich bin es, die kleine Maus. Ich helfe dir!'],
    ['', '', 'Die Maus nagt an den Knoten, bis ein großes Loch im Netz ist. Der Löwe kriecht heraus.'],
    ['Löwe', 'leise', 'Danke, kleine Maus. Du hast mir das Leben gerettet.'],
    ['Maus', 'stolz', 'Siehst du? Auch die Kleinen können den Großen helfen.'],
    ['', '', 'Löwe und Maus gehen zusammen hinaus. Der Jäger kommt zurück und sieht das kaputte Netz.'],
    ['Jäger', 'kratzt sich am Kopf', 'Ein großes Loch im Netz? Wer war das denn? Hier gibt es wohl keine Löwen mehr. Ich gehe nach Hause.'],
    ['', '', 'Der Jäger geht hinaus.'],
    ['Erzählerin', '', 'Von diesem Tag an sind der Löwe und die Maus die besten Freunde.'],
  ],
  props: ['Baum aus Pappe', 'Nuss', 'Netz'],
  notProps: ['Käse', 'Regenschirm', 'Ball', 'Eimer'],
};

/* ================================================================ G3-690 Lernlandkarte */
const INSELN = ['Gespräche', 'Wortarten und Sätze', 'Rechtschreiben und Wörterbuch', 'Erzählen und Berichten', 'Lesen', 'Vortragen und Theater'];

module.exports = { FLEDER, BIBER, HOERNCHEN, TEXTSORTEN, TEXTSORT_KINDS, QUELLEN, BRANCHES, FAKTEN, BUECHER, INTERESSEN, GESPRAECH, FIGUR, REFERAT, INTERVIEW,
  DREI_TEXTE, DREI_TEXTE_REWRITE, MERKMALE, GEDICHTE, KREUZ_START, VERGLEICH_START, WIRKUNG, VORLESEN, STANDBILD, GEFUEHLSWOERTER, THEATER, INSELN };

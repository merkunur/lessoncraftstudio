/**
 * data/literacy/vk-de-lit2.js — the bank of Batch DE-LIT-A2 (types/_shared/vk-de-lit2.js; Daily Teaching System G5b,
 * 2026-12-16): the 31 German Vorschule Deutsch lessons that had only an English page. Every text here is original German
 * written for Vorschulkinder (5-6) by the builder, except the traditional Kinderreime and the Grimm/Aesop tales, which
 * are public domain and named as such. The children do not read: every text is read aloud by the adult (it stands on the
 * adults' page "Für die Erwachsenen"); a word printed on the child's page is a label for the adult.
 *
 * Pictures are library colour pictures (theme/noun), each one looked at at print size (lcs-stage-d/stage-f/vorschule-de/
 * lit2/proto-new*.png). Refused after looking: around the house/hose (a ribbed vacuum tube, not a garden hose), christmas/
 * gingerbread (a gingerbread MAN: an English tale, not the Hänsel-und-Gretel house), around the house/glass (a wine glass),
 * easter/egg (a painted Easter egg), occupations/author (a man reading: not "who writes"), occupations/artist (a child at an
 * easel), apparel bw/shirt as "Hemd" (it is a Pulli; it is used as "Pulli"), apparel bw/sweatshirt (filled black), apparel
 * bw/coat (a trench coat), spring/nest (chicks with combs). Known bad library pictures never used: vehicles/fire_truck,
 * pets/hamster, the bird nests, pets/gerbil.
 *
 * Where one closed item could have two defensible answers, the entry lists what is kept off its row (`not`), so the row
 * has ONE right answer; the gate (qa/verify-de-lit-a2.js) checks it.
 */
'use strict';

/* ---------------------------------------------------------------- K-921 Mein Name */
const ABC = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', 'Ä', 'Ö', 'Ü'];

/* ---------------------------------------------------------------- K-922 Begrüßen, fragen, erzählen */
/** a situation (what the adult reads), its picture (or art: a drawing of vk-de-lit2-art.js), the fitting sayings and two
 * that do not fit (never one the picture could also call for: at a birthday cake, «Guten Appetit!» is kept off) */
const GREET = [
  { id: 'morgen', pic: 'weather/sun', sit: 'Du kommst morgens in den Kindergarten.', right: 'Guten Morgen!', wrong: ['Gute Nacht!', 'Guten Appetit!'] },
  { id: 'nacht', pic: 'weather/moon', sit: 'Am Abend gehst du ins Bett.', right: 'Gute Nacht!', wrong: ['Guten Morgen!', 'Herzlichen Glückwunsch!'] },
  { id: 'danke', pic: 'christmas/present', sit: 'Ein Kind schenkt dir ein kleines Geschenk.', right: 'Danke schön!', wrong: ['Gesundheit!', 'Gute Nacht!'] },
  { id: 'niesen', pic: 'hospital/tissue', sit: 'Ein Kind neben dir niest laut: „Hatschi!“', right: 'Gesundheit!', wrong: ['Guten Appetit!', 'Tschüss!'] },
  { id: 'essen', pic: 'kitchen tools/plate', sit: 'Alle sitzen am Tisch. Das Mittagessen fängt an.', right: 'Guten Appetit!', wrong: ['Gesundheit!', 'Gute Nacht!'] },
  { id: 'geburtstag', pic: 'bakery/cake', sit: 'Ein Kind hat heute Geburtstag.', right: 'Alles Gute zum Geburtstag!', wrong: ['Gute Besserung!', 'Gute Nacht!'] },
  { id: 'tschuess', pic: 'clothing/jacket', sit: 'Papa holt dich ab. Du ziehst deine Jacke an und gehst nach Hause.', right: 'Tschüss, bis morgen!', wrong: ['Guten Morgen!', 'Guten Appetit!'] },
  { id: 'bitte', pic: 'fruits/apple', sit: 'Ein Kind hat einen Apfel. Du möchtest gern ein Stück.', right: 'Darf ich bitte ein Stück haben?', wrong: ['Gib her!', 'Gute Nacht!'] },
  { id: 'neu', art: 'winken', artW: 'ein Kind winkt an der Tür', sit: 'Ein neues Kind kommt in deine Gruppe.', right: 'Hallo, ich heiße … Wie heißt du?', wrong: ['Geh weg!', 'Gute Besserung!'] },
  { id: 'krank', pic: 'hospital/thermometer', sit: 'Deine Freundin ist krank und hat Fieber.', right: 'Gute Besserung!', wrong: ['Herzlichen Glückwunsch!', 'Guten Appetit!'] },
  { id: 'entschuldigung', pic: 'body parts/foot', sit: 'Du bist aus Versehen einem Kind auf den Fuß getreten.', right: 'Entschuldigung!', wrong: ['Danke schön!', 'Guten Morgen!'] },
];

/* ---------------------------------------------------------------- K-923 Gesprächsregeln */
/** the three rules of the Morgenkreis: their sign and what the adult says */
const RULES = [
  { id: 'ohr', sign: 'body parts/ear', rule: 'Ich höre zu, wenn ein Kind erzählt.' },
  { id: 'hand', sign: 'body parts/hand', rule: 'Ich melde mich und warte, bis ich dran bin.' },
  { id: 'auge', sign: 'body parts/eye', rule: 'Ich schaue das Kind an, das spricht.' },
];
/** the scenes (drawn): keep = the rule is kept, break = the rule is not kept; rule = the rule the scene is about; also = a
 * second rule the scene breaks too (not listening), named on the adults' page as also right */
const SCENES = [
  { id: 'listen', keep: true, rule: 'ohr', say: 'Ein Kind erzählt. Das andere Kind hält die Hand ans Ohr und hört zu.' },
  { id: 'hand', keep: true, rule: 'hand', say: 'Ein Kind möchte etwas sagen. Es meldet sich und wartet.' },
  { id: 'look', keep: true, rule: 'auge', say: 'Ein Kind erzählt. Das andere Kind schaut es an.' },
  { id: 'interrupt', keep: false, rule: 'hand', also: 'ohr', say: 'Ein Kind erzählt. Das andere Kind redet einfach dazwischen.' },
  { id: 'away', keep: false, rule: 'auge', also: 'ohr', say: 'Ein Kind erzählt. Das andere Kind dreht sich weg.' },
  { id: 'toy', keep: false, rule: 'auge', also: 'ohr', say: 'Ein Kind erzählt. Das andere Kind spielt mit seinem Spielzeugauto und schaut nicht hin.' },
];

/* ---------------------------------------------------------------- K-924 Zuhören mit dem ganzen Körper */
/** a listening rule and its body part; easy = the sentence names the part, hard = it does not */
const BODY = [
  { id: 'auge', pic: 'body parts/eye', w: 'Augen', easy: ['Meine Augen schauen das Kind an, das erzählt.', 'Meine Augen sehen zu dem Kind, das gerade dran ist.'], hard: ['Ich schaue zu dem Kind, das gerade spricht.', 'Ich gucke nicht aus dem Fenster, sondern zu dem Kind, das erzählt.'] },
  { id: 'ohr', pic: 'body parts/ear', w: 'Ohren', easy: ['Meine Ohren hören gut zu.', 'Ich spitze meine Ohren wie ein Hase.'], hard: ['Ich höre genau, was das Kind sagt.', 'Danach kann ich sagen, was das Kind erzählt hat, weil ich alles gehört habe.'] },
  { id: 'mund', pic: 'body parts/lip', w: 'Mund', easy: ['Mein Mund ist still.', 'Mein Mund macht eine Pause, wenn ein anderes Kind spricht.'], hard: ['Ich rede nicht dazwischen.', 'Ich flüstere nicht mit dem Kind neben mir.'] },
  { id: 'hand', pic: 'body parts/hand', w: 'Hände', easy: ['Meine Hände liegen ruhig in meinem Schoß.', 'Meine Hände lassen die Spielsachen liegen.'], hard: ['Ich spiele nicht mit meinen Fingern.', 'Ich halte nichts fest und zupfe nicht am Kind neben mir.'] },
  { id: 'fuss', pic: 'body parts/foot', w: 'Füße', easy: ['Meine Füße stehen ruhig auf dem Boden.', 'Meine Füße zappeln nicht.'], hard: ['Ich trete nicht gegen den Stuhl vor mir.', 'Ich laufe nicht herum, ich bleibe auf meinem Platz.'] },
];

/* ---------------------------------------------------------------- K-925 Ein Buch von vorn bis hinten */
/** the parts of a book (drawn views) */
const BOOKPARTS = [
  { id: 'vorn', w: 'Titelbild (vorn)', ask: 'Wo ist das Titelbild? Es ist vorn auf dem Buch.', ask2: 'Wo siehst du, wie das Buch heißt? Dort ist auch ein großes Bild.' },
  { id: 'hinten', w: 'Rückseite', ask: 'Wo ist die Rückseite? Sie ist hinten auf dem Buch.', ask2: 'Wo steht ein kurzer Text, der verrät, worum es im Buch geht? Dort ist auch der Strichcode für die Kasse.' },
  { id: 'ruecken', w: 'Buchrücken', ask: 'Wo ist der Buchrücken? Er hält die Seiten zusammen. Wenn das Buch im Regal steht, siehst du nur ihn.', ask2: 'So steht das Buch im Regal. Welchen Teil vom Buch siehst du dann?' },
  { id: 'seiten', w: 'Seiten (aufgeschlagen)', ask: 'Wo sind die Seiten? Das Buch ist aufgeschlagen.', ask2: 'Wo kannst du die Geschichte lesen und die Bilder darin anschauen?' },
];
/** who makes a book: the pen writes the words, the brush paints the pictures */
const MAKERS = [
  { id: 'schreibt', pic: 'classroom/pencil', w: 'Stift: schreibt die Wörter', ask: 'Wer schreibt die Wörter? Die Autorin oder der Autor. Sie schreiben mit dem Stift.' },
  { id: 'malt', pic: 'around the house/brush', w: 'Pinsel: malt die Bilder', ask: 'Wer malt die Bilder? Die Illustratorin oder der Illustrator. Sie malen mit dem Pinsel.' },
];

/* ---------------------------------------------------------------- K-926 Ein neues Wort aus dem Bilderbuch */
/** a word the child may not know yet, its picture, a sentence from a picture book whose clue tells it; g = its group
 * (two words of one group never stand in one row: the clue would not tell them apart) */
const NEWWORD = [
  { w: 'Fernglas', pic: 'camping/binoculars', g: 'schauen', s: 'Mit dem Fernglas sieht die Försterin die Rehe ganz weit hinten am Waldrand.' },
  { w: 'Kompass', pic: 'camping/compass', g: 'wandern', s: 'Die Nadel vom Kompass zeigt immer nach Norden. So finden die Kinder den Weg.' },
  { w: 'Hängematte', pic: 'camping/hammock', g: 'liegen', s: 'Opa hängt die Hängematte zwischen zwei Bäume. Dann legt er sich hinein und schaukelt.' },
  { w: 'Stethoskop', pic: 'hospital/stethoscope', g: 'arzt', s: 'Die Ärztin steckt sich das Stethoskop in die Ohren. Damit hört sie, wie das Herz schlägt.' },
  { w: 'Thermometer', pic: 'hospital/thermometer', g: 'arzt', s: 'Mama misst mit dem Thermometer, ob Lina Fieber hat.' },
  { w: 'Krücken', pic: 'hospital/crutches', g: 'gehen', s: 'Paul hat sich das Bein gebrochen. Mit den Krücken kann er trotzdem gehen.' },
  { w: 'Rollstuhl', pic: 'hospital/wheelchair', g: 'gehen', s: 'Ella sitzt im Rollstuhl. Sie dreht die großen Räder mit den Händen und fährt los.' },
  { w: 'Globus', pic: 'classroom/globe', g: 'welt', s: 'Der Globus ist rund wie eine Kugel. Darauf sieht man alle Länder und Meere der Welt.' },
  { w: 'Waage', pic: 'post office/scale', g: 'messen', s: 'Der Mann in der Post legt das Paket auf die Waage. So sieht er, wie schwer es ist.' },
  { w: 'Akkordeon', pic: 'music/accordion', g: 'musik', s: 'Opa zieht das Akkordeon auseinander und drückt es wieder zusammen. Dazu drückt er auf die Tasten. So macht es Musik.' },
  { w: 'Harfe', pic: 'music/harp', g: 'musik', s: 'Die Harfe hat viele lange Saiten. Die Musikerin zupft sie mit den Fingern.' },
  { w: 'Xylophon', pic: 'music/xylophone', g: 'musik', s: 'Das Xylophon hat bunte Plättchen. Ben schlägt mit einem kleinen Stab darauf: pling, plong.' },
  { w: 'Vogelscheuche', pic: 'miscellaneous/scarecrow', g: 'feld', s: 'Auf dem Feld steht eine Vogelscheuche mit einem alten Hut. Sie soll die Vögel verjagen.' },
  { w: 'Iglu', pic: 'winter/igloo', g: 'haus', s: 'Die Kinder bauen aus Schneeblöcken ein Iglu. Drinnen ist es ganz still.' },
  { w: 'Kehrschaufel', pic: 'around the house/dustpan', g: 'putzen', s: 'Die Krümel liegen auf dem Boden. Lotta fegt sie mit dem Handfeger auf die Kehrschaufel.' },
  { w: 'Bügeleisen', pic: 'around the house/iron', g: 'putzen', s: 'Die Bluse ist ganz zerknittert. Mit dem heißen Bügeleisen macht Oma sie wieder glatt.' },
  { w: 'Tannenzapfen', pic: 'miscellaneous/pinecone', g: 'wald', s: 'Unter der Fichte liegt ein Tannenzapfen. Das Eichhörnchen knabbert ihn ab und holt sich die Samen heraus.' },
  { w: 'Eichel', pic: 'miscellaneous/acorn', g: 'wald', s: 'Unter der großen Eiche liegen viele Eicheln. Sie haben ein kleines Hütchen auf.' },
  { w: 'Brücke', pic: 'miscellaneous/bridge', g: 'weg', s: 'Über die Brücke kommen die Kinder trocken über den Bach.' },
  { w: 'Trage', pic: 'hospital/stretcher', g: 'arzt', s: 'Die Sanitäter legen den Mann auf die Trage. Dann schieben sie ihn in den Krankenwagen.' },
  { w: 'Posaune', pic: 'music/trombone', g: 'musik', s: 'Bei der Posaune schiebt der Musiker ein langes Rohr vor und zurück. Dabei bläst er hinein.' },
];

/* ---------------------------------------------------------------- K-927 Die Erzählhand */
/** the fingers of the Erzählhand (thumb first) */
const HAND = [
  { id: 'wer', q: 'Wer war dabei?', sym: 'person' },
  { id: 'wo', q: 'Wo war das?', sym: 'haus' },
  { id: 'wann', q: 'Wann war das?', sym: 'sonnemond' },
  { id: 'was', q: 'Was ist passiert?', sym: 'ausruf' },
  { id: 'wie', q: 'Wie hat es dir gefallen?', sym: 'herz' },
];
/** the ideas strip (what to tell about) */
const TELL = [
  { w: 'Spielplatz', pic: 'toys/slide' }, { w: 'Geburtstag', pic: 'bakery/cake' }, { w: 'Schnee', pic: 'christmas/snowman' },
  { w: 'Ausflug', pic: 'vehicles/bus' }, { w: 'Tiere', pic: 'pets/dog' }, { w: 'Fahrrad fahren', pic: 'vehicles/bicycle' },
  { w: 'Drachen steigen lassen', pic: 'toys/kite' }, { w: 'Backen', pic: 'activities/baking' },
];

/* ---------------------------------------------------------------- K-928 Ich zeige und erzähle (Rätsel) */
/** a riddle: its clues (the adult reads them one by one), the answer, and the pictures that fit SOME clue but not all
 * (each one breaks at least one clue; never a thing that fits every clue) */
const RIDDLE = [
  { w: 'Apfel', pic: 'fruits/apple', clues: ['Es ist rund.', 'Es ist rot.', 'Man kann es essen.'], near: [['Ball', 'toys/ball'], ['Zitrone', 'fruits/lemon'], ['Banane', 'fruits/banana']] },
  { w: 'Banane', pic: 'fruits/banana', clues: ['Es ist gelb.', 'Es ist krumm.', 'Man schält es und isst es.'], near: [['Zitrone', 'fruits/lemon'], ['Gurke', 'vegetables/cucumber'], ['Mais', 'vegetables/corn']] },
  { w: 'Kissen', pic: 'around the house/pillow', clues: ['Es ist weich.', 'Es liegt im Bett.', 'Darauf legst du deinen Kopf, wenn du schläfst.'], near: [['Teddy', 'toys/teddy_bear'], ['Schal', 'accessories/scarf'], ['Buch', 'classroom/book']] },
  { w: 'Biene', pic: 'insects and bugs/bee', clues: ['Es hat Flügel.', 'Es summt.', 'Es macht Honig.'], near: [['Schmetterling', 'forest creatures/butterfly'], ['Vogel', 'Things That Fly/bird'], ['Marienkäfer', 'forest creatures/ladybug']] },
  { w: 'Eis', pic: 'desserts and sweets/ice_cream', clues: ['Es ist kalt.', 'Es ist süß.', 'Es schmilzt in der Sonne.'], near: [['Schneemann', 'christmas/snowman'], ['Kuchen', 'bakery/cake'], ['Honig', 'breakfast/honey']] },
  { w: 'Giraffe', pic: 'zoo animals/giraffe', clues: ['Es ist ein Tier.', 'Es hat Flecken.', 'Es hat einen ganz langen Hals.'], near: [['Leopard', 'zoo animals/leopard'], ['Zebra', 'zoo animals/zebra'], ['Elefant', 'zoo animals/elephant']] },
  { w: 'Karotte', pic: 'vegetables/carrot', clues: ['Es ist orange.', 'Es ist lang und spitz.', 'Es wächst in der Erde. Hasen fressen es gern.'], near: [['Kürbis', 'vegetables/pumpkin'], ['Bleistift', 'classroom/pencil'], ['Gurke', 'vegetables/cucumber']] },
  { w: 'Schnecke', pic: 'forest creatures/snail', clues: ['Es ist ein Tier.', 'Es ist ganz langsam.', 'Es trägt sein Haus auf dem Rücken.'], near: [['Regenwurm', 'forest creatures/earthworm'], ['Raupe', 'forest creatures/caterpillar'], ['Igel', 'forest creatures/hedgehog']] },
  { w: 'Regenschirm', pic: 'accessories/umbrella', clues: ['Man hält es in der Hand.', 'Man kann es aufspannen.', 'Es hält dich trocken, wenn es regnet.'], near: [['Taschenlampe', 'camping/flashlight'], ['Drachen', 'toys/kite'], ['Gießkanne', 'spring/watering_can']] },
  { w: 'Uhr', pic: 'around the house/clock', clues: ['Es ist rund.', 'Es hat Zeiger.', 'Es tickt und zeigt, wie spät es ist.'], near: [['Kompass', 'camping/compass'], ['Teller', 'kitchen tools/plate'], ['Ball', 'toys/ball']] },
  { w: 'Schaukel', pic: 'toys/swing', clues: ['Sie ist auf dem Spielplatz.', 'Sie hängt an zwei Seilen oder Ketten.', 'Du setzt dich darauf und fliegst hin und her.'], near: [['Rutsche', 'toys/slide'], ['Sandkasten', 'toys/sandbox'], ['Hängematte', 'camping/hammock']] },
  { w: 'Taschenlampe', pic: 'camping/flashlight', clues: ['Man hält sie in der Hand.', 'Sie macht Licht.', 'Man knipst sie an, wenn es im Zelt dunkel ist.'], near: [['Sonne', 'weather/sun'], ['Regenschirm', 'accessories/umbrella'], ['Kerze', 'christmas/candle']] },
];

/* ---------------------------------------------------------------- K-929 Fragen, antworten, nachfragen */
/** what a child tells, a question that keeps to the topic, and questions that leave it */
const TALK = [
  { pic: 'pets/dog', says: 'Ich habe einen Hund.', fit: 'Wie heißt dein Hund?', off: ['Magst du Nudeln?', 'Hast du eine Schaukel?'] },
  { pic: 'bakery/cake', says: 'Ich hatte gestern Geburtstag.', fit: 'Was hast du geschenkt bekommen?', off: ['Wo ist meine Mütze?', 'Kannst du pfeifen?'] },
  { pic: 'christmas/snowman', says: 'Ich habe einen Schneemann gebaut.', fit: 'Wie groß war dein Schneemann?', off: ['Hast du eine Katze?', 'Was isst du gern?'] },
  { pic: 'activities/swimming', says: 'Ich war am Wochenende im Schwimmbad.', fit: 'Bist du ins Wasser gesprungen?', off: ['Wie heißt deine Puppe?', 'Malst du gern?'] },
  { pic: 'winter/sled', says: 'Wir sind Schlitten gefahren.', fit: 'Wo seid ihr Schlitten gefahren?', off: ['Wie alt ist dein Bruder?', 'Magst du Bananen?'] },
  { pic: 'vehicles/bicycle', says: 'Ich habe ein neues Fahrrad.', fit: 'Welche Farbe hat dein Fahrrad?', off: ['Wo wohnt deine Oma?', 'Hast du Hunger?'] },
  { pic: 'pets/cat', says: 'Unsere Katze hat Junge bekommen.', fit: 'Wie viele Kätzchen sind es?', off: ['Spielst du Fußball?', 'Was ziehst du morgen an?'] },
  { pic: 'zoo animals/elephant', says: 'Ich war mit Oma im Zoo.', fit: 'Welche Tiere habt ihr gesehen?', off: ['Hast du ein Fahrrad?', 'Was gibt es heute zum Mittagessen?'] },
  { pic: 'toys/dinosaur', says: 'Ich habe ein Buch über Dinosaurier.', fit: 'Welcher Dinosaurier gefällt dir am besten?', off: ['Gehst du gern schwimmen?', 'Wann kommt dein Papa?'] },
  { pic: 'breakfast/pancake', says: 'Wir haben heute Pfannkuchen gebacken.', fit: 'Was war auf deinem Pfannkuchen?', off: ['Hast du einen Hund?', 'Wie heißt dein Kuscheltier?'] },
];

/* ---------------------------------------------------------------- K-930 Leise Stimme, laute Stimme */
/** a situation, its picture and the voice that fits: 1 Flüsterstimme, 2 Zimmerstimme (normal), 3 laute Stimme (draußen) */
const VOICE = [
  { pic: 'toys/baby', sit: 'Das Baby schläft. Du willst Mama etwas sagen.', v: 1 },
  { pic: 'around the house/bed', sit: 'Im Ruheraum schlafen noch Kinder. Du willst etwas sagen.', v: 1 },
  { pic: 'body parts/ear', sit: 'Du sagst deiner Freundin ein Geheimnis ins Ohr.', v: 1 },
  { pic: 'around the house/bookshelf', sit: 'In der Bücherei schauen andere Kinder ganz still Bücher an.', v: 1 },
  { pic: 'activities/soccer', sit: 'Du spielst draußen Fußball und rufst: „Hierher!“', v: 3 },
  { pic: 'activities/playground', sit: 'Dein Freund ist ganz hinten auf dem Spielplatz. Du rufst ihn zum Essen.', v: 3 },
  { pic: 'toys/kite', sit: 'Auf der großen Wiese rufst du deinem Papa zu: „Lass den Drachen steigen!“', v: 3 },
  { pic: 'kitchen tools/plate', sit: 'Du erzählst beim Frühstück am Tisch, was du gestern gemacht hast.', v: 2 },
  { pic: 'classroom/chair', sit: 'Im Stuhlkreis erzählst du von deinem Wochenende.', v: 2 },
  { pic: 'around the house/telephone', sit: 'Du telefonierst mit Oma.', v: 2 },
  { pic: 'toys/blocks', sit: 'Du baust mit einem Kind einen Turm und sagst ihm, welcher Stein als Nächstes kommt.', v: 2 },
];

/* ---------------------------------------------------------------- K-931 Ich fühle mich …, weil … */
/** feelings (the LIT-A pictures; zzz: the face gets the sleep letters, so "müde" is not read as sad or ill) */
const FEEL = { froehlich: { w: 'fröhlich', pic: 'emotions/happy' }, traurig: { w: 'traurig', pic: 'emotions/sad' }, wuetend: { w: 'wütend', pic: 'emotions/angry' }, aengstlich: { w: 'ängstlich', pic: 'emotions/scared' }, ueberrascht: { w: 'überrascht', pic: 'emotions/surprised' }, muede: { w: 'müde', pic: 'emotions/tired', zzz: 1 } };
/** "Ich fühle mich …, weil …": the feeling that fits and the feelings that may stand beside it (none of them fits); the
 * picture shows the cause (dropped: the ice cream lies upside down on the ground, drawn round the library picture) */
const WEIL = [
  { id: 'geburtstag', pic: 'bakery/cake', weil: 'weil ich heute Geburtstag habe', f: 'froehlich', non: ['traurig', 'wuetend', 'aengstlich', 'muede'] },
  { id: 'zoo', pic: 'zoo animals/elephant', weil: 'weil wir heute in den Zoo fahren', f: 'froehlich', non: ['traurig', 'wuetend', 'aengstlich', 'muede'] },
  { id: 'eis', pic: 'desserts and sweets/ice_cream', dropped: 1, weil: 'weil mein Eis auf den Boden gefallen ist', f: 'traurig', non: ['froehlich', 'aengstlich', 'muede'] },
  { id: 'krank', pic: 'hospital/thermometer', weil: 'weil meine Freundin krank ist und ich heute ohne sie spielen muss', f: 'traurig', non: ['froehlich', 'aengstlich', 'muede', 'ueberrascht'] },
  { id: 'schaufel', pic: 'toys/shovel', weil: 'weil mir ein Kind einfach meine Schaufel weggenommen hat', f: 'wuetend', non: ['froehlich', 'aengstlich', 'muede'] },
  { id: 'turm', pic: 'toys/blocks', weil: 'weil ein Kind meinen Turm mit Absicht umgeworfen hat', f: 'wuetend', non: ['froehlich', 'aengstlich', 'muede'] },
  { id: 'gewitter', pic: 'weather/thunderstorm', weil: 'weil es draußen ganz laut donnert und blitzt', f: 'aengstlich', non: ['froehlich', 'traurig', 'wuetend', 'muede'] },
  { id: 'spinne', pic: 'insects and bugs/spider', weil: 'weil eine große Spinne an der Wand neben meinem Bett krabbelt', f: 'aengstlich', non: ['froehlich', 'traurig', 'wuetend', 'muede'] },
  { id: 'bett', pic: 'around the house/bed', weil: 'weil es schon spät ist und mir die Augen zufallen', f: 'muede', non: ['froehlich', 'traurig', 'wuetend', 'aengstlich'] },
  { id: 'frueh', pic: 'around the house/clock', weil: 'weil ich heute ganz früh aufstehen musste und dauernd gähne', f: 'muede', non: ['froehlich', 'traurig', 'wuetend', 'aengstlich'] },
];

/* ---------------------------------------------------------------- K-932 Wer kann mir helfen? */
const HELPER = {
  feuerwehr: { w: 'Feuerwehrfrau oder Feuerwehrmann', pic: 'occupations/firefighter' },
  arzt: { w: 'Ärztin oder Arzt', pic: 'occupations/doctor' },
  tierarzt: { w: 'Tierärztin oder Tierarzt', pic: 'occupations/veterinarian' },
  erzieherin: { w: 'Erzieherin oder Erzieher', pic: 'occupations/teacher' },
  friseur: { w: 'Friseurin oder Friseur', pic: 'occupations/barber' },
  baecker: { w: 'Bäckerin oder Bäcker', pic: 'occupations/baker' },
  paket: { w: 'Paketbotin oder Paketbote', pic: 'occupations/mail_carrier' },
  polizei: { w: 'Polizistin oder Polizist', pic: 'occupations/police_officer' },
};
/** a need, who helps, and who is kept off the row (could be defended: never the Erzieherin beside the doctor, the fire
 * brigade or the police); q = the question when it is not "Wer hilft dir?"; tip = the safety line on the adults' page */
const HELP = [
  { sit: 'In einem Haus brennt es.', h: 'feuerwehr', not: ['polizei', 'erzieherin'], tip: 'feuer' },
  { sit: 'Du hast Fieber und Husten.', h: 'arzt', not: ['tierarzt', 'erzieherin'] },
  { sit: 'Dein Hund hat sich die Pfote verletzt.', h: 'tierarzt', not: ['arzt'] },
  { sit: 'Im Kindergarten bekommst du deinen Reißverschluss nicht zu.', h: 'erzieherin', not: [] },
  { sit: 'Deine Haare sind so lang, dass sie dir in die Augen hängen.', h: 'friseur', not: [] },
  { sit: 'Ihr braucht frische Brötchen zum Frühstück.', q: 'Wer hilft euch?', h: 'baecker', not: [] },
  { sit: 'Oma hat dir ein Paket geschickt.', q: 'Wer bringt es zu dir?', h: 'paket', not: [] },
  { sit: 'Du hast in der Stadt auf dem Markt deine Mama verloren und findest sie nicht mehr.', h: 'polizei', not: ['erzieherin', 'baecker', 'feuerwehr'], tip: 'verloren' },
  { sit: 'Du bist draußen im Kita-Garten hingefallen und hast dir das Knie aufgeschlagen.', h: 'erzieherin', not: ['arzt'] },
];
/** how to ask: a polite way and a rude way (thumbs) */
/** the safety lines of the adults' page ("Gut zu wissen"), printed when a row of that kind is on the page */
const HELP_TIPS = { feuer: 'Bei Feuer: sofort weggehen und einem Erwachsenen Bescheid sagen. Der Erwachsene ruft 112.', verloren: 'Wer seine Mama verloren hat, bleibt, wo er ist, und fragt eine Polizistin, einen Polizisten oder eine Mutter mit Kindern. Im Geschäft: an der Kasse fragen.' };
const ASK = { polite: ['Kannst du mir bitte helfen?', 'Entschuldigung, ich brauche Hilfe. Hilfst du mir bitte?', 'Kannst du mir bitte zeigen, wie das geht?'], rude: ['Los, mach das jetzt!', 'Gib her, ich will das sofort!', 'Mach du das, ich hab keine Lust!'] };

/* ---------------------------------------------------------------- K-933 Mal-Diktat (black-and-white pictures only) */
const CLOTHES = [
  { w: 'Kappe', art: 'die Kappe', pic: 'apparel bw/cap', head: 1 },
  { w: 'Mütze', art: 'die Mütze', pic: 'apparel bw/hat_2', head: 1 },
  { w: 'Hut', art: 'den Hut', pic: 'apparel bw/hat', head: 1 },
  { w: 'Stiefel', art: 'die Stiefel', pic: 'apparel bw/boots' },
  { w: 'Kleid', art: 'das Kleid', pic: 'apparel bw/dress' },
  { w: 'Handschuhe', art: 'die Handschuhe', pic: 'apparel bw/mittens' },
  { w: 'Jacke', art: 'die Jacke', pic: 'apparel bw/jacket' },
  { w: 'kurze Hose', art: 'die kurze Hose', pic: 'apparel bw/shorts' },
  { w: 'Pulli', art: 'den Pulli', pic: 'apparel bw/shirt' },
  { w: 'Socke', art: 'die Socke', pic: 'apparel bw/sock' },
  { w: 'T-Shirt', art: 'das T-Shirt', pic: 'apparel bw/t-shirt' },
  { w: 'Schal', art: 'den Schal', pic: 'apparel bw/scarf_2' },
];
const COLOURS = ['rot', 'blau', 'gelb', 'grün', 'braun', 'orange'];
/** level 3: what to draw into the scene (house, tree, sky, ground) */
const SCENE_TASKS = [
  { t: 'Male oben in den Himmel eine gelbe Sonne.', lw: 'oben' },
  { t: 'Male die Tür vom Haus braun an.' },
  { t: 'Male das Dach rot an.' },
  { t: 'Male unter den Baum eine Blume.', lw: 'unter' },
  { t: 'Male neben das Haus einen Ball.', lw: 'neben' },
  { t: 'Male in das Fenster eine Katze.', lw: 'in' },
  { t: 'Male über das Haus eine Wolke.', lw: 'über' },
  { t: 'Male die Blätter vom Baum grün an.' },
  { t: 'Male auf die Wiese einen Weg zur Tür.', lw: 'auf' },
];
const LAGEWORT_ORDER = ['oben', 'unter', 'neben', 'über', 'in', 'auf'];
/** level 2: the colour of a stripe ("einen roten Streifen"), the four whose ending is plain */
const STRIPE = ['rot', 'blau', 'gelb', 'grün'];

/* ---------------------------------------------------------------- K-934 Hör zu und tu es: Schritt für Schritt */
/** easy picture words for the rows */
const STEPPICS = [
  { w: 'Hund', art: 'den Hund', pic: 'pets/dog' }, { w: 'Katze', art: 'die Katze', pic: 'pets/cat' }, { w: 'Ente', art: 'die Ente', pic: 'farm animals/duck' },
  { w: 'Ball', art: 'den Ball', pic: 'toys/ball' }, { w: 'Auto', art: 'das Auto', pic: 'toys/car' }, { w: 'Apfel', art: 'den Apfel', pic: 'fruits/apple' },
  { w: 'Banane', art: 'die Banane', pic: 'fruits/banana' }, { w: 'Fisch', art: 'den Fisch', pic: 'ocean life/fish' }, { w: 'Kuh', art: 'die Kuh', pic: 'farm animals/cow' },
  { w: 'Schwein', art: 'das Schwein', pic: 'farm animals/pig' }, { w: 'Puppe', art: 'die Puppe', pic: 'toys/doll' }, { w: 'Bus', art: 'den Bus', pic: 'vehicles/bus' },
  { w: 'Sonne', art: 'die Sonne', pic: 'weather/sun' }, { w: 'Mond', art: 'den Mond', pic: 'weather/moon' }, { w: 'Schaf', art: 'das Schaf', pic: 'farm animals/sheep' },
  { w: 'Eimer', art: 'den Eimer', pic: 'toys/bucket' }, { w: 'Schaukel', art: 'die Schaukel', pic: 'toys/swing' }, { w: 'Regenschirm', art: 'den Regenschirm', pic: 'accessories/umbrella' },
  { w: 'Vogel', art: 'den Vogel', pic: 'Things That Fly/bird' }, { w: 'Zitrone', art: 'die Zitrone', pic: 'fruits/lemon' }, { w: 'Schneemann', art: 'den Schneemann', pic: 'christmas/snowman' },
  { w: 'Drachen', art: 'den Drachen', pic: 'toys/kite' }, { w: 'Uhr', art: 'die Uhr', pic: 'around the house/clock' }, { w: 'Bär', art: 'den Bären', pic: 'forest creatures/bear' },
];
/** the marks: what the adult says (with the article in the accusative), the mark id */
const MARKS = [
  { id: 'kreis', say: (a) => `kreist du ${a} ein` },
  { id: 'kreuz', say: (a) => `malst du ein Kreuz auf ${a}` },
  { id: 'strich', say: (a) => `malst du einen Strich unter ${a}` },
  { id: 'punkt', say: (a) => `malst du einen Punkt in das Kästchen unter ${a.replace(/^den /, 'dem ').replace(/^die /, 'der ').replace(/^das /, 'dem ')}` },
];

/* ---------------------------------------------------------------- K-935 Gehen, schleichen, hüpfen */
const MOVERS = {
  vogel: 'Things That Fly/bird', fisch: 'ocean life/fish', frosch: 'pets/frog', schnecke: 'forest creatures/snail', ente: 'farm animals/duck',
  elefant: 'zoo animals/elephant', pferd: 'farm animals/horse', schlange: 'zoo animals/snake', katze: 'pets/cat', kaenguru: 'zoo animals/kangaroo',
  schmetterling: 'forest creatures/butterfly', raupe: 'forest creatures/caterpillar', schildkroete: 'animals/turtle', biene: 'insects and bugs/bee', hund: 'pets/dog',
  eichhoernchen: 'forest creatures/squirrel',
};
/** the German noun of every animal above (printed in the Lösungen) */
const MOVER_W = {
  vogel: 'Vogel', fisch: 'Fisch', frosch: 'Frosch', schnecke: 'Schnecke', ente: 'Ente', elefant: 'Elefant', pferd: 'Pferd', schlange: 'Schlange', katze: 'Katze', kaenguru: 'Känguru',
  schmetterling: 'Schmetterling', raupe: 'Raupe', schildkroete: 'Schildkröte', biene: 'Biene', hund: 'Hund', eichhoernchen: 'Eichhörnchen',
};
/** a verb of moving: who does it, who also does it (never on its row), its level (1 easy … 3 hard) */
const VERBS = [
  { v: 'fliegen', say: 'Welches Tier fliegt?', who: 'vogel', also: ['schmetterling', 'biene', 'ente'], lv: 1 },
  { v: 'schwimmen', say: 'Welches Tier lebt im Wasser und schwimmt?', who: 'fisch', also: ['ente', 'frosch', 'schildkroete', 'schlange', 'hund', 'elefant', 'pferd'], lv: 1 },
  { v: 'hüpfen', say: 'Welches Tier hüpft?', who: 'frosch', also: ['kaenguru', 'vogel', 'eichhoernchen'], lv: 1 },
  { v: 'kriechen', say: 'Welches Tier kriecht ganz langsam?', who: 'schnecke', also: ['raupe', 'schlange', 'schildkroete'], lv: 1 },
  { v: 'watscheln', say: 'Welches Tier watschelt?', who: 'ente', also: [], lv: 2 },
  { v: 'stampfen', say: 'Welches Tier stampft schwer auf den Boden?', who: 'elefant', also: ['pferd'], lv: 2 },
  { v: 'galoppieren', say: 'Welches Tier galoppiert?', who: 'pferd', also: ['hund'], lv: 2 },
  { v: 'klettern', say: 'Welches Tier klettert flink den Baum hinauf?', who: 'eichhoernchen', also: ['katze', 'raupe', 'schnecke', 'schlange'], lv: 2 },
  { v: 'schleichen', say: 'Welches Tier schleicht ganz leise?', who: 'katze', also: ['schlange', 'hund'], lv: 3 },
  { v: 'sich schlängeln', say: 'Welches Tier schlängelt sich?', who: 'schlange', also: ['raupe'], lv: 3 },
  { v: 'flattern', say: 'Welches Tier flattert von Blüte zu Blüte?', who: 'schmetterling', also: ['vogel', 'biene', 'ente'], lv: 3 },
  { v: 'springen', say: 'Welches Tier springt mit großen Sätzen?', who: 'kaenguru', also: ['frosch', 'katze', 'pferd', 'hund', 'eichhoernchen'], lv: 3 },
];

/* ---------------------------------------------------------------- K-936 Leise und laute Dinge */
/** laut / leise: things that make a loud or a quiet sound (art: = a drawing of vk-de-lit2-art.js); weich / hart */
const SORT = {
  laut: [['Trommel', 'music/drum'], ['Trompete', 'music/trumpet'], ['Flugzeug', 'vehicles/airplane'], ['Motorrad', 'vehicles/motorcycle'], ['Mixer', 'around the house/blender'], ['Hubschrauber', 'vehicles/helicopter'], ['Gewitter', 'weather/thunderstorm']],
  leise: [['Feder', 'easter/feather'], ['Schmetterling', 'forest creatures/butterfly'], ['Schnecke', 'forest creatures/snail'], ['Katze', 'pets/cat'], ['Uhr', 'around the house/clock'], ['Flüstern', 'art:fluestern']],
  weich: [['Kissen', 'around the house/pillow'], ['Teddy', 'toys/teddy_bear'], ['Schal', 'accessories/scarf'], ['Mütze', 'winter/hat'], ['Feder', 'easter/feather']],
  hart: [['Hammer', 'around the house/hammer'], ['Topf', 'kitchen tools/pot'], ['Bauklötze', 'toys/blocks'], ['Schere', 'classroom/scissors'], ['Teller', 'kitchen tools/plate']],
};

/* ---------------------------------------------------------------- K-937 Sag mehr: die Satzbaustelle */
const BUILD = {
  wer: [['der Hund', 'pets/dog'], ['die Katze', 'pets/cat'], ['die Ente', 'farm animals/duck'], ['der Igel', 'forest creatures/hedgehog'], ['das Schwein', 'farm animals/pig'], ['der Bär', 'forest creatures/bear']],
  womit: [['mit dem Ball', 'toys/ball'], ['mit der Puppe', 'toys/doll'], ['mit dem Auto', 'toys/car'], ['mit dem Drachen', 'toys/kite'], ['mit dem Eimer', 'toys/bucket'], ['mit den Bauklötzen', 'toys/blocks']],
  wo: [['im Garten', 'spring/garden'], ['auf dem Spielplatz', 'activities/playground'], ['am Strand', 'beach/sandcastle'], ['im Wald', 'camping/forest'], ['unter dem Baum', 'tree/oak']],
  wann: [['am Tag', 'weather/sun'], ['in der Nacht', 'weather/moon'], ['im Regen', 'spring/rain'], ['im Herbst', 'miscellaneous/leaf']],
};

/* ---------------------------------------------------------------- K-938 Bilderbuch, Gedicht oder Sachbuch? */
/** short pieces (original) of four kinds; the adult reads one, the child circles its kind */
const KINDS = [
  { id: 'geschichte', w: 'Geschichte' }, { id: 'sachbuch', w: 'Sachbuch' }, { id: 'gedicht', w: 'Gedicht' }, { id: 'rezept', w: 'Rezept' },
];
const PIECES = {
  geschichte: [
    'Der kleine Bär konnte nicht einschlafen. Er zählte die Sterne am Himmel. Bei drei war er immer noch wach …',
    'Lotta hatte ein rotes Fahrrad. Eines Morgens war es weg. Wer hatte es nur genommen?',
    'Die Maus Frieda wohnte in einem alten Stiefel. Eines Tages klopfte es an ihre Tür.',
    'Als Opa Karl in den Garten kam, saß ein kleiner Igel in seiner Gießkanne. „Na, wer bist denn du?“, fragte Opa.',
    'Tim und Ella bauten eine Höhle aus Decken. Plötzlich hörten sie ein Kratzen. Was war das?',
  ],
  sachbuch: [
    'Igel fressen Käfer, Würmer und Schnecken. Im Winter halten sie Winterschlaf.',
    'Bienen fliegen von Blüte zu Blüte und sammeln Nektar. Daraus machen sie Honig.',
    'Das Eichhörnchen klettert flink auf Bäume. Sein buschiger Schwanz hilft ihm beim Springen.',
    'Eine Kuh frisst jeden Tag viel Gras. Sie gibt Milch, aus der man Butter und Käse macht.',
    'Aus der Raupe wird eine Puppe. Aus der Puppe schlüpft ein Schmetterling.',
  ],
  gedicht: [
    'Kleine Schnecke, langsam, sacht, / kriecht nach Haus und sagt: „Gut Nacht!“',
    'Im Garten steht ein Apfelbaum, / so groß, so groß, man glaubt es kaum.',
    'Schneeflocken tanzen, weiß und fein, / und hüllen still die Wiesen ein.',
    'Der Wind, der Wind, der saust und braust, / bis er mir meine Haare zaust.',
    'Ein Käfer krabbelt übers Blatt, / er frisst sich an den Blättern satt.',
  ],
  rezept: [
    'Du brauchst: einen Apfel, eine Banane und Joghurt. Schneide das Obst klein und rühre es in den Joghurt.',
    'Nimm zwei Scheiben Brot. Streiche Butter darauf und lege eine Scheibe Käse dazwischen.',
    'Für Obstspieße brauchst du Holzspieße, Trauben und Erdbeeren. Stecke das Obst abwechselnd auf den Spieß.',
    'Für Kräuterquark rührst du Quark mit etwas Milch glatt. Dann schneidest du Schnittlauch klein und rührst ihn unter.',
    'Für Bananenmilch brauchst du eine Banane und ein Glas Milch. Zerdrücke die Banane und rühre sie in die Milch.',
  ],
};

/* ---------------------------------------------------------------- K-939 Märchen, Fabel oder Kinderreim? */
/** Grimm tales the children know: a thing that belongs to that tale alone, what the adult reads; with = tales that also
 * have the thing (never on one row) */
const TALES = [
  { id: 'rotkaeppchen', t: 'Rotkäppchen', pic: 'bakery/basket', w: 'Korb', read: 'Ein Mädchen mit einer roten Kappe besucht die kranke Großmutter. Im Wald trifft es den Wolf. Was trägt das Mädchen am Arm?' },
  { id: 'frosch', t: 'Der Froschkönig', pic: 'pets/frog', w: 'Frosch', read: 'Die goldene Kugel der Königstochter fällt in den tiefen Brunnen. Wer holt sie wieder heraus?' },
  { id: 'schneewittchen', t: 'Schneewittchen', pic: 'around the house/mirror', w: 'Spiegel', read: 'Die böse Königin fragt jeden Tag: „Wer ist die Schönste im ganzen Land?“ Wen fragt sie?' },
  { id: 'bremen', t: 'Die Bremer Stadtmusikanten', pic: 'farm animals/donkey', w: 'Esel', read: 'Vier alte Tiere wollen nach Bremen gehen und Musik machen. Welches Tier geht als Erstes los?' },
  { id: 'brei', t: 'Der süße Brei', pic: 'kitchen tools/pot', w: 'Topf', read: 'Die Mutter sagt das Zauberwort, und das Töpfchen kocht süßen Brei. Sie weiß aber nicht, wie man es wieder anhält. Der Brei kocht und kocht, bis er durch die ganze Stadt fließt. Worin kocht der Brei?', with: ['haensel'] },
  { id: 'holle', t: 'Frau Holle', pic: 'around the house/pillow', w: 'Kissen', read: 'Das fleißige Mädchen schüttelt die Betten ganz kräftig aus. Da schneit es unten auf der Erde. Was schüttelt es?', with: ['haensel'] },
  { id: 'geisslein', t: 'Der Wolf und die sieben Geißlein', pic: 'farm animals/goat', w: 'Ziege', read: 'Die Mutter sagt zu ihren sieben Kindern: „Macht keinem die Tür auf! Der Wolf ist draußen.“ Wer ist die Mutter?' },
  { id: 'haensel', t: 'Hänsel und Gretel', pic: 'bakery/bread', w: 'Brot', read: 'Zwei Kinder werden in den Wald geführt. Damit sie den Weg zurück finden, streut der Junge kleine Krümel auf den Weg. Aber die Vögel picken sie auf. Was hat er gestreut?', with: ['holle', 'brei'] },
  { id: 'dornroeschen', t: 'Dornröschen', pic: 'flowers/rose', w: 'Rose', read: 'Die Königstochter sticht sich an einer Spindel und schläft hundert Jahre lang. Um das ganze Schloss wächst eine hohe Dornenhecke. Welche Blumen blühen daran?' },
];
/** the three kinds: a fairy tale (the crown), a fable (an owl with a speech bubble: animals talk, and there is a lesson;
 * symW = the animal of the sign, which no fable of the bank has in it, so the sign never names the text), a rhyme (the note) */
const GENRES = [{ id: 'maerchen', w: 'Märchen', pic: 'accessories/crown' }, { id: 'fabel', w: 'Fabel', pic: 'forest creatures/owl', bubble: 1, symW: 'Eule' }, { id: 'reim', w: 'Kinderreim', pic: 'music/note' }];
const GENRE_PIECES = {
  maerchen: [
    ['Es war einmal eine Königstochter. Die hatte eine goldene Kugel, mit der spielte sie am liebsten.', 'Grimm: Der Froschkönig'],
    ['Vor einem großen Wald wohnte ein armer Holzhacker mit seiner Frau und seinen zwei Kindern.', 'Grimm: Hänsel und Gretel'],
    ['Es war einmal ein kleines Mädchen, das trug immer ein Käppchen aus rotem Samt.', 'Grimm: Rotkäppchen'],
    ['Es war einmal eine Witwe, die hatte zwei Töchter. Die eine war fleißig, die andere faul.', 'Grimm: Frau Holle'],
    ['Es war einmal ein König und eine Königin, die wünschten sich jeden Tag ein Kind.', 'Grimm: Dornröschen'],
  ],
  fabel: [
    ['Ein Fuchs sah hoch oben Trauben hängen. Er sprang und sprang, aber er kam nicht heran. Da sagte er: „Die sind mir sowieso zu sauer!“', 'nach Äsop: Der Fuchs und die Trauben'],
    ['Ein Löwe ließ eine kleine Maus laufen. Später half die Maus dem Löwen: Sie nagte das Netz auf, in dem er gefangen war. So können auch die Kleinen helfen.', 'nach Äsop: Der Löwe und die Maus'],
    ['Der Hase lachte über die langsame Schildkröte. Beim Wettlauf legte er sich schlafen, und die Schildkröte kam zuerst ins Ziel.', 'nach Äsop: Der Hase und die Schildkröte'],
    ['Die Ameise sammelte den ganzen Sommer Körner. Die Grille sang nur. Als der Winter kam, hatte die Grille nichts zu essen.', 'nach Äsop: Die Ameise und die Grille'],
  ],
  reim: [
    ['Hoppe, hoppe Reiter, wenn er fällt, dann schreit er.', 'Kniereiter'],
    ['Backe, backe Kuchen, der Bäcker hat gerufen.', 'Klatschreim'],
    ['Ri, ra, rutsch, wir fahren mit der Kutsch.', 'Fahrreim (Kniereiter)'],
    ['Eins, zwei, Polizei, drei, vier, Offizier.', 'Abzählreim'],
    ['Ringel, Ringel, Reihe, wir sind der Kinder dreie.', 'Kreisspiel'],
  ],
};

/* ---------------------------------------------------------------- K-940 Was passiert wohl? */
/** a story beginning (the clue in it), the clue picture, what happens next (right) and two things that do not fit */
const PREDICT = [
  { id: 'wolken', clue: 'weather/rainy', read: 'Dunkle Wolken ziehen auf. Tim will nach draußen. Was nimmt er wohl mit?', hint: 'die dunklen Wolken', right: ['Regenschirm', 'accessories/umbrella'], wrong: [['Sonnenbrille', 'accessories/sunglasses'], ['Schlitten', 'winter/sled'], ['Eimer', 'toys/bucket']] },
  { id: 'schnee', clue: 'christmas/snowman', read: 'Draußen liegt viel Schnee. Lea zieht ihre dicke Jacke an. Sie will den Berg hinunterfahren. Was holt sie wohl?', hint: 'der Schnee und der Berg', right: ['Schlitten', 'winter/sled'], wrong: [['Gießkanne', 'spring/watering_can'], ['Fahrrad', 'vehicles/bicycle'], ['Sonnenbrille', 'accessories/sunglasses']] },
  { id: 'teig', clue: 'bakery/whisk', read: 'Oma holt Eier, Mehl, Zucker und Butter. Sie rührt einen Teig und heizt den Backofen an. Was backt sie wohl?', hint: 'der Teig und der Backofen', right: ['Kuchen', 'bakery/cake'], wrong: [['Salat', 'vegetables/lettuce'], ['Fisch', 'ocean life/fish'], ['Apfel', 'fruits/apple']] },
  { id: 'giessen', clue: 'spring/watering_can', read: 'Papa füllt die Gießkanne mit Wasser und geht in den Garten. Was gießt er wohl?', hint: 'die Gießkanne und der Garten', right: ['Blumen', 'spring/flower'], wrong: [['Auto', 'toys/car'], ['Bett', 'around the house/bed'], ['Teddy', 'toys/teddy_bear']] },
  { id: 'kuh', clue: 'farm animals/cow', read: 'Der Bauer stellt einen Eimer unter die Kuh. Was bekommt er wohl gleich?', hint: 'der Eimer unter der Kuh', right: ['Milch', 'breakfast/milk'], wrong: [['Ei', 'At the Supermarket/egg'], ['Honig', 'breakfast/honey'], ['Brot', 'bakery/bread']] },
  { id: 'bienen', clue: 'insects and bugs/bee', read: 'Die Bienen fliegen von Blüte zu Blüte und dann zurück in ihren Bienenstock. Was machen sie dort wohl?', hint: 'die Bienen und die Blüten', right: ['Honig', 'breakfast/honey'], wrong: [['Milch', 'breakfast/milk'], ['Brot', 'bakery/bread'], ['Käse', 'breakfast/cheese']] },
  { id: 'geburtstag', clue: 'bakery/cake', read: 'Heute hat Mia Geburtstag. Es klingelt an der Tür. Ihre Freunde stehen draußen und verstecken etwas hinter dem Rücken. Was haben sie wohl dabei?', hint: 'der Geburtstag', right: ['Geschenk', 'christmas/present'], wrong: [['Besen', 'around the house/broom'], ['Zahnbürste', 'around the house/toothbrush'], ['Leiter', 'tools/ladder']] },
  { id: 'abend', clue: 'around the house/toothbrush', read: 'Es ist Abend. Ben zieht seinen Schlafanzug an und putzt sich die Zähne. Wohin geht er wohl gleich?', hint: 'der Abend, der Schlafanzug und das Zähneputzen', right: ['Bett', 'around the house/bed'], wrong: [['Rutsche', 'toys/slide'], ['Schlitten', 'winter/sled'], ['Fahrrad', 'vehicles/bicycle']] },
  { id: 'dunkel', clue: 'weather/sun', read: 'Die Sonne geht unter. Es wird dunkel, und die ersten Sterne kommen heraus. Was sehen wir wohl bald am Himmel?', hint: 'es wird dunkel, die Sterne kommen', right: ['Mond', 'weather/moon'], wrong: [['Regenbogen', 'weather/rainbow'], ['Drachen', 'toys/kite'], ['Flugzeug', 'vehicles/airplane']] },
  { id: 'zelt', clue: 'camping/tent', read: 'Am Abend ist es im Zelt stockdunkel. Paul kann nichts mehr sehen. Was knipst er wohl an?', hint: 'es ist dunkel im Zelt', right: ['Taschenlampe', 'camping/flashlight'], wrong: [['Sonnenbrille', 'accessories/sunglasses'], ['Fernglas', 'camping/binoculars'], ['Kompass', 'camping/compass']] },
];

/* ---------------------------------------------------------------- K-941 Nacherzählen (Rotkäppchen, the drawn scenes) */
/** the scenes of lit-de-2b.js rotScene in the order of the tale, with what each shows and its part */
const ROT = [
  { id: 'korb', part: 'Anfang', say: 'Die Mutter gibt Rotkäppchen den Korb mit Kuchen für die Großmutter.' },
  { id: 'wolf', part: 'Mitte', say: 'Im Wald trifft Rotkäppchen den Wolf.' },
  { id: 'blumen', part: 'Mitte', say: 'Rotkäppchen pflückt Blumen. Der Wolf läuft zum Haus der Großmutter.' },
  { id: 'bett', part: 'Mitte', say: 'Der Wolf liegt verkleidet im Bett der Großmutter. Rotkäppchen wundert sich.' },
  { id: 'jaeger', part: 'Mitte', say: 'Der Wolf schläft. Der Jäger kommt herein.' },
  { id: 'fest', part: 'Schluss', say: 'Rotkäppchen, die Großmutter und der Jäger sind froh und essen Kuchen.' },
];

/* ---------------------------------------------------------------- K-942 Was ist das Problem? Wie wird es gelöst? */
/** a little story with a problem and how it is solved; the thing that solves it, a thing in the story that does not
 * (often the thing the problem is about), and one more */
const PROBLEM = [
  { id: 'igel', read: 'Der kleine Igel hat großen Hunger. Er raschelt durch das Laub. Unter einem Busch findet er einen dicken Regenwurm und frisst ihn auf.', problem: 'Der Igel hat Hunger.', solution: 'Er findet einen Regenwurm und frisst ihn.', solve: ['Regenwurm', 'forest creatures/earthworm'], other: [['Blatt', 'miscellaneous/leaf'], ['Kerze', 'christmas/candle'], ['Schere', 'classroom/scissors']] },
  { id: 'regen', read: 'Lea will zum Spielplatz. Da fängt es an zu regnen. Lea holt ihren Regenschirm und geht trotzdem los. Ihre Schaufel lässt sie zu Hause.', problem: 'Es regnet.', solution: 'Lea nimmt den Regenschirm mit.', solve: ['Regenschirm', 'accessories/umbrella'], other: [['Schaufel', 'toys/shovel'], ['Sonnenbrille', 'accessories/sunglasses'], ['Löffel', 'kitchen tools/spoon']] },
  { id: 'dach', read: 'Toms Ball ist auf das Garagendach geflogen. Tom kommt nicht hinauf. Papa holt die Leiter und klettert hinauf. Er wirft den Ball herunter.', problem: 'Der Ball liegt auf dem Dach.', solution: 'Papa holt ihn mit der Leiter.', solve: ['Leiter', 'tools/ladder'], other: [['Ball', 'toys/ball'], ['Besen', 'around the house/broom'], ['Kissen', 'around the house/pillow']] },
  { id: 'ohren', read: 'Mia baut einen Schneemann. Ihre Ohren sind ganz kalt. Da setzt sie ihre Mütze auf. Jetzt sind ihre Ohren schön warm.', problem: 'Mia friert an den Ohren.', solution: 'Sie setzt die Mütze auf.', solve: ['Mütze', 'winter/hat'], other: [['Schneemann', 'christmas/snowman'], ['Sonnenbrille', 'accessories/sunglasses'], ['Eimer', 'toys/bucket']] },
  { id: 'zelt', read: 'Im Zelt ist es stockdunkel. Paul sucht seinen Teddy und findet ihn nicht. Da knipst er die Taschenlampe an, und schon sieht er den Teddy.', problem: 'Es ist dunkel. Paul findet seinen Teddy nicht.', solution: 'Er knipst die Taschenlampe an.', solve: ['Taschenlampe', 'camping/flashlight'], other: [['Teddy', 'toys/teddy_bear'], ['Fernglas', 'camping/binoculars'], ['Kompass', 'camping/compass']] },
  { id: 'brotdose', read: 'Lisa hat ihre Brotdose zu Hause vergessen. Sie hat Hunger. Ihr Freund Ali teilt sein Brot mit ihr.', problem: 'Lisa hat kein Frühstück dabei.', solution: 'Ali teilt sein Brot mit ihr.', solve: ['Brot', 'bakery/bread'], other: [['Schere', 'classroom/scissors'], ['Ball', 'toys/ball'], ['Pinsel', 'around the house/brush']] },
  { id: 'blume', read: 'Die Blume im Topf lässt die Blätter hängen. Die Erde ist ganz trocken. Lukas gießt sie mit der Gießkanne. Bald steht die Blume wieder gerade.', problem: 'Die Blume ist zu trocken.', solution: 'Lukas gießt sie.', solve: ['Gießkanne', 'spring/watering_can'], other: [['Blume', 'spring/flower'], ['Schere', 'classroom/scissors'], ['Pinsel', 'around the house/brush']] },
  { id: 'nagel', read: 'Ole will ein Bild an die Wand hängen. Der Nagel hält nicht. Mama holt den Hammer, und Ole schlägt den Nagel fest in die Wand.', problem: 'Der Nagel hält nicht.', solution: 'Ole schlägt ihn mit dem Hammer fest.', solve: ['Hammer', 'around the house/hammer'], other: [['Pinsel', 'around the house/brush'], ['Löffel', 'kitchen tools/spoon'], ['Kissen', 'around the house/pillow']] },
];

/* ---------------------------------------------------------------- K-943 Zwei Märchen vergleichen */
/** Rotkäppchen (R) and Der Wolf und die sieben Geißlein (G), Grimm: what is in one, in the other, in both (B) */
const COMPARE = [
  { w: 'Korb', pic: 'bakery/basket', in: 'R', why: 'Rotkäppchen trägt den Korb zur Großmutter.' },
  { w: 'Kuchen', pic: 'bakery/cake', in: 'R', why: 'Im Korb ist Kuchen für die Großmutter.' },
  { w: 'Blumen', pic: 'spring/flower', in: 'R', why: 'Der Wolf schickt Rotkäppchen Blumen pflücken.' },
  { w: 'Großmutter', art: 'grandma', in: 'R', why: 'Rotkäppchen besucht die Großmutter.' },
  { w: 'Jäger', art: 'hunter', in: 'R', why: 'Der Jäger rettet Rotkäppchen und die Großmutter.' },
  { w: 'Standuhr', art: 'standuhr', in: 'G', why: 'Das jüngste Geißlein versteckt sich im Kasten der Standuhr.' },
  { w: 'Bäcker', pic: 'occupations/baker', in: 'G', why: 'Der Wolf lässt sich beim Bäcker Teig auf die Pfote streichen.' },
  { w: 'Wolf', pic: 'animals/wolf', in: 'B', why: 'In beiden Märchen frisst der Wolf jemanden auf.' },
  { w: 'Schere', pic: 'classroom/scissors', in: 'B', why: 'In beiden Märchen wird dem Wolf mit der Schere der Bauch aufgeschnitten.' },
];

/* ---------------------------------------------------------------- K-944 Puppenspiel: Die Bremer Stadtmusikanten */
const PLAYERS = [
  { id: 'esel', w: 'Esel', pic: 'farm animals/donkey', lines: ['Ich bin alt und kann keine schweren Säcke mehr tragen. Ich gehe nach Bremen!', 'Ich stelle mich mit den Vorderfüßen auf das Fensterbrett. Klettert auf meinen Rücken!'] },
  { id: 'hund', w: 'Hund', pic: 'farm animals/dog', lines: ['Ich bin alt und kann nicht mehr mit auf die Jagd gehen.', 'Ich springe dem Esel auf den Rücken.'] },
  { id: 'katze', w: 'Katze', pic: 'farm animals/cat', lines: ['Ich bin alt und fange keine Mäuse mehr.', 'Ich klettere dem Hund auf den Rücken.'] },
  { id: 'hahn', w: 'Hahn', pic: 'farm animals/rooster', lines: ['Morgen soll ich in die Suppe! Ich komme mit euch.', 'Ich fliege ganz nach oben und setze mich der Katze auf den Kopf.'] },
];
/** animals that are NOT in the play (level 1) */
const NOT_PLAYERS = [['Kuh', 'farm animals/cow'], ['Schaf', 'farm animals/sheep'], ['Schwein', 'farm animals/pig'], ['Ziege', 'farm animals/goat'], ['Pferd', 'farm animals/horse'], ['Ente', 'farm animals/duck']];
/** the little play (after Grimm), read by the adult and played with hand puppets */
const PLAY = [
  ['Esel', 'I-aah! Ich bin alt und kann keine schweren Säcke mehr tragen. Ich gehe nach Bremen und werde Musikant!'],
  ['Hund', 'Wau! Ich bin alt und kann nicht mehr mit auf die Jagd gehen. Darf ich mitkommen?'],
  ['Esel', 'Komm mit! Du kannst die Pauke schlagen.'],
  ['Katze', 'Miau! Ich bin alt und fange keine Mäuse mehr. Nehmt mich mit!'],
  ['Hahn', 'Kikeriki! Morgen soll ich in die Suppe! Ich komme mit euch.'],
  ['Esel', 'Schaut, ein Haus mit Licht! Darin sitzen Räuber am Tisch und essen.'],
  ['Esel', 'Ich stelle mich mit den Vorderfüßen auf das Fensterbrett. Klettert auf meinen Rücken!'],
  ['Hund', 'Ich springe dem Esel auf den Rücken.'],
  ['Katze', 'Ich klettere dem Hund auf den Rücken.'],
  ['Hahn', 'Ich fliege ganz nach oben und setze mich der Katze auf den Kopf.'],
  ['Alle', 'I-aah! Wau, wau! Miau! Kikeriki!'],
  ['Erzähler', 'Die Räuber erschrecken und laufen davon. Die vier Freunde bleiben in dem Haus und leben dort glücklich zusammen.'],
];

/* ---------------------------------------------------------------- K-945 Was erfahren wir aus dem Sachbilderbuch? */
/** a fact text (read aloud) and questions whose answer stands in it */
const FACTS = [
  { id: 'igel', w: 'Der Igel', pic: 'forest creatures/hedgehog', text: 'Der Igel hat auf dem Rücken viele Stacheln. Wenn er Angst hat, rollt er sich zu einer Kugel zusammen. Der Igel frisst Käfer, Regenwürmer und Schnecken. Im Winter schläft er in einem Haufen aus Laub.',
    qs: [
      { q: 'Was frisst der Igel?', right: ['Regenwurm', 'forest creatures/earthworm'], wrong: [['Banane', 'fruits/banana'], ['Käse', 'breakfast/cheese']] },
      { q: 'Worin schläft der Igel im Winter?', right: ['Laub (Blätter)', 'miscellaneous/leaf'], wrong: [['Bett', 'around the house/bed'], ['Iglu', 'winter/igloo']] },
      { q: 'Wenn der Igel Angst hat, rollt er sich zusammen. Dann ist er rund wie …', right: ['ein Ball', 'toys/ball'], wrong: [['ein Flugzeug', 'vehicles/airplane'], ['eine Leiter', 'tools/ladder']] },
    ] },
  { id: 'kuh', w: 'Die Kuh', pic: 'farm animals/cow', text: 'Die Kuh lebt auf dem Bauernhof. Sie frisst Gras und Heu. Die Kuh gibt Milch. Aus der Milch macht man Käse.',
    qs: [
      { q: 'Was frisst die Kuh?', right: ['Gras', 'spring/grass'], wrong: [['Fisch', 'ocean life/fish'], ['Honig', 'breakfast/honey']] },
      { q: 'Was gibt die Kuh?', right: ['Milch', 'breakfast/milk'], wrong: [['Ei', 'At the Supermarket/egg'], ['Saft', 'breakfast/juice']] },
      { q: 'Was macht man aus der Milch?', right: ['Käse', 'breakfast/cheese'], wrong: [['Brot', 'bakery/bread'], ['Apfel', 'fruits/apple']] },
    ] },
  { id: 'huhn', w: 'Das Huhn', pic: 'farm animals/chicken', text: 'Das Huhn lebt auf dem Bauernhof. Es pickt Körner und kleine Würmer. Das Huhn legt Eier. Aus manchen Eiern schlüpfen kleine Küken.',
    qs: [
      { q: 'Was legt das Huhn?', right: ['Eier', 'At the Supermarket/egg'], wrong: [['Milch', 'breakfast/milk'], ['Honig', 'breakfast/honey']] },
      { q: 'Was schlüpft aus manchen Eiern?', right: ['Küken', 'farm animals/chick'], wrong: [['Katze', 'pets/cat'], ['Hund', 'pets/dog']] },
      { q: 'Was pickt das Huhn außer Körnern?', right: ['Würmer', 'forest creatures/earthworm'], wrong: [['Käse', 'breakfast/cheese'], ['Kuchen', 'bakery/cake']] },
    ] },
  { id: 'eichhoernchen', w: 'Das Eichhörnchen', pic: 'forest creatures/squirrel', text: 'Das Eichhörnchen lebt im Wald und klettert flink auf Bäume. Im Herbst sammelt es Nüsse und Eicheln. Es versteckt sie in der Erde. Im Winter sucht es seine Vorräte wieder.',
    qs: [
      { q: 'Worauf klettert das Eichhörnchen?', right: ['Baum', 'tree/oak'], wrong: [['Leiter', 'tools/ladder'], ['Schaukel', 'toys/swing']] },
      { q: 'Was sammelt und versteckt das Eichhörnchen?', right: ['Eicheln', 'miscellaneous/acorn'], wrong: [['Fisch', 'ocean life/fish'], ['Käse', 'breakfast/cheese']] },
      { q: 'Wann sammelt es seine Vorräte? Im …', right: ['Herbst (das bunte Blatt)', 'miscellaneous/leaf'], wrong: [['Winter (der Schneemann)', 'christmas/snowman'], ['Sommer (das Eis)', 'desserts and sweets/ice_cream']] },
    ] },
];

/* ---------------------------------------------------------------- K-946 Bilder, die etwas erklären */
const DIAGRAMS = {
  blume: { w: 'Die Blume', parts: [{ id: 'bluete', w: 'die Blüte', c: 'rot' }, { id: 'blatt', w: 'das Blatt', c: 'grün' }, { id: 'stängel', w: 'der Stängel', c: 'grün' }, { id: 'wurzel', w: 'die Wurzeln', c: 'braun' }] },
  baum: { w: 'Der Baum', parts: [{ id: 'krone', w: 'die Krone mit den Blättern', c: 'grün' }, { id: 'apfel', w: 'die Äpfel', c: 'rot' }, { id: 'ast', w: 'der Ast', c: 'braun' }, { id: 'stamm', w: 'der Stamm', c: 'braun' }, { id: 'wurzel', w: 'die Wurzeln', c: 'braun' }] },
};

/* ---------------------------------------------------------------- K-947 Schritt für Schritt: eine Bildanleitung */
/** how-to texts: numbered steps, each with the picture of its step (art: = a drawing of vk-de-lit2-art.js) */
const HOWTO = [
  { id: 'obstsalat', w: 'Obstsalat', steps: [['Wasche das Obst unter dem Wasserhahn.', 'around the house/faucet'], ['Schneide das Obst mit dem Messer klein. Lass dir dabei von einem Erwachsenen helfen.', 'kitchen tools/knife'], ['Gib alles in eine Schüssel.', 'kitchen tools/bowl'], ['Rühre mit dem Löffel um.', 'kitchen tools/spoon']] },
  { id: 'kaesebrot4', w: 'Käsebrot mit Gurke', steps: [['Lege eine Scheibe Brot auf den Teller.', 'bakery/bread'], ['Streiche Butter auf das Brot.', 'breakfast/butter'], ['Lege eine Scheibe Käse darauf.', 'breakfast/cheese'], ['Lege zum Schluss Gurkenscheiben auf den Käse.', 'vegetables/cucumber']] },
  { id: 'pfannkuchen4', w: 'Pfannkuchenteig', steps: [['Schlage zwei Eier in die Schüssel.', 'At the Supermarket/egg'], ['Gieß Milch dazu und gib Mehl dazu.', 'breakfast/milk'], ['Rühre alles mit dem Schneebesen zu einem Teig.', 'kitchen tools/whisk'], ['Ein Erwachsener backt den Teig in der Pfanne.', 'kitchen tools/pan']] },
  { id: 'pfannkuchen', w: 'Pfannkuchen', steps: [['Schlage zwei Eier in die Schüssel.', 'At the Supermarket/egg'], ['Gieß Milch dazu und gib Mehl dazu.', 'breakfast/milk'], ['Rühre alles mit dem Schneebesen zu einem Teig.', 'kitchen tools/whisk'], ['Ein Erwachsener backt den Teig in der Pfanne.', 'kitchen tools/pan'], ['Lass dir den Pfannkuchen schmecken!', 'breakfast/pancake']] },
  { id: 'kaesebrot', w: 'Käsebrot', steps: [['Lege eine Scheibe Brot auf den Teller.', 'bakery/bread'], ['Streiche Butter auf das Brot.', 'breakfast/butter'], ['Lege eine Scheibe Käse darauf.', 'breakfast/cheese']] },
  { id: 'brief', w: 'Einen Brief verschicken', steps: [['Male oder schreibe einen Brief.', 'art:briefpapier'], ['Stecke den Brief in den Umschlag.', 'post office/envelope'], ['Wirf den Brief in den Briefkasten.', 'art:briefkasten']] },
  { id: 'blume', w: 'Eine Blume pflanzen', steps: [['Grabe mit der Schaufel ein Loch in die Erde.', 'toys/shovel'], ['Setze die Blume in das Loch.', 'spring/flower'], ['Gieße die Blume mit der Gießkanne.', 'spring/watering_can']] },
  { id: 'zaehne', w: 'Zähne putzen', steps: [['Nimm deine Zahnbürste mit Zahnpasta.', 'around the house/toothbrush'], ['Putze deine Zähne oben und unten.', 'body parts/mouth'], ['Spüle zum Schluss die Zahnbürste unter dem Wasserhahn ab.', 'around the house/faucet']] },
];

/* ---------------------------------------------------------------- K-948 Bilderbuch, Bildschirm, Hörbuch */
const MEDIA = [{ id: 'buch', w: 'Bilderbuch', pic: 'classroom/book' }, { id: 'film', w: 'Film', pic: 'around the house/television' }, { id: 'hoer', w: 'Hörbuch', art: 'headphones' }];
const MEDIA_SAYS = [
  { m: 'buch', s: 'Du schaust Bilder an und blätterst die Seiten um. Es macht keinen Ton.' },
  { m: 'buch', s: 'Du kannst die Seiten anfassen. Ein Erwachsener liest dir vor, was unter den Bildern steht.' },
  { m: 'buch', s: 'Du hältst es in den Händen und blätterst zurück, wenn du ein Bild noch einmal sehen willst.' },
  { m: 'hoer', s: 'Du hörst eine Geschichte, aber du siehst keine Bilder dazu.' },
  { m: 'hoer', s: 'Du machst die Augen zu und hörst trotzdem die ganze Geschichte.' },
  { m: 'hoer', s: 'Du hörst Stimmen, Musik und Geräusche. Die Bilder dazu machst du dir im Kopf.' },
  { m: 'film', s: 'Die Bilder bewegen sich. Du hörst dabei Stimmen und Musik.' },
  { m: 'film', s: 'Die Figuren laufen, springen und sprechen auf dem Bildschirm.' },
  { m: 'film', s: 'Du siehst, wie der Hund über die Wiese rennt, und hörst ihn bellen.' },
];
/** the table of level 3: what each one has (Bilder, Ton, bewegte Bilder) */
const MEDIA_HAS = { buch: { bilder: 1, ton: 0, bewegt: 0 }, hoer: { bilder: 0, ton: 1, bewegt: 0 }, film: { bilder: 1, ton: 1, bewegt: 1 } };

/* ---------------------------------------------------------------- K-949 Was will das Plakat von mir? */
/** level 1: a text the adult reads: does it tell a story, or does it want me to do something? */
const WANTS = [
  { k: 'plakat', s: 'Kommt alle zum Laternenfest am Freitag!' },
  { k: 'plakat', s: 'Kauft frische Erdbeeren bei Bauer Klaas!' },
  { k: 'plakat', s: 'Bitte leise sein: Hier schlafen Kinder!' },
  { k: 'plakat', s: 'Macht mit beim großen Malwettbewerb!' },
  { k: 'plakat', s: 'Werft euren Müll in den Mülleimer!' },
  { k: 'plakat', s: 'Besucht unseren Flohmarkt am Samstag!' },
  { k: 'geschichte', s: 'Die Katze schlief in der Sonne. Da landete ein Vogel auf dem Zaun.' },
  { k: 'geschichte', s: 'Es war einmal ein kleiner Igel, der wollte nicht schlafen gehen.' },
  { k: 'geschichte', s: 'Am Morgen fand Lina eine Feder im Garten. Sie war ganz blau.' },
  { k: 'geschichte', s: 'Der Bagger brummte. Er grub ein tiefes Loch neben der Schule.' },
  { k: 'geschichte', s: 'Opa und Jonas fuhren mit dem Boot über den See.' },
];
/** levels 2-3: posters (drawn: a headline for the adult, a picture) and what each wants the child to do */
const POSTERS = [
  { title: 'Kinderchor! Wir singen jeden Montag.', pic: 'music/note', do: ['singen', 'activities/singing'] },
  { title: 'Lesefest in der Bücherei', pic: 'classroom/book', do: ['lesen', 'activities/reading'] },
  { title: 'Schwimmkurs für Kinder', pic: 'beach/swimsuit', do: ['schwimmen', 'activities/swimming'] },
  { title: 'Fußballturnier am Sonntag', pic: 'toys/ball', do: ['Fußball spielen', 'activities/soccer'] },
  { title: 'Malkurs: Komm und mal mit uns!', pic: 'around the house/brush', do: ['malen', 'activities/painting'] },
  { title: 'Tanzen für Kinder: Jeden Mittwoch!', pic: 'music/drum', do: ['tanzen', 'activities/dancing'] },
  { title: 'Radtour: Mit dem Fahrrad zum See', pic: 'weather/sun', do: ['Fahrrad fahren', 'activities/biking'] },
  { title: 'Plätzchen backen in der Kita', pic: 'bakery/cookie', do: ['backen', 'activities/baking'] },
];

/* ---------------------------------------------------------------- K-950 Unser Projekt */
const TOPICS = [['Igel', 'forest creatures/hedgehog'], ['Bienen', 'insects and bugs/bee'], ['Regen', 'spring/rain'], ['Schnecken', 'forest creatures/snail'], ['Mond', 'weather/moon'], ['Dinosaurier', 'toys/dinosaur'], ['Schmetterlinge', 'forest creatures/butterfly'], ['Feuerwehr', 'occupations/firefighter']];
const SEARCH = [['in einem Sachbuch', 'classroom/book'], ['jemanden fragen', 'occupations/teacher'], ['draußen beobachten', 'camping/binoculars'], ['mit einem Erwachsenen im Internet', 'classroom/tablet']];
const SHOW = [['ein Plakat', 'poster'], ['im Stuhlkreis erzählen', 'art:stuhlkreis'], ['ein Bild malen', 'around the house/brush']];

/* ---------------------------------------------------------------- K-951 Ich suche mir ein Buch aus */
/** books (covers drawn: a title for the adult and a picture) and a wish that one of them fulfils */
const BOOKS = [
  { id: 'dino', title: 'Das große Dino-Buch', pic: 'toys/dinosaur', wish: 'Emil will wissen, wie groß ein Tyrannosaurus war.' },
  { id: 'auto', title: 'Alles über Autos', pic: 'vehicles/car', wish: 'Sara möchte wissen, wie ein Auto fährt.' },
  { id: 'maerchen', title: 'Märchen zum Vorlesen', pic: 'accessories/crown', wish: 'Jonas möchte eine Geschichte von einem König und einer Prinzessin hören.' },
  { id: 'weltall', title: 'Wir fliegen ins Weltall', pic: 'space/rocket', wish: 'Mila möchte wissen, wie Raketen zum Mond fliegen.' },
  { id: 'wald', title: 'Tiere im Wald', pic: 'forest creatures/fox', wish: 'Ben möchte wissen, wo der Fuchs im Wald wohnt.' },
  { id: 'meer', title: 'Am Meer', pic: 'ocean life/whale', wish: 'Lea möchte etwas über Wale und Fische im Meer erfahren.' },
  { id: 'bauernhof', title: 'Auf dem Bauernhof', pic: 'farm animals/cow', wish: 'Ali möchte wissen, was die Kuh auf dem Bauernhof frisst.' },
  { id: 'feuerwehr', title: 'Die Feuerwehr hilft', pic: 'occupations/firefighter', wish: 'Tom möchte wissen, wie die Feuerwehr ein Feuer löscht.' },
  { id: 'backen', title: 'Backen mit Kindern', pic: 'bakery/cake', wish: 'Emma möchte mit Papa einen Kuchen backen und sucht ein Rezept.' },
];

module.exports = {
  ABC, GREET, RULES, SCENES, BODY, BOOKPARTS, MAKERS, NEWWORD, HAND, TELL, RIDDLE, TALK, VOICE, FEEL, WEIL, HELPER, HELP, HELP_TIPS, ASK,
  CLOTHES, COLOURS, SCENE_TASKS, LAGEWORT_ORDER, STRIPE, STEPPICS, MARKS, MOVERS, MOVER_W, VERBS, SORT, BUILD, KINDS, PIECES, TALES, GENRES, GENRE_PIECES, PREDICT,
  ROT, PROBLEM, COMPARE, PLAYERS, NOT_PLAYERS, PLAY, FACTS, DIAGRAMS, HOWTO, MEDIA, MEDIA_SAYS, MEDIA_HAS, WANTS, POSTERS, TOPICS,
  SEARCH, SHOW, BOOKS,
};

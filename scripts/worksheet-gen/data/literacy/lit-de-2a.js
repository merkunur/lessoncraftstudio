/**
 * lit-de-2a.js — the banks of Batch DE-2a (Daily Teaching System Stage F-3, 2026-11-30): German Klasse-2 Deutsch pages
 * G2-638 … G2-654 (Satzarten, Begleiter, Abschreiben, the Rechtschreibstrategien, Oberbegriffe, Teekesselchen, reading
 * fluency). Every text is original German, written for Klasse 2; every fact is true; every picture is a colour library
 * picture read at print size (work/pics/*.png of the batch) that a seven-year-old names with the word the page means.
 * qa/verify-f-de-2a.js re-checks this bank with its OWN facts (gender, sounds, one right answer) and never trusts it.
 *
 * A picture is 'theme/noun' (image-cache/resolve.js). Refused here, after reading the pictures: farm animals/calf (a cow),
 * birds 2/finch and birds 2/sparrow (yellow / robin-breasted birds a child calls Vogel or Rotkehlchen), vehicles/boat (a
 * ship), body parts/knee (a leg), farm animals/bull (a calf), vegetables/radish (a beet), fruits/cherry and fruits/plum
 * (one red ball, read as an apple), forest creatures/deer (a Reh), farm animals/foal (a pony), spring/puddle (a blue
 * patch), At the Supermarket/salt (an English label), At the Supermarket/sauce (a ketchup bottle), tree/walnut (a tree),
 * At the Supermarket/water (a bottle), furniture/shelf (a bench), classroom/paper (a note pad: Zettel, not Blatt),
 * birds 2/falcon, shapes/heart beside z (Hertz is a word), vegetables/lettuce (Kohl), beach/net (a racket: Schläger) and
 * vegetables/green_beans (a pea pod), both from the teacher's re-check.
 */
'use strict';

/* ================================================================ G2-638 Satzarten */
// A = Aussagesatz (.), W = Fragesatz mit Fragewort (?), J = Fragesatz ohne Fragewort, das Verb vorn (?),
// E = Ausrufesatz (!): an exclamation starts with a call word (Hilfe, Achtung, Vorsicht, Hurra, Juhu, Oh), is a wish, or
// is a command with the verb first (Puste die Kerzen aus) — the review asked for commands without a call word, so no sentence of the bank can be read as a plain statement or a request that a teacher would also allow with a
// full stop. No statement carries a feeling that would ask for "!".
const SATZ = {
  groups: [
    { id: 'feuerwehr', head: 'Die Feuerwehr', pics: ['vehicles/fire_truck'], s: [
      ['Das Feuerwehrauto ist rot', 'A'], ['Die Feuerwehr hat eine lange Leiter', 'A'], ['Die Feuerwehrleute tragen einen Helm', 'A'],
      ['Mit dem Schlauch löschen sie das Feuer', 'A'], ['Die Feuerwehr fährt mit Blaulicht', 'A'], ['Bei einem Brand ruft man die Feuerwehr', 'A'],
      ['Wo brennt es', 'W'], ['Wer ruft die Feuerwehr', 'W'], ['Wie lang ist die Leiter', 'W'], ['Warum fährt die Feuerwehr so schnell', 'W'],
      ['Was tragen die Feuerwehrleute auf dem Kopf', 'W'],
      ['Ist das Feuer schon aus', 'J'], ['Darf ich ins Feuerwehrauto steigen', 'J'], ['Kommt die Feuerwehr gleich', 'J'], ['Hörst du die Sirene', 'J'],
      ['Hilfe, es brennt', 'E'], ['Achtung, das Feuer ist heiß', 'E'], ['Hurra, das Feuer ist aus', 'E'], ['Vorsicht, gleich spritzt das Wasser', 'E'],
      ['Ruf sofort die Feuerwehr', 'E'], ['Geh weg vom Feuer', 'E'],
    ] },
    { id: 'geburtstag', head: 'Der Geburtstag', pics: ['christmas/present', 'toys/balloon'], s: [
      ['Lena hat heute Geburtstag', 'A'], ['Auf dem Kuchen brennen acht Kerzen', 'A'], ['Die Gäste bringen Geschenke mit', 'A'],
      ['Alle singen ein Lied für Lena', 'A'], ['Lena packt ein großes Paket aus', 'A'], ['Opa hat einen Kuchen gebacken', 'A'],
      ['Wie alt wird Lena', 'W'], ['Wer kommt zur Feier', 'W'], ['Was ist in dem Paket', 'W'], ['Wann gibt es Kuchen', 'W'],
      ['Welches Geschenk gefällt dir am besten', 'W'],
      ['Möchtest du ein Stück Kuchen', 'J'], ['Kommst du zu meiner Feier', 'J'], ['Hast du ein Geschenk für Lena', 'J'], ['Darf ich die Kerzen auspusten', 'J'],
      ['Alles Gute zum Geburtstag', 'E'], ['Hurra, heute ist mein Geburtstag', 'E'], ['Juhu, endlich gibt es Kuchen', 'E'], ['Oh, der Luftballon ist geplatzt', 'E'],
      ['Puste die Kerzen aus', 'E'], ['Pack dein Geschenk aus', 'E'],
    ] },
    { id: 'zoo', head: 'Im Zoo', pics: ['zoo animals/elephant', 'zoo animals/giraffe'], s: [
      ['Der Elefant hat einen langen Rüssel', 'A'], ['Die Giraffe frisst Blätter von den Bäumen', 'A'], ['Der Löwe schläft im Schatten', 'A'],
      ['Im Zoo leben Tiere aus vielen Ländern', 'A'], ['Die Pinguine schwimmen im Wasser', 'A'], ['Eine Pflegerin füttert die Affen', 'A'],
      ['Was frisst der Elefant', 'W'], ['Wo schläft der Löwe', 'W'], ['Wie groß ist die Giraffe', 'W'], ['Wer füttert die Tiere', 'W'],
      ['Warum hat das Zebra Streifen', 'W'],
      ['Kommst du mit in den Zoo', 'J'], ['Siehst du den Löwen', 'J'], ['Darf ich die Ziege streicheln', 'J'], ['Schwimmen Pinguine gern', 'J'],
      ['Vorsicht, der Löwe brüllt', 'E'], ['Hurra, wir gehen in den Zoo', 'E'], ['Hilfe, der Affe hat meine Mütze', 'E'], ['Achtung, bitte nicht füttern', 'E'],
      ['Füttere die Tiere nicht', 'E'], ['Komm schnell her', 'E'],
    ] },
  ],
  mark: { A: '.', W: '?', J: '?', E: '!' },
};

/* ================================================================ G2-639 Der Begleiter */
// [Nomen, Genus, Bild, kleiner Text (nominativ: "___" erst der unbestimmte, dann am Satzanfang der bestimmte Begleiter)]
// Every picture is named with one noun whose other names (the gate's ALSO list) share the gender.
const BEGL = {
  nouns: [
    ['Hund', 'm', 'pets/dog', 'Im Garten sitzt ___ Hund. ___ Hund bellt laut.'],
    ['Pferd', 'n', 'farm animals/horse', 'Auf der Weide steht ___ Pferd. ___ Pferd frisst Gras.'],
    ['Ball', 'm', 'toys/ball', 'Unter dem Tisch liegt ___ Ball. ___ Ball ist rund.'],
    ['Auto', 'n', 'vehicles/car', 'Vor dem Haus parkt ___ Auto. ___ Auto ist neu.'],
    ['Apfel', 'm', 'fruits/apple', 'In der Schale liegt ___ Apfel. ___ Apfel ist süß.'],
    ['Birne', 'f', 'fruits/pear', 'Im Korb liegt ___ Birne. ___ Birne ist reif.'],
    ['Ei', 'n', 'easter/egg', 'Im Nest liegt ___ Ei. ___ Ei ist noch warm.'],
    ['Tisch', 'm', 'around the house/table', 'In der Küche steht ___ Tisch. ___ Tisch ist aus Holz.'],
    ['Lampe', 'f', 'around the house/lamp', 'Auf dem Schreibtisch steht ___ Lampe. ___ Lampe leuchtet hell.'],
    ['Buch', 'n', 'classroom/book', 'Im Regal steht ___ Buch. ___ Buch ist spannend.'],
    ['Fisch', 'm', 'animals/fish', 'Im Teich schwimmt ___ Fisch. ___ Fisch ist bunt.'],
    ['Kuh', 'f', 'farm animals/cow', 'Im Stall steht ___ Kuh. ___ Kuh gibt Milch.'],
    ['Schaf', 'n', 'farm animals/sheep', 'Auf der Wiese grast ___ Schaf. ___ Schaf hat dicke Wolle.'],
    ['Igel', 'm', 'forest creatures/hedgehog', 'Im Laub raschelt ___ Igel. ___ Igel sucht Futter.'],
    ['Biene', 'f', 'Things That Fly/bee', 'Auf der Blume sitzt ___ Biene. ___ Biene sammelt Nektar.'],
    ['Glas', 'n', 'kitchen tools/glass', 'Auf dem Tisch steht ___ Glas. ___ Glas ist leer.', { l1only: 'the clear tumbler is also a Becher (m): only where the noun is printed' }],
    ['Stuhl', 'm', 'classroom/chair', 'Am Fenster steht ___ Stuhl. ___ Stuhl ist aus Holz.'],
    ['Mütze', 'f', 'clothing/beanie', 'Am Haken hängt ___ Mütze. ___ Mütze ist warm.'],
    ['Bett', 'n', 'furniture/bed', 'Im Zimmer steht ___ Bett. ___ Bett ist weich.'],
    ['Löffel', 'm', 'around the house/spoon', 'In der Schublade liegt ___ Löffel. ___ Löffel ist aus Holz.'],
    ['Banane', 'f', 'fruits/banana', 'Auf dem Teller liegt ___ Banane. ___ Banane ist gelb.'],
    ['Messer', 'n', 'kitchen tools/knife', 'Neben dem Brett liegt ___ Messer. ___ Messer ist scharf.'],
    ['Bus', 'm', 'vehicles/bus', 'An der Haltestelle hält ___ Bus. ___ Bus ist voll.'],
  ],
};

/* ================================================================ G2-642 Richtig abschreiben */
// " | " = the end of a Wortgruppe; a sentence ends with its mark. 46-62 words a text. Stufe 1 copies the first words one
// by one, Stufe 2 the Wortgruppen, Stufe 3 the whole sentences (in Schreibschrift).
const ABSCHR = [
  { title: 'Der Igel', sentences: [
    'Der Igel | schläft am Tag.', 'In der Nacht | sucht er | sein Futter.', 'Er frisst gern | Käfer, Würmer | und Schnecken.',
    'Wenn Gefahr droht, | rollt er sich | zu einer Kugel zusammen.', 'Dann schützen ihn | seine vielen Stacheln.',
    'Im Winter | schläft der Igel | in einem Haufen | aus Laub.', 'Im Frühling | wacht er auf | und hat großen Hunger.',
    'Igel | sind nützliche Tiere | im Garten.'] },
  { title: 'Das Eichhörnchen', sentences: [
    'Das Eichhörnchen | lebt im Wald | und im Park.', 'Es klettert flink | auf die Bäume.', 'Sein buschiger Schwanz | hilft ihm | beim Springen.',
    'Im Herbst | sammelt es | Nüsse und Samen.', 'Es versteckt sie | in der Erde.', 'Manche Verstecke | findet es | nicht wieder.',
    'Aus diesen Nüssen | wachsen später | neue Bäume.', 'Im Winter | bleibt es oft | in seinem Nest.',
    'Das Nest | heißt Kobel.'] },
  { title: 'Der Löwenzahn', sentences: [
    'Der Löwenzahn | wächst auf | vielen Wiesen.', 'Er blüht | im Frühling | und im Sommer.', 'Seine Blüte | ist gelb.',
    'Kaninchen | fressen seine Blätter | sehr gern.', 'Später | wird daraus | eine weiße Pusteblume.',
    'Wenn der Wind weht, | fliegen die Samen | davon.', 'Jeder Samen | hat einen kleinen Schirm.', 'So fliegt er | weit weg.',
    'Wo er landet, | kann eine neue Pflanze | wachsen.'] },
  { title: 'In der Bücherei', sentences: [
    'In unserer Bücherei | gibt es | viele Bücher.', 'Jeden Freitag | geht unsere Klasse | dorthin.', 'Ich leihe mir | ein Buch | über Pferde aus.',
    'Nach zwei Wochen | bringe ich es | wieder zurück.', 'In der Bücherei | sprechen wir leise.', 'So können alle | in Ruhe lesen.',
    'Am liebsten | lese ich | in der Kuschelecke.', 'Dort liegen | weiche Kissen | auf dem Boden.'] },
];

/* ================================================================ G2-643 Verlängern */
// [Wort, Bild, der Buchstabe am Ende, das verlängerte Wort in Silben]. The other spelling of each word is NO word
// (Rad/Rat, Lied/Lid, bunt/Bund are out) and no word ends in -ig. g came back in the review round (Zug, Berg, Flugzeug:
// the plural decides the letter everywhere; Zweig has no picture). Hund stands in the Merkbild and is never an item.
// Bank is out (Bang/bange is a word).
const VERL = {
  model: ['Hund', 'Hun-de', 'd'],
  items: [
    ['Pferd', 'farm animals/horse', 'd', 'Pfer-de'], ['Kleid', 'clothing/dress', 'd', 'Klei-der'], ['Mond', 'space/moon', 'd', 'Mon-de'],
    ['Hand', 'body parts/hand', 'd', 'Hän-de'], ['Mund', 'body parts/mouth', 'd', 'Mün-der'], ['Hemd', 'clothing/shirt', 'd', 'Hem-den'],
    ['Strand', 'summer/beach', 'd', 'Strän-de'], ['Wald', 'camping/forest', 'd', 'Wäl-der'],
    ['Hut', 'accessories/hat', 't', 'Hü-te'], ['Brot', 'At the Supermarket/bread', 't', 'Bro-te'], ['Zelt', 'camping/tent', 't', 'Zel-te'],
    ['Nest', 'spring/nest', 't', 'Nes-ter'], ['Paket', 'post office/package', 't', 'Pa-ke-te'], ['Elefant', 'zoo animals/elephant', 't', 'E-le-fan-ten'],
    ['Korb', 'At the Supermarket/basket', 'b', 'Kör-be'], ['Sieb', 'kitchen tools/colander', 'b', 'Sie-be'],
    // g (review: bring it back; the plural decides it everywhere): Zug, Berg, Flugzeug. Never -ig.
    ['Zug', 'vehicles/train', 'g', 'Zü-ge'], ['Berg', 'camping/mountain', 'g', 'Ber-ge'], ['Flugzeug', 'vehicles/airplane', 'g', 'Flug-zeu-ge'],
    ['Schrank', 'furniture/cabinet', 'k', 'Schrän-ke'], ['Geschenk', 'christmas/present', 'k', 'Ge-schen-ke'],
  ],
  // Stufe 3, no picture: [what the page prints with "_" for the gap, the letter, the longer form]
  words: [
    ['run_', 'd', 'die run-de Uhr', 'adj'], ['wil_', 'd', 'die wil-den Tiere', 'adj'], ['gesun_', 'd', 'das ge-sun-de Obst', 'adj'],
    ['kal_', 't', 'das kal-te Wasser', 'adj'], ['lau_', 't', 'die lau-te Musik', 'adj'], ['al_', 't', 'der al-te Baum', 'adj'],
    ['er le_t', 'b', 'le-ben', 'verb'], ['sie gi_t', 'b', 'ge-ben', 'verb'], ['es kle_t', 'b', 'kle-ben', 'verb'], ['er schrei_t', 'b', 'schrei-ben', 'verb'],
    ['sie hu_t', 'p', 'hu-pen', 'verb'], ['er pum_t', 'p', 'pum-pen', 'verb'],
  ],
};

/* ================================================================ G2-644 Ableiten */
// [Grundwort, Bild, Mehrzahl, ä oder äu]. The plural picture is the same picture twice (a hand: the second mirrored).
const ABL = {
  bridges: [
    ['Hand', 'body parts/hand', 'Hände', 'ä'], ['Glas', 'kitchen tools/glass', 'Gläser', 'ä'], ['Ball', 'toys/ball', 'Bälle', 'ä'],
    ['Blatt', 'spring/leaf', 'Blätter', 'ä'], ['Zahn', 'body parts/tooth', 'Zähne', 'ä'],
    ['Bank', 'furniture/bench', 'Bänke', 'ä'], ['Schrank', 'furniture/cabinet', 'Schränke', 'ä'],
    ['Wald', 'camping/forest', 'Wälder', 'ä'], ['Fahrrad', 'vehicles/bicycle', 'Fahrräder', 'ä'],
    ['Baum', 'tree/oak', 'Bäume', 'äu'], ['Maus', 'pets/mouse', 'Mäuse', 'äu'], ['Haus', 'miscellaneous/house', 'Häuser', 'äu'], ['Zaun', 'around the house/fence', 'Zäune', 'äu'],
  ],
  // [Wort, der Laut (e / ä / eu / äu), das verwandte Wort mit a oder au (null: es gibt keins)]
  decide: [
    ['Hände', 'ä', 'Hand'], ['Gläser', 'ä', 'Glas'], ['Räder', 'ä', 'Rad'], ['Kälber', 'ä', 'Kalb'], ['Dächer', 'ä', 'Dach'],
    ['Bäume', 'äu', 'Baum'], ['Häuser', 'äu', 'Haus'], ['Träume', 'äu', 'Traum'], ['Mäuse', 'äu', 'Maus'], ['Kräuter', 'äu', 'Kraut'], ['Räuber', 'äu', 'rauben'],
    ['Hemd', 'e', null], ['Feld', 'e', null], ['Heft', 'e', null], ['Nest', 'e', null], ['Welt', 'e', null], ['Bett', 'e', null],
    ['Beule', 'eu', null], ['Feuer', 'eu', null], ['Kreuz', 'eu', null], ['Freund', 'eu', null],
  ],
};

/* ================================================================ G2-645 Doppelte Mitlaute */
// two syllables: [Wort, Bild, die Silben, der Mitlaut nach dem ersten Selbstlaut (doppelt oder einfach)]
const DOPP = {
  two: [
    ['Spinne', 'insects and bugs/spider', 'Spin-ne', 'nn'], ['Teller', 'around the house/plate', 'Tel-ler', 'll'], ['Puppe', 'toys/doll', 'Pup-pe', 'pp'],
    ['Tasse', 'around the house/cup', 'Tas-se', 'ss'], ['Hammer', 'tools/hammer', 'Ham-mer', 'mm'], ['Kanne', 'kitchen tools/pitcher', 'Kan-ne', 'nn'],
    ['Pfanne', 'around the house/pan', 'Pfan-ne', 'nn'], ['Löffel', 'around the house/spoon', 'Löf-fel', 'ff'], ['Kissen', 'around the house/pillow', 'Kis-sen', 'ss'],
    ['Messer', 'kitchen tools/knife', 'Mes-ser', 'ss'], ['Affe', 'zoo animals/monkey', 'Af-fe', 'ff'],
    ['Hose', 'clothing/trousers', 'Ho-se', 's'], ['Igel', 'forest creatures/hedgehog', 'I-gel', 'g'], ['Tiger', 'animals/tiger', 'Ti-ger', 'g'],
    ['Gabel', 'around the house/fork', 'Ga-bel', 'b'], ['Nagel', 'tools/nail', 'Na-gel', 'g'], ['Löwe', 'zoo animals/lion', 'Lö-we', 'w'],
    ['Sofa', 'furniture/sofa', 'So-fa', 'f'], ['Feder', 'easter/feather', 'Fe-der', 'd'], ['Besen', 'around the house/broom', 'Be-sen', 's'],
    ['Dose', 'At the Supermarket/can', 'Do-se', 's'], ['Vase', 'around the house/vase', 'Va-se', 's'], ['Käse', 'breakfast/cheese', 'Kä-se', 's'],
  ],
  // one syllable, Stufe 2: [Wort, Bild, der Mitlaut am Ende, die Verlängerung]
  one: [
    ['Ball', 'toys/ball', 'll', 'Bäl-le'], ['Bett', 'around the house/bed', 'tt', 'Bet-ten'], ['Schiff', 'vehicles/ship', 'ff', 'Schif-fe'],
    ['Schloss', 'around the house/lock', 'ss', 'Schlös-ser'],
    ['Hut', 'accessories/hat', 't', 'Hü-te'], ['Brot', 'At the Supermarket/bread', 't', 'Bro-te'],
  ],
  // Stufe 3, the teacher dictates: [Wort, ein oder zwei Mitlaute]
  dictate: [
    ['Sonne', 2], ['Teller', 2], ['Puppe', 2], ['Mutter', 2], ['Butter', 2], ['Suppe', 2], ['Wolle', 2], ['Treppe', 2], ['Kette', 2], ['Brille', 2], ['Koffer', 2], ['Hammer', 2],
    ['Hose', 1], ['Gabel', 1], ['Nagel', 1], ['Feder', 1], ['Besen', 1], ['Dose', 1], ['Vase', 1], ['Ofen', 1], ['Rabe', 1], ['Lupe', 1], ['Löwe', 1], ['Nudel', 1],
  ],
};

/* ================================================================ G2-646 ck und tz */
// [Wort, Bild, ck / k / tz / z]. k and z stand after a consonant (l, n, r) or after au, ei, eu or a long vowel. Brezel is
// out (the Swiss spelling Bretzel is a word too).
const CKTZ = {
  items: [
    ['Jacke', 'clothing/jacket', 'ck'], ['Glocke', 'christmas/bell', 'ck'], ['Schnecke', 'forest creatures/snail', 'ck'], ['Socke', 'accessories/sock', 'ck'],
    ['Mücke', 'insects and bugs/mosquito', 'ck'], ['Wecker', 'around the house/alarm_clock', 'ck'], ['Rock', 'clothing/skirt', 'ck'], ['Rucksack', 'camping/backpack', 'ck'],
    ['Wolke', 'weather/cloud', 'k'], ['Gurke', 'vegetables/cucumber', 'k'], ['Bank', 'furniture/bench', 'k'], ['Schaukel', 'toys/swing', 'k'], ['Schrank', 'furniture/cabinet', 'k'],
    ['Katze', 'pets/cat', 'tz'], ['Mütze', 'clothing/beanie', 'tz'], ['Latzhose', 'clothing/overalls', 'tz'], ['Spielplatz', 'activities/playground', 'tz'],
    ['Kerze', 'christmas/candle', 'z'], ['Pilz', 'vegetables/mushroom', 'z'], ['Kranz', 'christmas/wreath', 'z'], ['Kreuz', 'easter/cross', 'z'], ['Brezel', 'bakery/pretzel', 'z'],
  ],
  // Stufe 3: [sentence with "__" for the gap, the word, the letters]
  sentences: [
    ['Im Winter trage ich eine warme Mü__e.', 'Mütze', 'tz'], ['Die Schne__e kriecht langsam über das Blatt.', 'Schnecke', 'ck'],
    ['Auf dem Kuchen brennt eine Ker__e.', 'Kerze', 'z'], ['Am Himmel zieht eine dunkle Wol__e vorbei.', 'Wolke', 'k'],
    ['Die Ka__e fängt eine Maus.', 'Katze', 'tz'], ['Ich packe mein Heft in den Ru__sack.', 'Rucksack', 'ck'],
    ['Unter der Tanne wächst ein Pil__.', 'Pilz', 'z'],
    ['Lisa sitzt auf der Schau__el.', 'Schaukel', 'k'], ['Mila zieht ihre neue Ja__e an.', 'Jacke', 'ck'],
    ['Der Fischer wirft sein Ne__ aus.', 'Netz', 'tz'], ['Im Park steht eine Ban__ aus Holz.', 'Bank', 'k'],
    ['Unsere Klasse gewinnt einen Po__al.', 'Pokal', 'k'],
  ],
};

/* ================================================================ G2-647 Langes i: ie */
const IE = {
  long: [['Biene', 'Things That Fly/bee', 'Bie-ne'], ['Ziege', 'farm animals/goat', 'Zie-ge'], ['Brief', 'post office/letter', 'Brief'],
    ['Spiegel', 'around the house/mirror', 'Spie-gel'], ['Stiefel', 'clothing/boots', 'Stie-fel'], ['Klavier', 'music/piano', 'Kla-vier'], ['Zwiebel', 'vegetables/onion', 'Zwie-bel'],
    ['Sieb', 'kitchen tools/colander', 'Sieb', { notL3: 'a small colander reads as a Schüssel' }]],
  short: [['Fisch', 'animals/fish'], ['Ring', 'accessories/ring'], ['Pinsel', 'around the house/brush'], ['Insel', 'beach/island'],
    ['Tisch', 'around the house/table'], ['Schiff', 'vehicles/ship'], ['Kissen', 'around the house/pillow']],
  // long i written without e: Merkwörter (the heart box)
  merk: [['Igel', 'forest creatures/hedgehog'], ['Tiger', 'animals/tiger'], ['Kiwi', 'fruits/kiwi'], ['Biber', 'forest creatures/beaver']],
  // Stufe 3: [sentence with "__" for ie or i, the word, ie / i]
  sentences: [
    ['Die Kinder sp__len im Hof.', 'spielen', 'ie'], ['Wir schw__mmen im See.', 'schwimmen', 'i'], ['Die Vögel fl__gen in den Süden.', 'fliegen', 'ie'],
    ['Ich tr__nke ein Glas Milch.', 'trinke', 'i'], ['Die Katze l__gt auf dem Sofa.', 'liegt', 'ie'], ['Wir s__ngen ein Lied.', 'singen', 'i'],
    ['Im Winter fr__ren wir.', 'frieren', 'ie'], ['Wir spr__ngen über den Bach.', 'springen', 'i'], ['Wir sch__ben den Wagen.', 'schieben', 'ie'],
    ['Mia s__tzt auf der Bank.', 'sitzt', 'i'],
  ],
};

/* ================================================================ G2-648 Merkwörter mit h */
// [Wort, Bild, the index of the h] — the h is printed in colour AND bold AND underlined (it shows on a grey copy).
// Every word is a Dehnungs-h before l, m, n or r (review: Kuh, Schuh and froh have the silbentrennende h, found by
// lengthening — Kü-he, Schu-he, fro-he — so they belong to Verlängern, not to the Merkwörter). The bean picture reads
// as a pea pod: Bohne is out, Lehrerin (the teacher with her book; the card prints the word) keeps ten cards.
const DEHN = {
  cards: [['Uhr', 'around the house/clock'], ['Lehrerin', 'classroom/teacher'], ['Zahn', 'body parts/tooth'], ['Huhn', 'farm animals/chicken'],
    ['Stuhl', 'classroom/chair'], ['Kohl', 'vegetables/cabbage'], ['Ohr', 'body parts/ear'], ['Hahn', 'farm animals/rooster'],
    ['Möhre', 'vegetables/carrot'], ['Fahrrad', 'vehicles/bicycle']],
  // [sentence with "___", the one card word that fits it]
  sentences: [
    ['Die ___ erklärt uns die Aufgabe.', 'Lehrerin'], ['Die ___ zeigt die Zeit.', 'Uhr'], ['Mein ___ wackelt. Bald fällt er heraus.', 'Zahn'], ['Das ___ legt ein Ei.', 'Huhn'],
    ['Ich sitze am Tisch auf einem ___.', 'Stuhl'], ['Der Hase knabbert am ___.', 'Kohl'], ['Mit dem ___ höre ich.', 'Ohr'],
    ['Der ___ kräht am Morgen.', 'Hahn'], ['Der Hase knabbert an einer ___.', 'Möhre'], ['Ich fahre mit dem ___ zur Schule.', 'Fahrrad'],
  ],
  // Stufe 3: verbs and adjectives with h (no picture) and a sentence for each
  words: [['fahren', 'Wir ___ mit dem Bus zum Zoo.'], ['wohnen', 'Wir ___ in einem gelben Haus.'], ['zählen', 'Wir ___ bis zwanzig.'],
    ['mehr', 'Ich möchte noch ___ Saft.'], ['ihr', 'Kommt ___ morgen mit zum Turnen?'], ['ohne', 'Ich gehe nie ___ Mütze in den Schnee.'], ['kühl', 'Im Keller ist es ___.']],
};

/* ================================================================ G2-649 ß oder ss */
// pictures: [Wort, Bild, ß / ss, what is heard before the s (l a long vowel / k a short vowel / d au, ei, eu)]
const SZ = {
  pics: [['Fuß', 'body parts/foot', 'ß', 'l'], ['Strauß', 'birds/ostrich', 'ß', 'd'], ['Gießkanne', 'around the house/watering_can', 'ß', 'l'],
    ['Tasse', 'around the house/cup', 'ss', 'k'], ['Schlüssel', 'around the house/key', 'ss', 'k'], ['Kissen', 'around the house/pillow', 'ss', 'k'],
    ['Schloss', 'around the house/lock', 'ss', 'k'], ['Messer', 'kitchen tools/knife', 'ss', 'k'], ['Sessel', 'furniture/armchair', 'ss', 'k'],
    ['Schüssel', 'kitchen tools/bowl', 'ss', 'k'], ['Fluss', 'camping/river', 'ss', 'k']],
  // sentences: [sentence with "__", the word, ß / ss, what is heard before the s (l / k / d)]
  sentences: [
    ['Wir gehen über die Stra__e.', 'Straße', 'ß', 'l'], ['Der Tee ist sehr hei__.', 'heiß', 'ß', 'd'], ['Das Eis schmeckt sü__.', 'süß', 'ß', 'l'],
    ['Ich gie__e die Blumen.', 'gieße', 'ß', 'l'], ['Ein Elefant ist gro__.', 'groß', 'ß', 'l'], ['Oma schickt viele Grü__e.', 'Grüße', 'ß', 'l'],
    ['Zum Essen gibt es Klö__e.', 'Klöße', 'ß', 'l'],
    ['Nach dem Regen ist die Wiese na__.', 'nass', 'ss', 'k'], ['Ich trinke ein Glas Wa__er.', 'Wasser', 'ss', 'k'], ['Das Eichhörnchen frisst eine Nu__.', 'Nuss', 'ss', 'k'],
    ['Mama gibt mir einen Ku__.', 'Kuss', 'ss', 'k'], ['Wir e__en zu Mittag.', 'essen', 'ss', 'k'], ['Ich wei__ die Antwort.', 'weiß', 'ß', 'd'],
  ],
  // Stufe 3: one-syllable words to lengthen: [Wort mit Lücke, ß / ss, die Verlängerung]
  longer: [['Fu__', 'ß', 'Fü-ße'], ['Strau__', 'ß', 'Strau-ße'], ['Gru__', 'ß', 'Grü-ße'], ['Klo__', 'ß', 'Klö-ße'], ['gro__', 'ß', 'gro-ße'], ['sü__', 'ß', 'sü-ße'],
    ['Flu__', 'ss', 'Flüs-se'], ['Schlo__', 'ss', 'Schlös-ser'], ['Ku__', 'ss', 'Küs-se'], ['Nu__', 'ss', 'Nüs-se'], ['na__', 'ss', 'nas-se'], ['Fa__', 'ss', 'Fäs-ser']],
};

/* ================================================================ G2-650 Das Rechtschreibgespräch */
// [Wort, the hard spot (from, length), the strategy (mi Mitsprechen, ve Verlängern, ab Ableiten, me Merken), what the
// child says]. Every word has ONE strategy: no t at the end (Mitsprechen or Verlängern), no ie (a rule or a Merkwort).
const GESP = {
  words: [
    ['Hund', [3, 1], 've', 'Ich schreibe d, weil ich in Hunde ein d höre.'],
    ['Berg', [3, 1], 've', 'Ich schreibe g, weil ich in Berge ein g höre.'],
    ['Korb', [3, 1], 've', 'Ich schreibe b, weil ich in Körbe ein b höre.'],
    ['Ball', [2, 2], 've', 'Ich verlängere: Bäl-le. Die erste Silbe endet mit l, die zweite beginnt mit l. Darum schreibe ich ll.'],
    ['Fuß', [2, 1], 've', 'Ich schreibe ß, weil ich in Füße ein langes ü und ein zischendes s höre.'],
    ['Bäume', [1, 2], 'ab', 'Ich schreibe äu, weil Bäume von Baum kommt.'],
    ['Hände', [1, 1], 'ab', 'Ich schreibe ä, weil Hände von Hand kommt.'],
    ['Mäuse', [1, 2], 'ab', 'Ich schreibe äu, weil Mäuse von Maus kommt.'],
    ['Gläser', [2, 1], 'ab', 'Ich schreibe ä, weil Gläser von Glas kommt.'],
    ['Häuser', [1, 2], 'ab', 'Ich schreibe äu, weil Häuser von Haus kommt.'],
    ['Uhr', [1, 1], 'me', 'Uhr ist ein Merkwort. Ich merke mir das h.'],
    ['Huhn', [2, 1], 'me', 'Huhn ist ein Merkwort. Ich merke mir das h.'],
    ['Stuhl', [3, 1], 'me', 'Stuhl ist ein Merkwort. Ich merke mir das h.'],
    ['Vogel', [0, 1], 'me', 'Vogel ist ein Merkwort. Ich merke mir das V.'],
    ['Igel', [0, 1], 'me', 'Igel ist ein Merkwort. Das lange i hat kein e.'],
    ['Sonne', [2, 2], 'mi', 'Ich spreche Son-ne in Silben. Die erste Silbe endet mit n, die zweite beginnt mit n.'],
    ['Teller', [2, 2], 'mi', 'Ich spreche Tel-ler in Silben. Die erste Silbe endet mit l, die zweite beginnt mit l.'],
    ['Puppe', [2, 2], 'mi', 'Ich spreche Pup-pe in Silben. Die erste Silbe endet mit p, die zweite beginnt mit p.'],
    ['Tasse', [2, 2], 'mi', 'Ich spreche Tas-se in Silben. Die erste Silbe endet mit s, die zweite beginnt mit s.'],
    ['Kanne', [2, 2], 'mi', 'Ich spreche Kan-ne in Silben. Die erste Silbe endet mit n, die zweite beginnt mit n.'],
  ],
  strategies: [
    ['mi', 'Mitsprechen', 'Ich spreche in Silben.'], ['ve', 'Verlängern', 'Ich mache das Wort länger.'],
    ['ab', 'Ableiten', 'Ich suche ein verwandtes Wort.'], ['me', 'Merken', 'Ich merke mir das Wort.'],
  ],
};

/* ================================================================ G2-651 Oberbegriffe */
const OBER = {
  cats: [
    ['Obst', [['Apfel', 'fruits/apple'], ['Birne', 'fruits/pear'], ['Banane', 'fruits/banana'], ['Zitrone', 'fruits/lemon'], ['Erdbeere', 'fruits/strawberry'],
      ['Kiwi', 'fruits/kiwi'], ['Ananas', 'fruits/pineapple'], ['Orange', 'fruits/orange']]],
    ['Kleidung', [['Hose', 'clothing/trousers'], ['Mütze', 'clothing/beanie'], ['Schal', 'clothing/scarf'], ['Kleid', 'clothing/dress'], ['Pullover', 'clothing/sweater'],
      ['Jacke', 'clothing/jacket'], ['Rock', 'clothing/skirt'], ['Socke', 'accessories/sock']]],
    ['Fahrzeuge', [['Bus', 'vehicles/bus'], ['Zug', 'vehicles/train'], ['Fahrrad', 'vehicles/bicycle'], ['Auto', 'vehicles/car'], ['Traktor', 'vehicles/tractor'],
      ['Motorrad', 'vehicles/motorcycle'], ['Lastwagen', 'vehicles/truck']]],
    ['Möbel', [['Tisch', 'furniture/table'], ['Stuhl', 'furniture/chair'], ['Bett', 'furniture/bed'], ['Sofa', 'furniture/sofa'], ['Sessel', 'furniture/armchair'],
      ['Schrank', 'furniture/cabinet']]],
    ['Werkzeug', [['Hammer', 'tools/hammer'], ['Säge', 'tools/handsaw'], ['Bohrmaschine', 'tools/electric_drill'], ['Maßband', 'tools/tape_measure']]],
    ['Musikinstrumente', [['Geige', 'music/violin'], ['Trommel', 'music/drum'], ['Gitarre', 'music/guitar'], ['Flöte', 'music/flute'], ['Trompete', 'music/trumpet'],
      ['Xylophon', 'music/xylophone'], ['Klavier', 'music/piano']]],
  ],
  // the second part: three group words the child collects four members for (no group of the first part)
  collect: ['Tiere', 'Spielzeug', 'Gemüse', 'Blumen', 'Getränke', 'Berufe'],
};

/* ================================================================ G2-652 Teekesselchen */
// only pairs whose two meanings are both drawn in the library (Maus, Schloss, Birne have one drawn meaning: they stand in
// the jokes, where the child draws what was meant)
const TEE = {
  pairs: [
    ['Hahn', ['farm animals/rooster', 'der Hahn (das Tier)'], ['around the house/faucet', 'der Wasserhahn']],
    ['Nagel', ['tools/nail', 'der Nagel (zum Hämmern)'], ['body parts/nail', 'der Fingernagel']],
    ['Schnecke', ['forest creatures/snail', 'die Schnecke (das Tier)'], ['bakery/cinnamon_roll', 'die Schnecke vom Bäcker']],
  ],
  // [the word, its drawn meaning, the other meaning the child draws]: a picture without a partner on the page
  odd: [['Birne', ['fruits/pear', 'die Birne (das Obst)'], 'die Glühbirne']],
  // [the joke, the word, what was meant (the child draws it)]
  jokes: [
    ['Papa sagt: „Die Maus liegt neben dem Laptop.“ Mia ruft: „Iiih!“', 'Maus', 'die Computermaus'],
    ['Mama sagt: „Ich wechsle die Birne in der Lampe.“ Ben fragt: „Wächst in der Lampe Obst?“', 'Birne', 'die Glühbirne'],
    ['Mama ruft: „Dreh bitte den Hahn zu!“ Paul läuft zum Hühnerstall.', 'Hahn', 'den Wasserhahn'],
    ['Papa sagt: „Mein Nagel ist abgebrochen.“ Emma bringt ihm einen Nagel aus der Werkzeugkiste.', 'Nagel', 'den Fingernagel'],
    ['Oma sagt: „Ich bringe vom Bäcker eine Schnecke mit.“ Tim fragt: „Kriecht sie über den Tisch?“', 'Schnecke', 'die Schnecke zum Essen (das Gebäck)'],
    ['Die Lehrerin sagt: „Nehmt ein Blatt heraus.“ Ole holt ein Blatt vom Baum.', 'Blatt', 'ein Blatt Papier'],
    ['Der König sagt: „Ich gehe in mein Schloss.“ Lina fragt: „Passt du denn durch das Schlüsselloch?“', 'Schloss', 'das Schloss mit Türmen, in dem der König wohnt'],
    ['Opa sagt: „Heute trage ich eine Fliege.“ Lea ruft: „Igitt, auf deinem Hemd?“', 'Fliege', 'die Fliege am Hemdkragen (eine Schleife)'],
    ['Papa sagt: „Mir fehlt eine Mutter für die Schraube.“ Jonas ruft: „Mama, du sollst in die Werkstatt!“', 'Mutter', 'die Schraubenmutter'],
  ],
};

/* ================================================================ G2-653 Sinnschritte */
// lines as printed in the narrow column ("|" = a Sinnschritt stroke, printed on Stufe 2). l1: every sentence on two
// lines (one line end inside it). The texts are true; the stories happen to no one in particular.
const SINN = [
  { title: 'Der Drachen',
    l1: [['Im Herbst baut Paul', 'mit Opa einen Drachen.'], ['Sie nehmen zwei Stäbe,', 'Papier und eine Schnur.'], ['Opa bindet die Stäbe', 'zu einem Kreuz.'],
      ['Paul malt auf das Papier', 'ein lustiges Gesicht.'], ['Am Sonntag gehen beide', 'auf das Stoppelfeld.'], ['Der Wind weht', 'heute kräftig.'],
      ['Paul rennt los, und', 'der Drachen steigt hoch.'], ['Am Abend sind beide müde', 'und glücklich.']],
    lines: ['Im Herbst baut Paul | mit Opa einen', 'Drachen. | Sie nehmen zwei dünne', 'Stäbe, | Papier | und eine lange', 'Schnur. | Opa bindet die Stäbe | zu', 'einem Kreuz. | Paul klebt das Papier', 'darauf | und malt ein lustiges', 'Gesicht. | Zum Schluss binden sie', 'einen bunten Schwanz | an den', 'Drachen. | Am Sonntag gehen die', 'beiden | auf das Stoppelfeld.', 'Der Wind ist kräftig.', 'Paul rennt los, | und der Drachen', 'steigt hoch | in den Himmel.', 'Er tanzt über den Bäumen.', 'Paul hält die Schnur gut fest.', 'Nach einer Stunde | holt er den', 'Drachen langsam ein. | Am Abend sind', 'beide müde, | aber glücklich.'] },
  { title: 'Der Regenwurm',
    l1: [['Nach dem Regen kommen', 'Regenwürmer aus der Erde.'], ['Ein Regenwurm hat', 'keine Augen.'], ['Er hat auch', 'keine Beine.'],
      ['Er kriecht, indem er sich', 'lang und kurz macht.'], ['Der Regenwurm frisst', 'alte Blätter.'], ['Dabei lockert er', 'die Erde auf.'],
      ['So können die Pflanzen', 'gut wachsen.'], ['Findest du einen Regenwurm,', 'setze ihn vorsichtig auf die Erde.']],
    lines: ['Nach einem Regen | kommen viele', 'Regenwürmer | aus der Erde.', 'Ein Regenwurm hat keine Augen | und', 'keine Beine. | Trotzdem merkt er, | ob', 'es hell oder dunkel ist.', 'Er kriecht, | indem er sich lang | und', 'dann wieder kurz macht. | Am Tag', 'bleibt er meistens | in der Erde.', 'In der Nacht | zieht er alte Blätter', 'in seine Röhre. | Die Blätter frisst', 'er. | Dabei lockert er die Erde auf.', 'So können die Pflanzen gut', 'wachsen. | Gärtner freuen sich | über', 'viele Regenwürmer. | Wenn du einen', 'findest, | setze ihn vorsichtig', 'zurück in die Erde.'] },
  { title: 'Am See',
    l1: [['Am Samstag fährt Mia', 'mit Papa an den See.'], ['Mia packt ihre Badesachen', 'in den Rucksack.'], ['Am See ist', 'das Wasser noch kalt.'],
      ['Mia steckt zuerst', 'nur die Zehen hinein.'], ['Dann springt sie', 'mutig ins Wasser.'], ['Papa baut am Ufer', 'eine Burg aus Sand.'],
      ['Zum Mittag essen beide', 'Brote und Äpfel.'], ['Auf der Heimfahrt', 'schläft Mia im Auto ein.']],
    lines: ['Am Samstag fährt Mia | mit Papa an', 'den See. | Mia packt ihre Badesachen', 'in den Rucksack. | Am See ist das', 'Wasser noch kalt. | Mia steckt', 'zuerst | nur die Zehen hinein.', 'Dann springt sie mutig | ins Wasser.', 'Papa schwimmt ein Stück mit ihr.', 'Danach bauen die beiden | am Ufer', 'eine Burg aus Sand. | Zum Mittag', 'essen sie | Brote und Äpfel. | Am', 'Nachmittag sehen sie | zwei Enten', 'mit ihren Küken. | Die Küken', 'schwimmen | hinter der Mutter her.', 'Auf der Heimfahrt | schläft Mia im', 'Auto ein.'] },
];

/* ================================================================ G2-654 Lesetandem */
// the lines as printed; level 1 texts carry their Silben ("-"), coloured in turn on the page (and a Silbenbogen under each,
// so a grey copy shows them too). The running word count is computed from the lines.
const TANDEM = {
  1: [
    { title: 'Die Katze Mimi', lines: ['Mi-mi ist ei-ne klei-ne Kat-ze.', 'Sie hat ein wei-ches Fell.', 'Am Mor-gen trinkt sie Was-ser.', 'Dann spielt sie mit ei-nem Ball.',
      'Der Ball rollt un-ter das Bett.', 'Mi-mi kriecht hin-ter-her.', 'Sie holt den Ball wie-der her-vor.', 'Am Mit-tag ist Mi-mi mü-de.',
      'Sie legt sich auf das So-fa.', 'Dort schläft sie lan-ge.', 'Am A-bend wacht sie wie-der auf.', 'Jetzt hat sie gro-ßen Hun-ger.'] },
    { title: 'Der Schneemann', lines: ['Heu-te hat es ge-schneit.', 'Ben und Ida lau-fen in den Gar-ten.', 'Sie rol-len ei-ne gro-ße Ku-gel.', 'Dann rol-len sie ei-ne klei-ne-re.',
      'O-ben kommt ein Kopf da-rauf.', 'Die Na-se ist ei-ne Möh-re.', 'Zwei Stei-ne sind die Au-gen.', 'Ida bringt ei-nen al-ten Hut.',
      'Nun ist der Schnee-mann fer-tig.', 'Die Kin-der la-chen.', 'Am nächs-ten Tag scheint die Son-ne.', 'Der Schnee-mann wird klei-ner und klei-ner.'] },
    { title: 'Im Garten', lines: ['O-ma hat ei-nen Gar-ten.', 'Dort wach-sen To-ma-ten und Boh-nen.', 'Lu-ca hilft O-ma ger-ne.', 'Er gießt die Pflan-zen mit Was-ser.',
      'Da-nach pflückt er To-ma-ten.', 'Ei-ne To-ma-te ist noch grün.', 'Die lässt er hän-gen.', 'O-ma macht ei-nen Sa-lat.',
      'Lu-ca isst ei-ne gan-ze Schüs-sel.', 'Es schmeckt sehr gut.', 'Nach dem Es-sen spie-len sie Ball.', 'O-ma kann sehr weit wer-fen.'] },
  ],
  2: [
    { title: 'Der Fuchs im Wald', lines: ['Im Wald lebt ein Fuchs. Er hat ein', 'rotes Fell und einen buschigen Schwanz.', 'Am Tag ruht der Fuchs oft in seinem Bau.',
      'Der Bau ist eine Höhle unter der Erde.', 'Wenn es dunkel wird, geht der Fuchs auf', 'die Jagd. Er fängt Mäuse und frisst auch',
      'Beeren und Früchte. Der Fuchs kann sehr', 'gut hören. Er hört eine Maus sogar unter', 'dem Schnee. Dann springt er hoch und',
      'landet mit den Pfoten zuerst. Im Frühling', 'bekommt die Füchsin Junge. Die kleinen', 'Füchse spielen vor dem Bau. Sie balgen',
      'sich und jagen ihren eigenen Schwanz.', 'Die Füchsin passt gut auf ihre Jungen auf.'] },
    { title: 'Der Ausflug', lines: ['Heute macht die Klasse 2b einen Ausflug.', 'Alle Kinder treffen sich am Bahnhof. Sie', 'fahren mit dem Zug in die Stadt. Dort',
      'besuchen sie ein Museum. Hier stehen die', 'Skelette von Dinosauriern. Ein Dinosaurier', 'ist so groß wie ein Haus.',
      'Die Kinder staunen. Danach essen alle', 'ihre Brote im Park. Jonas teilt seine', 'Kekse mit Leo. Am Nachmittag fahren sie',
      'wieder zurück. Im Zug erzählen die Kinder,', 'was ihnen am besten gefallen hat. Leo', 'fand den großen Dinosaurier am tollsten.',
      'Jonas mochte die kleinen Fossilien lieber.', 'Am Abend sind alle müde und zufrieden.'] },
    { title: 'Die Sonnenblume', lines: ['Im Frühling steckt Hanna einen Kern in', 'die Erde. Sie gießt ihn jeden Tag. Nach', 'einer Woche wächst ein kleiner grüner',
      'Spross heraus. Die Pflanze wird jeden Tag', 'ein Stück größer. Im Sommer ist sie', 'größer als Hanna. Oben öffnet sich eine',
      'große gelbe Blüte. Sie ist so groß wie', 'ein Teller. Bienen fliegen zu der Blume', 'und sammeln Nektar. Im Herbst hat die',
      'Blüte viele schwarze Kerne. Hanna hebt', 'einige Kerne auf. Im nächsten Frühling', 'will sie neue Sonnenblumen pflanzen.',
      'Die anderen Kerne bekommen im Winter die', 'Vögel. Sie picken sie aus der Blüte.'] },
  ],
  3: [
    { title: 'Die Brieftaube', lines: ['Früher haben Menschen Tauben benutzt, um', 'Briefe zu schicken. Solche Tauben heißen', 'Brieftauben. Eine Brieftaube findet von',
      'weit her den Weg zurück zu ihrem Taubenschlag.', 'Niemand weiß ganz genau, wie sie das schafft.', 'Forscher glauben, dass die Taube sich an',
      'der Sonne, an Bergen, Flüssen und Straßen', 'orientiert. Man hat den Tauben kleine', 'Röhrchen an das Bein gebunden. Darin steckte',
      'ein winziger Brief. Dann hat man die Taube', 'fliegen lassen. Sie flog nach Hause, und', 'dort konnte jemand den Brief lesen. Eine',
      'Brieftaube kann an einem Tag viele hundert', 'Kilometer weit fliegen. Heute schicken wir', 'Nachrichten mit dem Telefon oder dem Computer.',
      'Doch es gibt noch immer Menschen, die', 'Brieftauben halten. Sie lassen ihre Tauben', 'bei Wettflügen gegeneinander fliegen. Dafür',
      'bringen sie die Tauben weit weg. Dort lassen', 'sie alle Tauben zur gleichen Zeit fliegen.', 'Die Taube, die als Erste zu Hause ankommt,', 'hat gewonnen.'] },
    { title: 'Ein Tag im Schnee', lines: ['Als Lotta am Morgen aus dem Fenster schaut,', 'ist alles weiß. In der Nacht hat es viel', 'geschneit. Schnell zieht sie ihren',
      'Schneeanzug, die Stiefel, die Mütze und die', 'Handschuhe an. Ihr Bruder Emil holt den', 'Schlitten aus dem Keller. Zusammen gehen',
      'sie zu dem kleinen Hügel hinter der Schule.', 'Dort sind schon viele Kinder. Lotta setzt', 'sich vorne auf den Schlitten, Emil hinten.',
      'Sie sausen den Hügel hinunter. Unten', 'fallen beide in den weichen Schnee und', 'lachen. Danach bauen sie eine Burg aus',
      'Schnee. Emil formt Schneebälle, und Lotta', 'stellt sie in einer Reihe auf. Als ihre', 'Finger ganz kalt sind, gehen sie nach Hause.',
      'Mama hat Kakao gekocht. Lotta wärmt ihre', 'Hände an der Tasse. Draußen fängt es', 'wieder an zu schneien. Lotta und Emil', 'sehen den dicken Flocken zu. Morgen wollen',
      'die beiden wieder Schlitten fahren. Vielleicht', 'bauen sie dann auch einen Schneemann.'] },
    { title: 'Die Honigbiene', lines: ['Eine Honigbiene lebt nicht allein. Sie', 'wohnt mit vielen tausend anderen Bienen', 'in einem Bienenstock. Jede Biene hat dort',
      'eine Aufgabe. Die Königin legt die Eier.', 'Die Arbeiterinnen putzen den Stock, füttern', 'die jungen Bienen und bauen Waben aus',
      'Wachs. Viele Arbeiterinnen fliegen hinaus', 'zu den Blüten. Dort sammeln sie Nektar und', 'Blütenstaub. Wenn eine Biene viele Blumen',
      'gefunden hat, fliegt sie zurück. Im Stock', 'tanzt sie. Mit ihrem Tanz zeigt sie den', 'anderen Bienen, wo die Blumen sind. Aus dem',
      'Nektar machen die Bienen Honig. Den Honig', 'brauchen sie im Winter als Futter. Der', 'Imker darf einen Teil davon nehmen. Bienen',
      'sind sehr wichtig. Wenn sie von Blüte zu', 'Blüte fliegen, tragen sie den Blütenstaub', 'weiter. So können Äpfel, Kirschen und viele',
      'andere Früchte wachsen. Ohne Bienen gäbe es', 'viel weniger Obst. Deshalb pflanzen manche', 'Menschen Blumen, die Bienen gern mögen.'] },
  ],
};

module.exports = { SATZ, BEGL, ABSCHR, VERL, ABL, DOPP, CKTZ, IE, DEHN, SZ, GESP, OBER, TEE, SINN, TANDEM };

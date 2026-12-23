/**
 * data/literacy/fibel-de.js — the bank of the 19 German Fibel sheets (Batch DE-1, Daily Teaching System Stage F-3,
 * 2026-11-29): one sheet per letter lesson of the Klasse-1 Deutsch year (scripts/units/year/design.de.literacy.json),
 * stage N of the reading scope scripts/readers/scope.de.js = the N-th letter lesson.
 *
 * PICS: every German word a sheet shows as a picture, pinned to ONE library picture (theme/noun), read by the builder on
 * the contact sheets (work/pics/*.png): it shows what the word says to a six-year-old. A picture whose word a child names
 * otherwise is not here (the football "Ball" may be "Fußball", the cake "Torte", the stove "Herd", the basket
 * "Einkaufskorb", the lip "Mund"). { draw } = a person of the figure set (fibel-de-art.js people()): the library has no
 * Mama, Papa, Oma or Opa. { pic, n } = n of the picture side by side (a plural: Mäuse, Hüte).
 *
 * STAGES[n]: units (the letters of the lesson: card, lanes, Anlautbild, the empty Lautgebärde box or not), the hunt (the
 * pictures to circle: a word is a HIT by its sound, which the code re-derives from the scope parser and refuses when the
 * bank says otherwise), the reading words (every one readable at stage n: types/_shared/fibel-de-scope.js, checked when
 * the factory loads and again by qa/verify-f-de-1.js) and the third-level task of the lesson.
 */
'use strict';
const PICS = {
  // people (drawn)
  Mama: { draw: 'mama' }, Papa: { draw: 'papa' }, Vater: { draw: 'papa' }, Oma: { draw: 'oma' }, Opa: { draw: 'opa' },
  // stage 1-5
  Maus: { pic: 'pets/mouse' }, Ameise: { pic: 'insects and bugs/ant' }, Mond: { pic: 'space/moon' }, Mund: { pic: 'body parts/mouth' },
  Mais: { pic: 'vegetables/corn' }, Maske: { pic: 'accessories/mask' }, Mantel: { pic: 'clothing/coat' }, Muschel: { pic: 'beach/seashell' },
  Muffin: { pic: 'bakery/muffin' }, Melone: { pic: 'breakfast/melon' }, Messer: { pic: 'kitchen tools/knife' },
  Apfel: { pic: 'fruits/apple' }, Affe: { pic: 'zoo animals/monkey' }, Ananas: { pic: 'fruits/pineapple' }, Adler: { pic: 'birds/eagle' }, Astronaut: { pic: 'space/astronaut' },
  Löwe: { pic: 'zoo animals/lion' }, Igel: { pic: 'forest creatures/hedgehog' }, Lampe: { pic: 'around the house/lamp' }, Löffel: { pic: 'around the house/spoon' },
  Leiter: { pic: 'tools/ladder' }, Laterne: { pic: 'camping/lantern' }, Libelle: { pic: 'insects and bugs/dragonfly' }, Lineal: { pic: 'classroom/ruler' },
  Insel: { pic: 'beach/island' }, Iglu: { pic: 'winter/igloo' }, Lama: { pic: 'farm animals/llama' }, Lamm: { pic: 'farm animals/lamb' }, lila: { pic: 'colors/purple' },
  Ohr: { pic: 'body parts/ear' }, Orange: { pic: 'fruits/orange' }, Oktopus: { pic: 'ocean life/octopus' }, Sonne: { pic: 'weather/sun' }, Salat: { pic: 'vegetables/lettuce' }, Socke: { pic: 'accessories/sock' },
  Sand: { pic: 'summer/sand' }, Saft: { pic: 'breakfast/juice' }, Sessel: { pic: 'furniture/armchair' }, Sieb: { pic: 'kitchen tools/colander' },
  Esel: { pic: 'animals/donkey' }, Rose: { pic: 'flowers/rose' }, Ente: { pic: 'animals/duck' }, Elefant: { pic: 'animals/elephant' }, Engel: { pic: 'christmas/angel' },
  Erdbeere: { pic: 'fruits/strawberry' }, Erbsen: { pic: 'At the Supermarket/peas' }, Ring: { pic: 'accessories/ring' }, Rakete: { pic: 'space/rocket' },
  Rock: { pic: 'clothing/skirt' }, Raupe: { pic: 'insects and bugs/caterpillar' }, Roller: { pic: 'toys/scooter' }, rosa: { pic: 'colors/pink' }, rot: { pic: 'colors/red' },
  Uhr: { pic: 'around the house/clock' }, Unterhose: { pic: 'clothing/underpants' }, Nase: { pic: 'body parts/nose' }, Nest: { pic: 'spring/nest' },
  Nagel: { pic: 'tools/nail' }, Nudeln: { pic: 'At the Supermarket/pasta' }, Nashorn: { pic: 'zoo animals/rhinoceros' },
  // stage 6-12
  Tomate: { pic: 'vegetables/tomato' }, Ei: { pic: 'At the Supermarket/egg' }, Tasse: { pic: 'around the house/cup' }, Tiger: { pic: 'animals/tiger' },
  Teller: { pic: 'around the house/plate' }, Tisch: { pic: 'around the house/table' }, Tulpe: { pic: 'flowers/tulip' }, Trommel: { pic: 'music/drum' },
  Telefon: { pic: 'around the house/telephone' }, Traktor: { pic: 'vehicles/tractor' }, Tor: { pic: 'around the house/gate' }, Eimer: { pic: 'beach/bucket' },
  Eichhörnchen: { pic: 'camping/squirrel' }, Eichel: { pic: 'miscellaneous/acorn' },
  Fisch: { pic: 'animals/fish' }, Hase: { pic: 'easter/bunny' }, Fuß: { pic: 'body parts/foot' }, Feder: { pic: 'easter/feather' }, Flasche: { pic: 'kitchen tools/bottle' },
  Flöte: { pic: 'music/flute' }, Frosch: { pic: 'forest creatures/frog' }, Fenster: { pic: 'around the house/window' }, Fahrrad: { pic: 'vehicles/bicycle' },
  Hut: { pic: 'accessories/hat' }, Hose: { pic: 'clothing/trousers' }, Hund: { pic: 'pets/dog' }, Haus: { pic: 'miscellaneous/house' }, Hammer: { pic: 'tools/hammer' },
  Harfe: { pic: 'music/harp' }, Huhn: { pic: 'farm animals/hen' }, Herz: { pic: 'shapes/heart' }, Honig: { pic: 'breakfast/honey' }, Sofa: { pic: 'furniture/sofa' },
  Wal: { pic: 'animals/whale' }, Dose: { pic: 'At the Supermarket/can' }, Wolke: { pic: 'weather/cloud' }, Wurm: { pic: 'spring/worm' }, Wurst: { pic: 'breakfast/sausage' },
  Wolf: { pic: 'animals/wolf' }, Waffel: { pic: 'bakery/waffle' }, Welle: { pic: 'beach/wave' }, Weste: { pic: 'clothing/vest' }, Delfin: { pic: 'animals/dolphin' },
  Domino: { pic: 'toys/domino' }, Donut: { pic: 'breakfast/donut' }, Dino: { pic: 'toys/dinosaur' },
  Auto: { pic: 'toys/car' }, Puppe: { pic: 'toys/doll' }, Auge: { pic: 'body parts/eye' }, Daumen: { pic: 'body parts/thumb' }, Zaun: { pic: 'around the house/fence' },
  Pinsel: { pic: 'around the house/brush' }, Pilz: { pic: 'vegetables/mushroom' }, Paket: { pic: 'post office/package' }, Panda: { pic: 'animals/panda' },
  Papagei: { pic: 'birds/parrot' }, Pizza: { pic: 'At the Supermarket/pizza' }, Pinguin: { pic: 'animals/penguin' },
  Kamel: { pic: 'animals/camel' }, Banane: { pic: 'fruits/banana' }, Kerze: { pic: 'christmas/candle' }, Krone: { pic: 'accessories/crown' }, Kamm: { pic: 'around the house/comb' },
  Katze: { pic: 'pets/cat' }, Keks: { pic: 'bakery/cookie' }, Kiwi: { pic: 'fruits/kiwi' }, Kissen: { pic: 'around the house/pillow' }, Bus: { pic: 'vehicles/bus' },
  Buch: { pic: 'classroom/book' }, Bett: { pic: 'around the house/bed' }, Brot: { pic: 'At the Supermarket/bread' }, Besen: { pic: 'around the house/broom' },
  Biber: { pic: 'forest creatures/beaver' }, Birne: { pic: 'fruits/pear' }, Blume: { pic: 'spring/flower' },
  Schaf: { pic: 'farm animals/sheep' }, Gabel: { pic: 'around the house/fork' }, Schal: { pic: 'clothing/scarf' }, Schere: { pic: 'classroom/scissors' }, Schiff: { pic: 'vehicles/ship' },
  Schuh: { pic: 'clothing/shoe' }, Gans: { pic: 'farm animals/goose' }, Gurke: { pic: 'vegetables/cucumber' }, Geige: { pic: 'music/violin' }, Giraffe: { pic: 'animals/giraffe' },
  Gras: { pic: 'spring/grass' }, Glas: { pic: 'kitchen tools/glass' }, Geist: { pic: 'miscellaneous/ghost' }, Globus: { pic: 'classroom/globe' }, Gitarre: { pic: 'music/guitar' },
  Zebra: { pic: 'animals/zebra' }, Zug: { pic: 'vehicles/train' }, Zelt: { pic: 'camping/tent' }, Zitrone: { pic: 'fruits/lemon' },
  Koch: { pic: 'occupations/cook' }, Milch: { pic: 'breakfast/milk' }, Drache: { pic: 'Things That Fly/dragon' }, Elch: { pic: 'animals/moose' }, Teppich: { pic: 'around the house/rug' },
  Kirche: { pic: 'christmas/church' }, Brötchen: { pic: 'bakery/bun' }, Küche: { pic: 'around the house/kitchen' }, Pfirsich: { pic: 'fruits/peach' }, Schlauch: { pic: 'around the house/hose' }, Knoblauch: { pic: 'vegetables/garlic' }, Mädchen: { pic: 'toys/girl' },
  // stage 13-19
  Bär: { pic: 'forest creatures/bear' }, Tür: { pic: 'around the house/door' }, Käse: { pic: 'breakfast/cheese' }, Käfer: { pic: 'Things That Fly/beetle' },
  Möwe: { pic: 'beach/seagull' }, Öl: { pic: 'At the Supermarket/oil' }, Schildkröte: { pic: 'animals/turtle' }, Mütze: { pic: 'clothing/beanie' },
  Küken: { pic: 'farm animals/chick' }, Hütte: { pic: 'camping/cabin' }, Würfel: { pic: 'toys/dice' }, Gürtel: { pic: 'clothing/belt' }, Schüssel: { pic: 'kitchen tools/bowl' },
  Kürbis: { pic: 'vegetables/pumpkin' }, Hüte: { pic: 'accessories/hat', n: 3 }, Bälle: { pic: 'toys/ball', n: 3 }, Ball: { pic: 'toys/ball' },
  Hand: { pic: 'body parts/hand' }, Hände: { pic: 'body parts/hand', n: 2 }, Zug2: { pic: 'vehicles/train' }, Züge: { pic: 'vehicles/train', n: 3, apart: true },
  Wölfe: { pic: 'animals/wolf', n: 3 }, Gläser: { pic: 'kitchen tools/glass', n: 3 }, Bücher: { pic: 'classroom/book', n: 3 }, Kämme: { pic: 'around the house/comb', n: 3 },
  // stage 13 «eins oder mehrere» (live fix 2026-11-30): the many-pictures of pairsUml and pairsPlain
  Möwen: { pic: 'beach/seagull', n: 3, apart: true }, Flöten: { pic: 'music/flute', n: 3 }, Sägen: { pic: 'tools/handsaw', n: 3 }, Schüsseln: { pic: 'kitchen tools/bowl', n: 3 },
  Hunde: { pic: 'pets/dog', n: 3 }, Autos: { pic: 'toys/car', n: 3 }, Katzen: { pic: 'pets/cat', n: 3 }, Enten: { pic: 'animals/duck', n: 3 }, Kerzen: { pic: 'christmas/candle', n: 3 },
  Eule: { pic: 'birds/owl' }, Mäuse: { pic: 'pets/mouse', n: 2, apart: true }, Jacke: { pic: 'clothing/jacket' }, Kreuz: { pic: 'easter/cross' }, Feuer: { pic: 'camping/campfire' },
  Flugzeug: { pic: 'vehicles/airplane' }, Häuser: { pic: 'miscellaneous/house', n: 2 }, Leuchtturm: { pic: 'beach/lighthouse' }, Tropfen: { pic: 'weather/raindrop' }, Feuerwehr: { pic: 'vehicles/fire_truck' },
  Biene: { pic: 'Things That Fly/bee' }, Vogel: { pic: 'spring/bird' }, Ziege: { pic: 'farm animals/goat' }, Brief: { pic: 'post office/letter' }, Papier: { pic: 'classroom/paper' },
  Klavier: { pic: 'music/piano' }, Knie: { pic: 'body parts/knee' }, Stiefel: { pic: 'clothing/boots' }, Spiegel: { pic: 'furniture/mirror' }, Radieschen: { pic: 'vegetables/radish' },
  Vase: { pic: 'around the house/vase' }, Pullover: { pic: 'clothing/sweater' }, Verband: { pic: 'hospital/bandage' }, Veilchen: { pic: 'flowers/violet' }, Oval: { pic: 'shapes/oval' },
  Vogelhaus: { pic: 'spring/birdhouse' }, Ventilator: { pic: 'around the house/fan' }, Kissen2: { pic: 'around the house/pillow' }, Ring2: { pic: 'accessories/ring' },
  Stern: { pic: 'christmas/star' }, Spinne: { pic: 'insects and bugs/spider' }, Stift: { pic: 'classroom/pen' }, Storch: { pic: 'birds 2/stork' }, Stempel: { pic: 'post office/stamp' },
  Stier: { pic: 'farm animals/bull' }, Strand: { pic: 'summer/beach' }, Spargel: { pic: 'vegetables/asparagus' }, Spritze: { pic: 'hospital/syringe' }, Spüle: { pic: 'around the house/sink' },
  Pferd: { pic: 'farm animals/horse' }, Kopf: { pic: 'body parts/head' }, Topf: { pic: 'kitchen tools/pot' }, Pfanne: { pic: 'around the house/pan' }, Pfau: { pic: 'birds/peacock' },
  Pfeife: { pic: 'accessories/whistle' }, Pfütze: { pic: 'spring/puddle' }, Glocke: { pic: 'christmas/bell' }, Schnecke: { pic: 'forest creatures/snail' },
  Rucksack: { pic: 'camping/backpack' }, Mücke: { pic: 'insects and bugs/mosquito' }, Deckel: { pic: 'kitchen tools/lid' }, Hocker: { pic: 'furniture/stool' },
  Bank: { pic: 'furniture/bench' }, Schrank: { pic: 'around the house/closet' } /* (live fix round 9, 2026-12-01) the cabinet reads as «Kleiderschrank» / «Kommode» (REVIEW must): the open wardrobe, read and passed in the sound role */, Geschenk: { pic: 'christmas/present' }, Schinken: { pic: 'At the Supermarket/ham' },
  Zange: { pic: 'tools/pliers' }, Kleiderschrank: { pic: 'around the house/wardrobe' }, Krankenwagen: { pic: 'vehicles/ambulance' }, Zunge: { pic: 'body parts/tongue' }, Känguru: { pic: 'zoo animals/kangaroo' }, Flamingo: { pic: 'birds/flamingo' },
  Schmetterling: { pic: 'forest creatures/butterfly' }, Strauß: { pic: 'birds/ostrich' }, Soße: { pic: 'At the Supermarket/sauce' }, Gießkanne: { pic: 'around the house/watering_can' },
  Taxi: { pic: 'vehicles/taxi' }, Saxophon: { pic: 'music/saxophone' }, Mixer: { pic: 'around the house/blender' }, Pyramide: { pic: 'shapes/pyramid' },
  Zylinder: { pic: 'shapes/cylinder' }, Qualle: { pic: 'ocean life/jellyfish' }, Quadrat: { pic: 'shapes/square' }, Computer: { pic: 'classroom/computer' },
  Popcorn: { pic: 'At the Supermarket/popcorn' }, Baby: { pic: 'toys/baby' }, Kühlbox: { pic: 'beach/cooler' },
  // review 2026-11-29: replacements a six-year-old names as the word
  Säge: { pic: 'tools/handsaw' }, Stuhl: { pic: 'classroom/chair' }, Stein: { pic: 'camping/rock' }, Spielplatz: { pic: 'activities/playground' },
  Schlange: { pic: 'reptiles and Amphibians/cobra' }, Finger: { pic: 'body parts/finger' }, Teddy: { pic: 'toys/teddy_bear' }, Xylophon: { pic: 'music/xylophone' },
  'U-Boot': { pic: 'vehicles/submarine' }, Nilpferd: { pic: 'zoo animals/hippopotamus' }, Wecker: { pic: 'around the house/alarm_clock' }, Joghurt: { pic: 'breakfast/yoghurt' }, Junge: { pic: 'classroom/student' },
  Bäume: { pic: 'tree/oak', n: 2, apart: true }, Liegestuhl: { pic: 'beach/chair' }, Zwiebel: { pic: 'vegetables/onion' }, Vögel: { pic: 'spring/bird', n: 2, apart: true },
  Schaukel: { pic: 'toys/swing' }, Sonnenblume: { pic: 'flowers/sunflower' }, Eis: { pic: 'summer/ice_cream' },
  // (live fix round 9, 2026-12-01) the words that take the place of a must (r9/FIBEL-BANKS-9.md)
  Roboter: { pic: 'toys/robot' }, Schwein: { pic: 'animals/pig' }, Sängerin: { pic: 'music/singer' },   // (live fix round 10b, REVIEW-13: the drawing is a woman)
};

/** pictures a hunt may offer as a FOIL (the code drops every one that begins with or carries a target of the page) */
const FOILS = ['Hund', 'Tisch', 'Fisch', 'Sonne', 'Igel', 'Löffel', 'Lampe', 'Esel', 'Tomate', 'Hut', 'Kerze', 'Krone',
  'Banane', 'Bus', 'Gabel', 'Zebra', 'Zelt', 'Tiger', 'Teller', 'Eimer', 'Feder', 'Fenster', 'Raupe', 'Ring', 'Rakete', 'Buch', 'Kamel', 'Katze', 'Giraffe', 'Gurke',
  'Biene', 'Vogel', 'Pferd', 'Schaf', 'Schere', 'Frosch', 'Erdbeere', 'Elefant', 'Trommel', 'Hammer', 'Herz', 'Wurm', 'Wurst', 'Delfin', 'Donut',
  'Domino', 'Puppe', 'Pinsel', 'Pilz', 'Panda', 'Pinguin', 'Kissen', 'Birne', 'Blume', 'Besen', 'Brot', 'Geige', 'Gitarre', 'Glas', 'Zitrone',
  'Zaun', 'Tür', 'Löwe', 'Käse', 'Eule', 'Ohr', 'Nest', 'Nagel', 'Schuh', 'Schal', 'Schiff', 'Auto', 'Mond', 'Apfel', 'Maus', 'Bett'].filter((w) => w !== 'Esel');   // the donkey reads as Zebra
/** other names a Klasse-1 child may give the PICTURE (review round 2026-11-29: a picture is named by the child, not by the
 *  bank): a foil is a foil only if none of its names begins with or carries a target sound */
const ALSO = { Schaf: ['Lamm'], Puppe: ['Mädchen'], Pferd: ['Pony'], Delfin: ['Fisch'], Wal: ['Fisch'], Hase: ['Kaninchen'],
  Möhre: ['Karotte'], Tasse: ['Becher'], Pilz: ['Fliegenpilz'], Laterne: ['Lampe'], Joghurt: ['Pudding'], Nilpferd: ['Flusspferd'], Liegestuhl: ['Stuhl'] };

/*
 * A stage: n, the lesson, the units, the hunt, the reading words and the third-level task.
 *   unit   { id, card (the letter card), lanes ([capital, small] or one lane), anlaut (its picture word), lg (the empty
 *            Lautgebärde box: the lessons where the design asks for it), note (a short line the TEACHER reads, printed small
 *            beside the card; never a word the child reads) }
 *   hunt   circle: targets [{ id, pieces, pos: 'initial'|'any', pool }]: the child circles every picture that begins with /
 *                  carries a target; the foils come from FOILS (or `foils`), none beginning with or carrying a target
 *          chips:  options [{ chip, pieces, pos, pool }]: under each picture the option chips; the child circles the one
 *                  it hears (every picture carries exactly one option)
 *   syll   the syllables of the reading row (level 2)
 *   read   the reading words joined to their pictures (each word has a PICS entry), "Ro-se" = with its Silben
 *   row    words read without a picture (level 2-3): the designer's words that have none (so, al-so, Li-sa)
 *   copy   words to trace and write (level 3)
 *   l3     the third-level task: { kind, ... } (fibel-de.js MAKERS)
 */
const STAGES = [
  null,
  { n: 1, lesson: 'Die Buchstaben M m und A a',
    units: [{ id: 'm', card: 'Mm', lanes: ['M', 'm'], anlaut: 'Maus', lg: true }, { id: 'a', card: 'Aa', lanes: ['A', 'a'], anlaut: 'Ameise', lg: true }],
    hunt: { kind: 'circle', targets: [
      { id: 'm', pieces: ['m'], pos: 'initial', pool: ['Mond', 'Mais', 'Maske', 'Mütze', 'Muschel', 'Messer'] },
      { id: 'a', pieces: ['a'], pos: 'initial', pool: ['Apfel', 'Affe', 'Ananas', 'Astronaut'] }] },
    syll: ['Ma', 'ma', 'am', 'Am', 'Ma', 'am', 'ma', 'Am'],
    read: ['Ma-ma'], readFoils: ['Mond', 'Muschel', 'Mais', 'Muffin', 'Mund'],   // (live fix round 9, 2026-12-01) Mantel → Muffin (the coat reads as «Jacke»)
      // two always free beside the hunt (review: three pictures on Stufe 3)
    copy: ['Ma-ma'],
    l3: { kind: 'copy', n: 1 } },
  { n: 2, lesson: 'Die Buchstaben L l wie Löwe und I i wie Igel',
    units: [{ id: 'l', card: 'Ll', lanes: ['L', 'l'], anlaut: 'Löwe', lg: true }, { id: 'i', card: 'Ii', lanes: ['I', 'i'], anlaut: 'Igel', lg: true }],
    hunt: { kind: 'circle', targets: [
      { id: 'l', pieces: ['l'], pos: 'initial', pool: ['Lampe', 'Löffel', 'Leiter', 'Laterne', 'Libelle', 'Lineal'] },
      { id: 'i', pieces: ['i'], pos: 'initial', pool: ['Insel', 'Iglu'] }] },
    syll: ['La', 'Li', 'Ma', 'Mi', 'la', 'li', 'ma', 'mi', 'al', 'im'],
    read: ['Ma-ma', 'La-ma', 'Lamm', 'li-la'],
    copy: ['La-ma', 'li-la', 'Mi-la', 'Mi-mi', 'Li-li', 'Ma-ma'],
    l3: { kind: 'copy', n: 2 } },
  { n: 3, lesson: 'Die Buchstaben O o und S s',
    units: [{ id: 'o', card: 'Oo', lanes: ['O', 'o'], anlaut: 'Ohr', lg: true }, { id: 's', card: 'Ss', lanes: ['S', 's'], anlaut: 'Sonne', lg: true }],
    hunt: { kind: 'circle', targets: [
      // (live fix round 4, 2026-11-30, BRIEF-4 item 16: the orange drawn alone is a guess — Mandarine, Pfirsich, Aprikose,
      // in the north Apfelsine — so it never stands in a hunt by first sound)
      // (live fix round 6, REVIEW-6: the binder is drawn upright and reads as a «Buch» — on g1684-7 a red book lies beside it;
      // the octopus, «Oktopus», is the O picture)
      // (live fix round 7, REVIEW-7 #36: many children say «Krake» or «Tintenfisch» for the octopus and lose the O — Opa instead)
      { id: 'o', pieces: ['o'], pos: 'initial', pool: ['Opa', 'Oma'] },
      { id: 's', pieces: ['s'], pos: 'initial', pool: ['Socke', 'Sessel', 'Säge', 'Sofa', 'Sonnenblume'] }] },
    syll: ['So', 'Sa', 'Si', 'Mo', 'Lo', 'so', 'sa', 'lo', 'mo', 'si'],
    read: ['O-ma', 'Ma-ma', 'La-ma', 'Lamm', 'li-la'],
    row: ['so', 'al-so', 'Li-sa', 'Sa-la-mi', 'Las-so'],
    copy: ['O-ma', 'Li-sa', 'al-so', 'Sa-mi', 'La-ma'],
    // levels 2-3: does the s hum (at the start: Socke, Sofa) or hiss (at the end: Haus, Bus)? the child circles the bee or the snake
    sumZisch: { summt: ['Socke', 'Sofa', 'Säge', 'Sonne', 'Sonnenblume'], zischt: ['Haus', 'Bus', 'Gras', 'Maus', 'Glas', 'Eis'] },
    l3: { kind: 'colour', sentences: ['Mi-la ist li-la.', 'Li-sa ist li-la.', 'Lo-la ist li-la.'], copy: ['O-ma', 'Li-sa'] } },
  { n: 4, lesson: 'Die Buchstaben E e und R r',
    units: [{ id: 'e', card: 'Ee', lanes: ['E', 'e'], anlaut: 'Elefant', lg: true }, { id: 'r', card: 'Rr', lanes: ['R', 'r'], anlaut: 'Rakete', lg: true }],
    hunt: { kind: 'circle', targets: [
      { id: 'e', pieces: ['e'], pos: 'initial', pool: ['Engel', 'Erdbeere', 'Erbsen'] },
      { id: 'r', pieces: ['r'], pos: 'initial', pool: ['Ring', 'Rock', 'Raupe', 'Roboter'] }] },   // (live fix round 9, 2026-12-01) Roller → Roboter
    syll: ['Re', 'Ro', 'Ra', 'se', 'le', 'ro', 're', 'ri', 'Ri', 'ler'],
    read: ['Rol-ler', 'Ses-sel', 'Mes-ser', 'ro-sa'],
    read3: ['Ro-se', 'Rol-ler', 'Ses-sel', 'Mes-ser'],
    row: ['Ro-se', 'E-sel', 'Le-o', 'Ro-sa-li', 'E-la'],
    row3: ['Ro-se', 'E-sel', 'Ma-ri-o', 'Re-mo', 'E-la', 'Le-o'],
    schwaLight: true,
    copy: ['Ro-se', 'E-sel', 'Rol-ler', 'Ses-sel'],
    l3: { kind: 'roses', colours: ['ro-sa', 'li-la'] } },
  { n: 5, lesson: 'Die Buchstaben U u und N n',
    units: [{ id: 'u', card: 'Uu', lanes: ['U', 'u'], anlaut: 'Uhr', lg: true }, { id: 'n', card: 'Nn', lanes: ['N', 'n'], anlaut: 'Nest', lg: true }],
    hunt: { kind: 'circle', targets: [
      { id: 'u', pieces: ['u'], pos: 'initial', pool: ['Unterhose', 'U-Boot'] },
      { id: 'n', pieces: ['n'], pos: 'initial', pool: ['Nagel', 'Nashorn'] }] },
    read: ['Son-ne', 'In-sel', 'Ro-se', 'Rol-ler', 'Ses-sel', 'Mes-ser', 'O-ma'],
    read3: ['A-na-nas', 'Li-ne-al'], read3Foils: ['Rose', 'Insel', 'Sonne'],
    row: ['Na-me', 'Ro-si-ne', 'Ni-na', 'nun', 'Lu-na', 'U-li', 'Nuss', 'Mus', 'Ur-sel'],
    copy: ['A-na-nas', 'Son-ne', 'In-sel', 'Li-ne-al', 'Lu-na', 'Nuss'],
    l3: { kind: 'read3' } },
  { n: 6, lesson: 'Die Buchstaben T t und Ei ei',
    units: [{ id: 't', card: 'Tt', lanes: ['T', 't'], anlaut: 'Tomate', lg: true }, { id: 'ei', card: 'Ei ei', lanes: ['Ei', 'ei'], anlaut: 'Ei', lg: true, wide: true }],
    hunt: { kind: 'circle', targets: [
      { id: 't', pieces: ['t'], pos: 'initial', pool: ['Tasse', 'Tiger', 'Teller', 'Tisch', 'Trommel', 'Telefon', 'Traktor'] },
      { id: 'ei', pieces: ['ei'], pos: 'initial', pool: ['Eimer', 'Eichhörnchen', 'Eichel'] }] },
    read: ['Tas-se', 'Ei-mer', 'Lei-ter', 'Tel-ler', 'Man-tel', 'La-ter-ne', 'Tor', 'Nest', 'A-mei-se'],
    row: ['nein', 'rot', 'Seil', 'Ei', 'Eis', 'Reis'],
    l3: { kind: 'fit', n: 2 } },
  { n: 7, lesson: 'Die Buchstaben F f und H h',
    units: [{ id: 'f', card: 'Ff', lanes: ['F', 'f'], anlaut: 'Fisch', lg: true }, { id: 'h', card: 'Hh', lanes: ['H', 'h'], anlaut: 'Hase', lg: true }],
    hunt: { kind: 'circle', targets: [
      { id: 'f', pieces: ['f'], pos: 'initial', pool: ['Fuß', 'Feder', 'Frosch', 'Fenster', 'Fahrrad'] },
      { id: 'h', pieces: ['h'], pos: 'initial', pool: ['Hut', 'Hose', 'Hund', 'Haus', 'Hammer', 'Huhn', 'Herz'] }] },
    read: ['Ho-se', 'Hut', 'So-fa', 'Ham-mer', 'Af-fe', 'E-le-fant', 'Fens-ter', 'Te-le-fon'],
    row: ['Ha-se', 'O-fen', 'Ha-fen', 'Fass', 'hat'],
    l3: { kind: 'pick', n: 3 } },
  { n: 8, lesson: 'Die Buchstaben W w und D d',
    units: [{ id: 'w', card: 'Ww', lanes: ['W', 'w'], anlaut: 'Wal', lg: true }, { id: 'd', card: 'Dd', lanes: ['D', 'd'], anlaut: 'Dino', lg: true }],
    hunt: { kind: 'circle', targets: [
      { id: 'w', pieces: ['w'], pos: 'initial', pool: ['Wolke', 'Wurm', 'Wurst', 'Welle', 'Weste'] },
      { id: 'd', pieces: ['d'], pos: 'initial', pool: ['Delfin', 'Domino', 'Donut'] }] },
    read: ['Hund', 'Mond', 'Mund', 'Wurm', 'Wurst', 'Waf-fel', 'Wes-te', 'Del-fin', 'Fe-der', 'Do-mi-no'],
    finalD: true,
    row: ['Wol-le', 'Da-me', 'Wind', 'Nu-del', 'Rad', 'Wald'],
    l3: { kind: 'pick', n: 3, articles: true } },
  { n: 9, lesson: 'Die Buchstaben Au au und P p',
    units: [{ id: 'au', card: 'Au au', lanes: ['Au', 'au'], anlaut: 'Auto', lg: true, wide: true }, { id: 'p', card: 'Pp', lanes: ['P', 'p'], anlaut: 'Pinguin', lg: true }],
    hunt: { kind: 'circle', targets: [
      { id: 'au', pieces: ['au'], pos: 'any', pool: ['Auge', 'Maus', 'Haus', 'Raupe', 'Zaun'] },
      { id: 'p', pieces: ['p'], pos: 'initial', pool: ['Pinsel', 'Pilz', 'Panda', 'Papagei', 'Pizza', 'Pinguin'] }] },
    read: ['Au-to', 'Maus', 'Haus', 'Rau-pe', 'O-pa', 'Pa-pa', 'Tul-pe', 'Lam-pe', 'Pan-da', 'Pin-sel'],
    row: ['Pau-se', 'auch', 'Pu-del'],
    l3: { kind: 'text' } },
  { n: 10, lesson: 'Die Buchstaben K k und B b',
    units: [{ id: 'k', card: 'Kk', lanes: ['K', 'k'], anlaut: 'Kamel', lg: true }, { id: 'b', card: 'Bb', lanes: ['B', 'b'], anlaut: 'Banane', lg: true }],
    hunt: { kind: 'circle', targets: [
      { id: 'k', pieces: ['k'], pos: 'initial', pool: ['Kerze', 'Krone', 'Katze', 'Kiwi', 'Kissen'] },
      { id: 'b', pieces: ['b'], pos: 'initial', pool: ['Bus', 'Buch', 'Bett', 'Brot', 'Besen', 'Birne', 'Blume'] }] },
    read: ['Bus', 'Brot', 'Be-sen', 'Kis-sen', 'Kro-ne', 'Ra-ke-te', 'Bir-ne', 'Blu-me', 'Ki-wi', 'Bett'],
    row: ['Ki-no', 'Ba-na-ne', 'Ball', 'Ka-mel'],
    l3: { kind: 'draw' } },
  { n: 11, lesson: 'Die Buchstaben Sch sch und G g',
    units: [{ id: 'sch', card: 'Sch sch', lanes: ['Sch', 'sch'], anlaut: 'Schere', lg: true, wide: true }, { id: 'g', card: 'Gg', lanes: ['G', 'g'], anlaut: 'Gabel', lg: true }],
    hunt: { kind: 'circle', targets: [
      { id: 'sch', pieces: ['sch'], pos: 'any', pool: ['Schuh', 'Schere', 'Fisch', 'Schal', 'Schwein', 'Tisch', 'Frosch', 'Muschel'] },   // (live fix round 9, 2026-12-01) Schiff → Schwein
      { id: 'g', pieces: ['g'], pos: 'initial', pool: ['Gurke', 'Geige', 'Globus', 'Gras', 'Glas', 'Geist', 'Gitarre'] }] },   // (live fix round 9, 2026-12-01) Giraffe → Globus (R12-1: /ʒ/, not /g/)
    read: ['Schaf', 'Schal', 'Tisch', 'Fisch', 'Ga-bel', 'Gras', 'I-gel', 'Sche-re', 'Gur-ke', 'Ti-ger', 'Gei-ge', 'Mu-schel', 'Frosch'],
    row: ['Ta-sche', 'Re-gen', 'Na-gel'],
    l3: { kind: 'underline', target: 'sch' } },
  { n: 12, lesson: 'Die Buchstabengruppe ch und der Buchstabe Z z',
    units: [{ id: 'ch', card: 'ch', lanes: ['ch'], anlaut: 'Buch', lg: true, wide: true, sounds: true }, { id: 'z', card: 'Zz', lanes: ['Z', 'z'], anlaut: 'Zebra', lg: true }],
    hunt: { kind: 'circle', targets: [
      { id: 'ch', pieces: ['ch'], pos: 'any', pool: ['Koch', 'Drache', 'Milch', 'Eichel', 'Kirche', 'Leuchtturm', 'Eichhörnchen'] }],   // (live fix round 9, 2026-12-01) Küche → Leuchtturm (ch after eu: the ich sound)
      foils: ['Ball', 'Schaf', 'Hund', 'Tisch', 'Fisch', 'Sonne', 'Hut', 'Igel', 'Löffel', 'Banane', 'Gabel', 'Kerze', 'Rose', 'Maus', 'Auto', 'Tiger', 'Eimer'] },
    // the two sounds of ch (the level-2 sort): ach after a, o, u, au; ich everywhere else
    chSort: { ach: ['Koch', 'Drache'], ich: ['Milch', 'Eichel', 'Kirche', 'Leuchtturm', 'Eichhörnchen'] },   // (live fix round 9, 2026-12-01) Küche → Leuchtturm
    read: ['Zug', 'Zelt', 'Pilz', 'Herz', 'Zaun', 'Kat-ze', 'Ker-ze', 'Zi-tro-ne'],
    l3: { kind: 'ich' } },
  { n: 13, lesson: 'Die Umlaute Ä, Ö und Ü',
    units: [{ id: 'ä', card: 'Ää', lanes: ['Ä', 'ä'], anlaut: 'Bär', dots: true }, { id: 'ö', card: 'Öö', lanes: ['Ö', 'ö'], anlaut: 'Löwe', dots: true }, { id: 'ü', card: 'Üü', lanes: ['Ü', 'ü'], anlaut: 'Tür', dots: true }],
    hunt: { kind: 'chips', options: [
      { chip: 'ä', pieces: ['ä'], pos: 'any', pool: ['Käse', 'Känguru', 'Hände', 'Sängerin'] },   // (live fix round 9, 2026-12-01) Käfer → Känguru, Bälle → Sänger; (round 10b, REVIEW-13) → Sängerin: the drawing is a woman
      { chip: 'ö', pieces: ['ö'], pos: 'any', pool: ['Löffel', 'Schildkröte', 'Vögel'] },
      { chip: 'ü', pieces: ['ü'], pos: 'any', pool: ['Mütze', 'Küken', 'Würfel', 'Kürbis'] }] },
    read: ['Kä-se', 'Kü-ken', 'Löf-fel', 'Wür-fel', 'Kür-bis', 'Kä-fer', 'Müt-ze', 'Schild-krö-te'],
    row: ['Bär', 'mü-de', 'Kö-nig', 'Hän-de', 'Lö-we'],
    pairs: [['Hut', 'Hü-te'], ['Ball', 'Bäl-le'], ['Hand', 'Hän-de'], ['Wolf', 'Wöl-fe'], ['Glas', 'Glä-ser'], ['Buch', 'Bü-cher'], ['Zug', 'Zü-ge']],
    // live fix 2026-11-30 (a German teacher, Klasse 1): with only the pairs above every word WITH dots was many and every
    // word without dots one, so the dots gave the answer away. A group of three now always holds a word whose dots say
    // nothing about the number: a singular that has its dots already (pairsUml: Möwe – Möwen) or a plural without any
    // (pairsPlain: Hunde). Never a word whose plural is the same word (Käfer, Löffel, Mädchen: one and many both right).
    pairsUml: [['Mö-we', 'Mö-wen'], ['Flö-te', 'Flö-ten'], ['Sä-ge', 'Sä-gen'], ['Schüs-sel', 'Schüs-seln']],
    pairsPlain: [['Hund', 'Hun-de'], ['Au-to', 'Au-tos'], ['Kat-ze', 'Kat-zen'], ['En-te', 'En-ten'], ['Ker-ze', 'Ker-zen']],
    l3: { kind: 'pairs', n: 3, mixed: true } },
  { n: 14, lesson: 'Eu eu, äu und J j',
    units: [{ id: 'eu', card: 'Eu eu', lanes: ['Eu', 'eu'], anlaut: 'Eule', wide: true }, { id: 'äu', card: 'äu', lanes: ['äu'], anlaut: 'Mäuse', wide: true, fromAu: ['Maus', 'Mäu-se'] }, { id: 'j', card: 'Jj', lanes: ['J', 'j'], anlaut: 'Jacke' }],
    hunt: { kind: 'circle', targets: [
      { id: 'eu', pieces: ['eu', 'äu'], pos: 'any', pool: ['Kreuz', 'Feuer', 'Flugzeug', 'Häuser', 'Leuchtturm', 'Feuerwehr', 'Bäume'] },
      { id: 'j', pieces: ['j'], pos: 'initial', pool: ['Junge'] }] },
    read: ['Kreuz', 'Feu-er', 'Häu-ser', 'Flug-zeug'],
    row: ['Eu-le', 'heu-te', 'neun', 'Mäu-se', 'Bäu-me', 'Jä-ger', 'Ju-li', 'Leu-te', 'ja'],
    auWords: [['Mäu-se', 'Maus'], ['Häu-ser', 'Haus'], ['Bäu-me', 'Baum'], ['Zäu-ne', 'Zaun'], ['Läu-se', 'Laus'], ['Bäu-che', 'Bauch'], ['Fäus-te', 'Faust'], ['Kräu-ter', 'Kraut']],
    l3: { kind: 'auword', n: 3 } },
  { n: 15, lesson: 'ie und V v',
    units: [{ id: 'ie', card: 'ie', lanes: ['ie'], anlaut: 'Biene', wide: true }, { id: 'v', card: 'Vv', lanes: ['V', 'v'], anlaut: 'Vogel' }],
    hunt: { kind: 'circle', targets: [
      { id: 'ie', pieces: ['ie'], pos: 'any', pool: ['Ziege', 'Brief', 'Spiegel', 'Klavier', 'Stiefel', 'Radieschen', 'Zwiebel'] }],
      // short i or no i at all: a long i spelt without e (Tiger, Igel, Biber, Zitrone) would be heard as a hit
      foils: ['Fisch', 'Tisch', 'Schiff', 'Kissen', 'Ring', 'Insel', 'Pilz', 'Kirche', 'Gitarre', 'Hund', 'Sonne', 'Hut', 'Ball', 'Gabel', 'Rose', 'Maus', 'Wal', 'Kamm'] },
    // 2026-11-30 (a German teacher): Pullover left — many southern German and Austrian children say it with f, two right
    // answers. Oval (the shape, w everywhere) takes its place IN PLACE, so the shuffle of the w words is unchanged and a page
    // that never showed Pullover keeps its words (retiring it without a successor left level 2 with one w word: the
    // reading task takes Vase and Klavier). A third element { retired } would keep a word in the draw unprinted.
    vfw: [['Vo-gel', 'f'], ['Va-ter', 'f'], ['Va-se', 'w'], ['Kla-vier', 'w'],
      ['O-val', 'w', { replaces: 'Pul-lo-ver', at: '2026-11-30', why: 'Pullover is said with f by many southern German and Austrian children: two right answers' }],
      ['Veil-chen', 'f'], ['Vo-gel-haus', 'f'], ['Ven-ti-la-tor', 'w']],
    read: ['Zie-ge', 'Brief', 'Kla-vier', 'Va-se', 'Zwie-bel'],
    l3: { kind: 'sentencesDraw' } },
  { n: 16, lesson: 'St st und Sp sp am Wortanfang',
    units: [{ id: 'st', card: 'St st', lanes: ['St', 'st'], anlaut: 'Stern', wide: true }, { id: 'sp', card: 'Sp sp', lanes: ['Sp', 'sp'], anlaut: 'Spinne', wide: true }],
    hunt: { kind: 'chips', options: [
      { chip: 'St', pieces: ['st'], pos: 'initial', pool: ['Stiefel', 'Storch', 'Strand', 'Stuhl', 'Stein'] },
      { chip: 'Sp', pieces: ['sp'], pos: 'initial', pool: ['Spiegel', 'Spritze'] }],   // (live fix round 9, 2026-12-01) Spielplatz → Spritze
      // level 2: Sch as the third column
      third: { chip: 'Sch', pieces: ['sch'], pos: 'initial', pool: ['Schaf', 'Schal', 'Schere', 'Schwein', 'Schuh', 'Schnecke'] } },   // (live fix round 9, 2026-12-01) Schiff → Schwein
    row: ['Stern', 'Kis-te', 'Stift', 'Fens-ter', 'Spin-ne', 'Nest'],
    gaps: [['Stie-fel', 'St'], ['Spie-gel', 'Sp'], ['Storch', 'St'], ['Sprit-ze', 'Sp'], ['Stein', 'St']],   // (live fix round 9, 2026-12-01) Spiel-platz → Sprit-ze
    l3: { kind: 'gap', n: 3, copy: ['Der Stift ist rot.', 'Die Spin-ne ist schwarz.', 'Der Stern ist gelb.', 'Der Stie-fel ist braun.'] } },
  { n: 17, lesson: 'Pf pf und ck',
    units: [{ id: 'pf', card: 'Pf pf', lanes: ['Pf', 'pf'], anlaut: 'Pferd', wide: true }, { id: 'ck', card: 'ck', lanes: ['ck'], anlaut: 'Jacke', wide: true }],
    hunt: { kind: 'chips', options: [
      { chip: 'pf', pieces: ['pf'], pos: 'any', pool: ['Apfel', 'Topf', 'Pfanne', 'Pfau', 'Pfeife', 'Tropfen'] },   // (review 2026-12-23) not Pflaster: the drawing is a gauze bandage, a Verband
      { chip: 'ck', pieces: ['ck'], pos: 'any', pool: ['Socke', 'Glocke', 'Schnecke', 'Rock', 'Rucksack', 'Mücke', 'Hocker', 'Wecker'] }] },
    read: ['Ap-fel', 'Pfan-ne', 'So-cke', 'Glo-cke', 'Topf', 'Schne-cke', 'Pfau', 'Rock', 'Mü-cke', 'Pfei-fe', 'We-cker', 'Trop-fen'],
    gaps: [['Ap-fel', 'pf'], ['So-cke', 'ck'], ['Topf', 'pf'], ['Glo-cke', 'ck'], ['Rock', 'ck'], ['Trop-fen', 'pf'], ['Mü-cke', 'ck'], ['Schne-cke', 'ck'], ['We-cker', 'ck']],
    huntN: { 3: 4 }, matchLast: { 3: true },
    l3: { kind: 'gap', n: 4 } },
  { n: 18, lesson: 'ß, ng und nk',
    units: [{ id: 'ß', card: 'ß', lanes: ['ß'], anlaut: 'Fuß', rule: 'Nach einem langen Selbstlaut oder nach au, ei, eu schreibt man oft ß: Fuß, Straße, groß, Strauß.' }, { id: 'ng', card: 'ng', lanes: ['ng'], anlaut: 'Ring', wide: true }, { id: 'nk', card: 'nk', lanes: ['nk'], anlaut: 'Bank', wide: true }],
    hunt: { kind: 'chips', options: [
      { chip: 'ng', pieces: ['ng'], pos: 'any', pool: ['Zange', 'Engel', 'Schlange', 'Känguru', 'Schmetterling'] },   // (live fix round 9, 2026-12-01) Finger → Känguru
      { chip: 'nk', pieces: ['nk'], pos: 'any', pool: ['Schrank', 'Geschenk', 'Krankenwagen'] }] },
    huntN: { 1: 6, 2: 4, 3: 4 }, huntFirst: { 2: true, 3: true },
    read3Foils: ['Hut', 'Hund', 'Sonne', 'Apfel'],   // (live fix round 9, 2026-12-01) Ball → Hund (the soccer ball)
    read: ['Strauß', 'Gieß-kan-ne', 'Zan-ge', 'En-gel', 'Kän-gu-ru', 'Schlan-ge'],   // (live fix round 9, 2026-12-01) Fin-ger → Kän-gu-ru
    row: ['groß', 'Stra-ße', 'Fuß', 'Ring', 'Bank', 'An-ker', 'Jun-ge'],
    gaps: [['Zan-ge', 'ng'], ['Schrank', 'nk'], ['Kän-gu-ru', 'ng'] /* (live fix round 9, 2026-12-01) Fin-ger → Kän-gu-ru */, ['Ge-schenk', 'nk'], ['En-gel', 'ng'], ['Schlan-ge', 'ng'], ['Kran-ken-wa-gen', 'nk']],
    l3: { kind: 'gap', n: 3 } },
  { n: 19, lesson: 'Seltene Buchstaben: X x, Y y, Qu qu und C c',
    units: [{ id: 'x', card: 'Xx', lanes: ['X', 'x'], anlaut: 'Xylophon', note: 'x wie ks' }, { id: 'y', card: 'Yy', lanes: ['Y', 'y'], anlaut: 'Baby', note: 'y wie ü oder i' },
      { id: 'qu', card: 'Qu qu', lanes: ['Qu', 'qu'], anlaut: 'Qualle', wide: true, note: 'qu wie kw' }, { id: 'c', card: 'Cc', lanes: ['C', 'c'], anlaut: 'Computer', note: 'c wie k oder z' }],
    hunt: { kind: 'chips', options: [
      { chip: 'X', pieces: ['x'], pos: 'any', pool: ['Taxi', 'Mixer'] },
      { chip: 'Y', pieces: ['y'], pos: 'any', pool: ['Teddy'] },
      { chip: 'Qu', pieces: ['qu'], pos: 'any', pool: [] },
      { chip: 'C', pieces: ['c'], pos: 'any', pool: ['Popcorn'] }] },
    huntN: { 1: 4, 2: 4, 3: 4 },
    read: ['Ta-xi', 'Mi-xer', 'Ted-dy', 'Pop-corn'], readN: 2,
    row: ['He-xe', 'Po-ny', 'Ted-dy', 'Quel-le', 'Quark', 'Axt', 'Ta-xi', 'Mi-xer'],
    l3: { kind: 'ownword' } },
];

/** level-3 sentences of each stage (every word readable at the stage; checked) */
const SENT = {
  // stage 6: a picture and a sentence, does the sentence fit? (truth by the picture, read by the builder)
  fit6: [
    { pic: 'Teller', s: 'Das ist ein Tel-ler.', t: 1 }, { pic: 'Teller', s: 'Das ist ei-ne Tas-se.', t: 0 },
    { pic: 'Tasse', s: 'Das ist ei-ne Tas-se.', t: 1 }, { pic: 'Tasse', s: 'Das ist ein Tel-ler.', t: 0 },
    { pic: 'Eimer', s: 'Das ist ein Ei-mer.', t: 1 }, { pic: 'Eimer', s: 'Das ist ei-ne Tas-se.', t: 0 },
    { pic: 'Leiter', s: 'Das ist ei-ne Lei-ter.', t: 1 }, { pic: 'Leiter', s: 'Das ist ein Tor.', t: 0 },
    { pic: 'Melone', s: 'Das ist ei-ne Me-lo-ne.', t: 1 }, { pic: 'Melone', s: 'Das ist ein E-sel.', t: 0 },   // (live fix round 9, 2026-12-01) the lamb drawn as a sheep → the melon
    { pic: 'Nest', s: 'Das ist ein Nest.', t: 1 }, { pic: 'Nest', s: 'Das ist ein Ei.', t: 0 },
    { pic: 'Tomate', s: 'Das ist ei-ne To-ma-te.', t: 1 }, { pic: 'Tomate', s: 'Das ist ein Ei.', t: 0 },
    { pic: 'Ameise', s: 'Das ist ei-ne A-mei-se.', t: 1 }, { pic: 'Ameise', s: 'Das ist ein Lamm.', t: 0 },
  ],
  // stage 7 / 8: a sentence and two pictures (one thing in two colours or shapes, or two things): tick the one it says;
  // `group`: two items of one group never stand on one page (they share their pictures)
  pick7: [
    { group: 'hut', s: 'Das ist ein Hut.', right: 'accessories/hat', wrong: 'clothing/trousers', noun: 'Hut', wrongNoun: 'Hose' },
    { group: 'hut', s: 'Das ist ei-ne Ho-se.', right: 'clothing/trousers', wrong: 'accessories/hat', noun: 'Hose', wrongNoun: 'Hut' },
    { group: 'affe', s: 'Das ist ein Af-fe.', right: 'zoo animals/monkey', wrong: 'animals/elephant', noun: 'Affe', wrongNoun: 'Elefant' },
    { group: 'affe', s: 'Das ist ein E-le-fant.', right: 'animals/elephant', wrong: 'zoo animals/monkey', noun: 'Elefant', wrongNoun: 'Affe' },
    { group: 'tel', s: 'Das ist ein Te-le-fon.', right: 'around the house/telephone', wrong: 'around the house/window', noun: 'Telefon', wrongNoun: 'Fenster' },
    { group: 'tel', s: 'Das ist ein Fens-ter.', right: 'around the house/window', wrong: 'around the house/telephone', noun: 'Fenster', wrongNoun: 'Telefon' },
    { group: 'ham', s: 'Das ist ein Ham-mer.', right: 'tools/hammer', wrong: 'tools/handsaw', noun: 'Hammer', wrongNoun: 'Säge' },
  ],
  pick8: [
    { group: 'waffel', s: 'Die Waf-fel ist rund.', right: 'bakery/waffle', wrong: 'desserts and sweets/waffle', noun: 'Waffel' },
    { group: 'mond', s: 'Der Mond ist rund.', right: 'space/moon', wrong: 'shapes/moon', noun: 'Mond' },
    { group: 'wurm', s: 'Das ist ein Wurm.', right: 'spring/worm', wrong: 'insects and bugs/caterpillar', noun: 'Wurm', wrongNoun: 'Raupe' },
    { group: 'delfin', s: 'Das ist ein Del-fin.', right: 'animals/dolphin', wrong: 'animals/fish', noun: 'Delfin', wrongNoun: 'Fisch' },
  ],
  // stage 9: a text of three sentences, a question, three pictures (the first is the answer; the others are in the text or
  // could be, so the child must have read it)
  text9: [
    { text: ['O-pa und Pau-la sind im Au-to.', 'O-ma ist im Haus.', 'Sie malt.'], q: 'Wer ist im Haus?', options: ['Oma', 'Opa', 'Mama'] },
    { text: ['Pe-ter hat ei-ne Rau-pe.', 'Le-na hat ei-ne Maus.', 'Die Maus ist im Haus.'], q: 'Was hat Pe-ter?', options: ['Raupe', 'Maus', 'Puppe'] },
    { text: ['Ma-ma malt ei-ne Tul-pe.', 'Die Tul-pe ist rot.', 'Pau-la malt ei-ne Son-ne.'], q: 'Was malt Pau-la?', options: ['Sonne', 'Tulpe', 'Auto'] },
    { text: ['Die Maus ist im Haus.', 'Der Hund ist im Au-to.', 'Die Pup-pe ist auf dem So-fa.'], q: 'Wo ist der Hund?', options: ['Auto', 'Haus', 'Sofa'] },
    { text: ['To-ni malt ei-nen Pan-da.', 'Le-na malt ei-nen Af-fen.', 'Der Af-fe hat ei-nen Hut.'], q: 'Was malt To-ni?', options: ['Panda', 'Affe', 'Maus'] },
  ],
  // stage 10: read and draw (each sentence names what to draw; every word readable)
  draw10: ['Der Ball ist rot.', 'Im Korb ist ein Brot.', 'Die Ba-na-ne ist krumm.', 'Der Bus ist blau.', 'Der Bi-ber baut ein Haus.', 'Ein Ball ist im Bett.', 'Die Blu-me ist rot.', 'Der Ro-bo-ter ist blau.'],
  // stage 11: find and underline every sch
  sch11: ['Der Fisch ist im Glas.', 'Das Schaf ist im Gras.', 'Ma-ma hat ei-ne Ta-sche.', 'Die Sche-re ist un-ter dem Tisch.', 'Die Mu-schel ist im Sand.', 'O-pa hat ei-nen Schal.', 'Der Frosch ist im Schilf.', 'Ich wa-sche das Schaf.'],
  // stage 12: sentences with ich, the picture they say and one that it does not
  ich12: [
    { s: 'Ich ha-be ei-ne Kat-ze.', right: 'Katze', wrong: ['Hund'] },
    { s: 'Ich ma-le ei-nen Zug.', right: 'Zug', wrong: ['Bus'] },
    { s: 'Ich mag Milch.', right: 'Milch', wrong: ['Brot'] },
    { s: 'Ich ha-be ein Zelt.', right: 'Zelt', wrong: ['Haus'] },
    { s: 'Ich ma-le ein Herz.', right: 'Herz', wrong: ['Stern'] },
  ],
  // stage 15: sentences with die, sie, wie and viel; the child reads them and draws one
  ie15: ['Die Bie-ne ist auf der Blu-me.', 'Die Zie-ge ist auf der Wie-se.', 'Sie hat vie-le Bü-cher.', 'Lie-se malt ei-nen Vo-gel.', 'Der Brief ist von O-ma.', 'Vier Bie-nen sind im Gras.', 'Wie vie-le Ei-er sind im Nest?'],
};

/** (live fix round 9, 2026-12-01) (REVIEW-12 / R12-1) the other name a child gives a picture that carries dots: never the word «without dots» of
 *  the stage-13 one-or-many groups (the duck drawing is a yellow duckling, «Küken») */
const DOTS_ALSO = { Ente: ['Küken'] };
module.exports = { PICS, FOILS, ALSO, DOTS_ALSO, STAGES, SENT };

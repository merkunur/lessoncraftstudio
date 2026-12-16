/**
 * data/literacy/vk-de-lit.js — the bank of the German Vorschule Deutsch pages of Batch DE-LIT-A (types/_shared/vk-de-lit.js;
 * Daily Teaching System G5b, 2026-12-16). Every text here is original German, written for Vorschulkinder (5-6) by the
 * builder. The children do not read: every word printed on a child's page is for the adult (who reads it aloud) or a model;
 * what the adult says stands on the adult's page after the child's page ("Für die Erwachsenen").
 *
 * Pictures are pinned to library colour pictures (theme/noun), each one looked at at print size: a picture is used only
 * where a five-year-old names it with EXACTLY the German word the task needs. Refused after looking (never used as the
 * word they show): body parts/head (a boy's face: "Junge"), body parts/nose (a boy pointing), flowers/dandelion (a white
 * daisy, not Löwenzahn), kitchen tools/pitcher (Krug or Kanne), winter/evergreen (Tannenbaum), spring/puddle (a path),
 * shapes/circle (a plain disc), clothing/bow_tie (most children do not call it Fliege), animals/rabbit (Hase or Kaninchen).
 */
'use strict';

/** p(word, picture): a picture word */
const P = (w, pic) => ({ w, pic });

/* ---------------------------------------------------------------- K-903 Geräusche (de-lit-1) */
/**
 * A source of a noise: what the adult does or says (laut), and its group. Two pictures of one group never stand in one
 * row (Glocke and Telefon both ring; Regen and Wasserhahn both drip; Ente and Frosch both quak; Maus and Vogel both piep).
 */
const NOISE = [
  { ...P('Hund', 'pets/dog'), laut: '„Wau, wau!“ (bellen)', g: 'hund' },
  { ...P('Katze', 'pets/cat'), laut: '„Miau!“', g: 'katze' },
  { ...P('Kuh', 'farm animals/cow'), laut: '„Muuuh!“', g: 'kuh' },
  { ...P('Hahn', 'farm animals/rooster'), laut: '„Kikeriki!“', g: 'hahn' },
  { ...P('Schaf', 'farm animals/sheep'), laut: '„Mäh, mäh!“', g: 'maeh' },
  { ...P('Ente', 'farm animals/duck'), laut: '„Quak, quak!“', g: 'quak' },
  { ...P('Schwein', 'farm animals/pig'), laut: '„Grunz, grunz!“', g: 'grunz' },
  { ...P('Esel', 'farm animals/donkey'), laut: '„I-aah, i-aah!“', g: 'esel' },
  { ...P('Pferd', 'farm animals/horse'), laut: 'wiehern: „Hiiiihihi!“', g: 'pferd' },
  { ...P('Eule', 'animals/owl'), laut: '„Schuhu, schuhu!“', g: 'eule' },
  { ...P('Biene', 'insects and bugs/bee'), laut: '„Summ, summ, summ!“', g: 'summ' },
  { ...P('Löwe', 'zoo animals/lion'), laut: 'brüllen: „Roooaaar!“', g: 'brüll' },
  { ...P('Glocke', 'christmas/bell'), laut: '„Bim, bam, bim, bam!“ (oder eine Glocke läuten)', g: 'ring' },
  { ...P('Telefon', 'around the house/telephone'), laut: '„Drrring, drrring!“ (wie ein Telefon klingeln)', g: 'ring' },
  { ...P('Trommel', 'music/drum'), laut: '„Bum, bum, bum!“ (mit den Händen auf den Tisch trommeln)', g: 'trommel' },
  { ...P('Uhr', 'classroom/clock'), laut: '„Tick, tack, tick, tack.“', g: 'tick' },
  { ...P('Regen', 'spring/rain'), laut: 'mit den Fingerspitzen leise auf den Tisch tippen: „Plitsch, platsch, plitsch …“', g: 'wasser' },
  { ...P('Wasserhahn', 'around the house/faucet'), laut: '„Tropf, tropf, tropf.“', g: 'wasser' },
  { ...P('Auto', 'vehicles/car'), laut: 'hupen: „Tuut, tuut!“', g: 'auto' },
  { ...P('Zug', 'vehicles/train'), laut: '„Tsch, tsch, tsch, tschuuu!“', g: 'zug' },
  { ...P('Feuerwehrauto', 'vehicles/fire_truck'), laut: '„Tatütata, tatütata!“', g: 'sirene' },
  { ...P('Trompete', 'music/trumpet'), laut: '„Töröööö!“', g: 'troet' },
  { ...P('Baby', 'toys/baby'), laut: 'weinen wie ein Baby: „Uäää, uäää!“', g: 'baby' },
  { ...P('Schere', 'classroom/scissors'), laut: '„Schnipp, schnapp!“ (oder mit einer Schere Papier schneiden)', g: 'schere' },
  { ...P('Pfeife', 'accessories/whistle'), laut: 'pfeifen: „Pfiiiiiff!“', g: 'pfiff' },
  { ...P('Hammer', 'tools/hammer'), laut: 'mit der Faust auf den Tisch klopfen: „Klopf, klopf, klopf!“', g: 'klopf' },
];
/** things that make no noise of their own (the second picture of an easy row) */
const QUIET = [P('Stuhl', 'furniture/chair'), P('Buch', 'classroom/book'), P('Löffel', 'kitchen tools/spoon'), P('Apfel', 'fruits/apple'),
  P('Kissen', 'around the house/pillow'), P('Teller', 'kitchen tools/plate'), P('Blume', 'spring/flower'), P('Mütze', 'clothing/beanie'),
  P('Banane', 'fruits/banana'), P('Kerze', 'christmas/candle'), P('Teddybär', 'toys/teddy_bear'), P('Tisch', 'furniture/table'), P('Socke', 'accessories/sock')];

/* ---------------------------------------------------------------- K-904 Lange Wörter, kurze Wörter (de-lit-2) */
/** [word, picture, syllables, size of the THING: 3 big, 2 middle, 1 small]. Only words whose syllables every German
 *  speaker claps alike (no Marienkäfer: Ma-rien or Ma-ri-en; no Hubschrauber/Helikopter; no Pinguin). */
const LEN = [
  ['Haus', 'miscellaneous/house', 1, 3], ['Wal', 'animals/whale', 1, 3], ['Schiff', 'vehicles/ship', 1, 3],
  ['Bus', 'vehicles/bus', 1, 3], ['Bett', 'furniture/bed', 1, 3], ['Pferd', 'farm animals/horse', 1, 3], ['Kuh', 'farm animals/cow', 1, 3], ['Zelt', 'camping/tent', 1, 3],
  ['Ball', 'toys/ball', 1, 1], ['Hut', 'accessories/hat', 1, 1], ['Schuh', 'clothing/shoe', 1, 1], ['Ring', 'accessories/ring', 1, 1],
  ['Fisch', 'animals/fish', 1, 1], ['Maus', 'forest creatures/mouse', 1, 1], ['Brot', 'At the Supermarket/bread', 1, 1],
  ['Löffel', 'kitchen tools/spoon', 2, 1], 
  ['Gabel', 'kitchen tools/fork', 2, 1], 
  ['Kerze', 'christmas/candle', 2, 1], ['Feder', 'easter/feather', 2, 1], ['Hammer', 'tools/hammer', 2, 1], ['Pinsel', 'tools/paint_brush', 2, 1],
  ['Tiger', 'zoo animals/tiger', 2, 3], ['Zebra', 'zoo animals/zebra', 2, 3], ['Kamel', 'zoo animals/camel', 2, 3], ['Nashorn', 'zoo animals/rhinoceros', 2, 3],
  ['Traktor', 'vehicles/tractor', 2, 3], ['Bagger', 'vehicles/excavator', 2, 3], ['Flugzeug', 'vehicles/airplane', 2, 3],
  ['Schmetterling', 'insects and bugs/butterfly', 3, 1], 
  ['Tomate', 'vegetables/tomato', 3, 1],
  ['Banane', 'fruits/banana', 3, 1], ['Zitrone', 'fruits/lemon', 3, 1], ['Ananas', 'fruits/pineapple', 3, 1], ['Melone', 'At the Supermarket/melon', 3, 1], ['Trompete', 'music/trumpet', 3, 1], ['Gitarre', 'music/guitar', 3, 1], 
  ['Elefant', 'zoo animals/elephant', 3, 3], ['Giraffe', 'zoo animals/giraffe', 3, 3], ['Känguru', 'zoo animals/kangaroo', 3, 3], ['Rakete', 'vehicles/rocket', 3, 3],
  ['Krankenwagen', 'vehicles/ambulance', 4, 3], ['Waschmaschine', 'around the house/washing_machine', 4, 3], ['Sonnenblume', 'flowers/sunflower', 4, 2],
].map(([w, pic, syl, size]) => ({ w, pic, syl, size }));

/* ---------------------------------------------------------------- K-905 Schrift um uns herum (de-lit-3) */
/** drawn things with writing on them (types/_shared/vk-de-lit.js draws them; `text` is the writing they carry) */
const PRINTED = [
  { id: 'baeckerei', what: 'das Schild der Bäckerei', text: 'BÄCKEREI', match: P('Brot', 'At the Supermarket/bread') },
  { id: 'milch', what: 'die Milchtüte', text: 'MILCH', match: P('Milch', 'At the Supermarket/milk') },
  { id: 'eis', what: 'das Eisschild', text: 'EIS', match: P('Eis', 'desserts and sweets/ice_cream') },
  { id: 'zoo', what: 'das Schild am Zoo', text: 'ZOO', match: P('Giraffe', 'zoo animals/giraffe') },
  { id: 'post', what: 'der Brief', text: 'Für Mia', match: P('Briefumschlag', 'post office/envelope') },
  { id: 'buch', what: 'das Bilderbuch', text: 'Der kleine Bär', match: P('Bär', 'forest creatures/bear') },
  { id: 'stop', what: 'das Stoppschild', text: 'STOP', match: P('Auto', 'vehicles/car') },
  { id: 'obst', what: 'das Schild am Obststand', text: 'OBST', match: P('Apfel', 'fruits/apple') },
  { id: 'spielplatz', what: 'das Schild am Spielplatz', text: 'SPIELPLATZ', match: P('Rutsche', 'toys/slide') },
];
/** library pictures with no writing on them (looked at: no letters, no label) */
const UNPRINTED = [P('Ball', 'toys/ball'), P('Apfel', 'fruits/apple'), P('Blume', 'spring/flower'), P('Teddybär', 'toys/teddy_bear'),
  P('Schuh', 'clothing/shoe'), P('Tasse', 'kitchen tools/cup'), P('Mütze', 'clothing/beanie'), P('Löffel', 'kitchen tools/spoon')];
/** what can go on a shopping list (the idea strip of level 3) */
const SHOP = [P('Brot', 'At the Supermarket/bread'), P('Milch', 'At the Supermarket/milk'), P('Apfel', 'fruits/apple'), P('Banane', 'fruits/banana'),
  P('Käse', 'At the Supermarket/cheese'), P('Eier', 'At the Supermarket/egg'), P('Karotte', 'vegetables/carrot'), P('Saft', 'At the Supermarket/juice')];

/* ---------------------------------------------------------------- K-906 Ein Ding, viele Sprachen (de-lit-4) */
const CARDS = [P('Apfel', 'fruits/apple'), P('Hund', 'pets/dog'), P('Katze', 'pets/cat'), P('Haus', 'miscellaneous/house'), P('Ball', 'toys/ball'),
  P('Sonne', 'weather/sun'), P('Mond', 'space/moon'), P('Brot', 'At the Supermarket/bread'), P('Auto', 'vehicles/car'), P('Blume', 'spring/flower'),
  P('Buch', 'classroom/book'), P('Schuh', 'clothing/shoe'), P('Fisch', 'animals/fish'), P('Banane', 'fruits/banana'), P('Bett', 'furniture/bed'),
  P('Stuhl', 'furniture/chair'), P('Milch', 'At the Supermarket/milk'), P('Hand', 'body parts/hand')];

/* ---------------------------------------------------------------- K-907 Ich erzähle, du schreibst auf (de-lit-5) / K-920 */
/** ideas to tell about (a picture each; the child may also tell something else) */
const TOPICS = [P('Spielplatz', 'toys/slide'), P('Geburtstag', 'bakery/cake'), P('Schnee', 'christmas/snowman'), P('Ausflug', 'vehicles/bus'),
  P('Tiere', 'pets/dog'), P('Baden', 'activities/swimming')];
/** feelings (circled, never written) */
const FEEL = [P('fröhlich', 'emotions/happy'), P('traurig', 'emotions/sad'), P('wütend', 'emotions/angry'), P('ängstlich', 'emotions/scared'),
  P('überrascht', 'emotions/surprised'), P('müde', 'emotions/tired')];

/* ---------------------------------------------------------------- K-908 Robotersprache (twin of K-681) */
/** [word, picture, first sound as the adult says it, the rest]. Every word starts with ONE sound (Sch is one sound). */
const ROBOT = [
  ['Maus', 'forest creatures/mouse', 'M', 'aus'], ['Haus', 'miscellaneous/house', 'H', 'aus'], ['Hund', 'pets/dog', 'H', 'und'], ['Mund', 'body parts/mouth', 'M', 'und'],
  ['Mond', 'space/moon', 'M', 'ond'], ['Ball', 'toys/ball', 'B', 'all'], ['Bus', 'vehicles/bus', 'B', 'us'], ['Bett', 'furniture/bed', 'B', 'ett'],
  ['Bein', 'body parts/leg', 'B', 'ein'], ['Fisch', 'animals/fish', 'F', 'isch'], ['Tisch', 'furniture/table', 'T', 'isch'], ['Hut', 'accessories/hat', 'H', 'ut'],
  ['Hahn', 'farm animals/rooster', 'H', 'ahn'], ['Zahn', 'body parts/tooth', 'Z', 'ahn'], ['Kuh', 'farm animals/cow', 'K', 'uh'], ['Schuh', 'clothing/shoe', 'Sch', 'uh'],
  ['Schaf', 'farm animals/sheep', 'Sch', 'af'], ['Schal', 'accessories/scarf', 'Sch', 'al'], ['Wal', 'animals/whale', 'W', 'al'], ['Ring', 'accessories/ring', 'R', 'ing'],
  ['Zelt', 'camping/tent', 'Z', 'elt'], ['Zug', 'vehicles/train', 'Z', 'ug'], ['Hand', 'body parts/hand', 'H', 'and'], ['Hose', 'clothing/pants', 'H', 'ose'],
  ['Rose', 'flowers/rose', 'R', 'ose'], ['Dose', 'At the Supermarket/can', 'D', 'ose'], ['Mütze', 'clothing/beanie', 'M', 'ütze'], ['Tasse', 'kitchen tools/cup', 'T', 'asse'],
  ['Katze', 'pets/cat', 'K', 'atze'], ['Kerze', 'christmas/candle', 'K', 'erze'], ['Topf', 'kitchen tools/pot', 'T', 'opf'], ['Löffel', 'kitchen tools/spoon', 'L', 'öffel'],
  ['Lampe', 'furniture/lamp', 'L', 'ampe'], ['Gabel', 'kitchen tools/fork', 'G', 'abel'], ['Sonne', 'weather/sun', 'S', 'onne'],
].map(([w, pic, on, rest]) => ({ w, pic, on, rest }));

/* ---------------------------------------------------------------- K-909 Teekesselchen (twin of K-684) */
/** both meanings drawn: [word, picture A, what A is, picture B, what B is] */
const TEEKESSEL = [
  { w: 'Nagel', a: 'body parts/nail', aw: 'der Fingernagel', b: 'tools/nail', bw: 'der Nagel zum Hämmern' },
  { w: 'Eis', a: 'desserts and sweets/ice_cream', aw: 'das Eis zum Schlecken', b: 'winter/ice', bw: 'das Eis auf dem See' },
  { w: 'Hahn', a: 'farm animals/rooster', aw: 'der Hahn auf dem Bauernhof', b: 'around the house/faucet', bw: 'der Wasserhahn' },
  { w: 'Blatt', a: 'spring/leaf', aw: 'das Blatt vom Baum', b: 'classroom/paper', bw: 'das Blatt Papier' },
  { w: 'Schnecke', a: 'forest creatures/snail', aw: 'die Schnecke im Garten', b: 'bakery/cinnamon_roll', bw: 'die Schnecke vom Bäcker' },
];
/** a picture with no partner (level 2 and 3) */
const TK_ODD = [P('Ball', 'toys/ball'), P('Bus', 'vehicles/bus'), P('Maus', 'forest creatures/mouse'), P('Apfel', 'fruits/apple'), P('Tasse', 'kitchen tools/cup')];
/** level 3: one meaning drawn, the child draws the other */
const TK_DRAW = [
  { w: 'Maus', pic: 'forest creatures/mouse', key: 'Das Bild zeigt eine Maus (das Tier); das Kind malt eine Computermaus.' },
  { w: 'Birne', pic: 'fruits/pear', key: 'Das Bild zeigt eine Birne (das Obst); das Kind malt eine Glühbirne für die Lampe.' },
  { w: 'Schloss', pic: 'around the house/lock', key: 'Das Bild zeigt ein Türschloss; das Kind malt ein Schloss, in dem ein König wohnt.' },
  { w: 'Mutter', pic: 'tools/nut', key: 'Das Bild zeigt die Schraubenmutter. Das Kind malt die andere Bedeutung: eine Mutter mit ihrem Kind (eine Mama, nicht unbedingt die eigene).' },
  { w: 'Strauß', pic: 'birds/ostrich', key: 'Das Bild zeigt den Vogel Strauß; das Kind malt einen Blumenstrauß.' },
  { w: 'Tor', pic: 'around the house/gate', key: 'Das Bild zeigt ein Gartentor; das Kind malt ein Fußballtor.' },
];

/* ---------------------------------------------------------------- K-910 Kinderreime (twin of K-834) */
/** rhyme pictures (a picture is used only with its own rhyme word) */
const RP = {
  Maus: 'forest creatures/mouse', Haus: 'miscellaneous/house', Hund: 'pets/dog', Mund: 'body parts/mouth', Tisch: 'furniture/table', Fisch: 'animals/fish',
  Hose: 'clothing/pants', Rose: 'flowers/rose', Dose: 'At the Supermarket/can', Kuh: 'farm animals/cow', Schuh: 'clothing/shoe', Wal: 'animals/whale',
  Schal: 'accessories/scarf', Zahn: 'body parts/tooth', Hahn: 'farm animals/rooster', Socke: 'accessories/sock', Glocke: 'christmas/bell', Tasse: 'kitchen tools/cup',
  Kasse: 'At the Supermarket/cash_register', Brot: 'At the Supermarket/bread', Boot: 'vehicles/boat', Igel: 'forest creatures/hedgehog', Spiegel: 'around the house/mirror',
  Ball: 'toys/ball', Bus: 'vehicles/bus', Hut: 'accessories/hat', Zelt: 'camping/tent', Sonne: 'weather/sun', Bett: 'furniture/bed', Ring: 'accessories/ring',
  Mütze: 'clothing/beanie', Katze: 'pets/cat', Kerze: 'christmas/candle', Baum: null,
};
/** rhyme families: words of one family rhyme, words of two families never */
const RHYME = [['Maus', 'Haus'], ['Hund', 'Mund'], ['Tisch', 'Fisch'], ['Hose', 'Rose', 'Dose'], ['Kuh', 'Schuh'], ['Wal', 'Schal'], ['Zahn', 'Hahn'],
  ['Socke', 'Glocke'], ['Tasse', 'Kasse'], ['Brot', 'Boot'], ['Igel', 'Spiegel']];
/** words that rhyme with none of the above (distractors) */
const NORHYME = ['Ball', 'Bus', 'Hut', 'Zelt', 'Sonne', 'Bett', 'Ring', 'Mütze', 'Katze', 'Kerze'];
/** the rhymes (original, for the adult to say; the children clap and say them after) */
const POEMS = [
  { title: 'Die Maus und der Hund', lines: ['Die Maus, die Maus', 'sitzt vor dem Haus.', 'Da kommt ein großer Hund', 'mit einem Knochen im Mund.'], pairs: [['Maus', 'Haus'], ['Hund', 'Mund']] },
  { title: 'Die Kuh und der Wal', lines: ['Die Kuh, die Kuh', 'trägt einen roten Schuh.', 'Der Wal, der Wal', 'trägt einen langen Schal.'], pairs: [['Kuh', 'Schuh'], ['Wal', 'Schal']] },
  { title: 'Der Hahn', lines: ['Am Morgen kräht der Hahn,', 'dann putzt er sich den Zahn.', 'Er stellt auf seinen Tisch', 'zum Frühstück einen Fisch.'], pairs: [['Hahn', 'Zahn'], ['Tisch', 'Fisch']] },
  { title: 'Die Rose', lines: ['Die Rose, die Rose', 'steht in einer Dose.', 'Die Socke, die Socke', 'hängt an einer Glocke.'], pairs: [['Rose', 'Dose'], ['Socke', 'Glocke']] },
  { title: 'Der kleine Igel', lines: ['Ich bin ein kleiner Igel', 'und schau in meinen Spiegel.', 'Ich trinke aus der Tasse', 'und zahle an der Kasse.'], pairs: [['Igel', 'Spiegel'], ['Tasse', 'Kasse']] },
  { title: 'Brot und Boot', lines: ['Ich esse frisches Brot', 'und fahre mit dem Boot.', 'Ich trag die rote Hose', 'und rieche an der Rose.'], pairs: [['Brot', 'Boot'], ['Hose', 'Rose']] },
];
/** a traditional counting-out rhyme (Abzählreim) for the circle */
const ABZAEHL = ['Ene, mene, miste, es rappelt in der Kiste. Ene, mene, meck, und du bist weg!', 'Ene, mene, muh, und raus bist du!',
  'Eins, zwei, drei, vier, fünf, sechs, sieben, wo ist denn mein Schatz geblieben?'];

/* ---------------------------------------------------------------- K-911 Wie viele Wörter? (twin of K-835) */
/** [sentence, picture]; the count is the number of written words (checked when the factory loads) */
const SENT = {
  1: [['Der Hund bellt.', 'pets/dog'], ['Fische schwimmen.', 'animals/fish'], ['Die Sonne scheint.', 'weather/sun'], ['Vögel singen.', 'spring/bird'],
    ['Der Ball rollt.', 'toys/ball'], ['Ich lache.', 'emotions/happy'], ['Die Kuh muht.', 'farm animals/cow'], ['Der Zug fährt.', 'vehicles/train'],
    ['Bienen summen.', 'insects and bugs/bee'], ['Das Baby schläft.', 'toys/baby'], ['Katzen klettern.', 'pets/cat'], ['Es regnet.', 'spring/rain']],
  2: [['Die Katze trinkt Milch.', 'pets/cat'], ['Der Zug fährt schnell.', 'vehicles/train'], ['Ich sehe einen Bus.', 'vehicles/bus'], ['Der Hahn kräht laut.', 'farm animals/rooster'],
    ['Wir spielen mit dem Ball.', 'toys/ball'], ['Die Ente schwimmt.', 'farm animals/duck'], ['Mama backt einen Kuchen.', 'bakery/cake'], ['Der Fisch ist rot.', 'animals/fish'],
    ['Ich trinke Tee.', 'kitchen tools/cup'], ['Das Pferd frisst Heu.', 'farm animals/horse'], ['Der Bagger gräbt ein Loch.', 'vehicles/excavator'], ['Wir bauen ein Zelt.', 'camping/tent']],
  3: [['Der Schmetterling fliegt.', 'insects and bugs/butterfly'], ['Ich esse eine Erdbeere.', 'fruits/strawberry'], ['Das Eichhörnchen sammelt Nüsse.', 'forest creatures/squirrel'],
    ['Der Elefant trinkt Wasser.', 'zoo animals/elephant'], ['Wir fahren mit dem Feuerwehrauto.', 'vehicles/fire_truck'], ['Die Ameise trägt ein Blatt.', 'insects and bugs/ant'],
    ['Ein Hund rennt über die Wiese.', 'pets/dog'], ['Die Giraffe ist groß.', 'zoo animals/giraffe'], ['Die Schnecke kriecht ganz langsam.', 'forest creatures/snail'],
    ['Der Krankenwagen fährt.', 'vehicles/ambulance'], ['Ich male eine Sonnenblume.', 'flowers/sunflower'], ['Die Katze schläft auf dem Sofa.', 'pets/cat']],
};

/* ---------------------------------------------------------------- K-912 Silbenspiele (twin of K-836) */
/** level 1: put the syllables together: [word, picture, syllables] */
const SYL = [['Banane', 'fruits/banana', 'Ba-na-ne'], ['Tomate', 'vegetables/tomato', 'To-ma-te'], ['Elefant', 'zoo animals/elephant', 'E-le-fant'],
  ['Giraffe', 'zoo animals/giraffe', 'Gi-raf-fe'], ['Rakete', 'vehicles/rocket', 'Ra-ke-te'], ['Schmetterling', 'insects and bugs/butterfly', 'Schmet-ter-ling'],
  ['Löwe', 'zoo animals/lion', 'Lö-we'], ['Tiger', 'zoo animals/tiger', 'Ti-ger'], ['Zebra', 'zoo animals/zebra', 'Ze-bra'], ['Kamel', 'zoo animals/camel', 'Ka-mel'],
  ['Puppe', 'toys/doll', 'Pup-pe'], ['Lampe', 'furniture/lamp', 'Lam-pe'], ['Gurke', 'vegetables/cucumber', 'Gur-ke'], ['Apfel', 'fruits/apple', 'Ap-fel'],
  ['Erdbeere', 'fruits/strawberry', 'Erd-bee-re'], ['Ananas', 'fruits/pineapple', 'A-na-nas'], ['Melone', 'At the Supermarket/melon', 'Me-lo-ne'],
  ['Zitrone', 'fruits/lemon', 'Zi-tro-ne'], ['Kartoffel', 'vegetables/potato', 'Kar-tof-fel'], ['Eichhörnchen', 'forest creatures/squirrel', 'Eich-hörn-chen'],
  ['Känguru', 'zoo animals/kangaroo', 'Kän-gu-ru'], ['Telefon', 'around the house/telephone', 'Te-le-fon'], ['Gitarre', 'music/guitar', 'Gi-tar-re'],
  ['Trompete', 'music/trumpet', 'Trom-pe-te'], ['Schnecke', 'forest creatures/snail', 'Schne-cke'], ['Biene', 'insects and bugs/bee', 'Bie-ne'],
  ['Katze', 'pets/cat', 'Kat-ze'], ['Ente', 'farm animals/duck', 'En-te'], ['Sonnenblume', 'flowers/sunflower', 'Son-nen-blu-me']]
  .map(([w, pic, s]) => ({ w, pic, s }));
/** level 2: leave the first syllable out of a compound (the first part is ONE syllable): [whole, first part, answer word,
 *  answer picture, picture of the first part or null] */
const DROP = [['Eisbär', 'Eis', 'Bär', 'forest creatures/bear', 'winter/ice'], ['Hausschuh', 'Haus', 'Schuh', 'clothing/shoe', 'miscellaneous/house'],
  ['Handschuh', 'Hand', 'Schuh', 'clothing/shoe', 'body parts/hand'], ['Seestern', 'See', 'Stern', 'shapes/star', 'camping/lake'],
  ['Fußball', 'Fuß', 'Ball', 'toys/ball', 'body parts/foot'], ['Kuhglocke', 'Kuh', 'Glocke', 'christmas/bell', 'farm animals/cow'],
  ['Ohrring', 'Ohr', 'Ring', 'accessories/ring', 'body parts/ear'], ['Goldfisch', 'Gold', 'Fisch', 'animals/fish', null],
  ['Baumhaus', 'Baum', 'Haus', 'miscellaneous/house', null]]
  .map(([whole, first, w, pic, firstPic]) => ({ whole, first, w, pic, firstPic }));
/** level 3: swap the first syllable: words of one set differ ONLY in their first syllable */
const SWAP = [
  [['Rose', 'flowers/rose', 'Ro'], ['Hose', 'clothing/pants', 'Ho'], ['Dose', 'At the Supermarket/can', 'Do']],
  [['Socke', 'accessories/sock', 'So'], ['Glocke', 'christmas/bell', 'Glo']],
  [['Tasse', 'kitchen tools/cup', 'Ta'], ['Kasse', 'At the Supermarket/cash_register', 'Ka']],
  [['Igel', 'forest creatures/hedgehog', 'I'], ['Spiegel', 'around the house/mirror', 'Spie']],
  [['Katze', 'pets/cat', 'Kat'], ['Mütze', 'clothing/beanie', 'Müt']],
].map((set) => set.map(([w, pic, s1]) => ({ w, pic, s1 })));

/* ---------------------------------------------------------------- K-913 Bildwörterbuch (twin of K-838) */
/** the letter pages: letter and its Anlautbild */
const ABC = {
  A: P('Affe', 'zoo animals/monkey'), B: P('Ball', 'toys/ball'), E: P('Esel', 'farm animals/donkey'), F: P('Fisch', 'animals/fish'), G: P('Gabel', 'kitchen tools/fork'),
  H: P('Hund', 'pets/dog'), I: P('Igel', 'forest creatures/hedgehog'), K: P('Katze', 'pets/cat'), L: P('Löwe', 'zoo animals/lion'), M: P('Maus', 'forest creatures/mouse'),
  O: P('Ohr', 'body parts/ear'), R: P('Ring', 'accessories/ring'), S: P('Sonne', 'weather/sun'), T: P('Tisch', 'furniture/table'), U: P('Uhr', 'classroom/clock'),
  W: P('Wal', 'animals/whale'), Z: P('Zebra', 'zoo animals/zebra'),
};
/** words to look up: [word, picture, letter] (never the Anlautbild of a page; no Sch, St, Sp, Ei, Eu, Au, Pf, Ch) */
const LOOKUP = [['Apfel', 'fruits/apple', 'A'], ['Ameise', 'insects and bugs/ant', 'A'], ['Ananas', 'fruits/pineapple', 'A'],
  ['Banane', 'fruits/banana', 'B'], ['Bus', 'vehicles/bus', 'B'], ['Biene', 'insects and bugs/bee', 'B'], ['Bett', 'furniture/bed', 'B'],
  ['Ente', 'farm animals/duck', 'E'], ['Elefant', 'zoo animals/elephant', 'E'], ['Feder', 'easter/feather', 'F'], ['Flugzeug', 'vehicles/airplane', 'F'], ['Frosch', 'forest creatures/frog', 'F'],
  ['Gurke', 'vegetables/cucumber', 'G'], ['Gitarre', 'music/guitar', 'G'], ['Haus', 'miscellaneous/house', 'H'], ['Hut', 'accessories/hat', 'H'], ['Hahn', 'farm animals/rooster', 'H'],
  ['Iglu', 'winter/igloo', 'I'], ['Kuh', 'farm animals/cow', 'K'], ['Kerze', 'christmas/candle', 'K'], ['Krone', 'accessories/crown', 'K'], ['Kamel', 'zoo animals/camel', 'K'],
  ['Lampe', 'furniture/lamp', 'L'], ['Löffel', 'kitchen tools/spoon', 'L'], ['Libelle', 'insects and bugs/dragonfly', 'L'],
  ['Mond', 'space/moon', 'M'], ['Mütze', 'clothing/beanie', 'M'], ['Melone', 'At the Supermarket/melon', 'M'], ['Rose', 'flowers/rose', 'R'], ['Rakete', 'vehicles/rocket', 'R'], ['Raupe', 'insects and bugs/caterpillar', 'R'],
  ['Tasse', 'kitchen tools/cup', 'T'], ['Tomate', 'vegetables/tomato', 'T'], ['Tiger', 'zoo animals/tiger', 'T'],
  ['Wolf', 'forest creatures/wolf', 'W'], ['Wolke', 'weather/cloud', 'W'], ['Zahn', 'body parts/tooth', 'Z'], ['Zelt', 'camping/tent', 'Z'], ['Zug', 'vehicles/train', 'Z'], ['Zitrone', 'fruits/lemon', 'Z']]
  .map(([w, pic, l]) => ({ w, pic, l }));

/* ---------------------------------------------------------------- K-914 Gleich oder anders? (twin of K-876) */
/** different pairs by level: 1 very different words, 2 a different first sound, 3 a different sound inside or at the end.
 *  No pair whose two words sound alike although they are spelled apart (Rad/Rat, bunt/Bund). */
const DIFF = {
  1: [['Maus', 'Ball'], ['Hund', 'Sonne'], ['Apfel', 'Tisch'], ['Katze', 'Bus'], ['Ei', 'Zug'], ['Hut', 'Banane'], ['Baum', 'Löffel'], ['Fisch', 'Auto'], ['Mond', 'Teller'], ['Kuh', 'Blume']],
  2: [['Maus', 'Haus'], ['Kanne', 'Tanne'], ['Hund', 'Mund'], ['Tisch', 'Fisch'], ['Rose', 'Hose'], ['Wal', 'Schal'], ['Bein', 'Stein'], ['Topf', 'Kopf'], ['Zahn', 'Hahn'], ['Tasse', 'Kasse'], ['Socke', 'Glocke']],
  3: [['Hase', 'Hose'], ['Mund', 'Mond'], ['Nadel', 'Nudel'], ['Maus', 'Mais'], ['Tasse', 'Tasche'], ['Tanne', 'Tonne'], ['Wand', 'Wind'], ['Hand', 'Hund'], ['Bett', 'Beet']],
};
const SAME = { 1: ['Maus', 'Hund', 'Ball', 'Sonne', 'Katze', 'Apfel', 'Zug', 'Blume'], 2: ['Haus', 'Fisch', 'Hose', 'Tanne', 'Schal', 'Kopf', 'Glocke', 'Maus', 'Zahn'], 3: ['Mond', 'Nudel', 'Tasche', 'Hose', 'Hand', 'Tonne', 'Mais', 'Wand', 'Bett'] };
/** the row markers (drawn shapes, so a row is named: "die Reihe mit dem Stern") */
const MARKS = [['stern', 'dem Stern'], ['herz', 'dem Herz'], ['mond', 'dem Mond'], ['sonne', 'der Sonne'], ['blatt', 'dem Blatt'], ['tropfen', 'dem Tropfen'], ['wolke', 'der Wolke'], ['blitz', 'dem Blitz']];

/* ---------------------------------------------------------------- K-915 Zwei Wörter, ein neues Wort (twin of K-877) */
/** [whole, picture of the whole, part 1, its picture, part 2, its picture] */
const COMPOUND = [['Sonnenblume', 'flowers/sunflower', 'Sonne', 'weather/sun', 'Blume', 'spring/flower'],
  ['Eisbär', 'winter/polar_bear', 'Eis', 'winter/ice', 'Bär', 'forest creatures/bear'],
  ['Handschuh', 'clothing/glove', 'Hand', 'body parts/hand', 'Schuh', 'clothing/shoe'],
  ['Hausschuh', 'clothing/slippers', 'Haus', 'miscellaneous/house', 'Schuh', 'clothing/shoe'],
  ['Vogelhaus', 'spring/birdhouse', 'Vogel', 'spring/bird', 'Haus', 'miscellaneous/house'],
  ['Seestern', 'ocean life/starfish', 'See', 'camping/lake', 'Stern', 'shapes/star'],
  ['Fußball', 'activities/soccer', 'Fuß', 'body parts/foot', 'Ball', 'toys/ball']]
  .map(([w, pic, a, ap, b, bp]) => ({ w, pic, a, ap, b, bp }));

/* ---------------------------------------------------------------- K-916 Laute legen (twin of K-878) */
/** [word, picture, sounds as the adult says them]. A sound is one Laut (Sch, au, ei, ll, ss, tt count once). No word
 *  that ends in -el or -en (Esel, Igel: E-s-l or E-s-e-l?), no r after a vowel (Wurm), no Pf, no Eis/Ei (ei: one sound
 *  or two letters?). */
const SOUNDS = [['Kuh', 'farm animals/cow', ['K', 'u']], ['Schuh', 'clothing/shoe', ['Sch', 'u']], ['Topf', 'kitchen tools/pot', ['T', 'o', 'pf']], ['Zug', 'vehicles/train', ['Z', 'u', 'g']], ['Bein', 'body parts/leg', ['B', 'ei', 'n']], ['Hahn', 'farm animals/rooster', ['H', 'a', 'n']], ['Wal', 'animals/whale', ['W', 'a', 'l']], ['Zahn', 'body parts/tooth', ['Z', 'a', 'n']],
  ['Fisch', 'animals/fish', ['F', 'i', 'sch']], ['Maus', 'forest creatures/mouse', ['M', 'au', 's']], ['Haus', 'miscellaneous/house', ['H', 'au', 's']],
  ['Hut', 'accessories/hat', ['H', 'u', 't']], ['Bus', 'vehicles/bus', ['B', 'u', 's']], ['Ball', 'toys/ball', ['B', 'a', 'l']], ['Bett', 'furniture/bed', ['B', 'e', 't']],
  ['Schaf', 'farm animals/sheep', ['Sch', 'a', 'f']], ['Schal', 'accessories/scarf', ['Sch', 'a', 'l']], ['Tisch', 'around the house/table', ['T', 'i', 'sch']], ['Hund', 'pets/dog', ['H', 'u', 'n', 'd']], ['Mund', 'body parts/mouth', ['M', 'u', 'n', 'd']],
  ['Hose', 'clothing/pants', ['H', 'o', 's', 'e']], ['Dose', 'At the Supermarket/can', ['D', 'o', 's', 'e']], ['Rose', 'flowers/rose', ['R', 'o', 's', 'e']],
  ['Ente', 'farm animals/duck', ['E', 'n', 't', 'e']], ['Tasse', 'kitchen tools/cup', ['T', 'a', 's', 'e']], ['Mond', 'space/moon', ['M', 'o', 'n', 'd']],
  ['Nest', 'spring/nest', ['N', 'e', 's', 't']], ['Hand', 'body parts/hand', ['H', 'a', 'n', 'd']]]
  .map(([w, pic, s]) => ({ w, pic, s }));

/* ---------------------------------------------------------------- K-917 / K-918 sentences (print concepts) */
/** two-line sentences: [line 1, line 2, picture] (the adult reads; the child points) */
const LINES2 = [['Der Frosch kann hüpfen', 'und schwimmen.', 'forest creatures/frog'], ['Lina und Max fahren', 'mit dem Fahrrad.', 'vehicles/bicycle'],
  ['Wir spielen im', 'weichen Sand.', 'summer/sand'], ['Papa liest mir', 'ein Buch vor.', 'classroom/book'], ['Wir essen Äpfel', 'zum Frühstück.', 'fruits/apple'],
  ['Die Katze schläft', 'auf dem Sofa.', 'pets/cat'], ['Oma backt heute', 'einen Kuchen.', 'bakery/cake'], ['Der Hund rennt', 'zum Spielplatz.', 'pets/dog'],
  ['Ich sehe einen', 'roten Bus.', 'vehicles/bus'], ['Ein Vogel singt', 'auf dem Dach.', 'spring/bird']];
/** one-line sentences for pointing and dots: by level (2: a long word in it; 3: two long words) */
const DOTS = {
  1: [['Enten schwimmen.', 'farm animals/duck'], ['Bienen summen.', 'insects and bugs/bee'], ['Ich kicke den Ball.', 'toys/ball'], ['Frösche hüpfen.', 'forest creatures/frog'],
    ['Der Hund bellt.', 'pets/dog'], ['Die Sonne scheint.', 'weather/sun'], ['Ich esse Brot.', 'At the Supermarket/bread'], ['Der Bus hält.', 'vehicles/bus']],
  2: [['Der Kürbis ist groß.', 'vegetables/pumpkin'], ['Der Roboter tanzt.', 'toys/robot'], ['Die Giraffe frisst Blätter.', 'zoo animals/giraffe'],
    ['Die Karotte wächst im Beet.', 'vegetables/carrot'], ['Die Tomate ist rot.', 'vegetables/tomato'], ['Das Kamel hat zwei Höcker.', 'zoo animals/camel']],
  3: [['Meine Erdbeere ist süß.', 'fruits/strawberry'], ['Das Motorrad fährt schnell.', 'vehicles/motorcycle'], ['Der Krankenwagen fährt schnell.', 'vehicles/ambulance'],
    ['Der Schmetterling ist bunt.', 'insects and bugs/butterfly'], ['Das Eichhörnchen klettert.', 'forest creatures/squirrel'], ['Die Waschmaschine brummt.', 'around the house/washing_machine']],
};
/** letter or word: short words (with their capital, as German writes them) and single letters */
const WORDS_SHORT = ['Hut', 'Ball', 'Bus', 'Hund', 'Maus', 'Mama', 'Opa', 'Baum', 'Zoo', 'Eis', 'Kuh', 'Tor', 'Oma', 'Auto', 'Sofa', 'Igel'];
const LETTERS = ['m', 's', 't', 'b', 'd', 'k', 'p', 'g', 'r', 'n', 'h', 'f', 'a', 'e', 'o', 'u', 'M', 'S', 'T', 'B', 'R', 'L', 'A'];

/* ---------------------------------------------------------------- K-919 Mein Lieblingsbuch */
const REASONS = [P('lustig', 'emotions/happy'), P('spannend', 'emotions/surprised'), { w: 'Tiere', pic: 'pets/dog', pics: ['pets/dog', 'animals/cat'] }, { w: 'Fahrzeuge', pic: 'vehicles/bus', pics: ['vehicles/bus', 'vehicles/airplane'] }];

module.exports = { NOISE, QUIET, LEN, PRINTED, UNPRINTED, SHOP, CARDS, TOPICS, FEEL, ROBOT, TEEKESSEL, TK_ODD, TK_DRAW, RP, RHYME, NORHYME, POEMS, ABZAEHL,
  SENT, SYL, DROP, SWAP, ABC, LOOKUP, DIFF, SAME, MARKS, COMPOUND, SOUNDS, LINES2, DOTS, WORDS_SHORT, LETTERS, REASONS };

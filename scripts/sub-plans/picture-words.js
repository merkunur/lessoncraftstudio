#!/usr/bin/env node
/**
 * Does a guest teacher script name only things that are on the page it is shown with? (Part 5.4, review of the week
 * days, 2026-11-22: almost every script error was one script shared by page variants it does not describe: a maze's
 * rabbit on the bee page, "popcorn" on a page that starts with bluebell, a fox and a panda in a supermarket.)
 *
 * A picture word is a noun of the picture library (REFERENCE TRANSLATIONS/image-vocabulary.js, English singular and
 * plural; an entry whose German form has no gender is no noun). Every picture word a week day's script names must be on
 * that block's page: one of its pictures (the page's manifest), a word it prints (its title, directions, word bank or
 * text; scripts/sub-plans/page-pictures.json), or a thing the type draws itself (DRAWN, read from the pages). Allowed
 * besides: GENERIC words (the classroom and the body) and a point's EXAMPLES (the fixed example words of its rule, said
 * or written on the board as examples, never as pictures of the page), each with its reason. A script that names the
 * things of one page is a `byPage` text of that page.
 *
 *   node scripts/sub-plans/picture-words.js [--loc=de|sv|fr|nl|no|fi]   lists every finding of the week days (exit 1 when there is one)
 *   used by gate P4 (scripts/units/gates.js), with a poison in each direction
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..');

// the classroom and the body: things the guest teacher points to or the children use
const GENERIC = {
  board: 'the classroom board', paper: 'a sheet of paper', pencil: 'the child\'s pencil', crayon: 'crayons', crayons: 'crayons', book: 'a book to read', books: 'books',
  chair: 'a chair of the classroom', desk: 'the child\'s desk', door: 'the classroom door', table: 'a table of the classroom', clock: 'the classroom clock', calendar: 'the classroom calendar', window: 'the classroom window',
  hand: 'the child\'s hand', hands: 'hands', finger: 'the child\'s finger', fingers: 'fingers', thumb: 'the child\'s thumb', chin: 'the hand under the chin', lips: 'lips', mouth: 'the mouth', teeth: 'teeth', tongue: 'tongue',
};
// nouns of the library that are also words of the directions themselves (what to draw, where to write, the parts of a
// page, people, actions): a script uses them about the page, never as one of its pictures
const DIRECTION_WORDS = new Set(['circle', 'circles', 'square', 'squares', 'rectangle', 'rectangles', 'triangle', 'triangles', 'letter', 'letters', 'box', 'boxes', 'card', 'cards', 'key', 'cross',
  'puzzle', 'puzzles', 'map', 'maps', 'family', 'families', 'line', 'lines', 'dot', 'dots', 'page', 'pages', 'picture', 'pictures', 'word', 'words', 'number', 'numbers', 'scale', 'scales', 'stage', 'stages',
  'tree', 'flag', 'shelf', 'ring', 'compass', 'cube', 'cubes', 'heart', 'mirror', 'house', 'head', 'slide', 'orange', 'watch', 'sink', 'can', 'water', 'plant', 'plants', 'leaf', 'leaves', 'boy', 'girl',
  'baby', 'babies', 'brother', 'brothers', 'sister', 'sisters', 'mom', 'dad', 'grandma', 'grandpa', 'aunt', 'uncle', 'cousin', 'child', 'children', 'teacher', 'class', 'school', 'face', 'faces', 'present',
  'read', 'reading', 'walk', 'walks', 'jump', 'jumps', 'eat', 'eats', 'run', 'runs', 'stand', 'stands', 'sit', 'sits', 'light', 'food', 'legs', 'feet', 'ears', 'hair', 'ice']);
// things a type draws itself (not library pictures, so not in the manifest), read from its pages
const DRAWN = {
  'G2-366': ['butterfly', 'caterpillar', 'frog', 'tadpole', 'ladybug', 'egg', 'eggs'],
  'G2-365': ['butterfly', 'caterpillar', 'egg', 'eggs'],
  'G2-368': ['sun', 'earth'],
  'K-338': ['snowflake', 'flower', 'sun', 'leaf'],
  'K-370': ['star'],
  'K-375': ['star'],
  // the Kindergarten social studies pages (Stage D-5 batch SK, 2026-11-24): drawn scenes, people and objects
  'G1-661': ['flowers', 'flower bed', 'pond', 'bench', 'trash can', 'tree', 'dog', 'park'],
  'K-712': ['hall', 'lockers', 'door', 'easel', 'rug', 'blocks', 'book', 'toy car'],
  'K-713': ['slide', 'crayons', 'teddy bear', 'tower', 'blocks', 'cookies', 'picnic', 'drawing', 'line'],
  'K-716': ['washboard', 'tub', 'candle', 'candle holder', 'horse', 'buggy', 'telephone', 'phone', 'cell phone', 'car'],
  'K-717': ['coin', 'hand', 'book', 'books'],
  'K-718': ['baker', 'hat', 'apron', 'rolling pin', 'builder', 'hard hat', 'hammer', 'barber', 'scissors', 'comb', 'barber pole', 'mail carrier', 'cap', 'bag', 'letters', 'letter', 'haircut', 'chair'],
  'K-719': ['stripes', 'stripe', 'stars', 'star', 'crayon', 'crayons'],
  'K-721': ['swing', 'swings', 'crackers', 'ball', 'game', 'play', 'crayons'],
  'K-724': ['beach', 'snow', 'snowy place', 'mountain', 'town', 'palm tree', 'sailboat'],
  // the Grade 2 social studies pages of the guest teacher pool (Stage D-5 batch S2, 2026-11-25, after review round 1):
  // drawn scenes, people and objects, read from the sheets of every level
  'G2-615': ['traffic light', 'car', 'crosswalk', 'sidewalk', 'dog', 'leash', 'collar', 'park', 'tree', 'trees', 'trash can', 'wrapper', 'helmet', 'bike'],
  'G2-616': ['lectern', 'flag', 'desk', 'map', 'town hall', 'houses'],
  'G2-617': ['school', 'flag', 'library', 'fire station', 'fire truck', 'park', 'trees', 'slide', 'bench', 'road', 'cones', 'hard hat', 'vest', 'mail carrier', 'mailbox', 'house', 'houses', 'toy store', 'teddy bear', 'ball', 'pizza', 'pizza shop'],
  'G2-618': ['hill', 'tree', 'trees', 'snow', 'grass', 'flowers', 'desert', 'cactus', 'sun', 'pond', 'ice', 'beach', 'lighthouse', 'waves', 'sand', 'village', 'boats', 'city', 'buildings', 'field', 'fence', 'house', 'houses', 'road', 'garden', 'sunflower'],
  'G2-621': ['star', 'map', 'coffee beans', 'sack'],
  'G2-622': ['cocoa pod', 'cocoa beans', 'coffee beans', 'soybeans', 'map', 'globe'],
  'G2-623': ['island', 'islands', 'sun', 'fruit', 'trees', 'basket', 'fish', 'boat', 'fishing boat', 'snow', 'hills', 'sheep', 'yarn', 'wool'],
  'G2-624': ['library', 'girl', 'grandpa', 'librarian', 'badge', 'desk', 'shelves', 'books', 'boy', 'dad', 'flag', 'drum', 'slide', 'swings', 'wrench', 'vest', 'cap'],
  'G2-625': ['street', 'streetcar', 'rails', 'wire', 'horse', 'wagon', 'driver', 'car', 'man', 'men', 'women', 'hat', 'hats', 'coats', 'skirts', 'street lamp', 'bank'],
  'G2-626': ['farms', 'houses', 'fields', 'tree', 'river', 'rowboat', 'boat', 'store', 'school', 'road', 'shops', 'street'],
  'G2-627': ['baker', 'farmer', 'builder', 'oven', 'mixer', 'rolling pin', 'whisk', 'tractor', 'watering can', 'shovel', 'wheelbarrow', 'drill', 'hammer', 'saw', 'ladder', 'bread', 'loaf', 'bowl', 'flour', 'dough', 'board', 'sun', 'soil', 'seed', 'sprout', 'sprouts', 'cow', 'bricks', 'wall'],
  'G2-628': ['lemonade stand', 'sign', 'cups', 'sugar', 'poster paper', 'marker', 'price tag', 'lemons', 'kite', 'ball'],
  'G2-629': ['bank', 'teller', 'banker', 'vault', 'money', 'envelope', 'desk', 'house', 'roof'],
  // batch S3 (2026-11-25): what the Grade 3 social studies pages draw, read from their renders (lcs-stage-d/batch-s3)
  'G3-621': ['fire truck', 'books', 'trash truck', 'car', 'cars', 'highway', 'soldiers', 'astronaut', 'astronauts', 'rocket', 'money', 'shop'],
  'G3-623': ['street', 'car', 'cars', 'houses', 'park', 'trees'],
  'G3-627': ['bakery', 'oven', 'mixer', 'salt', 'wheat', 'van', 'bread', 'flour', 'baker', 'cashier'],
};
// the example words of a point's rule, each with its reason
const EXAMPLES = {
  '3:closed-open-syllables': { pen: 'pen | cil in the reference answers', tiger: 'ti | ger, the open example on the board', napkin: 'nap | kin, the closed example on the board', rabbit: 'rab | bit, the closed example of the rule', robot: 'ro | bot, the open example the page prints' },
  '2:compound-words': { sunflower: 'sun + flower, the example of a compound word', sun: 'sun + flower', flower: 'sun + flower' },
  '1:animal-classes-coverings': { plates: '"small, hard plates": what scales are', eggs: 'the question "Does it lay eggs?"', milk: 'the question "Does it feed its babies milk?"', feathers: 'the question "Fur, feathers, or scales?"' },
  '1:food-groups': { bread: 'a grain, the example of the group', pasta: 'a grain, the example of the group', eggs: 'a protein, the example of the group', fish: 'a protein, the example of the group' },
  '1:blends-start': { sled: 's and l in sled, the example of a blend' },
  '1:long-or-short-vowel': { bag: 'the short a in bag, the example of the rule', rake: 'the long a in rake, the example of the rule' },
  '1:coins': { play: '"play coins", only if the classroom has them' },
  '1:word-classes': { dog: '"like dog or school", the example of a noun' },
  '2:adjective-or-adverb': { dog: '"a brave dog", the example on the board', fox: '"a quick fox", the example on the board' },
  '2:mass-grams': { cup: 'the measuring cup the page shows' },
  '2:suffixes-ful-less-ly': { play: 'playful, the example on the board' },
  '2:vowel-teams-long-a-e-o': { rain: 'the example words on the board', play: 'the example words on the board', boat: 'the example words on the board' },
  '3:events-cause-effect': { rain: '"Because it rained", the example on the board' },
  '1:mazes': { fork: 'a fork in the road, where the path splits' },
  'K:mazes': { fork: 'a fork in the road, where the path splits' },
  '1:phoneme-boxes': { turtle: '"slowly, like a turtle"' },
  '2:cardinal-directions': { waffles: '"Never Eat Soggy Waffles", the saying for N, E, S, W', rose: 'the compass rose' },
  '2:plant-parts': { bees: '"the part bees visit", how the flower is described', flowers: 'the name of a plant part' },
  '2:sink-float': { ball: 'a ball of clay', bathtub: '"in a bathtub or a pool", where the child has seen things float', pool: '"in a bathtub or a pool"' },
  '2:words-in-real-life': { blanket: '"a soft blanket", the example of a describing word', soup: '"hot soup", the example of a describing word' },
  '2:life-cycles': { frog: '"a tadpole is a baby frog", why the tadpole does not belong' },
  'K:all-about-me-personal': { brush: '"I can brush my teeth", a sentence of the page read aloud' },
  'K:before-after-back': { rocket: '"a countdown, like for a rocket"' },
  'K:beginning-sounds': { 'salt shaker': '"salt (the salt shaker)": what the salt picture shows', soup: '"can (a soup can)": what the can picture shows' },
  'K:cvc-build': { bread: '"bun (the bread)": what the bun picture shows', sun: '"hot (the hot sun)": what the hot picture shows' },
  'K:rhyme': { cat: '"cat, hat" and "cat, dog", the pairs said aloud to show a rhyme', hat: 'the pair "cat, hat"', dog: 'the pair "cat, dog"', bread: '"bun (the bread)": what the bun picture shows', envelope: '"letter (the envelope)": what the letter picture shows' },
  '1:rhyming': { cat: '"like cat and hat", the pair said aloud to show a rhyme', hat: 'the pair "cat and hat"' },
  'K:word-picture-match': { bread: '"bun (the bread)": what the bun picture shows', soup: '"can (a soup can)": what the can picture shows', sun: '"hot (the hot sun)": what the hot picture shows', cow: '"ox (it looks like a cow)": what the ox picture shows' },
  'K:fruit-vegetable': { kitchen: '"a vegetable in the kitchen"' },
  'K:seasons': { beach: '"to the beach or in the snow?", the question about clothes' },
};
// German (Stage F-5, the German week lessons): the same rule over the German forms of the library. GENERIC: the
// classroom and the body; DIRECTION: library nouns that are words of the directions; DRAWN and EXAMPLES as above
const GENERIC_DE = Object.fromEntries(['tafel', 'papier', 'blatt', 'blätter', 'stift', 'stifte', 'bleistift', 'buntstift', 'buntstifte', 'farbstift', 'farbstifte', 'buch', 'bücher', 'heft', 'hefte',
  'stuhl', 'tisch', 'tür', 'uhr', 'kalender', 'fenster', 'lineal', 'radiergummi', 'schere', 'kleber', 'wörterbuch', 'wörterbücher', 'schachtel', 'hand', 'hände', 'finger', 'daumen', 'mund', 'zähne', 'zunge', 'auge', 'augen', 'ohr', 'ohren', 'arm', 'arme', 'knie', 'radiergummis', 'lineale'].map((w) => [w, 'the classroom or the body']));
const DIRECTION_DE = new Set(['kreis', 'kreise', 'quadrat', 'quadrate', 'rechteck', 'rechtecke', 'dreieck', 'dreiecke', 'buchstabe', 'buchstaben', 'kasten', 'kästen', 'karte', 'karten', 'schlüssel', 'kreuz',
  'rätsel', 'familie', 'familien', 'linie', 'linien', 'punkt', 'punkte', 'seite', 'seiten', 'bild', 'bilder', 'wort', 'wörter', 'zahl', 'zahlen', 'waage', 'stufe', 'stufen', 'baum', 'fahne', 'regal', 'ring',
  'kompass', 'würfel', 'herz', 'spiegel', 'haus', 'kopf', 'rutsche', 'orange', 'wasser', 'pflanze', 'pflanzen', 'blatt', 'junge', 'mädchen', 'baby', 'babys', 'bruder', 'schwester', 'mutter', 'vater', 'mama', 'papa',
  'oma', 'opa', 'tante', 'onkel', 'kind', 'kinder', 'lehrer', 'lehrerin', 'klasse', 'schule', 'gesicht', 'gesichter', 'geschenk', 'licht', 'essen', 'beine', 'füße', 'haare', 'eis', 'turm', 'türme', 'stern', 'sterne', 'mauer', 'mauern',
  'stein', 'steine', 'kette', 'brief', 'post', 'kugel', 'kugeln', 'stange', 'stangen', 'feld', 'felder', 'reihe', 'reihen', 'weg', 'wege', 'ziel', 'start', 'pfeil', 'pfeile', 'schild', 'schilder', 'kerze', 'zug',
  // library entries that are activities: in German the same word is the verb of a direction (lesen, malen, abdecken ...)
  'lesen', 'malen', 'stehen', 'gehen', 'spielen', 'laufen', 'decken', 'schreiben', 'zählen', 'raute']);
// the example words of a point's rule (German week lessons), said or written on the board, never pictures of the page
const EXAMPLES_DE = {
  '1:alphabetical-order': { bus: '"Bus und Ball", the example of two words with one first letter', ball: '"Bus und Ball"' },
  '1:opposites': { schnecke: '"Die Schnecke ist langsam, der Hase ist ...?", the sentence that helps', saft: '"Der Tee ist heiß. Der Saft ist ...?", the sentence that helps' },
  '1:picture-analogies': { vogel: '"Vogel gehört zu Nest, Hund gehört zu ...?", the example on the board', nest: 'the example on the board', hund: 'the example on the board', 'hütte': 'the example on the board' },
  '1:similar-sounds': { puppe: '"Puppe" and "Bus" said with the hand before the mouth, the example of p', bus: 'the example of b' },
  '2:spelling-talk': { hund: '"verlängern bei Hund – Hunde", the example of a strategy', hunde: 'the example of a strategy', vogel: '"merken bei Vogel", the example of a strategy' },
  '3:noun-suffixes-ung-heit-keit': { freiheit: '"frei – die Freiheit", the example on the board' },
  '3:subject': { garten: '"Im Garten spielt der Hund", the example sentence on the board', hund: 'the example sentence on the board' },
  'K:rhyme': { maus: '"Haus und Maus", the pair said aloud to show a rhyme', haus: 'the pair "Haus und Maus"' },
  // the Sachunterricht week lessons (Stage F, 2026-12-08)
  '1:animal-classes-coverings': { federn: 'the rule "Fell, Federn oder Schuppen?"', milch: '"mit Milch gesäugt", what a mammal is' },
  '1:food-groups': { brot: '"Brot und Nudeln werden aus Getreide gemacht", the example of the group', nudeln: 'the example of the group' },
  '2:cardinal-directions': { westen: 'W, the name of the direction' },
  '2:food-chains': { fuchs: '"Gras, Hase, Fuchs", the example chain on the board' },
  '2:sink-float': { badewanne: '"aus der Badewanne", where the child has seen things float' },
  '3:life-cycles-compare': { raupe: 'the stages written on the board', puppe: 'the stages written on the board', schmetterling: 'the stages written on the board', frosch: 'the stages written on the board' },
};
// things a type draws itself (German week lessons), read from its pages: the life cycle stages, the water cycle, sun and Earth
const STAGES_DE = ['ei', 'eier', 'raupe', 'puppe', 'schmetterling', 'frosch', 'marienkäfer'];
const DRAWN_DE = { 'G1-377': [...STAGES_DE, 'blume', 'blüte'], 'G1-390': STAGES_DE, 'G2-366': STAGES_DE, 'G3-385': ['sonne', 'wolke', 'wolken', 'regen', 'meer'], 'G2-368': ['sonne', 'erde'] };
// Swedish (Stage F, the Swedish week lessons, 2026-12-09): the same rule over the Swedish forms of the library
const GENERIC_SV = Object.fromEntries(['tavla', 'tavlan', 'papper', 'pappret', 'penna', 'pennor', 'pennan', 'blyertspenna', 'krita', 'kritor', 'färgkrita', 'färgkritor', 'bok', 'böcker', 'boken',
  'stol', 'bänk', 'bänken', 'bord', 'dörr', 'klocka', 'klockan', 'kalender', 'kalendern', 'fönster', 'linjal', 'sudd', 'sax', 'lim', 'hand', 'händer', 'handen', 'finger', 'fingrar', 'fingret', 'tumme', 'tummen',
  'mun', 'tänder', 'tunga', 'öga', 'ögon', 'öra', 'öron', 'arm', 'armar', 'haka', 'hakan', 'kropp', 'kroppen', 'bokhylla', 'stolar', 'dörrar'].map((w) => [w, 'the classroom or the body']));
const DIRECTION_SV = new Set(['cirkel', 'cirklar', 'kvadrat', 'kvadrater', 'rektangel', 'rektanglar', 'triangel', 'trianglar', 'bokstav', 'bokstäver', 'ruta', 'rutor', 'låda', 'lådor', 'kort', 'nyckel', 'kryss',
  'pussel', 'familj', 'familjer', 'linje', 'linjer', 'prick', 'prickar', 'sida', 'sidor', 'bild', 'bilder', 'ord', 'tal', 'våg', 'steg', 'träd', 'flagga', 'hylla', 'ring', 'kompass', 'kub', 'kuber', 'hjärta',
  'spegel', 'hus', 'huvud', 'rutschkana', 'apelsin', 'vatten', 'växt', 'växter', 'löv', 'blad', 'pojke', 'flicka', 'bebis', 'bror', 'syster', 'mamma', 'pappa', 'mormor', 'farmor', 'morfar', 'farfar',
  'barn', 'lärare', 'klass', 'skola', 'ansikte', 'present', 'ljus', 'mat', 'ben', 'fötter', 'hår', 'is', 'torn', 'stjärna', 'stjärnor', 'sten', 'stenar', 'väg', 'vägar', 'pil', 'pilar', 'skylt', 'tåg', 'mål',
  'start', 'rad', 'rader', 'bricka', 'brickor', 'block', 'kanter', 'kant', 'hörn', 'spel', 'läsa', 'måla', 'rita', 'skriva', 'räkna', 'leka', 'gå', 'springa', 'stå', 'sitta', 'äta', 'kul', 'mönster',
  'gubbe', 'gubbar', 'hopp', 'båge', 'bågar', 'lapp', 'lappen', 'remsa', 'stapel', 'staplar', 'termometer', 'tärning', 'klot', 'cylinder', 'pyramid', 'lock', 'drake', 'ballong', 'snöre', 'snören', 'mynt',
  'sedel', 'sedlar', 'krona', 'kronor', 'bägare', 'figur', 'figurer', 'smilis', 'smilisar', 'maskin', 'cirkeln',
  // library entries that are also Swedish verbs or words of the directions: får (sheep; "you may", "gets"), märke, sjunga
  'får', 'märke', 'sjunga']);
// the example words of a point's rule (Swedish week lessons), said or written on the board, never pictures of the page
const EXAMPLES_SV = {
  '2:compound-words': { fotboll: '"fot | boll", the example of a compound word on the board', boll: 'fot | boll' },
  '2:flat-or-solid': { boll: '"a ball and a die", things of the classroom the children name' },
  '2:spelling-rules': { glas: '"glass – glas", the pair of the rule on the board', glass: 'the pair of the rule on the board' },
  '2:vowel-length-word-pairs': { glas: '"glas – glass", the pair of the rule on the board', glass: 'the pair of the rule on the board' },
  // NO and SO (2026-12-22): what the talk before the page names on purpose, read one by one against the scripts
  '1:animal-classes-coverings': { fjädrar: 'the three coverings, on the board', mjölk: 'what makes a mammal', fisk: 'an animal the class names', fågel: 'an animal the class names', katt: 'an animal the class names', fiskar: 'the group that is not on the page, said on purpose', groda: 'the group that is not on the page, said on purpose' },
  'K:healthy-food': { 'mjölk': 'food of every day, said before the page', 'bröd': 'food of every day, said before the page', 'grönsaker': 'food of every day, said before the page', munkar: 'food of now and then, said before the page' },
  '3:sami-stories-and-beliefs': { renar: 'the work of some Sami, said before the page' },
  '1:animal-tracks': { sand: 'where tracks are seen' },
  '1:be-seen-in-the-dark': { lampor: 'the lamps of the car, why a reflector shines' },
  '1:body-parts': { armbåge: 'the children touch it', axel: 'the children touch it', knä: 'the children touch it' },
  '1:five-senses': { visselpipa: 'the example of hearing' },
  '1:food-groups': { jorden: 'the soil' },
  '1:habitats-needs': { varg: 'a question to the class' },
  '1:healthy-habits': { val: 'the noun val, a choice' },
  '1:life-cycles': { larv: 'the word of the stage', ägg: 'the word of the stage' },
  '1:materials-recycling': { burkar: 'an idea on the board', flaskor: 'an idea on the board' },
  '1:my-way-to-school-map': { bil: 'how a child comes to school', buss: 'how a child comes to school', fågel: 'the view from above' },
  '1:picture-analogies': { fågel: 'the example pair', hund: 'the example pair' },
  '1:plant-parts': { bin: 'what the flower attracts', jorden: 'the soil' },
  '1:shadows-near-far': { boll: 'drawn on the board', lampa: 'drawn on the board' },
  '1:sun-earth-moon': { måne: 'drawn on the board' },
  '1:tree-leaves-fruits': { gran: 'a question to the class' },
  '2:continents': { jorden: 'the earth' },
  '2:day-and-night': { boll: 'shown in front of the class', lampa: 'shown in front of the class' },
  '2:emergency-call': { telefon: 'the call is practised without one' },
  '2:food-chains': { kanin: 'the example chain on the board' },
  '2:habitats-adaptations': { anka: 'a question to the class', ekorre: 'a question to the class' },
  '2:life-cycles': { groda: 'a question to the class' },
  '2:materials': { glas: 'the material', skruv: 'the example row', spik: 'the example row' },
  '2:money-then-now': { telefon: 'what paying with the phone needs' },
  '2:plant-parts': { grönsaker: 'what we eat', jorden: 'the soil', palsternacka: 'the example' },
  '2:religions-symbols-places': { kyrka: 'the three houses of prayer, on the board' },
  '2:sweden-nordic-map': { karta: 'the page is a map' },
  '2:where-it-comes-from': { trädgård: 'where food grows' },
  '3:electricity-safety': { rör: 'the verb röra' },
  '3:life-by-the-sea': { salt: 'the sea is salt', strand: 'a question to the class', tång: 'the example of an alga' },
  '3:life-cycles-compare': { fjäril: 'the page is about it', groda: 'the page is about it', larv: 'the word of the stage' },
  '3:life-in-a-lake': { sjö: 'the page is a lake', sol: 'what a plant needs', strand: 'a zone of the lake' },
  '3:norse-and-greek-gods': { hammare: 'the tale of the hammer', skörd: 'what a god rules' },
  '3:planets': { planeter: 'the page is about them' },
  '3:water-cycle': { jorden: 'the earth', moln: 'drawn on the page', regn: 'the word for precipitation' },
  'K:animal-groups-homes': { fågel: 'a question to the class' },
  'K:birds-eye-view': { fågel: 'the view from above', karta: 'what the view leads to', mugg: 'shown in front of the class' },
  'K:fruit-vegetable': { gurka: 'the rule of the sorting, said when a child asks', tomat: 'the rule of the sorting, said when a child asks' },
  'K:how-to-draw': { ovaler: 'a form' },
  'K:human-body': { rör: 'the verb röra' },
  'K:living-nonliving': { bil: 'the example of a thing that moves', blomma: 'the example', blommor: 'the example', hund: 'the example', rör: 'the verb röra' },
  'K:long-ago-today': { brev: 'a question to the class', datorer: 'a question to the class' },
  'K:plant-needs': { garderob: 'a question to the class' },
  'K:right-of-public-access': { blommor: 'the rule about protected flowers' },
  'K:road-safety': { bilar: 'whom the light is for', lampa: 'a lamp of the traffic light', lampor: 'the lamps of the traffic light' },
  'K:seasons': { blommor: 'a question about the picture', höst: 'the season' },
  'K:take-turns-share': { gunga: 'the example of the talk' },
  'K:transport-flying': { båt: 'a comparison' },
  'K:weather-temperature': { rör: 'the verb röra' },
  // the förskoleklass year (2026-12-22), read one by one against the scripts
  'K:two-words-make-one': { regn: 'regn + rock, the example before the page' },
  'K:count-on': { 'påse': 'a box or a bag with pencils in it, shown in front of the class' },
  'K:animals-prepare-for-winter': { sova: 'a movement the children make' },
  'K:animal-food': { uggla: 'a question to the class' },
  'K:hygiene-habits': { ren: 'the adjective: clean' },
  'K:safe-places-to-play': { bilar: 'a question about any place' },
  'K:harvest-festival': { 'bröd': 'what flour becomes', bulle: 'what flour becomes', pasta: 'what flour becomes' },
  'K:repair-not-throw-away': { pumpa: 'the verb: to pump' },
  'K:solve-it-in-six-steps': { gunga: 'what the children of the page quarrel about' },
  'K:land-and-water': { jorden: 'the earth', jordglob: 'the globe of the page, or of the classroom', trumma: 'the verb: to drum on the table' },
  'K:pretend-bakery': { bulle: 'drawn on the board with its price' },
  'K:neighborhood-map': { 'fågel': 'the view from above' },
  'K:light-helps-us-see': { jacka: 'a thing that gives no light, the example' },
};
// things a type draws itself (Swedish week lessons), read from its pages
const DRAWN_SV = {};
const LANG = {
  en: { letter: '[a-z]', letters: 'a-z', direction: DIRECTION_WORDS, generic: GENERIC, examples: EXAMPLES, drawn: DRAWN },
  de: { letter: '[a-zäöüß]', letters: 'a-zäöüß', direction: DIRECTION_DE, generic: GENERIC_DE, examples: EXAMPLES_DE, drawn: DRAWN_DE },
  sv: { letter: '[a-zåäöé]', letters: 'a-zåäöé', direction: DIRECTION_SV, generic: GENERIC_SV, examples: EXAMPLES_SV, drawn: DRAWN_SV },
};
// every other language (fr, nl, no since 2026-12-21) keeps its lists in a file of its own, words/<loc>.js, with the same
// six fields and `homographs` (words like French "vers", Dutch "want": a form that is mostly not the picture), so that several languages can be worked on at the same time
for (const f of fs.readdirSync(path.join(__dirname, 'words'))) { const m = f.match(/^([a-z]{2})\.js$/); if (m && !LANG[m[1]]) LANG[m[1]] = require('./words/' + f); }
const VOCAB = {};
/** the picture library's nouns in one language (en, de since Stage F-5, sv since Stage F 2026-12-09): each key's singular and plural, lowercased */
function vocab(loc = 'en') {
  if (VOCAB[loc]) return VOCAB[loc];
  const L = LANG[loc];
  const src = fs.readFileSync(path.join(REPO, 'REFERENCE TRANSLATIONS', 'image-vocabulary.js'), 'utf8');
  const keyForms = new Map(), formKeys = new Map();
  // en and de read the first two languages of each entry; another language (sv) parses the whole entry
  const entries = loc === 'en' || loc === 'de'
    ? [...src.matchAll(/^\s*"([^"]+)":\s*\{"en":\["([^"]+)","([^"]*)"\],"de":\["([^"]*)","([^"]*)"(,"[mfn]")?/gm)].map((m) => ({ key: m[1], noun: !!m[6], forms: loc === 'de' ? [m[4], m[5]] : [m[2], m[3]] }))
    : [...src.matchAll(/^\s*"([^"]+)":\s*(\{.*\}),?\s*$/gm)].map((m) => { let e; try { e = JSON.parse(m[2]); } catch (_) { return null; } return e && e.de && e[loc] ? { key: m[1], noun: !!e.de[2], forms: e[loc].slice(0, 2) } : null; }).filter(Boolean);
  for (const m of entries.map((e) => [e.key, e.noun, e.forms])) {
    if (!m[1]) continue;
    const forms = [...new Set(m[2].map((f) => f.toLowerCase()).filter(Boolean).map((f) => f.replace(/-/g, ' ')))];
    if (forms.some((f) => L.direction.has(f))) continue;
    // a language whose nouns inflect (Finnish) adds the case forms of the word to the two forms of the library
    if (L.inflect) for (const f of L.inflect(forms[0], forms[1])) if (!forms.includes(f)) forms.push(f);
    keyForms.set(m[0], forms);
    for (const f of forms) { if (!formKeys.has(f)) formKeys.set(f, new Set()); formKeys.get(f).add(m[0]); }
  }
  const all = [...formKeys.keys()].filter((f) => f.length >= 3 && !(L.homographs && L.homographs.has(f)) && new RegExp('^' + L.letter + '[' + L.letters + ' ]*' + L.letter + '$').test(f));
  if (L.inflect) { VOCAB[loc] = { keyForms, formKeys, words: new Set(all) }; return VOCAB[loc]; }   // tens of thousands of forms: looked up word by word, never one long pattern
  const re = new RegExp('(?<!' + L.letter + ')(' + all.sort((a, b) => b.length - a.length).map((f) => f.replace(/ /g, '[- ]')).join('|') + ')(?!' + L.letter + ')', 'g');
  VOCAB[loc] = { keyForms, formKeys, re };
  return VOCAB[loc];
}
/** the picture words a text names (lowercased, in their library form) */
function named(text, loc = 'en') {
  const { re, words } = vocab(loc);
  if (words) {
    const t = String(text).toLowerCase().split(new RegExp('[^' + LANG[loc].letters + ']+')).filter(Boolean), out = new Set();
    for (let i = 0; i < t.length; i++) for (const n of [3, 2, 1]) { const w = t.slice(i, i + n).join(' '); if (i + n <= t.length && words.has(w)) { out.add(w); i += n - 1; break; } }
    return [...out];
  }
  return [...new Set([...String(text).toLowerCase().replace(/’/g, "'").matchAll(re)].map((m) => m[1].replace(/-/g, ' ')))];
}
/** every form of the library entries a word belongs to (a page that prints "cups" shows a "cup") */
function formsOf(w, loc = 'en') {
  const { keyForms, formKeys } = vocab(loc);
  const out = new Set([w]);
  for (const k of formKeys.get(w) || []) for (const f of keyForms.get(k)) out.add(f);
  return out;
}
/** the basic form of a word (its library singular) in a language whose nouns inflect; the word itself elsewhere */
const baseOf = (w, loc) => { if (!LANG[loc].inflect) return w; const { keyForms, formKeys } = vocab(loc); const k = [...(formKeys.get(w) || [])][0]; return k ? keyForms.get(k)[0] : w; };
/** findings for the week days of a packs file: [{ pack, block, point, type, core, word }] */
function mismatches(packs, pagePictures, loc = 'en') {
  const { keyForms } = vocab(loc);
  const L = LANG[loc];
  const out = [];
  for (const p of packs.filter((x) => x.week)) for (const b of p.blocks) {
    const page = pagePictures[b.core];
    const at = { pack: p.id, block: b.key, point: b.point, type: b.type, core: b.core };
    if (!page) { out.push({ ...at, word: '(the page is not in page-pictures.json)' }); continue; }
    const shown = new Set();
    for (const w of [...page.words, ...(L.drawn[b.type] || [])]) for (const f of formsOf(w, loc)) shown.add(f);
    for (const k of page.pictures) { shown.add(k.replace(/-/g, ' ')); for (const f of keyForms.get(k) || []) shown.add(f); }
    const ex = L.examples[b.point] || {};
    for (const w of named([b.script.say, b.script.first, b.script.stuck].join(' '), loc)) if (!shown.has(w) && !L.generic[w] && !ex[w] && !(L.inflect && (L.generic[baseOf(w, loc)] || ex[baseOf(w, loc)]))) out.push({ ...at, word: w });
  }
  return out;
}
module.exports = { mismatches, named, GENERIC, EXAMPLES, DRAWN, LANG };

if (require.main === module) {
  const loc = (process.argv.find((a) => a.startsWith('--loc=')) || '--loc=en').slice(6);
  const packs = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'content', 'sub-plans', 'packs.' + loc + '.json'), 'utf8')).packs;
  const pics = JSON.parse(fs.readFileSync(path.join(__dirname, 'page-pictures.json'), 'utf8')).pages;
  const found = mismatches(packs, pics, loc);
  const by = new Map();
  for (const f of found) { const k = f.point + ' ' + f.type + ' "' + f.word + '"'; if (!by.has(k)) by.set(k, []); by.get(k).push(f.pack); }
  for (const [k, v] of [...by].sort()) console.log(k + '  (' + v.join(' ') + ')');
  console.log(found.length + ' finding(s) in ' + by.size + ' script/word pair(s)');
  process.exit(found.length ? 1 : 0);
}

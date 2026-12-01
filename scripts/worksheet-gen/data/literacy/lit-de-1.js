/**
 * data/literacy/lit-de-1.js — the bank of the eleven German Klasse-1 Deutsch pages of Batch DE-1 that are not Fibel
 * sheets (Daily Teaching System Stage F-3, 2026-11-29; types/_shared/lit-de-1.js). Every text here is original German,
 * written for Klasse 1 by the builder; the read-aloud texts are printed for the TEACHER (a cut-off strip under the child's
 * part); a word printed for the child to read or write passes the reading scope of the lesson's stage
 * (types/_shared/fibel-de-scope.js), checked when the factory loads and again by qa/verify-f-de-1.js.
 * Pictures are pinned to library pictures (theme/noun), read by the builder on the contact sheets.
 */
'use strict';

/** G1-679 Gesprächsregeln: the four rules (the keyword traced on level 2+), in the order of the design */
const RULES = [
  { id: 'melden', word: 'melden' },
  { id: 'zuhoeren', word: 'zuhören' },
  { id: 'ausreden', word: 'ausreden lassen' },
  { id: 'leise', word: 'leise sprechen' },
];
/**
 * The small pictures to judge: a child at the left is speaking (its turn), the child at the right is judged.
 * keeps: the right child keeps a rule; the decision is what the right child DOES (drawn, never written).
 */
const JUDGE = [
  { id: 'hand', keeps: true, what: 'meldet sich, wenn das andere Kind fertig ist' },
  { id: 'look', keeps: true, what: 'hört zu und schaut das sprechende Kind an' },
  { id: 'quiet', keeps: true, what: 'ist jetzt dran und spricht leise; das andere Kind hört zu' },
  { id: 'interrupt', keeps: false, what: 'redet dazwischen, während das andere Kind noch spricht' },
  { id: 'away', keeps: false, what: 'schaut weg, während das andere Kind spricht' },
  { id: 'shout', keeps: false, what: 'ruft laut in den Kreis' },
];

/** G1-680 Sprachenporträt: Hallo in other languages (written natively; Latin script, so every printer has the letters) */
const HELLO = [
  { lang: 'Türkisch', hello: 'Merhaba' }, { lang: 'Polnisch', hello: 'Cześć' }, { lang: 'Italienisch', hello: 'Ciao' },
  { lang: 'Englisch', hello: 'Hello' }, { lang: 'Rumänisch', hello: 'Bună' }, { lang: 'Spanisch', hello: 'Hola' },
  { lang: 'Französisch', hello: 'Bonjour' }, { lang: 'Kroatisch', hello: 'Bok' }, { lang: 'Portugiesisch', hello: 'Olá' },
  { lang: 'Albanisch', hello: 'Tungjatjeta' }, { lang: 'Kurdisch', hello: 'Silav' }, { lang: 'Niederländisch', hello: 'Hoi' },
  { lang: 'Arabisch', hello: 'Marhaba' }, { lang: 'Russisch', hello: 'Priwet' }, { lang: 'Ukrainisch', hello: 'Pryvit' },
];

/** G1-683 Silbenschieber (stage 2: M A L I): the syllables of each level and the words joined to pictures (level 3) */
const SCHIEBER = {
  consonants: { 1: ['M'], 2: ['M', 'L'], 3: ['M', 'L'] },
  vowels: ['a', 'i'],
  rows: {
    1: [['Ma', 'Mi', 'ma', 'mi', 'Ma', 'mi'], ['am', 'im', 'Mi', 'ma', 'am', 'Ma'], ['mi', 'Ma', 'im', 'Mi', 'ma', 'am']],
    2: [['Ma', 'La', 'Mi', 'Li', 'ma', 'la'], ['li', 'mi', 'La', 'Ma', 'Li', 'Mi'], ['al', 'il', 'am', 'im', 'la', 'li']],
    3: [['Ma', 'La', 'Mi', 'Li', 'ma', 'la', 'li', 'mi'], ['am', 'al', 'im', 'il', 'Ma', 'Li', 'la', 'mi']],
  },
  words: ['Ma-ma', 'La-ma', 'Lamm', 'li-la'],
  names: ['Mi-mi', 'Li-li', 'Mi-la', 'A-li'],
};

/** G1-685 Buchstabe, Wort, Satz (stage 3: M A L I O S, Merkwort ist) */
const BWS = {
  letters: ['M', 'a', 's', 'L', 'i', 'O', 'S', 'm', 'o', 'l'],
  words: ['Ma-ma', 'O-ma', 'La-ma', 'Li-sa', 'Lamm', 'li-la', 'al-so', 'Mi-la', 'Sa-mi', 'Lo-la'],
  sentences: ['Mi-la ist li-la.', 'Li-sa ist mal Ma-ma.', 'O-ma ist li-la.', 'Sa-mi ist mal La-ma.', 'Mi-la ist mal O-ma.', 'Lo-la ist li-la.'],
  // level 3: count the words, copy a sentence with its gaps
  count: ['Mi-la ist li-la.', 'Li-sa ist mal Ma-ma.', 'Sa-mi ist mal La-ma.', 'Mi-la ist mal O-ma.', 'Lo-la ist li-la.', 'O-ma ist li-la.'],
};

/** G1-687 Eine Geschichte hören und verstehen: the read-aloud text and the pictures */
const STORY_HOPPEL = {
  title: 'Hoppel und der Ball',
  text: 'Der kleine Hase Hoppel spielt auf der Wiese mit seinem Ball. Er wirft ihn hoch in die Luft und fängt ihn wieder auf. Da kommt ein starker Windstoß und trägt den Ball weit weg. Hoppel sucht und sucht. Er schaut unter die Bank. Da ist kein Ball. Er schaut hinter den großen Stein. Da ist auch kein Ball. Hoppel setzt sich hin und ist sehr traurig. Da klettert ein Eichhörnchen vom Baum herunter. „Warum bist du so traurig?“, fragt es. „Mein Ball ist weg“, sagt Hoppel. „Ich helfe dir“, sagt das Eichhörnchen. Es klettert schnell wieder hoch auf den Baum und schaut von oben über die ganze Wiese. „Da ist er!“, ruft es. „Dein Ball liegt im hohen Gras!“ Hoppel hüpft hin und findet seinen Ball. Er freut sich sehr. „Danke, liebes Eichhörnchen!“, sagt er. Dann spielen die beiden zusammen, bis die Sonne untergeht.',
  // the three pictures that are in the story, and pictures of things the story never names
  inStory: [['Hase', 'easter/bunny'], ['Eichhörnchen', 'camping/squirrel'], ['Ball', 'toys/ball']],
  notInStory: [['Frosch', 'forest creatures/frog'], ['Igel', 'forest creatures/hedgehog'], ['Katze', 'pets/cat'], ['Auto', 'toys/car'], ['Schnecke', 'forest creatures/snail'], ['Maus', 'pets/mouse']],
  questions: [
    { q: 'Wer hat Hoppel geholfen?', right: ['Eichhörnchen', 'camping/squirrel'], wrong: [['Eule', 'forest creatures/owl'], ['Igel', 'forest creatures/hedgehog']] },
    // the bench and the stone are in the story (Hoppel looked there): only a child who listened knows the ball was not there
    { q: 'Wo lag der Ball?', right: ['Gras', 'spring/grass'], wrong: [['Bank', 'furniture/bench'], ['Stein', 'beach/rock']] },
  ],
  named: ['Hase', 'Eichhörnchen', 'Ball', 'Wiese', 'Bank', 'Stein', 'Baum', 'Gras', 'Luft', 'Wind'],
};

/** G1-692 Ein Gedicht auswendig sprechen: winter poems in Paarreim, every rhyme word a library picture */
const POEMS = [
  { title: 'Winter', lines: [
    { t: 'Es fällt ganz leis der erste Schnee,', rhyme: ['Schnee', 'weather/snowflake'], cue: ['Schneemann', 'winter/snowman'] },
    { t: 'und Eis liegt auf dem kleinen See.', rhyme: ['See', 'winter/ice'], cue: ['Eislaufen', 'winter/skating'] },
    { t: 'Im Teich schläft tief der kleine Fisch,', rhyme: ['Fisch', 'animals/fish'], cue: ['Teich', 'weather/puddle'] },
    { t: 'wir sitzen warm am großen Tisch.', rhyme: ['Tisch', 'around the house/table'], cue: ['Kakao', 'winter/cocoa'] },
  ], pairs: [[0, 1], [2, 3]] },
  { title: 'Im Winter', lines: [
    { t: 'Im Winter friert die kleine Maus,', rhyme: ['Maus', 'pets/mouse'], cue: ['Schneeflocke', 'winter/snowflake'] },
    { t: 'drum kriecht sie in ihr warmes Haus.', rhyme: ['Haus', 'miscellaneous/house'], cue: ['Kamin', 'winter/fireplace'] },
    { t: 'Im Laub schläft fest der kleine Igel,', rhyme: ['Igel', 'forest creatures/hedgehog'], cue: ['Laub', 'miscellaneous/leaf'] },
    { t: 'das Eis glänzt wie ein großer Spiegel.', rhyme: ['Spiegel', 'furniture/mirror'], cue: ['Eiszapfen', 'winter/icicle'] },
  ], pairs: [[0, 1], [2, 3]] },
];

/** G1-696 Bilderbuchkino: the six pictures and the teacher's text; the crops the child sees, the sounds, the details */
const KINO = {
  title: 'Lena, Bello und der Regen',
  pictures: [
    { id: 1, text: 'Lena geht mit ihrem Hund Bello nach Hause.' },
    { id: 2, text: 'Da fängt es an zu regnen. Die Tropfen machen: plitsch, platsch.', sound: 'regen' },
    { id: 3, text: 'Bello sieht einen Vogel auf dem Zaun und bellt: Wau, wau!', sound: 'bellen' },
    { id: 4, text: 'Lena springt mitten in eine große Pfütze. Platsch!', sound: 'pfuetze' },
    { id: 5, text: 'Endlich sind sie zu Hause. Lena drückt auf die Klingel: Ding, dong!', sound: 'klingel' },
    { id: 6, text: 'Mama macht die Tür auf. Lena und Bello sind ganz nass. Mama lacht und holt ein großes Handtuch.' },
  ],
  // what two pictures show that the text never says (circled on level 2): Lena's yellow cap; the cat at the window
  // the key is open: every thing the picture shows that the text to it does not name counts (the example the teacher names)
  details: [{ picture: 2, what: 'die gelbe Mütze', key: 'jedes Ding, das der Text zu Bild 2 nicht nennt (zum Beispiel die gelbe Mütze, Lenas Jacke, Bello)' }, { picture: 5, what: 'die Katze am Fenster', key: 'jedes Ding, das der Text zu Bild 5 nicht nennt (zum Beispiel die Katze am Fenster)' }],
};

/** G1-699 b oder p, d oder t, g oder k: the pictures by their first sound, and words with the sound in the middle */
const PAIRS_BPDTGK = {
  fields: [
    { id: 'bp', chips: ['b', 'p'], b: ['Banane', 'Buch', 'Bus', 'Bett', 'Brot', 'Besen', 'Birne'], p: ['Pinsel', 'Panda', 'Pinguin', 'Pizza', 'Papagei'] },
    { id: 'dt', chips: ['d', 't'], d: ['Dino', 'Domino', 'Donut'], t: ['Trommel', 'Tiger', 'Teller', 'Tisch', 'Telefon', 'Traktor'] },   // (live fix round 9, 2026-12-01) Tomate → Trommel («Paradeiser»: a P word to an Austrian child)
    { id: 'gk', chips: ['g', 'k'], g: ['Gabel', 'Gurke', 'Geige', 'Globus', 'Gitarre'], k: ['Kamel', 'Kerze', 'Krone', 'Katze', 'Kiwi', 'Kissen'] },   // (live fix round 9, 2026-12-01) Giraffe → Globus (REVIEW-12 / R12-1: «Giraffe» begins with /ʒ/)
  ],
  // the sound in the middle (level 3): the word printed with its Silben, the gap the child fills with one of the two
  medial: [['Rau-pe', 'p', 'bp'], ['Ga-bel', 'b', 'bp'], ['Schau-kel', 'k', 'gk'], ['Ti-ger', 'g', 'gk'], ['Fe-der', 'd', 'dt'], ['Na-gel', 'g', 'gk'], ['Lei-ter', 't', 'dt']],   // (live fix round 9, 2026-12-01) To-ma-te → Lei-ter
  pics: { Schaukel: 'toys/swing' },
};

/** G1-700 Zu einer Geschichte malen: the read-aloud text that describes a place, and the helper pictures */
const STORY_IGEL = {
  title: 'Ein Bett für den Winter',
  text: 'Es ist Herbst. Die Blätter fallen von den Bäumen, und der Wind wird kalt. Der kleine Igel ist müde. Er sucht einen Platz für seinen Winterschlaf. Zuerst läuft er über die Wiese. Dort ist es zu windig und zu nass. Dann kommt er an einen kleinen Bach. Das Wasser plätschert leise über die Steine. Am Bach steht ein alter Apfelbaum mit einem dicken Stamm. Unter dem Apfelbaum liegt ein großer Haufen aus bunten Blättern: rote, gelbe und braune. Der Igel schnuppert. Hier ist es weich und trocken. Er kriecht tief in den Laubhaufen hinein. Nur seine kleine Nase schaut noch heraus. Er rollt sich zu einer Kugel zusammen und schläft ein. Er schläft den ganzen langen Winter, bis im Frühling die Sonne wieder warm scheint und die ersten Blumen blühen.',
  inStory: [['Igel', 'forest creatures/hedgehog'], ['Steine', 'camping/rock'], ['Laub', 'miscellaneous/leaf'], ['Apfelbaum', 'tree/apple']],
  notInStory: [['Schneemann', 'christmas/snowman'], ['Strand', 'summer/beach']],
  words: ['I-gel', 'Laub'],
};

/** G1-708 Einen Satz zu einem Bild schreiben: action pictures of the library, the starter and the word store */
const ACTIONS = [
  { pic: 'classroom/student', noun: 'der Jun-ge', verb: 'liest', starter: 'Der Jun-ge', who: 'boy' },
  { pic: 'activities/biking', noun: 'der Jun-ge', verb: 'ra-delt', starter: 'Der Jun-ge', who: 'boy' },
  { pic: 'activities/dancing', noun: 'das Mäd-chen', verb: 'tanzt', starter: 'Das Mäd-chen', who: 'girl' },
  { pic: 'activities/baking', noun: 'das Mäd-chen', verb: 'backt', starter: 'Das Mäd-chen', who: 'girl' },
  { pic: 'activities/running', noun: 'das Mäd-chen', verb: 'rennt', starter: 'Das Mäd-chen', who: 'girl' },
  { pic: 'activities/jumping', noun: 'das Mäd-chen', verb: 'springt', starter: 'Das Mäd-chen', who: 'girl' },
  { pic: 'activities/reading', noun: 'das Mäd-chen', verb: 'liest', starter: 'Das Mäd-chen', who: 'girl' },
];

/** G1-709 Nomen schreibt man groß: word cards, all in small letters (the article each noun takes; the picture of level 1) */
const NOMEN = {
  probe: ['Kann ich der, die oder das da-vor-set-zen?', 'Zum Bei-spiel', 'der Hund', 'pets/dog'],
  nouns: [['hund', 'der', 'pets/dog'], ['katze', 'die', 'pets/cat'], ['ball', 'der', 'toys/ball'], ['apfel', 'der', 'fruits/apple'], ['tisch', 'der', 'around the house/table'], ['haus', 'das', 'miscellaneous/house'], ['buch', 'das', 'classroom/book'], ['sofa', 'das', 'furniture/sofa'], ['maus', 'die', 'pets/mouse'], ['blume', 'die', 'spring/flower'], ['auto', 'das', 'toys/car'], ['hut', 'der', 'accessories/hat'], ['fisch', 'der', 'animals/fish'], ['tasse', 'die', 'around the house/cup']],
  // verbs as they stand in a sentence (an infinitive passes the Begleiterprobe: das Laufen); adjectives that take no
  // article without an ending (a colour would: das Rot)
  verbs: ['rennt', 'malt', 'singt', 'lacht', 'springt', 'tanzt', 'schwimmt', 'spielt'],
  adjectives: ['klein', 'groß', 'müde', 'kalt', 'warm', 'schnell', 'dick', 'nett'],
  sentences: [['der hund rennt.', 'Der Hund rennt.'], ['die katze ist müde.', 'Die Katze ist müde.'], ['das buch ist dick.', 'Das Buch ist dick.'], ['der ball ist rund.', 'Der Ball ist rund.'], ['die maus ist klein.', 'Die Maus ist klein.'], ['der fisch schwimmt.', 'Der Fisch schwimmt.']],
};

module.exports = { RULES, JUDGE, HELLO, SCHIEBER, BWS, STORY_HOPPEL, POEMS, KINO, PAIRS_BPDTGK, STORY_IGEL, ACTIONS, NOMEN };

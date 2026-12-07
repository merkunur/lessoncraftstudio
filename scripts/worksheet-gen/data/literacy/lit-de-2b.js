/**
 * lit-de-2b.js — the German content of Batch DE-2b (Daily Teaching System Stage F-3, German Deutsch Klasse 2, 2026-12-07):
 * talk and listening, polite requests, a fact text, an animal poster and keyword cards, the library, books, a reading
 * diary, fairy tales, opinions, an experience, revising, feedback, an invitation, a letter and two poem pages.
 * Every text is original German written for Klasse 2. Facts are true for every case the sentence claims; the fairy tales
 * follow the Brothers Grimm (KHM 26, 15, 27) and only shorten them. Pictures are colour library pictures, named here by
 * theme/noun; each one was opened at the size the page prints it and is named by a seven-year-old with the page word.
 * Refused while choosing (2026-12-07): animals/duck (a duckling: Küken), Things That Fly/bird (a bird, not one kind),
 * christmas/tree (a snowy tree, not a plain Baum), emotions/merry, both scissors, classroom/eraser, breakfast/juice and clothing/pants (on the K-1 picture-refusal list; replaced 2026-12-07 by emotions/happy under its word «fröhlich», a crayon, a cup, milk and
 * clothing/trousers),
 * At the Supermarket/juice (a juice box: Trinkpäckchen, not Saft).
 * Used by types/_shared/lit-de-2b.js; checked against the gate's own facts in qa/verify-f-de-2b.js.
 */
'use strict';

/* ================================================================ G2-655 Nachfragen */
// four kinds of trouble, one card each; the card is the ONLY one that fixes the trouble:
//   fast  the talker speaks too fast (the words run together)        -> Kannst du das noch einmal langsam sagen?
//   quiet the talker speaks too quietly (tiny pale words)             -> Sprich bitte lauter.
//   word  the talker uses a word the listener does not know (bold)    -> Was bedeutet das Wort …?
//   show  the talker says only "da drüben" (no place is named)        -> Kannst du es mir zeigen?
const NACH = {
  cards: {
    fast: 'Kannst du das noch einmal langsam sagen?',
    quiet: 'Sprich bitte lauter.',
    word: 'Was bedeutet das Wort …?',
    show: 'Kannst du es mir zeigen?',
  },
  scenes: {
    // the text runs together in three lines (how a child hears a too-fast talker)
    fast: [
      ['ZurTurnhallegehstdu', 'erstlinksdannrechts', 'unddanndieTreppehoch'],
      ['Wirtreffenunsum', 'achtUhramTorund', 'bringtdieFlaschemit'],
      ['HeutemachenwirSeite', 'zwölfunddreizehn', 'unddanndasHeft'],
      ['Ichhabeeingekauft', 'ÄpfelBrotKäse', 'undnochMilch'],
      ['DerBusfährtumneun', 'abervorherholen', 'wirnochdieJacken'],
    ],
    // said in tiny pale letters
    quiet: ['Ich habe meine Mütze vergessen.', 'Darf ich mitspielen?', 'Meine Katze heißt Mimi.', 'Wir gehen heute in den Zoo.', 'Ich habe einen Wackelzahn.'],
    // [before, the word a Klasse-2 child does not know, after]
    word: [['Nimm bitte ', 'Proviant', ' mit.'], ['Morgen machen wir eine ', 'Exkursion', '.'], ['Mein Onkel ist ', 'Imker', '.'], ['Das ist ein ', 'Kaleidoskop', '.'], ['Wir besuchen ein ', 'Planetarium', '.']],
    // a place named only with da / dort / irgendwo
    show: ['Der Kleber liegt da drüben.', 'Die Toilette ist da hinten.', 'Dein Turnbeutel hängt irgendwo dort.', 'Der Ball liegt irgendwo da hinten.', 'Deine Jacke ist da oben.'],
  },
  // Stufe 3, the own scene NO card covers: the talker says «sie / er / ihr / ihm» and the listener does not know who is
  // meant (review 2026-12-07); [the bubble, a fitting question for the teacher's key]
  who: [
    ['Wir treffen uns nach der Pause bei ihr.', 'Bei wem treffen wir uns?'],
    ['Sie hat gesagt, dass wir heute früher gehen.', 'Wer hat das gesagt?'],
    ['Er holt dich heute nach der Schule ab.', 'Wer holt mich ab?'],
    ['Bring das Buch morgen zu ihm mit.', 'Zu wem soll ich das Buch mitbringen?'],
    ['Das hat sie mir zum Geburtstag geschenkt.', 'Wer hat dir das geschenkt?'],
  ],
  // the key under the instruction: how each trouble looks on the page
  key: 'Zu schnell: Die Wörter kleben zusammen. Zu leise: Die Schrift ist ganz klein und blass. Unbekanntes Wort: Das Wort ist bunt.',
};

/* ================================================================ G2-656 Hörauftrag: der Igel */
const HOER = {
  title: 'Der Igel',
  // read twice by the teacher (122 words); every claim holds for the hedgehog of German gardens (Braunbrustigel)
  text: 'Der Igel ist ein kleines Tier mit vielen Stacheln auf dem Rücken. Wenn er Angst hat, rollt er sich zu einer Kugel zusammen. ' +
    'Am Tag schläft der Igel meistens. Erst am Abend geht er auf Futtersuche. Dann schnüffelt er mit seiner spitzen Nase im Gras und unter den Blättern. ' +
    'Er frisst Käfer, Regenwürmer, Schnecken, Raupen und Spinnen. Im Herbst frisst er sich ein dickes Fettpolster an. ' +
    'Wenn es kalt wird, sucht er sich einen geschützten Platz, zum Beispiel einen Laubhaufen oder eine dichte Hecke. ' +
    'Dort baut er sich ein Nest aus Blättern und hält Winterschlaf. Er schläft bis zum Frühling. ' +
    'Wer im Herbst einen Laubhaufen im Garten liegen lässt, hilft dem Igel.',
  questions: ['Was frisst der Igel?', 'Wo schläft er im Winter?'],
  // first hearing: what he eats (right: named in the text; wrong: never named and never eaten by a hedgehog)
  eatRight: [['Things That Fly/beetle', 'Käfer'], ['insects and bugs/worm', 'Regenwurm'], ['forest creatures/snail', 'Schnecke'], ['forest creatures/caterpillar', 'Raupe'], ['forest creatures/spider', 'Spinne']],
  eatWrong: [['fruits/banana', 'Banane'], ['vegetables/carrot', 'Karotte'], ['vegetables/potato', 'Kartoffel'], ['pets/fish', 'Fisch']],
  // where he sleeps in winter: the leaf pile is drawn (no library picture), the others are library pictures
  sleepRight: [['@leafpile', 'Laubhaufen']],
  sleepWrong: [['furniture/bed', 'Bett'], ['camping/tent', 'Zelt'], ['around the house/chair', 'Stuhl']],
  // second hearing: keyword questions [question, keyword the text gives]
  keyQ: [
    ['Bis wann hält der Igel Winterschlaf?', 'bis zum Frühling'],
    ['Wann geht der Igel auf Futtersuche?', 'am Abend'],
    ['Was macht der Igel, wenn er Angst hat?', 'rollt sich zur Kugel'],
    ['Woraus baut der Igel sein Nest?', 'aus Blättern'],
    ['Was frisst er sich im Herbst an?', 'ein dickes Fettpolster'],
    ['Wann schläft der Igel meistens?', 'am Tag'],
  ],
  helped: ['Ich habe beim Vorlesen nach vorn geschaut.', 'Ich habe den Hörauftrag vorher gelesen.', 'Ich habe zweimal zugehört.'],
};

/* ================================================================ G2-657 Gesprächsrollen */
const ROLLEN = {
  roles: [
    { id: 'leitung', name: 'Gesprächsleitung', does: 'Ich rufe auf.', say: ['Wer möchte etwas sagen?', 'Jetzt bist du dran.'] },
    { id: 'zeit', name: 'Zeitwächter', does: 'Ich achte auf die Uhr.', say: ['Noch eine Minute.', 'Die Zeit ist um.'] },
    { id: 'regel', name: 'Regelwächter', does: 'Ich achte auf die Regeln.', say: ['Bitte melde dich.', 'Lass bitte die anderen ausreden.'] },
    { id: 'zuhoer', name: 'Zuhörprofi', does: 'Ich höre genau zu.', say: ['Du hast gesagt, dass …', 'Habe ich das richtig verstanden?'] },
  ],
  rules: [{ id: 'melden', text: 'Ein Kind meldet sich.' }, { id: 'ausreden', text: 'Ein Kind lässt andere ausreden.' }, { id: 'thema', text: 'Ein Kind bleibt beim Thema.' }],
  // talk topics the teacher can give (teacher page)
  topics: ['Was machen wir in der Pause am liebsten?', 'Welches Tier wäre ein gutes Klassentier?', 'Was wünschen wir uns für den Schulhof?', 'Wie feiern wir das Ende des Schuljahrs?'],
};

/* ================================================================ G2-658 So klingt meine Stimme */
// v = Lautstärke (laut | leise), t = Tempo (langsam | schnell), f = Gefühl (froh | traurig | angst); null = not asked
// (only what the sentence itself decides is asked: «Ich habe Angst.» can be said loud or quiet)
const STIMME = [
  { s: 'Pst, das Baby schläft.', v: 'leise', t: null, f: null },
  { s: 'Komm schnell her!', v: 'laut', t: null, f: null },
  { s: 'Da knackt etwas im Dunkeln!', v: null, t: null, f: 'angst' },
  { s: 'Heute ist mein Geburtstag!', v: null, t: null, f: 'froh' },
  { s: 'Hurra, wir haben gewonnen!', v: 'laut', t: null, f: 'froh' },
  { s: 'Mein Luftballon ist geplatzt.', v: null, t: null, f: 'traurig' },
  { s: 'Beeil dich, der Bus fährt gleich ab!', v: 'laut', t: 'schnell', f: null },
  { s: 'Gute Nacht, schlaf gut.', v: 'leise', t: 'langsam', f: null },
  { s: 'Hilfe, da ist ein Gespenst!', v: null, t: null, f: 'angst' },
  { s: 'Ich vermisse meine Oma.', v: null, t: null, f: 'traurig' },
  { s: 'Pst, wir schleichen uns an.', v: 'leise', t: null, f: null },
  { s: 'Hilfe, mein Drachen fliegt weg!', v: 'laut', t: null, f: null },
  { s: 'Es war einmal ein kleiner Bär …', v: null, t: 'langsam', f: null },
  { s: 'Ich habe meinen Teddy verloren.', v: null, t: null, f: 'traurig' },
  { s: 'Pst, die anderen lesen gerade.', v: 'leise', t: null, f: null },
  { s: 'Juhu, es schneit!', v: null, t: null, f: 'froh' },
  { s: 'Lauf, der Regen kommt!', v: 'laut', t: 'schnell', f: null },
  { s: 'Und dann schlief der kleine Bär ein …', v: 'leise', t: 'langsam', f: null },
  { s: 'Im Keller ist es so dunkel.', v: null, t: null, f: 'angst' },
];
const STIMME_PICS = { langsam: 'forest creatures/snail', schnell: 'forest creatures/rabbit', froh: 'emotions/happy', traurig: 'emotions/sad', angst: 'emotions/scared' };
const STIMME_WORDS = { laut: 'laut', leise: 'leise', langsam: 'langsam', schnell: 'schnell', froh: 'fröhlich', traurig: 'traurig', angst: 'ängstlich' };

/* ================================================================ G2-659 Höflich bitten */
// [key, picture, the order (Befehl), the polite request (Bitte)] — five orders longer than their request, five shorter
// (the length of a bubble never tells which is polite)
const BITTEN = [
  ['wachsmaler', 'classroom/crayon', 'Gib mir sofort den Wachsmalstift, aber schnell!', 'Gibst du mir bitte den Wachsmalstift?'],
  ['tasse', 'around the house/cup', 'Her mit der Tasse!', 'Gib mir bitte die Tasse.'],
  ['fenster', 'around the house/window', 'Machst du jetzt endlich das Fenster zu?!', 'Mach bitte das Fenster zu, mir ist kalt.'],
  ['ball', 'toys/ball', 'Gib den Ball her!', 'Wirf mir bitte den Ball zu.'],
  ['milch', 'breakfast/milk', 'Ich will jetzt sofort Milch, gib sie mir!', 'Darf ich bitte etwas Milch haben?'],
  ['buch', 'classroom/book', 'Liest du mir jetzt sofort das Buch vor?!', 'Liest du mir bitte das Buch vor?'],
  ['stift', 'classroom/pencil', 'Gib mir sofort deinen Bleistift, ich brauche ihn!', 'Leihst du mir bitte deinen Bleistift?'],
  ['kleber', 'classroom/glue', 'Kleber her!', 'Gib mir bitte den Kleber.'],
  ['tuer', 'around the house/door', 'Machst du endlich die Tür zu?!', 'Machst du bitte die Tür zu? Es zieht so.'],
  ['lineal', 'classroom/ruler', 'Gib mir dein Lineal!', 'Würdest du mir bitte dein Lineal leihen?'],
];
const BITTEN_REWRITE = ['Mach Platz!', 'Hol mir ein Taschentuch!', 'Sei leise!', 'Gib mir das Heft!', 'Zeig mir dein Bild!', 'Räum deine Sachen weg!', 'Mach das Licht an!', 'Warte auf mich!'];
const BITTEN_BLOCKS = ['bitte', 'Kannst du …?', 'Würdest du …?', 'danke'];

/* ================================================================ G2-660 Sachtext: der Fuchs */
// the Rotfuchs of Central Europe; every claim holds (he eats mice above all, but also worms, beetles, birds and berries;
// he lives in woods, fields and towns; the vixen has her young in spring in the den)
const FUCHS = {
  title: 'Der Fuchs',
  heads: ['So sieht er aus', 'Das frisst er', 'Hier wohnt er'],
  paras: [
    ['Der Rotfuchs hat ein rotbraunes Fell und einen hellen Bauch.', 'Sein Schwanz ist lang und buschig.', 'Er heißt Lunte.', 'Der Fuchs hat spitze Ohren und eine spitze Schnauze.'],
    ['Am liebsten frisst der Fuchs Mäuse.', 'Er frisst aber auch Regenwürmer, Käfer, Vögel und Beeren.', 'In der Stadt sucht er im Müll nach Resten.'],
    ['Füchse leben im Wald, auf Feldern und auch in Städten.', 'Der Fuchs wohnt in einem Bau unter der Erde.', 'Dort bekommt die Füchsin im Frühling ihre Jungen.'],
  ],
  // the fourth paragraph has no heading (Stufe 3 finds one)
  para4: ['Am Tag ruht der Fuchs oft in einem Versteck.', 'In der Nacht geht er auf die Jagd.', 'Er kann sehr gut hören und riechen.'],
  para4Heads: ['So lebt er', 'Tag und Nacht', 'Das kann er gut'],
  pics: [{ p: 'animals/fox', cap: 'Ein Rotfuchs mit buschigem Schwanz' }, { p: 'forest creatures/mouse', cap: 'Mäuse frisst der Fuchs am liebsten' }],
  // [question, the paragraph (0-2) to search, the answer words as they stand in that paragraph, the two wrong choices of
  // Stufe 1 (each from ANOTHER paragraph of the text, or a colour the text does not give), and for Stufe 1 the right choice
  // when it is shorter than the words in the text]
  qs: [
    ['Welche Farbe hat das Fell des Fuchses?', 0, 'rotbraunes Fell', ['grau', 'schwarz'], 'rotbraun'],
    ['Wie heißt der Schwanz des Fuchses?', 0, 'Lunte', ['Bau', 'Füchsin']],
    ['Was frisst der Fuchs am liebsten?', 1, 'Mäuse', ['Beeren', 'Käfer']],
    ['Wo sucht der Fuchs in der Stadt nach Resten?', 1, 'im Müll', ['im Bau', 'im Wald']],
    ['Wie heißt die Wohnung des Fuchses?', 2, 'Bau', ['Nest', 'Lunte']],
    ['Wann bekommt die Füchsin ihre Jungen?', 2, 'im Frühling', ['im Winter', 'in der Nacht']],
    ['Wie sehen die Ohren des Fuchses aus?', 0, 'spitze Ohren', ['runde Ohren', 'lange Ohren']],
    ['Wo leben Füchse?', 2, 'im Wald, auf Feldern und auch in Städten', ['im Wasser', 'im Müll']],
  ],
};

/* ================================================================ G2-661/662 Tiere (Plakat, Stichwortkarten) */
// fields: aussehen (So sieht es aus), futter (Das frisst es), wohnort (Hier lebt es), besonderes (Das ist besonders: what
// it does or can do). Every word belongs to ONE field of its animal.
const TIERE = [
  { id: 'igel', name: 'Der Igel', pic: 'forest creatures/hedgehog',
    aussehen: ['Stacheln', 'spitze Schnauze', 'kurze Beine'], futter: ['Käfer', 'Regenwürmer', 'Schnecken'],
    wohnort: ['Hecke', 'Garten', 'Waldrand'], besonderes: ['rollt sich zur Kugel', 'hält Winterschlaf', 'schläft am Tag'],
    wusstest: 'Ein Igel hat mehrere tausend Stacheln.' },
  { id: 'fuchs', name: 'Der Fuchs', pic: 'animals/fox',
    aussehen: ['rotbraunes Fell', 'buschiger Schwanz', 'spitze Ohren'], futter: ['Mäuse', 'Käfer', 'Beeren'],
    wohnort: ['Bau', 'Wald', 'Feld'], besonderes: ['hört sehr gut', 'jagt oft nachts', 'schleicht leise'],
    wusstest: 'Der Schwanz des Fuchses heißt Lunte.' },
  { id: 'eichhoernchen', name: 'Das Eichhörnchen', pic: 'forest creatures/squirrel',
    aussehen: ['buschiger Schwanz', 'scharfe Krallen', 'runde Augen'], futter: ['Nüsse', 'Samen', 'Pilze'],
    wohnort: ['Kobel', 'Baum', 'Park'], besonderes: ['klettert sehr gut', 'versteckt Vorräte', 'springt von Ast zu Ast'],
    wusstest: 'Aus vergessenen Nüssen wachsen neue Bäume.' },
  { id: 'ente', name: 'Die Ente', pic: 'farm animals/duck',
    aussehen: ['Federn', 'breiter Schnabel', 'Schwimmhäute'], futter: ['Wasserpflanzen', 'Samen', 'Schnecken'],
    wohnort: ['Teich', 'See', 'Fluss'], besonderes: ['schwimmt gut', 'taucht den Kopf unter', 'watschelt an Land'],
    wusstest: 'Nur die Männchen der Stockente haben einen grünen Kopf.' },
];
const FIELDS = [['aussehen', 'Aussehen', 'Wie sieht es aus?'], ['futter', 'Futter', 'Was frisst es?'], ['wohnort', 'Wohnort', 'Wo lebt es?'], ['besonderes', 'Besonderes', 'Was kann es? Was macht es?']];
const CARDS = [['aussehen', 'So sieht es aus'], ['futter', 'Das frisst es'], ['besonderes', 'Das ist besonders']];

/* ================================================================ G2-663 Bücherei-Rallye */
// the topic signs of the shelves (Interessenkreise); each topic names what stands there, so a task has one shelf
const BUECH = {
  signs: [
    { id: 'tiere', label: 'Tiere', what: 'Bücher über Tiere' },
    { id: 'sport', label: 'Sport', what: 'Bücher über Sport und Spiele' },
    { id: 'weltraum', label: 'Weltraum', what: 'Bücher über Sterne, Planeten und Raketen' },
    { id: 'maerchen', label: 'Märchen', what: 'Märchenbücher' },
    { id: 'wissen', label: 'Natur und Wetter', what: 'Bücher über Wetter, Pflanzen und die Erde' },
    { id: 'bilder', label: 'Bilderbücher', what: 'Bilderbücher' },
  ],
  // [task, the shelf it leads to]
  find: [
    ['Du suchst ein Buch über Pferde.', 'tiere'],
    ['Wo stehen die Bilderbücher?', 'bilder'],
    ['Du suchst ein Buch mit vielen Bildern und wenig Text für deine kleine Schwester.', 'bilder'],
    ['Du willst etwas über Fußball lesen.', 'sport'],
    ['Du suchst ein Buch über den Mond.', 'weltraum'],
    ['Du willst wissen, wie ein Gewitter entsteht.', 'wissen'],
    ['Wo stehen die Märchenbücher?', 'maerchen'],
    ['Du suchst das Märchen vom Froschkönig.', 'maerchen'],
    ['Du suchst ein Buch über Katzen.', 'tiere'],
    ['Du willst wissen, wie ein Regenbogen entsteht.', 'wissen'],
    ['Du willst wissen, warum die Blätter im Herbst bunt werden.', 'wissen'],
    ['Du suchst ein Buch über Schwimmen.', 'sport'],
    ['Du suchst ein Buch über Raketen.', 'weltraum'],
  ],
  write: ['Schreibe den Titel eines Märchenbuchs auf.', 'Finde ein Buch über Pferde. Schreibe den Titel auf.', 'Wie lange darfst du ein Buch behalten? Frag nach.'],
  // the lending rules of Stufe 3: n books, w weeks
  rules: (n, w) => [`Du darfst ${n} Bücher auf einmal ausleihen.`, `Du darfst jedes Buch ${w} Wochen behalten.`, 'Bring die Bücher pünktlich zurück.', 'Geh vorsichtig mit den Büchern um.', 'In der Bücherei sprichst du leise.'],
  ruleNumbers: { n: [2, 3, 4, 5], w: [2, 3, 4] },
};

/* ================================================================ G2-664 Buch-Steckbrief: Muster-Covers */
// sample covers of books that do not exist (marked «Muster» on the page)
const COVERS = [
  { title: 'Der kleine Igel sucht ein Zuhause', autorin: 'Lena Sommer', illu: 'Tom Berg', verlag: 'Mondschein Verlag', pic: 'forest creatures/hedgehog', color: '#2E8B7A' },
  { title: 'Paula und der schlaue Fuchs', autorin: 'Mia Winter', illu: 'Jan Ostmann', verlag: 'Sternchen Verlag', pic: 'animals/fox', color: '#4A6FB5' },
  { title: 'Ein Ball für Bello', autorin: 'Sara Lindner', illu: 'Paul Kern', verlag: 'Wolke Verlag', pic: 'pets/dog', color: '#C0573E' },
  { title: 'Die Ente im Regen', autorin: 'Nora Feld', illu: 'Lisa Brück', illuF: true, verlag: 'Blaubeer Verlag', pic: 'farm animals/duck', color: '#7A5BA8' },
];

/* ================================================================ G2-666 Märchen (after the Brothers Grimm) */
// features: anfang (Es war einmal …), zauber (Zauberei oder Zauberwesen: Hexe, Fee, Zwerg), gutboese (gute und böse Figuren),
// zahl (die Zahl 3 oder 7), tiere (Tiere, die sprechen), ende (ein gutes Ende). The keys are what THESE texts say, and each
// agrees with the Grimm tale: Rotkäppchen opens «Es war einmal», the grandmother lives under three oaks, the wolf talks;
// Hänsel und Gretel opens «Vor einem großen Walde», they walk three days, until the third morning, the woman is a witch, no animal
// talks; the Bremer Stadtmusikanten opens «Es hatte ein Mann einen Esel», the four animals talk, no witch, no 3 or 7.
const FEATURES = [
  { id: 'anfang', text: 'Es war einmal …' },
  { id: 'zauber', text: 'Zauberei oder Zauberwesen (Hexe, Fee, Zwerg)' },
  { id: 'gutboese', text: 'gute und böse Figuren' },
  { id: 'zahl', text: 'die Zahl 3 oder 7' },
  { id: 'tiere', text: 'Tiere, die sprechen' },
  { id: 'ende', text: 'ein gutes Ende' },
];
const MAERCHEN = [
  { id: 'rotkaeppchen', title: 'Rotkäppchen', has: { anfang: 1, zauber: 0, gutboese: 1, zahl: 1, tiere: 1, ende: 1 },
    text: [
      'Es war einmal ein kleines Mädchen. Von seiner Großmutter hatte es ein rotes Käppchen bekommen. Darum nannten es alle nur Rotkäppchen.',
      'Eines Tages sagte die Mutter: „Bring der kranken Großmutter Kuchen und Wein. Bleib aber auf dem Weg!“ Die Großmutter wohnte draußen im Wald unter drei großen Eichen.',
      'Im Wald traf Rotkäppchen den Wolf. „Wohin gehst du?“, fragte der Wolf. Rotkäppchen erzählte es ihm. Da sagte der Wolf: „Sieh doch die schönen Blumen!“ Rotkäppchen pflückte Blumen. Der Wolf aber lief schnell zum Haus der Großmutter und fraß sie. Dann legte er sich in ihr Bett.',
      'Als Rotkäppchen kam, wunderte es sich: „Großmutter, was hast du für große Ohren!“ – „Damit ich dich besser hören kann!“ – „Großmutter, was hast du für ein großes Maul!“ – „Damit ich dich besser fressen kann!“ Und schon fraß der Wolf auch Rotkäppchen. Dann schlief er ein und schnarchte laut.',
      'Ein Jäger kam vorbei. Er schnitt dem Wolf den Bauch auf. Rotkäppchen und die Großmutter sprangen heraus. Sie füllten dem Wolf den Bauch mit schweren Steinen. Als der Wolf aufwachte, fiel er tot um.',
      'Nun waren alle froh. Rotkäppchen aber dachte: „Ich will nie mehr vom Weg abgehen.“',
    ] },
  { id: 'haensel', title: 'Hänsel und Gretel', has: { anfang: 0, zauber: 1, gutboese: 1, zahl: 1, tiere: 0, ende: 1 },
    text: [
      'Vor einem großen Wald wohnte ein armer Holzfäller mit seiner Frau und seinen zwei Kindern, Hänsel und Gretel. Sie hatten kaum noch Brot.',
      'Da führten die Eltern die Kinder tief in den Wald und ließen sie allein. Hänsel hatte Brotkrumen auf den Weg gestreut. Doch die Vögel hatten alle Krumen aufgepickt. So fanden die Kinder den Weg nach Hause nicht.',
      'Drei Tage lang liefen sie durch den Wald. Am dritten Morgen kamen sie zu einem Häuschen aus Brot und Kuchen. Die Fenster waren aus Zucker. Hungrig knabberten sie daran.',
      'Da kam eine alte Frau heraus. Sie war freundlich und gab ihnen zu essen. Doch in Wahrheit war sie eine böse Hexe. Sie sperrte Hänsel in einen Stall, um ihn dick zu machen und zu essen. Gretel musste schwer arbeiten.',
      'Eines Tages sollte Gretel in den Ofen kriechen. Gretel sagte: „Ich weiß nicht, wie das geht.“ Da steckte die Hexe selbst den Kopf in den Ofen. Schnell gab Gretel ihr einen Stoß und schlug die Tür zu. Sie befreite Hänsel.',
      'Im Haus fanden die Kinder Perlen und Edelsteine. Eine weiße Ente trug sie über ein großes Wasser. Endlich fanden sie nach Hause. Der Vater freute sich sehr. Die Frau aber war gestorben. Nun hatten alle Sorgen ein Ende, und sie lebten glücklich zusammen.',
    ] },
  { id: 'bremen', title: 'Die Bremer Stadtmusikanten', has: { anfang: 0, zauber: 0, gutboese: 1, zahl: 0, tiere: 1, ende: 1 },
    text: [
      'Ein Mann hatte einen Esel. Der Esel war alt und konnte keine schweren Säcke mehr tragen. Darum wollte der Mann ihn nicht mehr füttern. Da lief der Esel fort. Er wollte nach Bremen gehen und dort Stadtmusikant werden.',
      'Unterwegs traf er einen alten Hund. „Warum bist du so traurig?“, fragte der Esel. „Ich bin alt und kann nicht mehr jagen“, sagte der Hund. „Komm mit nach Bremen!“, rief der Esel. Bald trafen sie eine alte Katze und dann einen Hahn. Auch sie kamen mit.',
      'Am Abend sahen sie im Wald ein Licht. Es war ein Räuberhaus. Die Räuber saßen am Tisch und aßen. Die Tiere stellten sich aufeinander: der Hund auf den Esel, die Katze auf den Hund und der Hahn auf die Katze.',
      'Dann machten sie Musik: Der Esel schrie, der Hund bellte, die Katze miaute und der Hahn krähte. Sie sprangen durch das Fenster. Die Räuber erschraken und rannten davon.',
      'In der Nacht kam ein Räuber zurück. Die Katze kratzte ihn, der Hund biss ihn, der Esel trat ihn und der Hahn schrie. Da lief der Räuber weg und kam nie wieder.',
      'Den vier Tieren aber gefiel das Haus so gut, dass sie dort blieben.',
    ] },
];
const MAERCHEN_FORMEL = { anfang: 'Es war einmal …', ende: '… und wenn sie nicht gestorben sind, dann leben sie noch heute.' };

/* ================================================================ G2-667 Rotkäppchen nacherzählen */
// the six scenes in the order of the tale (drawn by lit-de-2b-art.js rotScene); the keyword the teacher accepts
const ROTK = [
  { id: 'korb', key: 'Korb', what: 'Die Mutter gibt Rotkäppchen den Korb mit Kuchen und Wein.' },
  { id: 'wolf', key: 'Wolf', what: 'Im Wald trifft Rotkäppchen den Wolf.' },
  { id: 'blumen', key: 'Blumen', what: 'Rotkäppchen pflückt Blumen. Der Wolf läuft zur Großmutter.' },
  { id: 'bett', key: 'Bett', what: 'Der Wolf liegt im Bett der Großmutter. Rotkäppchen wundert sich.' },
  { id: 'jaeger', key: 'Jäger', what: 'Der Jäger findet den schlafenden Wolf.' },
  { id: 'fest', key: 'froh', what: 'Rotkäppchen, die Großmutter und der Jäger sind froh.' },
];
const ORDER_WORDS = ['Zuerst', 'Dann', 'Danach', 'Plötzlich', 'Zum Schluss'];

/* ================================================================ G2-668 Meine Meinung */
const MEINUNG = {
  words: ['spannend', 'lustig', 'traurig', 'gruselig', 'schön erzählt', 'zu lang'],
  l2: ['Mir hat die Geschichte gefallen, weil', 'Mir hat die Geschichte nicht so gut gefallen, weil'],
  l3: ['Gut gefallen hat mir …, weil …', 'Nicht so gut fand ich …, weil …', 'Ich würde die Geschichte … empfehlen, weil …'],
};

/* ================================================================ G2-669 Ein Erlebnis */
const ERLEBNIS = {
  parts: [
    { id: 'anfang', name: 'Anfang', q: 'Wann? Wo? Wer?', start: 'Am … war ich mit … . Wir waren …' },
    { id: 'mitte', name: 'Mitte', q: 'Was ist passiert?', start: 'Zuerst …  Dann …' },
    { id: 'schluss', name: 'Schluss', q: 'Wie ging es aus? Wie habe ich mich gefühlt?', start: 'Zum Schluss …  Ich war …' },
  ],
  zeit: ['zuerst', 'dann', 'plötzlich', 'danach', 'zum Schluss'],
  gefuehl: ['froh', 'stolz', 'erschrocken', 'traurig'],
  ideas: ['im Schwimmbad', 'auf dem Spielplatz', 'beim Geburtstag', 'im Zoo', 'im Schnee', 'bei Oma und Opa'],
};

/* ================================================================ G2-670 Überarbeiten: Muster-Entwürfe */
// Mia's drafts. Each theme: five events in the right order (ev: the sentence WITHOUT its first word — the finite verb
// stands first, so any start word gives a correct V2 sentence), the word that can go missing (miss: [event, word]; without
// it the sentence is broken, never a grammatical shorter sentence), the event that must come first (always ev[0]: going
// there), and a Schluss sentence.
// Stufe 1: five events, every sentence starts with «Dann» (the child writes new starts).
// Stufe 2 and 3: four kinds of draft, so the four checklist answers change from copy to copy (review 2026-12-07):
//   A  the starts already vary, the first event stands third (order wrong), nothing missing, no Schluss
//   B  every event starts with «Dann», one word missing, a Schluss
//   C  «Dann» and «Und dann» take turns, order right, nothing missing, no Schluss
//   D  the starts vary, order right, one word missing, a Schluss
// Five sentences on every copy: with a Schluss, the fifth event is left out.
const ENTWURF = [
  { id: 'zoo', title: 'Im Zoo', ev: ['sind wir mit dem Bus zum Zoo gefahren.', 'haben wir die Affen gesehen.', 'hat ein Affe eine Banane gegessen.', 'sind wir zu den Löwen gegangen.', 'hat ein Löwe laut gebrüllt.'], miss: [3, 'Löwen'], schluss: 'Am Abend war ich müde und froh.' },
  { id: 'schwimmbad', title: 'Im Schwimmbad', ev: ['sind wir ins Schwimmbad gegangen.', 'habe ich meinen Badeanzug angezogen.', 'bin ich vom Beckenrand gesprungen.', 'haben wir Pommes gegessen.', 'bin ich mit meinem Bruder gerutscht.'], miss: [2, 'Beckenrand'], schluss: 'Am Abend war ich müde und froh.' },
  { id: 'wald', title: 'Im Wald', ev: ['sind wir in den Wald gegangen.', 'haben wir einen Igel gesehen.', 'haben wir eine Hütte aus Ästen gebaut.', 'haben wir unser Pausenbrot gegessen.', 'hat es angefangen zu regnen.'], miss: [2, 'Ästen'], schluss: 'Am Abend war ich müde und froh.' },
  { id: 'geburtstag', title: 'Mein Geburtstag', ev: ['sind meine Freunde gekommen.', 'haben sie mir Geschenke gegeben.', 'habe ich die Geschenke ausgepackt.', 'haben wir eine Schatzsuche im Garten gemacht.', 'haben wir Kuchen gegessen.'], miss: [3, 'Garten'], schluss: 'Das war ein schöner Geburtstag!' },
  { id: 'spielplatz', title: 'Auf dem Spielplatz', ev: ['bin ich mit Oma auf den Spielplatz gegangen.', 'bin ich ganz hoch geschaukelt.', 'habe ich eine Sandburg gebaut.', 'bin ich die Rutsche runtergerutscht.', 'hat Oma mir ein Eis gekauft.'], miss: [0, 'Spielplatz'], schluss: 'Am Abend war ich müde und froh.' },
];
// the starts of a draft whose starts vary (A, D), by position
const ENTWURF_STARTS = ['Zuerst', 'Danach', 'Später', 'Dann', 'Kurz danach'];
// the order of the events in draft A: the first event stands third
const ENTWURF_WRONG = [1, 2, 0, 3, 4];
// the word store (review: «Plötzlich» fits no sentence)
const ENTWURF_WORDS = ['Zuerst', 'Danach', 'Später', 'Dann', 'Zum Schluss'];
// the checklist; the key of each question is read off the draft (kind A–D)
const CHECKLIST = [
  { id: 'fehlt', q: 'Fehlt in einem Satz ein Wort?' },
  { id: 'gleich', q: 'Fangen viele Sätze mit «Dann» oder «Und dann» an?' },
  { id: 'reihe', q: 'Stimmt die Reihenfolge?' },
  { id: 'schluss', q: 'Gibt es einen Schluss?' },
];
const ENTWURF_KINDS = {
  A: { fehlt: 'nein', gleich: 'nein', reihe: 'nein', schluss: 'nein' },
  B: { fehlt: 'ja', gleich: 'ja', reihe: 'ja', schluss: 'ja' },
  C: { fehlt: 'nein', gleich: 'ja', reihe: 'ja', schluss: 'nein' },
  D: { fehlt: 'ja', gleich: 'nein', reihe: 'ja', schluss: 'ja' },
};

/* ================================================================ G2-672 Einladung */
const EINLADUNG = {
  // the sample: a Laternenfest invitation, the five facts marked
  sample: { anrede: 'Liebe Klasse 2a,', parts: [
    ['wir laden euch herzlich zu unserem ', null], ['Laternenfest', 'wozu'], [' ein. Wir treffen uns am ', null], ['Freitag, dem 8. November, um 17 Uhr', 'wann'],
    [' ', null], ['auf dem Schulhof', 'wo'], ['. Bitte bringt ', null], ['eure Laternen', 'was'], [' mit. Wir freuen uns auf euch!', null]],
  gruss: 'Viele Grüße', von: ['eure ', ['Klasse 2b', 'wer']] },
  facts: [['wer', 'Wer lädt ein?'], ['wozu', 'Wozu?'], ['wann', 'Wann?'], ['wo', 'Wo?'], ['was', 'Was mitbringen?']],
  // the note of Stufe 1: the facts of a class party to copy into the gaps
  notes: [
    { wer: 'Klasse 2b', wozu: 'Sommerfest', wann: 'Freitag, 20. Juni, um 15 Uhr', wo: 'im Schulgarten', was: 'eine Decke' },
    { wer: 'Klasse 2c', wozu: 'Lesefest', wann: 'Mittwoch, 12. März, um 10 Uhr', wo: 'in der Bücherei', was: 'ein Lieblingsbuch' },
    { wer: 'Klasse 2a', wozu: 'Faschingsfest', wann: 'Dienstag, 4. März, um 9 Uhr', wo: 'in der Turnhalle', was: 'ein Kostüm' },
    { wer: 'Klasse 2d', wozu: 'Frühlingsfest', wann: 'Samstag, 10. Mai, um 14 Uhr', wo: 'auf dem Schulhof', was: 'ein Spiel' },
    { wer: 'Klasse 2a', wozu: 'Sportfest', wann: 'Donnerstag, 3. Juli, um 9 Uhr', wo: 'auf dem Sportplatz', was: 'Turnschuhe' },
    { wer: 'Klasse 2c', wozu: 'Weihnachtsfest', wann: 'Freitag, 19. Dezember, um 10 Uhr', wo: 'im Klassenzimmer', was: 'Plätzchen' },
    { wer: 'Klasse 2d', wozu: 'Apfelfest', wann: 'Freitag, 26. September, um 15 Uhr', wo: 'auf der Obstwiese', was: 'einen Korb' },
  ],
  // two birthday invitations for Stufe 3: one fact is missing from the second
  birthday: [
    { wer: 'Ella', wozu: 'meinem Geburtstag', wann: 'am Samstag um 15 Uhr', wo: 'bei mir zu Hause, Lindenweg 4', was: 'Turnschuhe' },
    { wer: 'Jonas', wozu: 'meiner Geburtstagsfeier', wann: 'am Sonntag um 14 Uhr', wo: 'im Park am Spielplatz', was: 'eine Decke' },
    { wer: 'Mats', wozu: 'meiner Geburtstagsfeier', wann: 'am Samstag um 11 Uhr', wo: 'im Hallenbad am Markt', was: 'Badesachen' },
    { wer: 'Lina', wozu: 'meinem Geburtstag', wann: 'am Freitag um 16 Uhr', wo: 'in der Kletterhalle', was: 'eine Trinkflasche' },
    { wer: 'Emil', wozu: 'meiner Geburtstagsparty', wann: 'am Mittwoch um 15 Uhr', wo: 'bei mir zu Hause, Bergstraße 9', was: 'gute Laune' },
  ],
};

/* ================================================================ G2-673 Brief */
const BRIEF = [
  { ort: 'Hamburg', datum: '12. Mai', anrede: 'Liebe Oma,', text: ['wie geht es dir? Mir geht es gut.', 'Am Samstag war ich mit Papa im Schwimmbad.', 'Ich bin vom Beckenrand gesprungen.', 'Ich freue mich schon auf die Ferien bei dir!'], gruss: 'Viele liebe Grüße', unter: 'deine Lena', to: 'Oma' },
  { ort: 'Köln', datum: '3. März', anrede: 'Lieber Opa,', text: ['wie geht es dir? Mir geht es gut.', 'In der Schule lernen wir jetzt Schreibschrift.', 'Ich habe ein Bild für dich gemalt.', 'Wann kommst du uns besuchen?'], gruss: 'Viele Grüße', unter: 'dein Ben', to: 'Opa' },
  { ort: 'Leipzig', datum: '20. Juni', anrede: 'Liebe Tante Sara,', text: ['vielen Dank für das schöne Buch!', 'Ich lese jeden Abend darin.', 'Am liebsten mag ich die Seite mit dem Fuchs.', 'Bald habe ich Ferien.'], gruss: 'Liebe Grüße', unter: 'deine Mila', to: 'Tante Sara' },
  { ort: 'Bremen', datum: '9. Oktober', anrede: 'Lieber Onkel Tim,', text: ['wie geht es deinem Hund?', 'Wir haben jetzt eine Katze.', 'Sie heißt Minka und ist ganz klein.', 'Ich schicke dir ein Foto von ihr.'], gruss: 'Viele Grüße', unter: 'dein Noah', to: 'Onkel Tim' },
];
const BRIEF_PARTS = [['ort', 'Ort und Datum'], ['anrede', 'Anrede'], ['text', 'Brieftext'], ['gruss', 'Gruß'], ['unter', 'Unterschrift']];

/* ================================================================ G2-674 Gedicht: Strophe, Vers und Reim */
// two stanzas of four lines in Paarreim (aabb), eight syllables a line; rhyme = the last word of two neighbouring lines
const GEDICHTE = [
  { title: 'Frühling', st: [
    ['Die Sonne scheint, der Schnee ist fort,', 'die Vögel singen hier und dort.', 'Am Baum wird jedes Blatt ganz grün,', 'und gelbe Osterglocken blühn.'],
    ['Die Bienen summen um das Haus,', 'die Kinder laufen schnell hinaus.', 'Sie springen froh durch Gras und Sand,', 'der Frühling kommt ins ganze Land.']],
  rhymes: [['fort', 'dort'], ['grün', 'blühn'], ['Haus', 'hinaus'], ['Sand', 'Land']], third: [['Wind', 'Kind'], ['Nest', 'Fest']] },
  { title: 'Im Frühling', st: [
    ['Der Winter packt die Sachen ein,', 'jetzt wärmt uns schon der Sonnenschein.', 'Die Krokusse sind lila, weiß,', 'am Bach schmilzt auch das letzte Eis.'],
    ['Ein Vogel baut ein kleines Nest,', 'er baut es gut und baut es fest.', 'Die Katze liegt im Sonnenlicht', 'und schnurrt und rührt sich lange nicht.']],
  rhymes: [['ein', 'Sonnenschein'], ['weiß', 'Eis'], ['Nest', 'fest'], ['Sonnenlicht', 'nicht']], third: [['Ball', 'Stall'], ['Bach', 'wach']] },
  { title: 'Frühlingsmorgen', st: [
    ['Die Amsel singt ihr erstes Lied,', 'weil sie den hellen Morgen sieht.', 'Der Kirschbaum trägt ein weißes Kleid,', 'die Wiese ist schon grün und breit.'],
    ['Die Kinder holen Ball und Rad,', 'sie fahren auf dem schmalen Pfad.', 'Die Sonne wärmt das ganze Haus,', 'jetzt ruht sich auch der Winter aus.']],
  rhymes: [['Lied', 'sieht'], ['Kleid', 'breit'], ['Rad', 'Pfad'], ['Haus', 'aus']], third: [['Hand', 'Sand'], ['Gras', 'Spaß']] },
];

/* ================================================================ G2-675 Gedicht auswendig lernen */
// every line ends in a noun the library pictures; [line without its last word, the last word, its picture, the stressed word of
// the first part (Stufe 3 underlines it and the last word: the Betonungszeichen)]
const MERKGEDICHTE = [
  { title: 'Maus und Kuh', st: [
    [['Es wohnt in einem kleinen', 'Haus', 'miscellaneous/house', 'kleinen'], ['ganz still und leis die graue', 'Maus.', 'forest creatures/mouse', 'leis'], ['Sie sitzt am liebsten unterm', 'Tisch', 'around the house/table', 'liebsten'], ['und träumt von einem großen', 'Fisch.', 'pets/fish', 'träumt']],
    [['Auf grüner Wiese steht die', 'Kuh,', 'farm animals/cow', 'Wiese'], ['sie sucht seit Tagen ihren', 'Schuh.', 'clothing/shoe', 'Tagen'], ['Der liegt versteckt bei einer', 'Rose,', 'flowers/rose', 'versteckt'], ['zusammen mit der roten', 'Hose.', 'clothing/trousers', 'roten']]] },
  { title: 'Mein Opa', st: [
    [['Mein Opa hat ’ne große', 'Nase,', 'body parts/nose', 'große'], ['die steckt er gern in jede', 'Vase.', 'around the house/vase', 'jede'], ['Er riecht dann an der schönsten', 'Rose', 'flowers/rose', 'schönsten'], ['und gießt dabei auf seine', 'Hose.', 'clothing/trousers', 'gießt']],
    [['Am Abend klingelt eine', 'Glocke,', 'christmas/bell', 'klingelt'], ['da sucht er seine linke', 'Socke.', 'accessories/sock', 'linke'], ['Er findet sie in Omas', 'Haus,', 'miscellaneous/house', 'Omas'], ['dort spielt mit ihr die kleine', 'Maus.', 'forest creatures/mouse', 'spielt']]] },
];
const TREPPE = ['lesen', 'mit Bildern sprechen', 'mit Anfangswörtern sprechen', 'ganz frei sprechen'];

module.exports = { NACH, HOER, ROLLEN, STIMME, STIMME_PICS, STIMME_WORDS, BITTEN, BITTEN_REWRITE, BITTEN_BLOCKS, FUCHS, TIERE, FIELDS, CARDS, BUECH, COVERS, FEATURES, MAERCHEN, MAERCHEN_FORMEL, ROTK, ORDER_WORDS, MEINUNG, ERLEBNIS, ENTWURF, ENTWURF_STARTS, ENTWURF_WRONG, ENTWURF_WORDS, CHECKLIST, ENTWURF_KINDS, EINLADUNG, BRIEF, BRIEF_PARTS, GEDICHTE, MERKGEDICHTE, TREPPE };

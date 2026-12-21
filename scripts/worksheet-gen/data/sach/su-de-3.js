/**
 * data/sach/su-de-3.js — every word, sentence and fact of Batch SU-3 (German Sachunterricht Klasse 3, Daily Teaching
 * System, 2026-12-08): the banks of G3-708 … G3-736 (types/_shared/su-de-3*.js). A picture is { pic: 'theme/noun' } (a
 * COLOUR library picture, every one opened at print size on a contact sheet during the build), { svg: '<name>' }
 * (drawn in code, su-de-3-art.js), { art: '<noun>' } (a page drawing of art batch C, 2026-12-08: the accepted, locked
 * drawing sachunterricht/<noun> of the colour-art overlay, data/art/colour-art.json) or { slot: '<name>' } (a drawing that
 * does not exist yet: the page shows a named empty frame and the type is not published before the drawing is made; no
 * bank names a slot since art batch C). Every fact is one a German teacher can confirm; where
 * a second answer could be defended, the item is left out and the reason is written next to the bank.
 * Pictures left out after opening them: forest creatures/slug (a snail with a shell), forest creatures/deer (a spotted
 * fawn, not a Reh), around the house/key (pink: reads as plastic, not as a metal key in the conductor sort),
 * weather/sun (refused library-wide), beach/wave (refused). Not asked anywhere: the month of a lunar feast (Zuckerfest,
 * Pessach, Chanukka, Diwali, Holi move through the calendar from year to year), which animal of a food web eats a
 * squirrel, the layer of an animal that moves through several layers (Reh, Igel, Ameise), a pencil in the conductor sort
 * (graphite conducts a little: two answers).
 */
'use strict';
const P = (pic, de) => ({ pic, de });
/** a drawing still to come: slot name, the short German name shown in the empty frame, the brief for the artist (no bank
 *  names a slot since art batch C) */
const S = (slot, de, brief) => ({ slot, de, brief });   // eslint-disable-line no-unused-vars
/** a page drawing (art batch C, 2026-12-08): the installed drawing sachunterricht/<noun>, the short German name */
const D = (art, de) => ({ art, de });
const V = (svg, de) => ({ svg, de });

/* ---------------------------------------------------------------- G3-708 Kinder haben Rechte (#001) */
/** the rights (UN-Kinderrechtskonvention, in Deutschland seit 1992) and one example each that fits ONLY that right */
const RECHTE = [
  { recht: 'Recht auf Bildung', bsp: 'Lena geht jeden Tag in die Schule und lernt lesen und rechnen.', f: D('recht-bildung', 'Recht auf Bildung') },
  { recht: 'Recht auf Spiel und Freizeit', bsp: 'Nach den Hausaufgaben trifft sich Ali mit Freunden zum Fußballspielen.', f: D('recht-spiel', 'Recht auf Spiel und Freizeit') },
  { recht: 'Recht auf Gesundheit', bsp: 'Mia hat Fieber. Ein Arzt untersucht sie und hilft ihr.', f: D('recht-gesundheit', 'Recht auf Gesundheit') },
  { recht: 'Recht auf Mitbestimmung', bsp: 'Die Klasse entscheidet gemeinsam, wohin der Ausflug gehen soll.', f: D('recht-mitbestimmung', 'Recht auf Mitbestimmung') },
  { recht: 'Recht auf Schutz vor Gewalt', bsp: 'Niemand darf Tim schlagen, auch kein Erwachsener.', f: D('recht-schutz', 'Recht auf Schutz vor Gewalt') },
  { recht: 'Recht auf einen Namen', bsp: 'Nach der Geburt schreibt das Standesamt auf, wie das Baby heißt.', f: D('recht-name', 'Recht auf einen Namen') },
  { recht: 'Recht auf Gleichbehandlung', bsp: 'Elif kommt aus der Türkei, Jan aus Polen. Für beide gelten dieselben Regeln.', f: D('recht-gleichbehandlung', 'Recht auf Gleichbehandlung') },
  { recht: 'Recht auf Privatsphäre', bsp: 'Saras Tagebuch gehört ihr. Andere dürfen es nicht heimlich lesen.', f: D('recht-privatsphaere', 'Recht auf Privatsphäre') },
];
/** a right every child has, or a wish (nice, but no right) */
const RECHT_WUNSCH = [
  ['sauberes Wasser trinken', 'recht'], ['zur Schule gehen', 'recht'], ['spielen und sich ausruhen', 'recht'], ['zum Arzt gehen, wenn man krank ist', 'recht'],
  ['seine Meinung sagen', 'recht'], ['ein eigenes Handy haben', 'wunsch'], ['jeden Tag Eis essen', 'wunsch'], ['ein Pony haben', 'wunsch'], ['jeden Abend lange fernsehen', 'wunsch'],
];
/** the card «Niemand darf Tim schlagen» answers this sentence: on its page the sentence is replaced (teacher review 2026-12-09) */
const RECHTE_ERSATZ = { 'Erwachsene dürfen Kinder schlagen, wenn sie nicht hören.': ['Die Kinderrechte gelten erst für Kinder ab zehn Jahren.', false] };
const RECHTE_SAETZE = [
  ['Die Kinderrechte gelten für alle Kinder.', true], ['Die Kinderrechte gelten nur für Kinder in Deutschland.', false],
  ['Kinder dürfen ihre Meinung sagen, wenn es um sie geht.', true], ['Erwachsene dürfen Kinder schlagen, wenn sie nicht hören.', false],
  ['Nach den Kinderrechten ist jeder Mensch unter 18 Jahren ein Kind.', true], ['Nur Erwachsene dürfen in der Schule mitbestimmen.', false],
  ['Die Kinderrechte stehen in einem Vertrag der Vereinten Nationen.', true], ['Kinder müssen arbeiten, statt zur Schule zu gehen.', false],
];

/* ---------------------------------------------------------------- G3-709 Wählen und mitbestimmen (#002) */
/** the steps of a class election (Klassensprecherwahl), in order */
const WAHL_SCHRITTE = [
  'Die Kinder, die Klassensprecher werden wollen, stellen sich vor.',
  'Jedes Kind bekommt einen Stimmzettel.',
  'Jedes Kind kreuzt geheim einen Namen an.',
  'Alle werfen ihren Stimmzettel in die Wahlurne.',
  'Zwei Kinder zählen die Stimmen an der Tafel aus.',
];
/** the candidates of the tally (names of many backgrounds) */
const KANDIDATEN = ['Jonas', 'Aylin', 'Mats', 'Leonie', 'Noah', 'Selin', 'Paul', 'Emilia'];
const WAHL_SAETZE = [
  ['Bei einer geheimen Wahl sieht niemand, wen ich ankreuze.', true], ['Jedes Kind hat eine Stimme.', true],
  ['Wer die meisten Stimmen hat, ist gewählt.', true], ['Wer am lautesten ruft, ist gewählt.', false],
  ['Ich darf auf meinem Stimmzettel zwei Namen ankreuzen.', false], ['Die Lehrerin bestimmt allein, wer Klassensprecher wird.', false],
];
const GEMEINDE_SAETZE = [
  ['Die Bürgerinnen und Bürger wählen den Gemeinderat.', true], ['Die Bürgermeisterin oder der Bürgermeister leitet die Gemeinde.', true],
  ['Der Gemeinderat entscheidet zum Beispiel, ob ein neuer Spielplatz gebaut wird.', true], ['Den Gemeinderat wählen die Kinder der Grundschule.', false],
  ['Eine Gemeinde muss nie über Geld entscheiden.', false], ['Der Bürgermeister entscheidet alles allein.', false],
];
/** the council drawing, shown beside the true-or-false rows about who elects the council (one true, one false: it never tells) */
const GEMEINDERAT_BILD = D('gemeinderat', 'Gemeinderat');
const WAHL_FRAGEN = [
  ['Die Klasse kann sich nicht einigen: Die Hälfte will in den Zoo, die andere Hälfte in den Wald. Was ist ein Kompromiss?',
    ['Dieses Mal Zoo, nächstes Mal Wald.', 'Die lautesten Kinder entscheiden.', 'Wir machen gar keinen Ausflug mehr.'], 0],
  ['Wer leitet eine Gemeinde?', ['die Schulleiterin', 'die Bürgermeisterin', 'die Bundeskanzlerin'], 1],
  ['Was macht der Gemeinderat?', ['Er entscheidet über die Gemeinde.', 'Er verteilt die Noten in der Schule.', 'Er fährt die Busse der Stadt.'], 0],
];

/* ---------------------------------------------------------------- G3-710 Feste und Bräuche (#003) */
/** a feast, its religion (null: no religion) and one custom that fits only it (a custom never names its feast) */
const FESTE = [
  { de: 'Weihnachten', rel: 'Christentum', brauch: 'Viele schmücken einen Tannenbaum und beschenken sich.' },
  { de: 'Ostern', rel: 'Christentum', brauch: 'Kinder suchen bunt bemalte Eier.' },
  { de: 'Sankt Martin', rel: 'Christentum', brauch: 'Kinder ziehen mit Laternen durch die Straßen und singen.' },
  { de: 'Zuckerfest', rel: 'Islam', brauch: 'Nach dem Fastenmonat Ramadan zieht man festliche Kleider an und besucht Verwandte.' },
  { de: 'Pessach', rel: 'Judentum', brauch: 'Man isst Mazza, ein flaches Brot, das nicht aufgeht.' },
  { de: 'Chanukka', rel: 'Judentum', brauch: 'Acht Abende lang wird an einem Leuchter jeden Abend eine Kerze mehr angezündet.' },
  { de: 'Holi', rel: 'Hinduismus', brauch: 'Im Frühling bewerfen sich alle mit buntem Farbpulver.' },
  { de: 'Diwali', rel: 'Hinduismus', brauch: 'Man stellt viele kleine Öllampen auf.' },
  { de: 'Silvester', rel: null, brauch: 'Am 31. Dezember um Mitternacht gibt es ein Feuerwerk.' },
];
const FESTE_SAETZE = [
  ['Muslime feiern am Ende des Ramadan das Zuckerfest.', true], ['Weihnachten erinnert an die Geburt von Jesus.', true],
  ['Ostern feiern die Christen im Herbst.', false], ['Pessach erinnert an den Auszug der Israeliten aus Ägypten.', true],
  ['Viele Feste haben etwas gemeinsam: Man feiert mit der Familie und isst zusammen.', true], ['Nur Christen feiern Feste.', false],
  ['Holi ist ein Fest der Farben.', true], ['Bei Sankt Martin sucht man Ostereier.', false],
];
const RELIGIONEN = ['Christentum', 'Islam', 'Judentum', 'Hinduismus'];

/* ---------------------------------------------------------------- G3-711 Medien klug nutzen (#004) */
/** what a child may tell on the internet, and what stays private (klicksafe) */
const VERRATEN = [
  ['mein Passwort', 'geheim'], ['meine Adresse', 'geheim'], ['meine Telefonnummer', 'geheim'], ['ein Foto von mir', 'geheim'],
  ['der Name meiner Schule', 'geheim'], ['meine Lieblingsfarbe', 'ok'], ['mein Lieblingstier', 'ok'], ['mein Lieblingsbuch', 'ok'],
];
/** what to do when someone insults you online */
const ONLINE_SAETZE = [
  ['Wenn mich jemand im Netz beleidigt, schreibe ich nicht zurück.', true], ['Ich zeige die Nachricht einem Erwachsenen, dem ich vertraue.', true],
  ['Ich mache ein Bildschirmfoto von der Nachricht als Beweis.', true], ['Wer mich beleidigt, den beleidige ich zurück.', false],
  ['Eine gemeine Nachricht behalte ich für mich und sage niemandem etwas.', false], ['Ich kann die Person blockieren.', true],
];
const ECHT_SAETZE = [
  ['Ein Foto im Internet kann bearbeitet sein.', true], ['Was im Internet steht, ist immer wahr.', false],
  ['Eine Nachricht kann man in einer zweiten Quelle prüfen.', true], ['Ein Video im Netz zeigt immer, was wirklich passiert ist.', false],
  ['Werbung im Netz will, dass man etwas kauft.', true], ['Je länger man abends am Tablet spielt, desto besser schläft man.', false],
];
const MEDIEN3 = { buch: P('classroom/book', 'Buch'), fernseher: P('around the house/television', 'Fernseher'), tablet: P('classroom/tablet', 'Tablet'), telefon: P('around the house/telephone', 'Telefon') };

/* ---------------------------------------------------------------- G3-712 Die Stockwerke des Waldes (#005) */
/** the five layers, from the top down (the drawing su-de-3-art.js waldSchnitt draws them in this order) */
const SCHICHTEN = ['Baumschicht', 'Strauchschicht', 'Krautschicht', 'Moosschicht', 'Wurzelschicht'];
/** what grows or lives in a layer: only things school books put in ONE layer (Reh, Igel, Ameise move through several) */
const SCHICHT_DINGE = [
  ['Buche', 'Baumschicht'], ['Eiche', 'Baumschicht'], ['Kobel des Eichhörnchens', 'Baumschicht'],
  ['Haselstrauch', 'Strauchschicht'], ['Holunder', 'Strauchschicht'],
  ['Farn', 'Krautschicht'], ['Buschwindröschen', 'Krautschicht'],
  ['Moos', 'Moosschicht'], ['Pilze', 'Moosschicht'],
  ['Regenwurm', 'Wurzelschicht'], ['Fuchsbau', 'Wurzelschicht'], ['Maulwurf', 'Wurzelschicht'],
];
/** how an animal is suited to the forest (one sentence each that fits only it) */
const ANGEPASST = [
  { f: P('forest creatures/woodpecker', 'Specht'), satz: 'Mit seinem harten, spitzen Schnabel hämmert er Löcher in die Rinde.' },
  { f: P('forest creatures/squirrel', 'Eichhörnchen'), satz: 'Sein buschiger Schwanz hilft ihm beim Springen von Ast zu Ast.' },
  { f: P('forest creatures/fox', 'Fuchs'), satz: 'Er hört und riecht sehr gut und findet so Mäuse.' },
  { f: P('forest creatures/earthworm', 'Regenwurm'), satz: 'Er frisst sich durch die Erde und lockert den Boden.' },
];
const WALD_SAETZE = [
  ['Die Moosschicht hält Wasser fest wie ein Schwamm.', true], ['Die Baumschicht ist das unterste Stockwerk des Waldes.', false],
  ['Die Wurzeln der Bäume stecken in der Wurzelschicht.', true], ['Sträucher sind höher als die Bäume.', false],
  ['Das Eichhörnchen baut sein Nest, den Kobel, in den Bäumen.', true], ['Der Fuchs wohnt in einem Nest in der Baumkrone.', false],
];

/* ---------------------------------------------------------------- G3-713 Nahrungsnetz im Wald (#006) */
const NETZ_TIERE = {
  eichel: P('miscellaneous/acorn', 'Eichel'), maus: P('forest creatures/mouse', 'Maus'), eichhoernchen: P('forest creatures/squirrel', 'Eichhörnchen'),
  fuchs: P('forest creatures/fox', 'Fuchs'), eule: P('birds 2/owl', 'Eule'),
};
/** food chains of three: a plant first; the arrow means «wird gefressen von» */
const NETZ_KETTEN = [['eichel', 'maus', 'fuchs'], ['eichel', 'maus', 'eule']];
const NETZ_SAETZE = [
  ['Die Maus frisst Eicheln.', true], ['Der Fuchs frisst Mäuse.', true], ['Die Eule jagt nachts Mäuse.', true],
  ['Das Eichhörnchen sammelt im Herbst Eicheln und Nüsse.', true], ['Die Maus frisst den Fuchs.', false], ['Die Eule frisst Eicheln.', false],
  ['Am Anfang jeder Nahrungskette steht eine Pflanze.', true], ['Wenn es keine Mäuse mehr gibt, finden Fuchs und Eule mehr Futter.', false],
];
/** what people do: it protects the forest, or it harms it */
const WALD_MENSCH = [
  ['auf den Wegen bleiben', 'schuetzt'], ['den Müll wieder mitnehmen', 'schuetzt'], ['junge Bäume pflanzen', 'schuetzt'], ['Nistkästen aufhängen', 'schuetzt'],
  ['im Wald ein Feuer machen', 'schadet'], ['Blumen und Pilze ausreißen', 'schadet'], ['Äste von jungen Bäumen abreißen', 'schadet'], ['Rinde von Bäumen abschälen', 'schadet'],
];
const NETZ_FRAGEN = [
  ['Was passiert, wenn es im Wald keine Mäuse mehr gibt?', ['Die Eule findet weniger Futter.', 'Es gibt dann mehr Eulen und Füchse.', 'Die Eichen wachsen nicht mehr.'], 0],
  ['Was bedeutet der Pfeil → in einer Nahrungskette?', ['wird gefressen von', 'frisst', 'hat die gleiche Farbe wie'], 0],
];

/* ---------------------------------------------------------------- G3-714 Lebensräume vergleichen (#007) */
/** a sunny summer noon: the temperatures in °C (even numbers, read on a thermometer with a mark every 2 °C) */
const MESS_ORTE = { wald: { de: 'im Wald', t: [16, 18] }, wiese: { de: 'auf der Wiese', t: [24, 26, 28] }, teich: { de: 'am Teich', t: [20, 22] } };
const MESS_SAETZE = [
  ['Im Wald ist es an einem sonnigen Sommertag kühler als auf der Wiese.', true], ['Auf der Wiese ist es heller als im Wald.', true],
  ['Am Teichufer ist der Boden meist feucht.', true], ['Unter den Bäumen ist es heller als auf der offenen Wiese.', false],
  ['Mit der Becherlupe sehe ich kleine Tiere größer.', true], ['Gefundene Tiere nehme ich zum Spielen mit nach Hause.', false],
  ['Nach dem Beobachten lasse ich die Tiere dort frei, wo ich sie gefunden habe.', true], ['Ein Thermometer misst, wie hell es ist.', false],
];

/* ---------------------------------------------------------------- G3-715 Getreidearten erkennen (#009) */
/** the five grains; the ear of each is a page drawing of art batch C (the library has no ears), Mais the library cob */
const GETREIDE = {
  weizen: D('weizen', 'Weizenähre'),
  roggen: D('roggen', 'Roggenähre'),
  gerste: D('gerste', 'Gerstenähre'),
  hafer: D('hafer', 'Haferrispe'),
  mais: P('vegetables/corn', 'Mais'),
};
const GETREIDE_NAMEN = { weizen: 'Weizen', roggen: 'Roggen', gerste: 'Gerste', hafer: 'Hafer', mais: 'Mais' };
/** the parts of a cereal plant, as the code diagram numbers them */
const HALM_TEILE = ['Ähre', 'Korn', 'Knoten', 'Halm', 'Blatt', 'Wurzel'];
/** true-or-false sentences of level 3; a third element is the grain whose look the sentence describes: the page leaves
 *  it out when that grain is drawn in part 1 (the sentence would name the drawing). Native read 2026-12-08 (art batch C):
 *  «Hafer hat keine Ähre, sondern eine Rispe» stood on pages that ask «Welches Getreide hat eine Rispe?» (it named the
 *  answer; gone), and «Haferflocken werden aus Mais gemacht» stood beside «Aus Haferkörnern macht man Haferflocken» (one
 *  answered the other; replaced by the Knoten sentence). */
const GETREIDE_SAETZE = [
  ['Die Maiskörner wachsen an einem Kolben.', true, 'mais'], ['Gerste hat lange Grannen.', true, 'gerste'],
  ['Der Halm ist innen hohl.', true], ['Roggen ist ein Gemüse.', false], ['Aus Haferkörnern macht man Haferflocken.', true],
  ['Getreide ist ein Gras.', true], ['Weizen wächst unter der Erde.', false],
  ['Der Halm hat keine Knoten.', false], ['Getreide wird bei uns im Winter geerntet.', false],
];

/* ---------------------------------------------------------------- G3-716 Vom Korn zum Brot (#010) */
const BROT_SCHRITTE = [
  'Der Landwirt sät die Körner im Herbst oder im Frühling auf das Feld.',
  'Das Getreide wächst und wird im Sommer reif.',
  'Der Mähdrescher mäht das Getreide und drischt die Körner aus.',
  'In der Mühle werden die Körner zu Mehl gemahlen.',
  'Aus Mehl, Wasser, Salz und Hefe oder Sauerteig wird ein Teig geknetet.',
  'Der Teig geht auf, wird geformt und im Ofen gebacken.',
];
/** the pictures of the four steps level 1 orders (index in BROT_SCHRITTE -> picture; art wiring 2026-12-08). The other
 *  two steps (wachsen, Teig kneten) are ordered on level 2 only, which shows all six pictures (art batch E, 2026-12-09). */
const BROT_SCHRITT_BILDER = { 0: D('saeen', 'säen'), 1: D('getreide-reif', 'reifes Getreide'), 2: D('maehdrescher', 'Mähdrescher'), 3: D('muehle', 'Mühle'), 4: D('teig-kneten', 'Teig kneten'), 5: P('bakery/oven', 'Ofen') };
/** the bakery or the bread factory */
const BACKEN = [
  ['Jedes Brot wird mit den Händen geformt.', 'baeckerei'], ['Gebacken wird nachts, gleich hinter dem Laden.', 'baeckerei'],
  ['Die Kunden kaufen das Brot gleich dort, wo es gebacken wurde.', 'baeckerei'],
  ['Maschinen formen Tausende gleiche Brote auf einmal.', 'fabrik'], ['Ein Fließband bringt die Brote durch einen langen Ofen.', 'fabrik'],
  ['Lastwagen bringen das Brot in viele Supermärkte.', 'fabrik'],
];
const BROT_SAETZE = [
  ['Mehl wird aus Getreidekörnern gemahlen.', true], ['Der Mähdrescher backt das Brot.', false], ['Ohne Getreide gäbe es kein Mehl.', true],
  ['Brot backt man im Kühlschrank.', false], ['Im Sommer wird das Getreide geerntet.', true], ['Die Mühle mahlt die Körner zu Mehl.', true],
];
const BROT_BILDER = { baecker: P('occupations/baker', 'Bäcker'), brot: P('At the Supermarket/bread', 'Brot') };

/* ---------------------------------------------------------------- G3-717 Die Kartoffel (#011) */
/** the parts of the potato plant, as the code diagram numbers them */
const KARTOFFEL_TEILE = ['Blüte', 'Frucht', 'Blatt', 'Stängel', 'Knolle', 'Wurzel'];
/** eaten (cooked) or poisonous (Solanin) */
const KARTOFFEL_ESSBAR = [
  ['die gekochte Knolle', 'essbar'], ['die grünen Früchte', 'giftig'], ['die Blätter', 'giftig'],
  ['die Keime einer alten Kartoffel', 'giftig'], ['grüne Stellen an der Knolle', 'giftig'], ['Kartoffelbrei aus gekochten Kartoffeln', 'essbar'],
];
const KARTOFFEL_ANBAU = [
  'Im Frühling legt man Saatkartoffeln in die Erde.',
  'Aus den Augen der Saatkartoffel wachsen Triebe.',
  'Die Pflanze wächst und blüht im Sommer.',
  'Nach der Blüte werden die neuen Knollen unter der Erde dick.', // «nach der Blüte»: the step cannot swap with the one before
  'Im Herbst gräbt man die neuen Kartoffeln aus.',
];
/** made from potatoes, or not (pictures opened at print size; the pasta pack was left out: its penne read as chips) */
const AUS_KARTOFFELN = [
  { f: P('At the Supermarket/french_fries', 'Pommes frites'), aus: true }, { f: P('At the Supermarket/potato_chips', 'Chips'), aus: true },
  { f: P('At the Supermarket/bread', 'Brot'), aus: false }, { f: P('At the Supermarket/popcorn', 'Popcorn'), aus: false },
  { f: P('At the Supermarket/rice', 'Reis'), aus: false },
];

/* ---------------------------------------------------------------- G3-718 Woher unsere Lebensmittel kommen (#012) */
/** harvest months in Germany from the open field (1 = Januar); a calendar row is drawn from these */
const SAISON = {
  erdbeere: { f: P('fruits/strawberry', 'Erdbeeren'), m: [6, 7] }, kirsche: { f: P('fruits/cherry', 'Kirschen'), m: [6, 7] },
  apfel: { f: P('fruits/apple', 'Äpfel'), m: [8, 9, 10] }, birne: { f: P('fruits/pear', 'Birnen'), m: [8, 9, 10] },
  pflaume: { f: P('fruits/plum', 'Pflaumen'), m: [8, 9] }, kuerbis: { f: P('vegetables/pumpkin', 'Kürbisse'), m: [9, 10, 11] },
};
const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
/** grows here, or comes from far away */
const HERKUNFT = [
  { f: P('fruits/apple', 'Apfel'), her: 'hier' }, { f: P('fruits/pear', 'Birne'), her: 'hier' }, { f: P('vegetables/potato', 'Kartoffel'), her: 'hier' },
  { f: P('vegetables/carrot', 'Möhre'), her: 'hier' }, { f: P('fruits/plum', 'Pflaume'), her: 'hier' }, { f: P('vegetables/cabbage', 'Kohl'), her: 'hier' },
  { f: P('fruits/banana', 'Banane'), her: 'weit' }, { f: P('fruits/pineapple', 'Ananas'), her: 'weit' }, { f: P('fruits/orange', 'Orange'), her: 'weit' },
];
const SAISON_SAETZE = [
  ['Bananen kommen meist mit dem Schiff nach Deutschland.', true], ['Äpfel aus der Region haben einen kurzen Weg zu uns.', true],
  ['Im Januar wachsen bei uns Erdbeeren auf dem Feld.', false], ['Ananas wachsen bei uns im Garten.', false],
  ['Lange Transportwege mit Lastwagen und Flugzeug belasten die Umwelt.', true], ['Obst der Saison muss nicht weit reisen.', true],
];
const SAISON_FRAGEN = [
  ['Welcher Einkauf ist im Januar besser für die Umwelt?', ['Äpfel aus dem Lager der Region', 'Erdbeeren aus einem fernen Land', 'Kirschen, die mit dem Flugzeug kommen'], 0],
];

/* ---------------------------------------------------------------- G3-719 Eis, Wasser, Wasserdampf (#013) */
const VORGAENGE = ['schmelzen', 'gefrieren', 'verdunsten', 'kondensieren'];
/** everyday scenes and the one change of state each shows */
const ZUSTAND_SZENEN = [
  ['Ein Eis am Stiel tropft in der Sonne.', 'schmelzen'], ['Ein Schneemann wird in der Frühlingssonne kleiner.', 'schmelzen'],
  ['Im Winter friert der See zu.', 'gefrieren'], ['Im Gefrierfach werden aus Wasser Eiswürfel.', 'gefrieren'],
  ['Eine Pfütze ist nach einem sonnigen Tag verschwunden.', 'verdunsten'], ['Die nasse Wäsche trocknet auf der Leine.', 'verdunsten'],
  ['Nach dem Duschen beschlägt der kalte Spiegel.', 'kondensieren'], ['Am Deckel des Kochtopfs hängen Wassertropfen.', 'kondensieren'],
];
const ZUSTAND_FRAGEN = [['Bei wie viel Grad gefriert Wasser zu Eis?', ['0 °C', '10 °C', '100 °C'], 0]];
/** the experiments of the record sheet (Versuchsprotokoll): the set-up, what the child sees, the one word for it */
const PROTOKOLLE = [
  { titel: 'Ein Eiswürfel im warmen Zimmer', versuch: 'Ein Eiswürfel liegt eine Stunde lang auf einem Teller im warmen Klassenzimmer.', beob: ['Was beobachtest du nach einer Stunde?', ['Auf dem Teller ist Wasser.', 'Der Eiswürfel ist größer geworden.', 'Der Teller ist gefroren.'], 0], wort: 'schmelzen' },
  { titel: 'Wasser auf einem Teller', versuch: 'Ein Teller mit etwas Wasser steht zwei Tage lang auf der warmen Fensterbank.', beob: ['Was beobachtest du nach zwei Tagen?', ['Der Teller ist trocken.', 'Auf dem Teller ist Eis.', 'Der Teller ist voller Wasser.'], 0], wort: 'verdunsten' },
  { titel: 'Der kalte Deckel', versuch: 'Über einen Topf mit heißem Wasser hält ein Erwachsener einen kalten Deckel.', beob: ['Was beobachtest du am kalten Deckel?', ['Es bilden sich Tropfen.', 'Der Deckel bleibt trocken.', 'Auf dem Deckel liegt Schnee.'], 0], wort: 'kondensieren' },
  { titel: 'Wasser im Gefrierfach', versuch: 'Ein Becher mit Wasser steht einen Tag lang im Gefrierfach.', beob: ['Was beobachtest du am nächsten Tag?', ['Das Wasser ist fest geworden.', 'Der Becher ist leer.', 'Das Wasser ist warm geworden.'], 0], wort: 'gefrieren' },
];
/** what each change does (fest, flüssig, gasförmig) */
const VORGANG_TUT = { schmelzen: 'fest wird flüssig', gefrieren: 'flüssig wird fest', verdunsten: 'flüssig wird gasförmig', kondensieren: 'gasförmig wird flüssig' };
const ZUSTAND_SAETZE = [
  ['Wasser gefriert bei 0 °C zu Eis.', true], ['Wasser kocht bei 100 °C.', true], ['Eis ist Wasser im festen Zustand.', true],
  ['Wasserdampf ist ein Gas und unsichtbar.', true], ['Eis schmilzt im Gefrierfach.', false], ['Wasser verdunstet nur, wenn es kocht.', false],
  ['Wenn Wasser gefriert, wird es zu Wasserdampf.', false], ['Wasser kann nur flüssig sein.', false],
];

/* ---------------------------------------------------------------- G3-720 Eine Wettervorhersage lesen (#014) */
/** the forecast pictures (opened at print size): a day is sunny, partly cloudy, overcast or rainy */
const WETTERBILD = {
  sonne: { f: P('weather/sunny', 'sonnig') }, wolkig: { f: P('weather/partly_cloudy', 'heiter bis wolkig') },
  bedeckt: { f: P('weather/cloudy', 'bedeckt') }, regen: { f: P('weather/rainy', 'Regen') },
};
const TAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'];
/** the four words of the water cycle and what each means */
const KREISLAUF = [
  ['verdunsten', 'Die Sonne erwärmt das Wasser, und es steigt als Wasserdampf auf.'],
  ['kondensieren', 'Der Wasserdampf kühlt oben ab, und es bilden sich Wolken aus kleinen Tröpfchen.'],
  ['Niederschlag', 'Das Wasser fällt als Regen, Schnee oder Hagel auf die Erde.'],
  ['versickern', 'Das Wasser dringt in den Boden ein und wird zu Grundwasser.'],
];
const KREISLAUF_SAETZE = [
  ['Das Wasser auf der Erde ist immer im Kreislauf unterwegs.', true], ['Wolken bestehen aus winzigen Wassertröpfchen.', true],
  ['Regen fällt aus dem blauen Himmel ohne Wolken.', false], ['Die Sonne lässt Wasser verdunsten.', true], ['Grundwasser ist Wasser in der Luft.', false],
];

/* ---------------------------------------------------------------- G3-721 Wasser ist kostbar (#016) */
/** every row beside its picture (art batch E, 2026-12-09): every row is pictured, so no picture tells its column */
const WASSER_SPAREN = [
  { text: 'kurz duschen statt baden', key: 'spart', f: D('dusche', 'duschen') },
  { text: 'beim Zähneputzen den Wasserhahn zudrehen', key: 'spart', f: D('wasserhahn-zudrehen', 'Wasserhahn zudrehen') },
  { text: 'die kleine Spültaste der Toilette drücken', key: 'spart', f: D('spueltaste-klein', 'kleine Spültaste') },
  { text: 'die Waschmaschine nur voll beladen anstellen', key: 'spart', f: D('waschmaschine-voll', 'volle Waschmaschine') },
  { text: 'Regenwasser zum Blumengießen sammeln', key: 'spart', f: D('regentonne', 'Regentonne') },
  { text: 'einen tropfenden Wasserhahn reparieren lassen', key: 'spart', f: D('hahn-reparieren', 'Wasserhahn reparieren') },
  { text: 'das Wasser beim Einseifen laufen lassen', key: 'verschwendet', f: D('einseifen-wasser-laeuft', 'einseifen') },
  { text: 'das Auto jede Woche mit dem Schlauch waschen', key: 'verschwendet', f: D('auto-schlauch', 'Auto waschen') },
  { text: 'ein volles Glas Wasser wegschütten', key: 'verschwendet', f: D('glas-wegschuetten', 'Glas wegschütten') },
];
/** how much water (litres, rounded school values) */
const LITER = { bad: [140, 150, 160], dusche: [40, 50, 60], gross: [6, 9], klein: [3] };
const WASSER_SCHUTZ = [
  ['Altöl in den Gully gießen', 'verschmutzt'], ['Farbreste in den Ausguss kippen', 'verschmutzt'], ['alte Medikamente in die Toilette werfen', 'verschmutzt'],
  ['Müll in den Bach werfen', 'verschmutzt'], ['Bratfett in den Restmüll geben', 'schuetzt'], ['Altöl zur Sammelstelle bringen', 'schuetzt'],
  ['alte Medikamente in der Apotheke abgeben', 'schuetzt'],
];
/** the picture of each row of WASSER_SCHUTZ (art batch E): every row pictured */
const WASSER_SCHUTZ_BILDER = {
  'Altöl in den Gully gießen': D('altoel-gully', 'Altöl in den Gully'), 'Farbreste in den Ausguss kippen': D('farbreste-ausguss', 'Farbreste in den Ausguss'),
  'alte Medikamente in die Toilette werfen': D('medikamente-toilette', 'Medikamente in die Toilette'), 'Müll in den Bach werfen': D('muell-am-bach', 'Müll in den Bach'),
  'Bratfett in den Restmüll geben': D('bratfett-restmuell', 'Bratfett in den Restmüll'), 'Altöl zur Sammelstelle bringen': D('altoel-sammelstelle', 'Altöl zur Sammelstelle'),
  'alte Medikamente in der Apotheke abgeben': D('medikamente-apotheke', 'Medikamente in die Apotheke'),
};
const WASSER3_SAETZE = [
  ['Ohne Wasser kann kein Mensch, kein Tier und keine Pflanze leben.', true], ['Nur ein kleiner Teil des Wassers auf der Erde ist Süßwasser.', true],
  ['Jeder Mensch in Deutschland braucht am Tag etwa 125 Liter Wasser.', true], ['Unser Trinkwasser kommt in Deutschland meist aus dem Grundwasser.', true],
  ['Meerwasser kann man einfach so trinken.', false], ['Überall auf der Welt gibt es genug sauberes Trinkwasser.', false],
];

/* ---------------------------------------------------------------- G3-722 Magnete: Pole und Kraft (#017) */
const MAGNETE = ['Stabmagnet', 'Hufeisenmagnet', 'Scheibenmagnet'];
const MAGNET_SAETZE = [
  ['Gleiche Pole stoßen sich ab.', true], ['Ungleiche Pole ziehen sich an.', true], ['An den Polen ist die Kraft des Magneten am stärksten.', true],
  ['Die Kraft des Magneten wirkt auch durch Papier.', true], ['Die Kraft des Magneten wirkt auch durch Wasser.', true],
  ['Je weiter weg die Büroklammer ist, desto stärker zieht der Magnet.', false], ['Ein Magnet zieht alle Metalle an.', false],
  ['Zwei Nordpole ziehen sich an.', false],
];

/* ---------------------------------------------------------------- G3-723 Ein Stromkreis (#018) */
const SCHALTZEICHEN = { batterie: 'Batterie', lampe: 'Lampe', 'schalter-auf': 'offener Schalter', 'schalter-zu': 'geschlossener Schalter' };
/** a conductor or not (pictures opened at print size; words where no picture is clear) */
const LEITER = [
  { f: P('tools/nail', 'Eisennagel'), leitet: true }, { f: V('s3-muenze', 'Münze'), leitet: true }, { f: D('aluminiumrulle', 'Alufolie'), leitet: true }, { f: D('bueroklammer', 'Büroklammer'), leitet: true },
  { f: D('radiergummi', 'Radiergummi'), leitet: false }, { f: P('camping/log', 'Holz'), leitet: false }, { f: D('glas', 'Glas'), leitet: false },
  { f: D('plastiklineal', 'Plastiklineal'), leitet: false }, { f: D('wollfaden', 'Wollfaden'), leitet: false },
];
/** a sentence a row of the same page answers word for word is replaced by this one (teacher review 2026-12-09) */
const STROM_ERSATZ = { 'Holz leitet den Strom gut.': ['Ein Lämpchen leuchtet auch ohne Batterie.', false] };
const STROM_SAETZE = [
  ['Strom fließt nur in einem geschlossenen Stromkreis.', true], ['Metalle leiten den Strom.', true], ['Holz leitet den Strom gut.', false],
  ['Ein offener Schalter unterbricht den Stromkreis.', true], ['Versuche mache ich nur mit einer Batterie, nie mit der Steckdose.', true],
  ['Die Lampe leuchtet auch, wenn ein Kabel nicht angeschlossen ist.', false],
];

/* ---------------------------------------------------------------- G3-724 Sicher mit Strom (#019) */
/** the Suchbild (art batch C): house cutaway and garden with exactly four dangers (girl with a fork at a socket, a plugged-in
 *  hair dryer on the rim of a full bathtub, a lamp cable with torn insulation on the floor, a kite caught in the overhead line
 *  with a boy holding the string) and only safe things besides */
const SUCHBILD = D('suchbild-strom', 'Suchbild: Gefahren mit Strom');
/** a danger, the rule that answers it, and its topic (a sentence of GEFAHR_SAETZE with the same topic never stands on
 *  a page beside it: the rule would answer the sentence; native read 2026-12-08, art batch C) */
const STROM_GEFAHR = [
  ['Ein Kind steckt eine Gabel in die Steckdose.', 'In die Steckdose stecke ich nie etwas hinein.', 'steckdose'],
  ['Ein Föhn liegt neben der vollen Badewanne.', 'Elektrische Geräte benutze ich nie in der Nähe von Wasser.', 'wasser'],
  ['Ein Kabel ist kaputt, man sieht die Drähte.', 'Kaputte Kabel fasse ich nicht an und sage es einem Erwachsenen.', 'kaputt'],
  ['Ein Drachen fliegt nahe an einer Stromleitung.', 'Drachen lasse ich nur weit weg von Stromleitungen steigen.', 'drachen'],
  ['Ein Kind klettert auf einen Strommast.', 'Auf Strommasten und Bahnwaggons klettere ich nie.', 'klettern'],
];
/** true-or-false sentences; a third element is the topic of a STROM_GEFAHR rule or of the level-3 question (drachen) */
const GEFAHR_SAETZE = [
  ['Mit nassen Händen fasse ich keinen Stecker an.', true, 'wasser'], ['Einen Stecker ziehe ich am Stecker heraus, nicht am Kabel.', true],
  ['Strom aus der Steckdose kann lebensgefährlich sein.', true], ['Eine Batterie aus dem Spielzeug ist so gefährlich wie die Steckdose.', false],
  ['Unter einer Bahnoberleitung darf ich Drachen steigen lassen.', false, 'drachen'], ['Ein kaputtes Gerät darf ich allein aufschrauben.', false, 'kaputt'],
  ['Auf einen abgestellten Bahnwaggon darf ich klettern, wenn kein Zug fährt.', false, 'klettern'],
];

/* ---------------------------------------------------------------- G3-725 Strom erzeugen und Energie sparen (#020) */
/** [source, key, picture] (the pictures: art wiring 2026-12-08) */
const ENERGIETRAEGER = [['Wind', 'erneuerbar', D('windrad', 'Windrad')], ['Sonne', 'erneuerbar', D('solaranlage', 'Solaranlage')], ['Wasser', 'erneuerbar', D('wasserkraftwerk', 'Wasserkraftwerk')],
  ['Kohle', 'endlich', D('kohle', 'Kohle')], ['Erdgas', 'endlich', D('erdgas', 'Erdgas')], ['Erdöl', 'endlich', D('erdoel', 'Erdöl')]];
const ENERGIE_SPAREN = [
  ['das Licht ausschalten, wenn ich den Raum verlasse', 'spart'], ['Geräte ganz ausschalten statt Stand-by', 'spart'], ['kurz und kräftig lüften', 'spart'],
  ['mit dem Fahrrad statt mit dem Auto fahren', 'spart'], ['die Kühlschranktür lange offen lassen', 'verschwendet'],
  ['beim Heizen das Fenster den ganzen Tag gekippt lassen', 'verschwendet'], ['den Fernseher laufen lassen, wenn niemand schaut', 'verschwendet'],
];
/** level 2: why coal runs out (the right answer is not the longest option) */
/** never about a row of the table beside it (a question «Why does coal run out?» answers the coal row) */
const ENERGIE_FRAGEN = [
  ['Wie macht der Wind Strom?', ['Er dreht die Flügel eines Windrads.', 'Er pustet die Steckdosen im Haus voll.', 'Er schiebt die Wolken vor die Sonne.'], 0],
];
const ENERGIE_SAETZE = [
  ['Ein Windrad macht aus Wind Strom.', true], ['Solaranlagen machen nur nachts Strom.', false],
  ['Kohle, Erdöl und Erdgas sind vor sehr langer Zeit aus Pflanzen und Tieren entstanden.', true],
  ['Beim Verbrennen von Kohle entsteht Kohlendioxid, das das Klima verändert.', true], ['Wind und Sonne gehen irgendwann zu Ende.', false],
  ['Kohle wächst jedes Jahr neu nach.', false],
];

/* ---------------------------------------------------------------- G3-726 Das Auge (#021) */
/** the parts of the eye seen from the front, as the code drawing numbers them */
const AUGE_TEILE = ['Augenbraue', 'Lid', 'Wimpern', 'Iris', 'Pupille'];
/** sentences about the eye and how to protect it (none about the pupil: every page asks about the pupil, and a sentence
 *  about it would answer that question) */
const AUGE_SAETZE = [
  ['Man darf nie direkt in die Sonne schauen.', true], ['Eine Sonnenbrille mit UV-Schutz schützt die Augen.', true],
  ['Beim Lesen braucht man gutes Licht.', true], ['Nach langer Zeit am Bildschirm hilft eine Pause den Augen.', true],
  ['Die Wimpern halten Staub vom Auge fern.', true],
  ['Mit einem Laserpointer darf man anderen in die Augen leuchten.', false], ['Wenn etwas ins Auge fliegt, reibt man kräftig daran.', false],
  ['Die Iris ist bei allen Menschen blau.', false], ['Die Augenbraue liegt unter dem Auge.', false],
]
const AUGE_FRAGEN = [
  ['Was macht die Pupille?', ['Sie lässt Licht ins Auge.', 'Sie bewegt das Auge nach links und rechts.', 'Sie schließt das Auge.'], 0],
];

/* ---------------------------------------------------------------- G3-727 Den Körper schützen (#022) */
const SCHUETZER = [
  { f: P('accessories/sunglasses', 'Sonnenbrille'), schuetzt: 'die Augen' }, { f: P('beach/sunscreen', 'Sonnencreme'), schuetzt: 'die Haut' },
  { f: P('summer/sun_hat', 'Sonnenhut'), schuetzt: 'den Kopf' },
];
const SCHUTZ_SORT = [
  ['mittags im Schatten spielen', 'schuetzt'], ['Sonnencreme auftragen, bevor ich in die Sonne gehe', 'schuetzt'], ['bei einem lauten Konzert Ohrstöpsel tragen', 'schuetzt'],
  ['die Musik im Kopfhörer leise stellen', 'schuetzt'], ['laute Musik lange über Kopfhörer hören', 'schadet'], ['in der Mittagssonne ohne Hut spielen', 'schadet'],
  ['neben jemandem sitzen, der raucht', 'schadet'], ['ganz nah vor einem lauten Lautsprecher stehen', 'schadet'],
];
/** the four ear rows of SCHUTZ_SORT have a picture (art batch E), two in each column: a picture never tells a column */
const SCHUTZ_BILDER = {
  'bei einem lauten Konzert Ohrstöpsel tragen': D('ohrstoepsel-konzert', 'Ohrstöpsel'), 'die Musik im Kopfhörer leise stellen': D('kopfhoerer-leise', 'Kopfhörer leise'),
  'laute Musik lange über Kopfhörer hören': D('kopfhoerer-laut', 'Kopfhörer laut'), 'ganz nah vor einem lauten Lautsprecher stehen': D('lautsprecher-nah', 'nah am Lautsprecher'),
};
const DROGEN_SAETZE = [
  ['Rauchen schadet der Lunge und dem Herzen.', true], ['Alkohol ist für Kinder besonders gefährlich.', true], ['Das Nikotin in Zigaretten macht süchtig.', true],
  ['In Deutschland dürfen Kinder Zigaretten kaufen.', false], ['Auch der Rauch von anderen schadet mir.', true], ['Alkohol macht Kinder gesund und stark.', false],
  ['Sehr lauter Lärm kann die Ohren für immer schädigen.', true], ['Sonnenbrand ist gut für die Haut.', false],
];
const SCHUTZ_FRAGEN = [['Was bedeutet dieses Schild?', ['Rauchen verboten', 'Hier darf man rauchen', 'Feuer machen erlaubt'], 0]];

/* ---------------------------------------------------------------- G3-728 Mein Körper gehört mir (#024) */
const GEHEIMNISSE = [
  ['Wir planen eine Überraschungsparty für Papa.', 'gut'], ['Ich habe ein Geschenk für Oma gebastelt und verrate es noch nicht.', 'gut'],
  ['Meine Freundin und ich haben ein Versteck im Garten.', 'gut'], ['Mein Bruder weiß, was ich mir zum Geburtstag wünsche, und verrät es nicht.', 'gut'],
  ['Ein Erwachsener sagt: „Erzähl niemandem, dass ich dich angefasst habe.“', 'schlecht'], ['Ein älteres Kind droht mir: „Wenn du es verrätst, passiert dir etwas.“', 'schlecht'],
  ['Jemand zeigt mir Bilder, die mir Angst machen, und sagt: „Das bleibt unter uns.“', 'schlecht'], ['Ein Kind nimmt mir jeden Tag das Pausenbrot weg und sagt: „Sag es keinem.“', 'schlecht'],
];
const GRENZEN_SAETZE = [
  ['Mein Körper gehört mir.', true], ['Ich darf Nein sagen, auch zu Erwachsenen.', true],
  ['Ein schlechtes Geheimnis darf ich weitererzählen. Das ist kein Petzen.', true], ['Wer Hilfe holt, ist eine Petze.', false],
  ['Wenn mir jemand nicht glaubt, erzähle ich es einem anderen Erwachsenen.', true], ['Ich muss jeden umarmen, der mich umarmen will.', false],
  ['Bei der Nummer gegen Kummer muss ich meinen Namen nicht sagen.', true], ['An einem Nein-Gefühl bin ich selbst schuld.', false],
];
/** Situationskarten (batch-D wiring 2026-12-09): the caption names the situation, never the feeling; the face carries it */
const SITUATIONEN = [
  { f: D('situation-oma-umarmung', 'Umarmung von Oma'), text: 'Oma und ich umarmen uns.', ja: true },
  { f: D('situation-freunde-spielen', 'Mit einem Freund spielen'), text: 'Ich lasse mit Ben einen Drachen steigen.', ja: true },
  { f: D('situation-kitzeln', 'Kitzeln, das nicht aufhört'), text: 'Ich sage Stopp, aber mein Bruder kitzelt weiter.', ja: false },
  { f: D('situation-geheimnis', 'Schlechtes Geheimnis'), text: 'Ein älteres Kind droht: „Verrat es nicht!“', ja: false },
  { f: D('situation-fremder-auto', 'Fremder im Auto'), text: 'Ein Fremder im Auto bietet mir Bonbons an.', ja: false },
  { f: D('situation-ball-weg', 'Ball weggenommen'), text: 'Ein Kind reißt mir den Ball weg.', ja: false },
];

/* ---------------------------------------------------------------- G3-729 Ortskarte: Legende und Maßstab (#026) */
/** the map's buildings and places (drawn as map signs in su-de-3-art.js karteZeichen) */
const KARTE_ORTE = { kirche: 'Kirche', schule: 'Schule', rathaus: 'Rathaus', bahnhof: 'Bahnhof', spielplatz: 'Spielplatz', wald: 'Wald', see: 'See', post: 'Post' };
/** the places with their article: [nominative, «von …», «zu …»] */
const KARTE_FALL = {
  kirche: ['die Kirche', 'von der Kirche', 'zur Kirche'], schule: ['die Schule', 'von der Schule', 'zur Schule'], rathaus: ['das Rathaus', 'vom Rathaus', 'zum Rathaus'],
  bahnhof: ['der Bahnhof', 'vom Bahnhof', 'zum Bahnhof'], spielplatz: ['der Spielplatz', 'vom Spielplatz', 'zum Spielplatz'], wald: ['der Wald', 'vom Wald', 'zum Wald'],
  see: ['der See', 'vom See', 'zum See'], post: ['die Post', 'von der Post', 'zur Post'],
};
const KARTE_SAETZE = [
  ['Eine Karte zeigt die Welt von oben.', true], ['Die Legende erklärt die Kartenzeichen.', true], ['Auf den meisten Karten ist Norden oben.', true],
  ['Der Maßstab zeigt, wie alt die Karte ist.', false], ['Auf einer Karte ist alles so groß wie in Wirklichkeit.', false], ['Der Maßstab zeigt, wie weit es in Wirklichkeit ist.', true],
];

/* ---------------------------------------------------------------- G3-730 Unser Ort, Land und Europa (#027) */
const STUFEN = ['Ort', 'Landkreis', 'Bundesland', 'Deutschland', 'Europa'];
/** a Bundesland, a neighbour country of Germany or a continent */
const RAUM_NAMEN = [
  ['Bayern', 'Bundesland'], ['Sachsen', 'Bundesland'], ['Nordrhein-Westfalen', 'Bundesland'], ['Hessen', 'Bundesland'], ['Niedersachsen', 'Bundesland'],
  ['Frankreich', 'Nachbarland'], ['Polen', 'Nachbarland'], ['Österreich', 'Nachbarland'], ['Dänemark', 'Nachbarland'], ['die Schweiz', 'Nachbarland'],
  ['Europa', 'Kontinent'], ['Afrika', 'Kontinent'], ['Asien', 'Kontinent'],
];
const STUFEN_FRAGEN = [
  ['Wie heißt die Hauptstadt von Deutschland?', ['Berlin', 'Hamburg', 'München'], 0], ['Wie viele Bundesländer hat Deutschland?', ['16', '9', '12'], 0],
];
const STUFEN_SAETZE = [
  ['Deutschland hat 16 Bundesländer.', true], ['Die Hauptstadt von Deutschland ist Berlin.', true], ['Deutschland liegt in Europa.', true],
  ['Ein Bundesland ist größer als Deutschland.', false], ['Deutschland hat neun Nachbarländer.', true], ['Deutschland ist ein Kontinent.', false],
  ['Ein Landkreis ist größer als ein Bundesland.', false], ['Im Norden grenzt Deutschland an die Nordsee und die Ostsee.', true],
];

/* ---------------------------------------------------------------- G3-731 Das verkehrssichere Fahrrad (#028) */
/** the parts the StVZO asks for, as the code drawing numbers them */
const RAD_TEILE = ['Klingel', 'Vorderlicht', 'Rücklicht', 'Pedalrückstrahler', 'Speichenrückstrahler'];
/** the signs for cyclists (road-sign.js) and what each means */
const RAD_ZEICHEN = [
  { svg: 's3-zeichen-radweg', heisst: 'Hier müssen Radfahrer fahren.' }, { svg: 's3-zeichen-radverbot', heisst: 'Radfahren ist hier verboten.' },
  { svg: 's3-zeichen-radachtung', heisst: 'Achtung, Radfahrer kreuzen.' },
];
const RAD_FRAGEN = [['Wie viele Bremsen braucht ein verkehrssicheres Fahrrad?', ['zwei', 'eine', 'drei'], 0]];
const RAD_SAETZE = [
  ['Kinder unter 10 Jahren dürfen mit dem Fahrrad auf dem Gehweg fahren.', true], ['Ein verkehrssicheres Fahrrad hat zwei Bremsen, die einzeln wirken.', true],
  ['Das Vorderlicht leuchtet weiß, das Rücklicht rot.', true], ['Die Rückstrahler an den Pedalen sind gelb.', true],
  ['Die Klingel braucht man nur im Winter.', false], ['Ein Fahrrad braucht kein Licht, wenn es dunkel ist.', false],
  ['Ein Helm schützt den Kopf bei einem Sturz.', true], ['Mit dem Fahrrad darf ich bei Rot über die Ampel fahren.', false],
];

/* ---------------------------------------------------------------- G3-732 Gefahren im Verkehr vorausdenken (#029) */
const VORAUS = [
  ['Ein Ball rollt zwischen parkenden Autos auf die Straße.', 'Gleich kann ein Kind hinterherlaufen.'],
  ['Ein Bus hält an der Haltestelle.', 'Kinder können vor oder hinter dem Bus über die Straße laufen.'],
  ['An einer Einfahrt leuchten am Auto weiße Rückfahrlichter.', 'Das Auto fährt gleich rückwärts über den Gehweg.'],
  ['Ein großer Lkw will rechts abbiegen.', 'Der Fahrer kann Radfahrer neben sich übersehen.'],
  ['Auf dem Radweg kommt mir ein Kind auf Inlinern entgegen.', 'Es kann wackeln und mir in den Weg fahren.'],
];
/** where to wait on a bicycle beside a lorry that will turn right (one right place; the wrong ones are the blind spots) */
const WARTEN = ['Wo wartest du mit dem Fahrrad, wenn der Lkw rechts abbiegen will?', ['mit Abstand hinter dem Lkw', 'rechts neben dem Fahrerhaus', 'direkt vor dem Lkw'], 0];
const VERKEHR_SAETZE = [
  ['Wenn ein Lkw abbiegen will, warte ich mit dem Fahrrad mit Abstand hinter ihm.', true], ['Ein Lkw-Fahrer kann mich immer sehen.', false],
  ['Wenn ich den Fahrer im Spiegel nicht sehe, sieht er mich auch nicht.', true], ['Parkende Autos können mir die Sicht versperren.', true],
  ['Bei Grün kann ich über die Straße gehen, ohne zu schauen.', false], ['Zu Fuß und mit dem Fahrrad bin ich ohne Abgase unterwegs.', true],
  ['Ein Lkw braucht beim Abbiegen weniger Platz als ein Auto.', false], ['Rechts neben einem Lkw bin ich immer gut zu sehen.', false],
];

/* ---------------------------------------------------------------- G3-733 Zeitleiste (#030) */
const ZEIT_SAETZE = [
  ['Ein Jahrzehnt hat 10 Jahre.', true], ['Ein Jahrhundert hat 100 Jahre.', true], ['Ein Jahrhundert hat 10 Jahrzehnte.', true],
  ['Ein Jahrzehnt hat 100 Jahre.', false], ['Im Jahr 1990 wurde Deutschland wiedervereinigt.', true], ['Die Mauer in Berlin fiel im Jahr 1989.', true],
  ['Ein Jahrhundert ist kürzer als ein Jahrzehnt.', false],
];
/** a sample family (the names are made up; the years are the page's own) */
const EREIGNISSE = [
  ['Uroma Hanne wurde 1938 geboren.', 1938], ['Uroma Hanne wurde 1944 eingeschult.', 1944], ['Opa Klaus wurde 1958 geboren.', 1958],
  ['Opa Klaus bekam 1972 sein erstes Telefon.', 1972], ['Mama Sevgi wurde 1986 geboren.', 1986], ['Die Mauer in Berlin fiel 1989.', 1989],
  ['Deutschland wurde 1990 wiedervereinigt.', 1990], ['Lina wurde 2017 geboren.', 2017], ['Lina wurde 2023 eingeschult.', 2023],
];

/* ---------------------------------------------------------------- G3-734 Leben in der Steinzeit (#031) */
/** every row in the present tense with «man» or «die Menschen»: a past tense would sort the rows by itself */
const STEINZEIT = [
  ['Die Menschen jagen mit Speeren und mit Pfeil und Bogen.', 'steinzeit'], ['Die Werkzeuge sind aus Stein, Knochen und Holz.', 'steinzeit'],
  ['Man näht Kleidung aus Fellen mit einer Nadel aus Knochen.', 'steinzeit'], ['Man schlägt mit zwei Steinen Funken und macht so Feuer.', 'steinzeit'],
  ['Man kauft Brot im Supermarkt.', 'heute'], ['Licht kommt aus elektrischen Lampen.', 'heute'], ['Die Menschen wohnen in Häusern aus Stein und Beton.', 'heute'],
  ['Man kauft Kleidung im Geschäft.', 'heute'],
];
const SESSHAFT = [
  'Die Menschen zogen als Jäger und Sammler umher.',
  'Sie begannen, Getreide anzubauen und Tiere zu halten.',
  'Für ihre Felder blieben sie an einem Ort und bauten feste Häuser.',
];
/** the picture of each step of SESSHAFT (batch-D wiring 2026-12-09): hunters, Stone Age farmers at their field and pen (batch E), a long house */
const SESSHAFT_BILDER = [D('jagd', 'Jagd'), D('ackerbau', 'Ackerbau und Viehzucht'), D('langhaus', 'Langhaus')];
const STEINZEIT_SAETZE = [
  ['In der Altsteinzeit lebten die Menschen als Jäger und Sammler.', true], ['In der Jungsteinzeit wurden die Menschen sesshaft.', true],
  ['In der Jungsteinzeit formten die Menschen Töpfe aus Ton.', true], ['Der Mann aus dem Eis, Ötzi, lebte vor etwa 5300 Jahren.', true],
  ['Die Menschen der Steinzeit konnten schon lesen und schreiben.', false], ['In der Steinzeit gab es schon Autos.', false],
];

/* ---------------------------------------------------------------- G3-735 Spuren der Vergangenheit: Quellen (#032) */
const QUELLEN_ARTEN = ['schriftlich', 'Bild', 'Sache', 'mündlich'];
const QUELLEN = [
  ['ein alter Brief', 'schriftlich'], ['eine Urkunde', 'schriftlich'], ['ein Tagebuch von Uroma', 'schriftlich'],
  ['ein altes Foto', 'Bild'], ['ein Gemälde', 'Bild'], ['eine alte Münze', 'Sache'], ['ein Werkzeug aus dem Museum', 'Sache'],
  ['ein altes Bügeleisen', 'Sache'], ['Opa erzählt von früher', 'mündlich'], ['eine Zeitzeugin berichtet', 'mündlich'],
];
const SAGE_QUELLE = [
  ['Ein Riese soll den großen Stein auf den Berg getragen haben.', 'sage'], ['Ein Drache soll in der Höhle gewohnt haben.', 'sage'],
  ['Nachts sollen kleine Wichtel heimlich alle Arbeit gemacht haben.', 'sage'],
  ['Über der Kirchentür steht die Jahreszahl 1724.', 'quelle'], ['Im Museum liegt eine alte Münze, die auf dem Acker gefunden wurde.', 'quelle'],
  ['Ein Foto zeigt den Marktplatz vor hundert Jahren.', 'quelle'],
];
const QUELLEN_SAETZE = [
  ['Eine Sage erzählt oft von Riesen, Drachen oder Zwergen.', true], ['In einer Sage ist alles wahr.', false],
  ['Eine Sage hat oft einen wahren Kern, zum Beispiel einen Ort, den es wirklich gibt.', true], ['Ein altes Foto ist eine Quelle.', true],
  ['Im Museum werden alte Dinge aufbewahrt und gezeigt.', true], ['Eine Quelle muss immer aus Papier sein.', false],
  ['Nur Bücher erzählen etwas über früher.', false], ['Oma und Opa können nichts über früher erzählen.', false],
];

/* ---------------------------------------------------------------- G3-736 Erfindungen verändern den Alltag (#033) */
/** the bicycle from 1817 to today, in order (the years only on the teacher's page: Laufmaschine 1817, Hochrad um 1870,
 *  Niederrad mit Kette um 1885, Elektrofahrrad) */
const FAHRRAD_GESCHICHTE = [
  'Die Laufmaschine: Man stößt sich mit den Füßen vom Boden ab.',
  'Das Hochrad: Die Pedale sitzen am riesigen Vorderrad.',
  'Das Niederrad: Eine Kette treibt das Hinterrad an.',
  'Das Elektrofahrrad: Ein Motor hilft beim Treten.',
];
/** the picture of each bicycle of FAHRRAD_GESCHICHTE (art batch E), side view at one scale */
const FAHRRAD_BILDER = [D('laufmaschine', 'Laufmaschine'), D('hochrad', 'Hochrad'), D('niederrad', 'Niederrad'), D('e-bike', 'Elektrofahrrad')];
/** the principle that makes work easier (no «Rolle»: its sentence would name a wheel and fit «Rad» too) */
const PRINZIP = [
  ['Rad', 'Schwere Lasten fährt man auf einem Wagen, statt sie zu tragen.'], ['Hebel', 'Mit einer langen Stange hebt man Schweres leichter an.'],
  ['Motor', 'Eine Maschine nimmt dem Menschen die schwere Arbeit ab.'],
];
/** level 3 orders the four bicycles on the same page: a sentence whose answer that list prints (the chain, the high
 *  wheel, the motor) never stands there (pedagogical check 2026-12-09); two false sentences the page does not answer */
const ERFINDUNG_SAETZE = [
  ['Karl Drais erfand 1817 die Laufmaschine.', true], ['Früher wusch man die Wäsche mit der Hand auf einem Waschbrett.', true],
  ['Eine Waschmaschine braucht Strom.', true], ['Die Waschmaschine wurde vor über tausend Jahren erfunden.', false],
  ['Mit einem langen Hebel braucht man mehr Kraft.', false], ['Eine Waschmaschine wäscht die Wäsche ohne Wasser.', false],
];
const ERFINDUNG_FRAGEN = [
  ['Wie hat die Waschmaschine den Alltag verändert?', ['Waschen kostet weniger Zeit und Kraft.', 'Man muss die Wäsche jetzt mit der Hand schrubben.', 'Die Wäsche wird nicht mehr nass.'], 0],
];
const WASCHEN = { maschine: P('around the house/washing_machine', 'Waschmaschine'), brett: V('s3-waschbrett', 'Waschbrett') };

module.exports = { STROM_ERSATZ, RECHTE_ERSATZ,
  RECHTE, RECHT_WUNSCH, RECHTE_SAETZE,
  WAHL_SCHRITTE, KANDIDATEN, WAHL_SAETZE, GEMEINDE_SAETZE, GEMEINDERAT_BILD, WAHL_FRAGEN,
  FESTE, FESTE_SAETZE, RELIGIONEN,
  VERRATEN, ONLINE_SAETZE, ECHT_SAETZE, MEDIEN3,
  SCHICHTEN, SCHICHT_DINGE, ANGEPASST, WALD_SAETZE,
  NETZ_TIERE, NETZ_KETTEN, NETZ_SAETZE, WALD_MENSCH, NETZ_FRAGEN,
  MESS_ORTE, MESS_SAETZE,
  GETREIDE, GETREIDE_NAMEN, HALM_TEILE, GETREIDE_SAETZE,
  BROT_SCHRITTE, BACKEN, BROT_SAETZE, BROT_BILDER, BROT_SCHRITT_BILDER,
  KARTOFFEL_TEILE, KARTOFFEL_ESSBAR, KARTOFFEL_ANBAU, AUS_KARTOFFELN,
  SAISON, MONATE, HERKUNFT, SAISON_SAETZE, SAISON_FRAGEN,
  VORGAENGE, ZUSTAND_SZENEN, ZUSTAND_FRAGEN, PROTOKOLLE, VORGANG_TUT, ZUSTAND_SAETZE,
  WETTERBILD, TAGE, KREISLAUF, KREISLAUF_SAETZE,
  WASSER_SPAREN, LITER, WASSER_SCHUTZ, WASSER_SCHUTZ_BILDER, WASSER3_SAETZE,
  MAGNETE, MAGNET_SAETZE,
  SCHALTZEICHEN, LEITER, STROM_SAETZE,
  SUCHBILD, STROM_GEFAHR, GEFAHR_SAETZE,
  ENERGIETRAEGER, ENERGIE_SPAREN, ENERGIE_SAETZE, ENERGIE_FRAGEN,
  AUGE_TEILE, AUGE_SAETZE, AUGE_FRAGEN,
  SCHUETZER, SCHUTZ_SORT, SCHUTZ_BILDER, DROGEN_SAETZE, SCHUTZ_FRAGEN,
  GEHEIMNISSE, GRENZEN_SAETZE, SITUATIONEN,
  KARTE_ORTE, KARTE_FALL, KARTE_SAETZE,
  STUFEN, RAUM_NAMEN, STUFEN_FRAGEN, STUFEN_SAETZE,
  RAD_TEILE, RAD_ZEICHEN, RAD_FRAGEN, RAD_SAETZE,
  VORAUS, WARTEN, VERKEHR_SAETZE,
  ZEIT_SAETZE, EREIGNISSE,
  STEINZEIT, SESSHAFT, SESSHAFT_BILDER, STEINZEIT_SAETZE,
  QUELLEN_ARTEN, QUELLEN, SAGE_QUELLE, QUELLEN_SAETZE,
  FAHRRAD_GESCHICHTE, FAHRRAD_BILDER, PRINZIP, ERFINDUNG_SAETZE, ERFINDUNG_FRAGEN, WASCHEN,
};

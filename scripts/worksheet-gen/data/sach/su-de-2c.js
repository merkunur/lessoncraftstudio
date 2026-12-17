/**
 * Batch DE-SU-C (German Sachunterricht Klasse 2, 2026-12-17): every word, fact and figure of the ten new German
 * Klasse-2 pages G2-900 … G2-909 (factory types/_shared/su-de-2c.js), the Klasse-2 NEEDS rows de-su-24, -25, -36 … -42
 * and -52 of docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md.
 * A figure: { pic: '<theme>/<noun>' } a library colour picture, { art: '<noun>' } an accepted page drawing of the overlay
 * theme sachunterricht, { svg: '<name>' } a drawing in code (su-de-2c.js), { slot: '<name>' } a drawing still to be made.
 * de = the German word the picture shows (never the answer).
 * Facts: Bayern LehrplanPLUS HSU 1/2, Lehrplan NRW Sachunterricht, Lehrplan Sachsen Sachunterricht Klasse 1/2; the
 * holidays as the Feiertagsgesetze of the Länder name them (2026); prices in whole euros as on a German Wochenmarkt.
 */
'use strict';

/* ---------------------------------------------------------------- G2-900 Saubere Luft */
// k 0: macht die Luft schmutzig, 1: hält die Luft sauber. Each card says what happens; no card is a matter of opinion.
const LUFT_COLS = ['macht die Luft schmutzig', 'hält die Luft sauber'];
const LUFT = [
  { id: 'auto', t: 'Ein Auto fährt mit Benzin.', f: { art: 'strasse-mit-abgasen', de: 'Straße mit Abgasen' }, k: 0 },
  { id: 'feuer', t: 'Am Lagerfeuer wird Holz verbrannt.', f: { pic: 'camping/campfire', de: 'Lagerfeuer' }, k: 0 },
  { id: 'kohle', t: 'Kohle wird verbrannt, damit wir Strom haben.', f: { art: 'kohle', de: 'Kohle' }, k: 0 },
  { id: 'flugzeug', t: 'Ein Flugzeug bringt Menschen in den Urlaub.', f: { pic: 'vehicles/airplane', de: 'Flugzeug' }, k: 0 },
  { id: 'motor', t: 'Ein Auto wartet mit laufendem Motor vor der Schule.', k: 0 },
  { id: 'kamin', t: 'Im Kamin wird Holz verbrannt.', f: { pic: 'around the house/fireplace', de: 'Kamin' }, k: 0 },
  { id: 'rad', t: 'Ein Kind fährt mit dem Fahrrad zur Schule.', f: { pic: 'vehicles/bicycle', de: 'Fahrrad' }, k: 1 },
  { id: 'fuss', t: 'Die Klasse geht zu Fuß zum Spielplatz.', k: 1 },
  { id: 'baum', t: 'Die Klasse pflanzt einen Baum.', f: { pic: 'tree/oak', de: 'Baum' }, k: 1 },
  { id: 'windrad', t: 'Ein Windrad macht Strom aus Wind.', f: { art: 'windrad', de: 'Windrad' }, k: 1 },
  { id: 'solar', t: 'Eine Solaranlage macht Strom aus Sonnenlicht.', f: { art: 'solaranlage', de: 'Solaranlage' }, k: 1 },
  { id: 'aus', t: 'Der Fahrer stellt beim Warten den Motor aus.', k: 1 },
];
// Stufe 2/3: true or not (the order on the page is drawn)
const LUFT_TF = [
  ['Bäume und andere Pflanzen geben Sauerstoff an die Luft ab.', true],
  ['Abgase von Autos machen die Luft sauberer.', false],
  ['Rauch von einem Feuer macht die Luft schmutzig.', true],
  ['Ein Windrad macht Strom, ohne dass Abgase entstehen.', true],
];

/* ---------------------------------------------------------------- G2-901 Bauwerke mit Geschichte */
// The Kirchturm stays a word (a church picture belongs only on a Fest page).
const BAU = [
  { id: 'burg', f: { art: 'burg', de: 'Burg' }, de: 'Burg', zweck: 'Hier wohnten ein Ritter und seine Familie. Dicke Mauern schützten vor Feinden.' },
  { id: 'stadtmauer', f: { art: 'stadtmauer', de: 'Stadtmauer' }, de: 'Stadtmauer', zweck: 'Sie lief rund um den Ort und schützte die Menschen darin.' },
  { id: 'rathaus', f: { art: 'rathaus', de: 'Rathaus' }, de: 'Rathaus', zweck: 'Hier trafen sich schon früher die Leute, die für den Ort entschieden.' },
  { id: 'muehle', f: { art: 'muehle', de: 'Mühle' }, de: 'Mühle', zweck: 'Hier wurde Getreide zu Mehl gemahlen.' },
  { id: 'bruecke', f: { art: 'holzbruecke', de: 'Brücke' }, de: 'Brücke', zweck: 'Auf ihr kamen Menschen und Wagen trocken über den Fluss.' },
];
// Stufe 2: is it a part of a Burg? (right: the old parts of a castle; wrong: things a castle of long ago did not have)
const BURG_TEILE = [
  { de: 'Zinnen', right: true }, { de: 'Burggraben', right: true }, { de: 'Zugbrücke', right: true }, { de: 'Bergfried', right: true },
  { de: 'Aufzug', right: false }, { de: 'Garage', right: false }, { de: 'Solaranlage', right: false }, { de: 'Parkplatz', right: false },
];
// Stufe 3: true or not
const BAU_TF = [
  ['Vom Kirchturm aus hielt früher ein Türmer Ausschau nach Feuer.', true],
  ['Eine Stadtmauer wurde gebaut, damit die Kinder darauf spielen konnten.', false],
  ['Früher wurden viele Häuser aus Holz und Lehm gebaut.', true],
  ['Die Burgen wurden vor ungefähr zehn Jahren gebaut.', false],
];

/* ---------------------------------------------------------------- G2-902 Das Thermometer: Grad Celsius */
// The four temperatures every Klasse-2 book teaches (Stufe 1 match): one right card each
const TEMP_SZENE = [
  { c: 0, t: 'Wasser wird zu Eis.' },
  { c: 20, t: 'So warm ist es in unserem Klassenzimmer.' },
  { c: 37, t: 'So warm ist ein gesunder Mensch.' },
  { c: 100, t: 'Wasser kocht.' },
];
const TEMP_TF = [
  ['Bei 0 °C gefriert Wasser zu Eis.', true],
  ['Bei −5 °C ist es wärmer als bei 5 °C.', false],
  ['Je höher die rote Säule steigt, desto wärmer ist es.', true],
  ['Unter 0 °C schreibt man ein Plus vor die Zahl.', false],
];
const WOCHE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'];

/* ---------------------------------------------------------------- G2-903 Pflanzen brauchen Licht und Wasser */
// The classic Kresse test: four cups; only the cup with light AND water grows a green, strong cress.
const KRESSE = [
  { id: 'lw', licht: true, wasser: true, de: 'hell und gegossen', cm: [1, 4, 7] },
  { id: 'l', licht: true, wasser: false, de: 'hell, nicht gegossen', cm: [0, 0, 0] },
  { id: 'w', licht: false, wasser: true, de: 'dunkel und gegossen', cm: [1, 5, 8] },
  { id: 'x', licht: false, wasser: false, de: 'dunkel, nicht gegossen', cm: [0, 0, 0] },
];
const KRESSE_TF1 = [
  ['Kresse braucht Wasser, um zu wachsen.', true],
  ['Kresse wächst ohne Wasser am besten.', false],
  ['Die Samen im trockenen Becher sind nicht gekeimt.', true],
  ['Kresse braucht nie Wasser.', false],
];
const KRESSE_TF2 = [
  ['Kresse braucht Licht, damit sie grün wird.', true],
  ['Kresse im Dunkeln wird grün und kräftig.', false],
  ['Ohne Wasser keimen die Samen nicht.', true],
  ['Im Hellen braucht Kresse kein Wasser.', false],
];
const KRESSE_TF3 = [
  ['Die höchste Kresse ist auch die gesündeste.', false],
  ['Kresse braucht Licht und Wasser.', true],
  ['Im Dunkeln wächst Kresse in die Höhe, bleibt aber gelb.', true],
  ['Ohne Wasser wächst Kresse im Hellen gut.', false],
];

/* ---------------------------------------------------------------- G2-904 Zum Kinderarzt oder zum Zahnarzt? */
const ARZT_COLS = ['zum Kinderarzt', 'zum Zahnarzt', 'Eltern helfen zu Hause'];
const ARZT = [
  ['Lea hat seit gestern hohes Fieber.', 0], ['Tom muss geimpft werden.', 0], ['Mia hat seit zwei Tagen Ohrenschmerzen.', 0], ['Ben soll zur Vorsorge-Untersuchung.', 0],
  ['Ali hat beim Kauen Zahnschmerzen.', 1], ['Emma geht zur Kontrolle, ob ihre Zähne gesund sind.', 1], ['Paul ist hingefallen, am Schneidezahn fehlt eine Ecke.', 1],
  ['Nora hat sich am Knie ein bisschen geschürft.', 2], ['Max hat sich ein bisschen in den Finger geschnitten.', 2], ['Ein Milchzahn von Lina wackelt.', 2],
];
// Stufe 2: what goes with a child to the doctor (right) or stays at home (wrong)
const ARZT_MIT = [
  { de: 'Versichertenkarte', right: true }, { de: 'Impfpass', right: true }, { de: 'gelbes U-Heft', right: true },
  { de: 'Fahrradhelm', right: false }, { de: 'Schwimmbrille', right: false }, { de: 'Hausaufgabenheft', right: false },
];
// Stufe 3: a visit at the Kinderarzt, in order
const ARZT_ABLAUF = ['An der Anmeldung die Versichertenkarte abgeben.', 'Im Wartezimmer warten, bis man aufgerufen wird.', 'Die Ärztin untersucht das Kind.', 'Mit dem Rezept in die Apotheke gehen.'];

/* ---------------------------------------------------------------- G2-905 Einkaufen auf dem Wochenmarkt */
// The price of each copy is drawn (whole euros 1-5); menge = what one price buys, akk = the purchase in a sentence.
const MARKT = [
  { id: 'aepfel', de: 'Äpfel', many: true, f: { pic: 'fruits/apple', de: 'Äpfel' }, menge: '1 Tüte', akk: 'eine Tüte Äpfel', preis: [2, 3] },
  { id: 'kartoffeln', de: 'Kartoffeln', many: true, f: { pic: 'vegetables/potato', de: 'Kartoffeln' }, menge: '1 Sack', akk: 'einen Sack Kartoffeln', preis: [3, 4] },
  { id: 'eier', de: 'Eier', many: true, f: { pic: 'bakery/egg', de: 'Eier' }, menge: '1 Karton', akk: 'einen Karton Eier', preis: [2, 3] },
  { id: 'kaese', de: 'Käse', f: { pic: 'At the Supermarket/cheese', de: 'Käse' }, menge: '1 Stück', akk: 'ein Stück Käse', preis: [4, 5] },
  { id: 'salat', de: 'Salat', f: { pic: 'vegetables/lettuce', de: 'Salat' }, menge: '1 Kopf', akk: 'einen Kopf Salat', preis: [1, 2] },
  { id: 'brot', de: 'Brot', f: { pic: 'At the Supermarket/bread', de: 'Brot' }, menge: '1 Laib', akk: 'ein Brot', preis: [3, 4] },
  { id: 'erdbeeren', de: 'Erdbeeren', many: true, f: { pic: 'fruits/strawberry', de: 'Erdbeeren' }, menge: '1 Schale', akk: 'eine Schale Erdbeeren', preis: [3, 4] },
  { id: 'moehren', de: 'Möhren', many: true, f: { pic: 'vegetables/carrot', de: 'Möhren' }, menge: '1 Bund', akk: 'ein Bund Möhren', preis: [1, 2] },
  { id: 'tomaten', de: 'Tomaten', many: true, f: { pic: 'vegetables/tomato', de: 'Tomaten' }, menge: '1 Tüte', akk: 'eine Tüte Tomaten', preis: [2, 3] },
  { id: 'sonnenblumen', de: 'Sonnenblumen', many: true, f: { pic: 'flowers/sunflower', de: 'Sonnenblumen' }, menge: '1 Strauß', akk: 'einen Strauß Sonnenblumen', preis: [4, 5] },
];
const NAMEN = ['Lena', 'Tim', 'Aylin', 'Jonas', 'Mila', 'Emil', 'Sofia', 'Noah'];
/** the pronoun of each name at the start of a sentence */
const ER = { Lena: 'Sie', Tim: 'Er', Aylin: 'Sie', Jonas: 'Er', Mila: 'Sie', Emil: 'Er', Sofia: 'Sie', Noah: 'Er' };

/* ---------------------------------------------------------------- G2-906 Unser Klassenflohmarkt */
const FLOH = [
  { id: 'ball', de: 'Ball', nom: 'der Ball', akk: 'den Ball', f: { pic: 'toys/ball', de: 'Ball' } },
  { id: 'teddy', de: 'Teddy', nom: 'der Teddy', akk: 'den Teddy', f: { pic: 'toys/teddy_bear', de: 'Teddy' } },
  { id: 'drachen', de: 'Drachen', nom: 'der Drachen', akk: 'den Drachen', f: { pic: 'toys/kite', de: 'Drachen' } },
  { id: 'puppe', de: 'Puppe', nom: 'die Puppe', akk: 'die Puppe', f: { pic: 'toys/doll', de: 'Puppe' } },
  { id: 'bausteine', de: 'Bausteine', nom: 'die Bausteine', akk: 'die Bausteine', f: { pic: 'toys/blocks', de: 'Bausteine' } },
  { id: 'buch', de: 'Buch', nom: 'das Buch', akk: 'das Buch', f: { pic: 'classroom/book', de: 'Buch' } },
  { id: 'puzzle', de: 'Puzzle', nom: 'das Puzzle', akk: 'das Puzzle', f: { pic: 'activities/puzzle', de: 'Puzzle' } },
  { id: 'roboter', de: 'Roboter', nom: 'der Roboter', akk: 'den Roboter', f: { pic: 'toys/robot', de: 'Roboter' } },
];

/* ---------------------------------------------------------------- G2-907 Die Sage vom Rattenfänger von Hameln */
const SAGE = [
  'Vor langer Zeit gab es in der Stadt Hameln sehr viele Ratten.',
  'Ein Mann mit einer Flöte versprach, die Stadt von den Ratten zu befreien.',
  'Er spielte auf der Flöte, und alle Ratten folgten ihm in den Fluss Weser.',
  'Die Bürger wollten ihn danach nicht bezahlen.',
  'Da spielte er wieder, und die Kinder der Stadt folgten ihm fort.',
];
const SAGE_COLS = ['kann so gewesen sein', 'ist erfunden'];
const SAGE_SORT = [
  ['Hameln war schon vor langer Zeit eine Stadt.', 0], ['Früher gab es in den Städten oft viele Ratten.', 0], ['Vor langer Zeit zogen viele junge Leute aus Hameln weg.', 0],
  ['Ratten tanzen hinter einer Flöte her.', 1], ['Ein Flötenspieler bringt alle Ratten mit Musik ins Wasser.', 1], ['Mit Flötenmusik lockt ein Mann alle Kinder einer Stadt fort.', 1],
];
const SAGE_TF1 = [
  ['Die Geschichte spielt in der Stadt Hameln.', true],
  ['Der Mann spielte auf einer Trommel.', false],
  ['Die Ratten folgten der Musik.', true],
  ['Die Bürger bezahlten den Mann sofort.', false],
];
const SAGE_TF = [
  ['Eine Sage spielt an einem Ort, den es wirklich gibt.', true],
  ['Ein Märchen beginnt oft mit „Es war einmal“.', true],
  ['In einer Sage ist alles genau so passiert.', false],
  ['Hameln liegt in den Alpen.', false],
];
const HAMELN_WO = { q: 'Wo liegt Hameln?', right: 'an der Weser in Niedersachsen', wrong: ['auf einer Insel in der Ostsee', 'in den Bergen in Bayern'] };
const SAGE_WAS = { q: 'Was ist eine Sage?', right: 'eine alte Geschichte, die ein bisschen wahr ist', wrong: ['ein Bericht, in dem jede Kleinigkeit genau stimmt', 'ein Lied, das man zum Tanzen singt'] };

/* ---------------------------------------------------------------- G2-908 Feiertage in Deutschland */
// The order of the year: Ostern is always in March or April (before 1 May); Pfingsten is 7 weeks after Ostern, always
// after 1 May (earliest 10 May). Bundesweite Feiertage 2026; the Länder holidays for Stufe 3's teacher page.
const FEST = [
  { id: 'neujahr', de: 'Neujahr', wann: '1. Januar', warum: 'Wir feiern, dass ein neues Jahr beginnt.' },
  { id: 'ostern', de: 'Ostern', wann: 'im März oder April', warum: 'Christen feiern, dass Jesus auferstanden ist.' },
  { id: 'arbeit', de: 'Tag der Arbeit', wann: '1. Mai', warum: 'Wir denken an alle Menschen mit einem Beruf und an ihre Rechte.' },
  { id: 'pfingsten', de: 'Pfingsten', wann: 'sieben Wochen nach Ostern', warum: 'Christen feiern, dass die Freunde von Jesus den Heiligen Geist bekamen.' },
  { id: 'einheit', de: 'Tag der Deutschen Einheit', wann: '3. Oktober', warum: 'Seit 1990 sind Ost und West wieder ein Land.' },
  { id: 'weihnachten', de: 'Weihnachten', wann: '25. und 26. Dezember', warum: 'Christen feiern die Geburt von Jesus.' },
];
const FEST1 = ['neujahr', 'arbeit', 'einheit', 'weihnachten'];
const LAENDER_FEIERTAGE = 'Heilige Drei Könige (6. Januar): Baden-Württemberg, Bayern, Sachsen-Anhalt. Internationaler Frauentag (8. März): Berlin, Mecklenburg-Vorpommern. Fronleichnam: Baden-Württemberg, Bayern, Hessen, Nordrhein-Westfalen, Rheinland-Pfalz, Saarland (und Teile von Sachsen und Thüringen). Mariä Himmelfahrt (15. August): Saarland und viele Gemeinden in Bayern. Weltkindertag (20. September): Thüringen. Reformationstag (31. Oktober): Brandenburg, Bremen, Hamburg, Mecklenburg-Vorpommern, Niedersachsen, Sachsen, Sachsen-Anhalt, Schleswig-Holstein, Thüringen. Allerheiligen (1. November): Baden-Württemberg, Bayern, Nordrhein-Westfalen, Rheinland-Pfalz, Saarland. Buß- und Bettag: Sachsen.';

/* ---------------------------------------------------------------- G2-909 Zwei Flöße im Test */
// The rafts of three groups of the class; how many coins each carried is the copy's own test result (drawn).
const FLOSS = [
  { id: 'rot', de: 'Floß der Gruppe Rot', short: 'Gruppe Rot', akk: 'das Floß der Gruppe Rot', dat: 'dem Floß der Gruppe Rot' },
  { id: 'blau', de: 'Floß der Gruppe Blau', short: 'Gruppe Blau', akk: 'das Floß der Gruppe Blau', dat: 'dem Floß der Gruppe Blau' },
  { id: 'gruen', de: 'Floß der Gruppe Grün', short: 'Gruppe Grün', akk: 'das Floß der Gruppe Grün', dat: 'dem Floß der Gruppe Grün' },
];
const FLOSS_TF = [
  ['Alle Flöße bekommen dieselben Münzen.', true],
  ['Ein Floß testen wir in der Wanne, das andere in einem Bach mit Wellen.', false],
  ['Wir legen die Münzen eine nach der anderen auf.', true],
  ['Auf ein Floß legen wir 1-Cent-Münzen, auf das andere 2-Euro-Münzen.', false],
];

module.exports = { LUFT_COLS, LUFT, LUFT_TF, BAU, BURG_TEILE, BAU_TF, TEMP_SZENE, TEMP_TF, WOCHE, KRESSE, KRESSE_TF1, KRESSE_TF2, KRESSE_TF3, ARZT_COLS, ARZT, ARZT_MIT, ARZT_ABLAUF,
  MARKT, NAMEN, ER, FLOH, SAGE, SAGE_COLS, SAGE_SORT, SAGE_TF1, SAGE_TF, HAMELN_WO, SAGE_WAS, FEST, FEST1, LAENDER_FEIERTAGE, FLOSS, FLOSS_TF };

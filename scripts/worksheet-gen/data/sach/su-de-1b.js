/**
 * Batch DE-SU-B (German Sachunterricht Klasse 1, 2026-12-16): every word, fact and figure of the nine new German
 * Klasse-1 pages G1-951 … G1-959 (factory types/_shared/su-de-1b.js), the NEEDS rows de-su-19 … de-su-23 and
 * de-su-32 … de-su-35 of docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md.
 * A figure: { pic: '<theme>/<noun>' } a library colour picture, { art: '<noun>' } a page drawing of the overlay theme
 * sachunterricht, { svg: '<name>' } a drawing in code (su-de-1b-art.js), { slot: '<name>' } a drawing still to be made
 * (the page shows "Zeichnung folgt" and does not publish). de = the German word the picture shows.
 * Facts: Bayern LehrplanPLUS HSU 1/2, Lehrplan NRW Sachunterricht, Lehrplan Sachsen Sachunterricht Klasse 1/2; birds and
 * trees as NABU / Bayerische Staatsforsten teach them; the Ernährungskreis of the DGE.
 */
'use strict';

/* ---------------------------------------------------------------- G1-951 Nadelbäume: Fichte, Kiefer, Tanne */
// The rhyme every German forest school teaches: "Die Fichte sticht, die Tanne nicht." Tannenzapfen stand upright and
// fall apart on the tree (a whole cone found on the ground is almost always a Fichtenzapfen).
const NADEL = [
  { id: 'fichte', de: 'Fichte', baum: { pic: 'tree/spruce', de: 'Fichte' }, zweig: { slot: 'fichtenzweig', de: 'Fichtenzweig' }, zapfen: { art: 'grankotte', de: 'Fichtenzapfen' },
    raetsel: ['Meine Nadeln sind kurz und spitz. Sie stechen.', 'Meine Zapfen hängen nach unten.'] },
  { id: 'kiefer', de: 'Kiefer', baum: { art: 'tall', de: 'Kiefer' }, zweig: { art: 'tallkvist', de: 'Kiefernzweig' }, zapfen: { pic: 'camping/pinecone', de: 'Kiefernzapfen' },
    raetsel: ['Meine Nadeln sind lang und wachsen immer zu zweit.', 'Mein Stamm ist oben rötlich, unten sind keine Äste.'] },
  { id: 'tanne', de: 'Tanne', baum: { slot: 'tanne', de: 'Tanne' }, zweig: { slot: 'tannenzweig', de: 'Tannenzweig' }, zapfen: { slot: 'tannenzapfen', de: 'Tannenzapfen' },
    raetsel: ['Meine Zapfen stehen aufrecht auf dem Zweig.', 'Meine Nadeln sind weich und haben unten zwei weiße Streifen.'] },
];

/* ---------------------------------------------------------------- G1-952 Zugvögel und Standvögel */
// The Standvögel are birds that stay in Germany in every textbook and for the NABU: not the Rotkehlchen, which is a
// Teilzieher (many fly south), so it is not on this page.
const ZUG = [
  { id: 'storch', f: { pic: 'birds 2/stork', de: 'Storch' }, fort: true },
  { id: 'schwalbe', f: { pic: 'birds 2/swallow', de: 'Schwalbe' }, fort: true },
  { id: 'kuckuck', f: { slot: 'kuckuck', de: 'Kuckuck' }, fort: true },
  { id: 'kranich', f: { slot: 'kranich', de: 'Kranich' }, fort: true },
  { id: 'amsel', f: { art: 'amsel', de: 'Amsel' }, fort: false },
  { id: 'blaumeise', f: { art: 'meise', de: 'Blaumeise' }, fort: false },
  { id: 'spatz', f: { pic: 'birds 2/sparrow', de: 'Spatz' }, fort: false },
  { id: 'elster', f: { pic: 'birds 2/magpie', de: 'Elster' }, fort: false },
];
const ZUG_COLS = ['fliegt im Herbst fort', 'bleibt im Winter hier'];
// Stufe 3: why a bird goes or stays (one true, one false; the order is drawn)
const ZUG_WARUM = [
  ['Die Schwalbe frisst Insekten. Im Winter findet sie hier keine.', true],
  ['Die Amsel findet im Winter hier kein Futter.', false],
];

/* ---------------------------------------------------------------- G1-953 Mein Körper gehört mir */
// The numbers are part of the drawing: the slot names say where each number stands.
// The one drawing of the page (operator decision 2026-12-16): a girl in a swimsuit and a boy in swim trunks, from the
// front; the numbers stand only at parts the drawing shows (no drawing of unclothed children, ever).
const KOERPER1 = { slot: 'koerper-badekleidung', de: 'Mädchen im Badeanzug und Junge in Badehose, von vorn, Zahlen 1 bis 6 an Kopf, Schulter, Arm, Hand, Knie, Fuß' };
const KOERPER1_WORTE = ['Kopf', 'Schulter', 'Arm', 'Hand', 'Knie', 'Fuß']; // number = index + 1
// «Was die Badekleidung bedeckt, ist privat»: the words under the swimwear (ticked) and words that are not
const KOERPER_PRIVAT = { ja: ['Po', 'Penis', 'Vulva', 'Hoden'], nein: ['Nase', 'Ohr', 'Ellbogen', 'Zeh'] };
// [sentence, true?, 'weg' = the «weggehen» step that Stufe 2 and 3 always ask]
const KOERPER_SAETZE = [
  ['Mein Körper gehört mir.', true],
  ['Ich darf Nein sagen, auch zu einem Erwachsenen.', true],
  ['Wenn mir etwas komisch vorkommt, darf ich weggehen.', true, 'weg'],
  ['Wenn mich jemand komisch berührt, erzähle ich es einem Erwachsenen, dem ich vertraue.', true],
  ['Wenn mir jemand etwas tut, das ich nicht will, bin ich nie schuld.', true],
  ['Eine Überraschung zum Geburtstag ist ein gutes Geheimnis.', true],
  ['Ein Geheimnis, das mir Bauchweh macht, muss ich für mich behalten.', false],
  ['Wer mich mag, darf mich immer anfassen, auch wenn ich es nicht will.', false],
  ['Was meine Badekleidung bedeckt, darf jeder anfassen.', false],
];

/* ---------------------------------------------------------------- G1-954 Mein gesundes Pausenbrot */
// The fields of the Ernährungskreis of the DGE a Klasse-1 Brotdose takes from; water is the drink.
const FELDER = ['Brot', 'Gemüse', 'Obst', 'Milch'];
const FELD_KOPF = { Brot: 'Getreide', Gemüse: 'Gemüse', Obst: 'Obst', Milch: 'Milch\u00adprodukte', Getränk: 'Getränk', nicht: 'nicht in die Brot\u00addose' }; // no head names its own food (no «Milch» under «Milch und Käse»)
const ESSEN = [
  { id: 'brot', f: { pic: 'bakery/bread', de: 'Brot' }, feld: 'Brot' },
  { id: 'broetchen', f: { pic: 'bakery/bun', de: 'Brötchen' }, feld: 'Brot' },
  { id: 'gurke', f: { pic: 'vegetables/cucumber', de: 'Gurke' }, feld: 'Gemüse' },
  { id: 'moehre', f: { pic: 'vegetables/carrot', de: 'Möhre' }, feld: 'Gemüse' },
  { id: 'tomate', f: { pic: 'vegetables/tomato', de: 'Tomate' }, feld: 'Gemüse' },
  { id: 'radieschen', f: { pic: 'vegetables/radish', de: 'Radieschen' }, feld: 'Gemüse' },
  { id: 'apfel', f: { pic: 'fruits/apple', de: 'Apfel' }, feld: 'Obst' },
  { id: 'banane', f: { pic: 'fruits/banana', de: 'Banane' }, feld: 'Obst' },
  { id: 'kaese', f: { pic: 'breakfast/cheese', de: 'Käse' }, feld: 'Milch' },
  { id: 'joghurt', f: { pic: 'breakfast/yoghurt', de: 'Joghurt' }, feld: 'Milch' },
  { id: 'wasser', f: { art: 'trinkflasche', de: 'Wasser' }, feld: 'Getränk' },
];
const SUESS = [
  { id: 'schokolade', f: { pic: 'desserts and sweets/chocolate_bar', de: 'Schokolade' } },
  { id: 'bonbon', f: { pic: 'At the Supermarket/candy', de: 'Bonbon' } },
  { id: 'donut', f: { pic: 'desserts and sweets/donut', de: 'Donut' } },
  { id: 'kuchen', f: { pic: 'bakery/cake', de: 'Kuchen' } },
  { id: 'keks', f: { pic: 'bakery/cookie', de: 'Keks' } },
];
const COLA = { id: 'cola', f: { pic: 'At the Supermarket/soda', de: 'Cola' } };

/* ---------------------------------------------------------------- G1-955 Säen und pflanzen */
const GERAETE = [
  { id: 'spaten', f: { slot: 'spaten', de: 'Spaten' }, zweck: 'gräbt die Erde um' }, // the library shovels are pointed (US); a German Spaten has a straight blade
  { id: 'harke', f: { pic: 'around the house/rake', de: 'Harke' }, zweck: 'macht die Erde glatt (in Bayern sagt man: der Rechen)' },
  { id: 'giesskanne', f: { pic: 'around the house/watering_can', de: 'Gießkanne' }, zweck: 'bringt Wasser' },
  { id: 'pflanzkelle', f: { slot: 'pflanzkelle', de: 'Pflanzkelle' }, zweck: 'gräbt ein kleines Pflanzloch' },
  { id: 'handschuhe', f: { pic: 'hospital/gloves', de: 'Handschuhe' }, zweck: 'schützen die Hände' },
];
// the four steps of sowing radishes (drawings in code of batch DE-SU-A, su-de-k-art.js sow) and the harvest
const SAAT1 = [
  { id: 'loch', f: { svg: 'saat-loch', de: 'eine Rille ziehen' }, de: 'eine Rille ziehen' },
  { id: 'samen', f: { svg: 'saat-samen', de: 'die Samen hineinlegen' }, de: 'die Samen hineinlegen' },
  { id: 'zudecken', f: { svg: 'saat-zudecken', de: 'mit Erde zudecken' }, de: 'mit Erde zudecken' },
  { id: 'giessen', f: { svg: 'saat-giessen', de: 'gießen' }, de: 'gießen' },
  { id: 'ernten', f: { svg: 'saat-ernten', de: 'Radieschen ernten' }, de: 'nach vier Wochen ernten' },
];
// planting a seedling (a Setzling): sentences in order
const SETZLING = ['Mit der Pflanzkelle ein Loch graben.', 'Den Setzling mit seiner Erde hineinsetzen.', 'Erde rundherum festdrücken.', 'Den Setzling gießen.'];
const HARKE_REGEL = 'Die Harke liegt immer mit den Zinken nach unten auf dem Boden, sonst tritt jemand darauf und der Stiel schlägt hoch. Wir tragen Harke und Spaten mit dem Metall nach unten.';

/* ---------------------------------------------------------------- G1-956 Advent, Nikolaus und Weihnachten */
// The order is true every year: the 1. Advent falls between 27 November and 3 December (before Nikolaus), the
// 3. Advent between 11 and 17 December. The 2. and the 4. Advent are left out: the 2. Advent can fall before or after
// the 6., the 4. Advent can be the 24. itself.
const TAGE = [
  { id: 'advent1', f: { svg: 'kranz-1', de: '1. Advent' }, de: '1. Advent' },
  { id: 'nikolaus', f: { svg: 'blatt-6', de: '6. Dezember' }, de: 'Nikolaus', datum: '6. Dezember' },
  { id: 'advent3', f: { svg: 'kranz-3', de: '3. Advent' }, de: '3. Advent' },
  { id: 'heiligabend', f: { svg: 'blatt-24', de: '24. Dezember' }, de: 'Heiligabend', datum: '24. Dezember' },
  { id: 'weihnachtstag', f: { svg: 'blatt-25', de: '25. Dezember' }, de: '1.\u00a0Weih\u00adnachts\u00adtag', datum: '25. Dezember' },
];
const BRAEUCHE = [
  { id: 'kranz', f: { svg: 'kranz-4', de: 'Adventskranz' }, de: 'jeden Sonntag eine Kerze mehr am Kranz anzünden', fest: 'Advent' },
  { id: 'kalender', f: { svg: 'kalender', de: 'Adventskalender' }, de: 'jeden Tag ein Türchen am Kalender öffnen', fest: 'Advent' },
  { id: 'stiefel', f: { pic: 'clothing/boots', de: 'Stiefel' }, de: 'die Stiefel putzen und vor die Tür stellen', fest: 'Nikolaus' },
  { id: 'nikolaus', f: { slot: 'stiefel-mit-nuessen', de: 'Stiefel mit Nüssen und Mandarinen' }, de: 'Nüsse und Mandarinen im Stiefel finden', fest: 'Nikolaus' },
  { id: 'krippe', f: { pic: 'christmas/nativity', de: 'Krippe' }, de: 'das Christkind in die Krippe legen', fest: 'Weihnachten' },
  { id: 'geschenk', f: { pic: 'christmas/present', de: 'Geschenk' }, de: 'Geschenke unter dem Christbaum auspacken', fest: 'Weihnachten' },
];
const FESTE = ['Advent', 'Nikolaus', 'Weihnachten'];

/* ---------------------------------------------------------------- G1-957 Vögel am Futterhaus */
// The page drawing "meise" shows a Blaumeise (blue cap, yellow belly), so the page names a Blaumeise.
const FUTTERVOGEL = [
  { id: 'amsel', f: { art: 'amsel', de: 'Amsel' }, merkmal: 'Ich bin ganz schwarz und habe einen gelben Schnabel.' },
  { id: 'blaumeise', f: { art: 'meise', de: 'Blaumeise' }, merkmal: 'Ich habe eine blaue Kappe und einen gelben Bauch.' },
  { id: 'spatz', f: { pic: 'birds 2/sparrow', de: 'Spatz' }, merkmal: 'Ich bin braun und grau und habe eine schwarze Kehle.' },
  { id: 'rotkehlchen', f: { pic: 'spring/robin', de: 'Rotkehlchen' }, merkmal: 'Meine Brust und mein Hals sind orangerot.' },
];
// winter food: what the NABU recommends and what makes birds ill
const FUTTER = [
  { id: 'apfel', f: { pic: 'fruits/apple', de: 'Apfel' }, gut: true },
  { id: 'sonnenblume', f: { slot: 'sonnenblumenkerne', de: 'Sonnenblumenkerne' }, gut: true }, // a bowl of seeds (the library sunflower is a flower in bloom)
  { id: 'chips', f: { pic: 'At the Supermarket/potato_chips', de: 'Kartoffelchips' }, gut: false }, // salted: «nichts Salziges»
  { id: 'schokolade', f: { pic: 'desserts and sweets/chocolate_bar', de: 'Schokolade' }, gut: false },
  { id: 'brot', f: { pic: 'bakery/bread', de: 'Brot' }, gut: false },
  { id: 'keks', f: { pic: 'bakery/cookie', de: 'Keks' }, gut: false },
  { id: 'kuchen', f: { pic: 'bakery/cake', de: 'Kuchen' }, gut: false },
];

/* ---------------------------------------------------------------- G1-958 Medien in meinem Alltag */
// Three kinds a Klasse-1 child can tell apart without a doubt: to listen to, to read on paper, with a screen.
const MEDIEN_COLS = ['zum Hören', 'zum Lesen auf Papier', 'mit Bildschirm'];
const MEDIEN = [
  { id: 'hoerspiel', f: { art: 'hoerspiel', de: 'Hörspiel' }, k: 0 },
  { id: 'radio', f: { slot: 'radio', de: 'Radio' }, k: 0 }, // not «Musik mit Kopfhörer»: headphones hang on a tablet as often (two answers)
  { id: 'buch', f: { pic: 'classroom/book', de: 'Buch' }, k: 1 },
  { id: 'brief', f: { pic: 'post office/letter', de: 'Brief' }, k: 1 },
  { id: 'zeitschrift', f: { slot: 'kinderzeitschrift', de: 'Kinderzeitschrift' }, k: 1 }, // not «Landkarte»: a map on a phone is a screen
  { id: 'fernseher', f: { pic: 'around the house/television', de: 'Fernseher' }, k: 2 },
  { id: 'tablet', f: { pic: 'classroom/tablet', de: 'Tablet' }, k: 2 },
  { id: 'computer', f: { pic: 'classroom/computer', de: 'Computer' }, k: 2 },
];
const MEDIEN1 = ['hoerspiel', 'radio', 'buch', 'brief', 'fernseher', 'tablet'];
const DAUER = ['gar nicht', 'kurz', 'lange'];

/* ---------------------------------------------------------------- G1-959 Was es in unserem Ort gibt */
// No church on this page (a church picture only where a page is about its Fest); no fire station (the library
// firefighter wears a US helmet).
const ORTE = [
  { id: 'rathaus', f: { art: 'rathaus', de: 'Rathaus' }, tun: 'Hier arbeitet die Bürgermeisterin.' },
  { id: 'buecherei', f: { art: 'buecherei', de: 'Bücherei' }, tun: 'Hier leihe ich mir etwas zum Lesen aus.' },
  { id: 'spielplatz', f: { pic: 'activities/playground', de: 'Spielplatz' }, tun: 'Hier schaukle und rutsche ich.' },
  { id: 'schwimmbad', f: { pic: 'activities/swimming', de: 'Schwimmbad' }, tun: 'Hier springe ich ins Wasser.' },
  { id: 'arzt', f: { pic: 'hospital/doctor', de: 'Arztpraxis' }, tun: 'Hier werde ich untersucht, wenn ich krank bin.' },
  { id: 'bahnhof', f: { pic: 'vehicles/train', de: 'Bahnhof' }, tun: 'Hier steige ich in den Zug.' },
  { id: 'baeckerei', f: { pic: 'bakery/bun', de: 'Bäckerei' }, tun: 'Hier kaufe ich Brötchen.' },
  { id: 'wald', f: { art: 'wald', de: 'Wald' }, tun: 'Hier gehe ich spazieren und sehe Tiere.' },
  { id: 'post', f: { slot: 'postfiliale', de: 'Post' }, tun: 'Hier schicke ich einen Brief ab.' }, // the library post office carries an English sign
  { id: 'haltestelle', f: { art: 'haltestelle-richtig', de: 'Haltestelle' }, tun: 'Hier warte ich auf den Bus.' },
];

module.exports = {
  NADEL, ZUG, ZUG_COLS, ZUG_WARUM, KOERPER1, KOERPER1_WORTE, KOERPER_PRIVAT, KOERPER_SAETZE, FELDER, FELD_KOPF, ESSEN, SUESS, COLA,
  GERAETE, SAAT1, SETZLING, HARKE_REGEL, TAGE, BRAEUCHE, FESTE, FUTTERVOGEL, FUTTER, MEDIEN_COLS, MEDIEN, MEDIEN1, DAUER, ORTE,
};

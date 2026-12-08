/**
 * data/sach/su-de-1.js — every word, sentence and fact of Batch SU-1 (German Sachunterricht Klasse 1, Daily Teaching
 * System, 2026-12-08): the banks of G1-751 … G1-768 (types/_shared/su-de-1*.js). A picture is { pic: 'theme/noun' }
 * (a COLOUR library picture opened at print size, see lcs-stage-d/stage-f/sach-de/PICTURES.md), { svg: '<name>' } (drawn
 * in code, su-de-1-art.js), { art: '<noun>' } (a page drawing of art batch A, 2026-12-08: the accepted, locked drawing
 * sachunterricht/<noun> of the colour-art overlay, data/art/colour-art.json) or { slot: '<name>' } (a drawing that does not
 * exist yet: the page shows a named empty frame and the type is not published before the drawing is made; none is left). Every fact is one a German teacher can confirm; where a
 * second answer could be defended, the item is left out and the reason is written next to the bank.
 */
'use strict';
const P = (pic, de) => ({ pic, de });
const S = (slot, de) => ({ slot, de });   // (no bank names a slot since art batch A)
const D = (art, de) => ({ art, de });
const V = (svg, de) => ({ svg, de });

/* ---------------------------------------------------------------- G1-751 Was uns die Tiere geben (de-su-1-034) */
const TIERE = {
  kuh: P('farm animals/cow', 'Kuh'), huhn: P('farm animals/chicken', 'Huhn'), schaf: P('farm animals/sheep', 'Schaf'),
  biene: P('farm animals/bee', 'Biene'), schwein: P('farm animals/pig', 'Schwein'),
};
const GABEN = {
  milch: P('At the Supermarket/milk', 'Milch'), kaese: P('breakfast/cheese', 'Käse'), joghurt: P('breakfast/yoghurt', 'Joghurt'),
  butter: P('breakfast/butter', 'Butter'), eier: P('At the Supermarket/egg', 'Eier'), wolle: P('activities/knitting', 'Wolle'),
  honig: P('breakfast/honey', 'Honig'), schinken: P('At the Supermarket/ham', 'Schinken'),
  gras: P('spring/grass', 'Gras'), blume: P('spring/flower', 'Blume'),
};
/** level 1: one animal, one gift (the sheep is here only where no dairy product is: sheep give milk and cheese too) */
const GIBT_L1 = [['kuh', 'milch'], ['huhn', 'eier'], ['schaf', 'wolle'], ['biene', 'honig']];
/** level 2: the columns are cow, hen, bee, pig; no sheep and no goat (Schafskäse, Ziegenmilch: two answers) and no
 *  Wurst (Geflügelwurst, Rinderwurst: two answers); Schinken is made from the pig */
const GIBT_L2 = { cols: ['kuh', 'huhn', 'biene', 'schwein'], dairy: ['milch', 'kaese', 'joghurt', 'butter'], other: [['eier', 'huhn'], ['honig', 'biene'], ['schinken', 'schwein']] };
/** level 3: two chains to number */
const KETTEN = [['gras', 'kuh', 'milch', 'kaese'], ['gras', 'kuh', 'milch', 'joghurt'], ['blume', 'biene', 'honig']];

/* ---------------------------------------------------------------- G1-752 Zähneputzen nach KAI (de-su-1-019) */
const KAI = [
  { k: 'K', name: 'Kauflächen', how: 'hin und her' },
  { k: 'A', name: 'Außenflächen', how: 'kleine Kreise' },
  { k: 'I', name: 'Innenflächen', how: 'von Rot nach Weiß' },
];
/** gut für die Zähne / schadet den Zähnen (the DGE / Zahnärzte: sugar and sticky sweets harm the teeth; cheese, raw
 *  vegetables, apples to chew and water are named as tooth-friendly in German school material). Juice, honey and dried
 *  fruit are left out: two answers. */
const ZAHN_GUT = [P('At the Supermarket/apple', 'Apfel'), P('vegetables/carrot', 'Karotte'), P('breakfast/cheese', 'Käse'), P('At the Supermarket/water', 'Wasser'), P('vegetables/cucumber', 'Gurke')];
const ZAHN_SCHLECHT = [P('At the Supermarket/candy', 'Bonbon'), P('desserts and sweets/lollipop', 'Lutscher'), P('desserts and sweets/chocolate_bar', 'Schokolade'), P('At the Supermarket/soda', 'Cola'), P('At the Supermarket/cake', 'Kuchen')];
const ZAHN_SAETZE = [
  ['Man putzt morgens und abends die Zähne.', true], ['Man putzt etwa zwei Minuten lang.', true], ['Nach KAI putzt man zuerst die Kauflächen.', true],
  ['Nach dem Zähneputzen lutscht man ein Bonbon.', false], ['Man putzt nur die Zähne vorne.', false], ['Man putzt die Zähne nur einmal in der Woche.', false],
];

/* ---------------------------------------------------------------- G1-753 Tiere im Winter (de-su-1-012) */
/** the groups as German Grundschule material teaches them: Zugvögel fly south; Winterschlaf (Igel, Fledermaus);
 *  Winterruhe, waking now and then to eat from a store (Eichhörnchen, Dachs); winteraktiv (Fuchs, Hirsch, Standvögel).
 *  Left out: robin and finch (partial migrants), the crane picture (not a Kranich), the stork as a stay-at-home bird. */
const WINTER = {
  zieht: [P('birds 2/stork', 'Storch'), P('birds 2/swallow', 'Schwalbe')],
  schlaf: [P('forest creatures/hedgehog', 'Igel'), P('forest creatures/bat', 'Fledermaus')],
  ruhe: [P('forest creatures/squirrel', 'Eichhörnchen'), P('forest creatures/badger', 'Dachs')],
  wach: [P('forest creatures/fox', 'Fuchs'), P('camping/deer', 'Hirsch')],
  bleibt: [P('birds 2/sparrow', 'Spatz'), P('birds 2/woodpecker', 'Specht'), P('birds 2/magpie', 'Elster')],
};

/* ---------------------------------------------------------------- G1-754 Der Baum (de-su-1-009) */
const BAUMTEILE = ['Krone', 'Stamm', 'Wurzel', 'Ast', 'Zweig', 'Blatt'];
/** Laubbaum / Nadelbaum: the Lärche (a Nadelbaum that sheds its needles) and the Erle (a Laubbaum with small cones) are
 *  why "im Winter kahl" and "hat Zapfen" are not printed as rules; the rows say what a child can see on the two trees */
const LAUB_NADEL = [
  [P('spring/leaf', 'Blatt'), 0], [P('miscellaneous/pinecone', 'Zapfen'), 1],
  [{ de: 'Er hat Nadeln.' }, 1], [{ de: 'Er hat breite Blätter.' }, 0], [{ de: 'Er hat spitze, dünne Nadeln.' }, 1], [{ de: 'Seine Blätter werden im Herbst bunt.' }, 0],
];

/* ---------------------------------------------------------------- G1-755 Mein Tagesablauf (de-su-1-021) */
const TAG = [
  { id: 'aufstehen', pic: 'around the house/alarm_clock', de: 'aufstehen', zeit: 'morgens' },
  { id: 'fruehstuecken', pic: 'breakfast/oatmeal', de: 'frühstücken', zeit: 'morgens' },
  { id: 'schule', pic: 'classroom/student', de: 'in der Schule lernen', zeit: 'vormittags' },
  { id: 'spielen', pic: 'activities/playground', de: 'nachmittags spielen', zeit: 'nachmittags' },
  { id: 'schlafen', pic: 'around the house/bed', de: 'schlafen gehen', zeit: 'abends' },
];

/* ---------------------------------------------------------------- G1-756 Meine Zeitleiste (de-su-1-024) */
const LEBEN = [
  { id: 'baby', de: 'Baby' }, { id: 'kleinkind', de: 'Kinder­garten­kind' }, { id: 'schulkind', de: 'Schulkind' },
  { id: 'erwachsen', de: 'Erwachsener' }, { id: 'alt', de: 'alter Mensch' },
];

/* ---------------------------------------------------------------- G1-757 Wahr oder erfunden? (de-su-1-026) */
/** [sentence, true (kann es wirklich geben) | false (ist erfunden), picture?] */
const WAHR_L1 = [
  ['Ein Pferd frisst Gras.', true, P('farm animals/horse', 'Pferd')], ['Ein Huhn legt Eier.', true, P('farm animals/chicken', 'Huhn')],
  ['Eine Kuh gibt Milch.', true, P('farm animals/cow', 'Kuh')], ['Ein Hund bellt.', true, P('pets/dog', 'Hund')],
  ['Ein Drache spuckt Feuer.', false, P('Things That Fly/dragon', 'Drache')], ['Ein Hund spricht mit dem Postboten.', false, P('pets/dog', 'Hund')],
  ['Eine Katze fährt mit dem Fahrrad.', false, P('pets/cat', 'Katze')], ['Ein Pferd hat Flügel und fliegt.', false, P('farm animals/horse', 'Pferd')],
];
const WAHR_L2 = [
  ['Früher wohnten Ritter auf Burgen.', true], ['Eine Burg hatte dicke Mauern.', true], ['Ritter ritten auf Pferden.', true], ['Ein König trug eine Krone.', true],
  ['Ein Ritter kämpfte mit einem Drachen.', false], ['Ein Frosch wurde zu einem Prinzen.', false], ['Eine Fee zauberte ein Schloss aus Zucker.', false], ['Ein Riese trug die Burg auf dem Rücken.', false],
];

/* ---------------------------------------------------------------- G1-758 Sichtbar im Dunkeln (de-su-1-007) */
/** [what, helps]: the ADAC / DVR facts (dark clothes: a driver sees you late; light clothes and reflectors much earlier) */
const SICHTBAR = [
  ['eine helle Jacke', true], ['Reflektoren am Ranzen', true], ['ein Licht am Ranzen', true], ['ein Leuchtband am Arm', true],
  ['eine dunkle Jacke', false], ['eine schwarze Hose', false], ['eine dunkle Mütze', false],
];
const SICHT_SAETZE = [
  ['Im Dunkeln sieht der Autofahrer helle Kleidung früher.', true], ['Reflektoren leuchten, wenn Licht darauf fällt.', true],
  ['Wenn ich das Auto sehe, sieht der Fahrer mich auch.', false], ['Dunkle Kleidung sieht man im Dunkeln gut.', false],
];

/* ---------------------------------------------------------------- G1-759 Meine Schulwegkarte (de-su-1-008) */
const ZEICHEN = [
  { id: 'z350', de: 'Hier ist ein Zebrastreifen.' }, { id: 'z136', de: 'Achtung, hier sind oft Kinder!' }, { id: 'z239', de: 'Dieser Weg ist für Fußgänger.' },
];

/* ---------------------------------------------------------------- G1-760 Versuch: Was braucht die Kresse? (de-su-1-030) */
/** three pots: light and water / dark and water / light, no water -> what one sees after a week */
const KRESSE = [
  { id: 'a', licht: true, wasser: true, wo: 'am Fenster, gegossen', ergebnis: 'gut' },
  { id: 'b', licht: false, wasser: true, wo: 'im dunklen Schrank, gegossen', ergebnis: 'dunkel' },
  { id: 'c', licht: true, wasser: false, wo: 'am Fenster, nicht gegossen', ergebnis: 'trocken' },
];
const KRESSE_ERGEBNIS = { gut: 'grün und kräftig', dunkel: 'gelb, lang und dünn', trocken: 'welk und vertrocknet' };

/* ---------------------------------------------------------------- G1-761 Pflegeplan für ein Haustier (de-su-1-031) */
/** one need that belongs to ONE pet (shared needs like food and water are on level 2) */
const PFLEGE_L1 = [
  // review 2026-12-08: «Katzenklo» named its own answer; «nachts wach» fits the cat too; «lebt nicht gern allein» fits the
  // dog too: each need now belongs to ONE pet and names none
  [P('pets/dog', 'Hund'), 'Dieses Tier will jeden Tag Gassi gehen.'], [P('pets/cat', 'Katze'), 'Dieses Tier braucht einen Kratzbaum für seine Krallen.'],
  [P('pets/hamster', 'Hamster'), 'Dieses Tier ist nachts wach und rennt gern im Laufrad.'], [P('pets/rabbit', 'Kaninchen'), 'Dieses Tier frisst viel Heu und lebt nicht gern allein.'],
  [P('pets/goldfish', 'Goldfisch'), 'Dieses Tier braucht ein großes Aquarium mit sauberem Wasser.'],
];
/** [task, 'tag' (jeden Tag) | 'woche' (einmal in der Woche)] for a rabbit (TVT, Tierschutzbund). Review 2026-12-08: the
 *  hamster is out: its cage is NOT cleaned completely every week (TVT: only the toilet corner often, the whole cage
 *  rarely, some old bedding left so it keeps its smell), so «einmal in der Woche» would teach a wrong rule */
const PFLEGE_L2 = {
  Kaninchen: [['frisches Wasser geben', 'tag'], ['Heu und Futter geben', 'tag'], ['den Stall sauber machen', 'woche'], ['nachsehen, ob es dem Tier gut geht', 'tag']],
};

/* ---------------------------------------------------------------- G1-762 Der Ernährungskreis (de-su-1-018) */
/** the DGE-Ernährungskreis (2024): [picture, group number 1-7]. Left out: butter (DGE: Öle und Fette; children say
 *  Milch), the pea pods (Gemüse or Hülsenfrucht), juice (DGE counts it with fruit only now and then). */
const KREIS_ESSEN = [
  [P('At the Supermarket/water', 'Wasser'), 1],
  [P('At the Supermarket/apple', 'Apfel'), 2], [P('fruits/pear', 'Birne'), 2], [P('vegetables/carrot', 'Karotte'), 2], [P('vegetables/broccoli', 'Brokkoli'), 2], [P('fruits/strawberry', 'Erdbeere'), 2],
  [D('walnuesse', 'Walnüsse'), 3], [D('linsen', 'Linsen'), 3],
  [P('At the Supermarket/bread', 'Brot'), 4], [P('At the Supermarket/potato', 'Kartoffel'), 4], [P('At the Supermarket/pasta', 'Nudeln'), 4], [P('bakery/bun', 'Brötchen'), 4],
  [P('At the Supermarket/oil', 'Öl'), 5],
  // review 2026-12-08: milk is out: the DGE puts it in field 6, but a child who drinks it writes 1 (Getränke) and is right
  [P('breakfast/cheese', 'Käse'), 6], [P('breakfast/yoghurt', 'Joghurt'), 6],
  [P('At the Supermarket/fish', 'Fisch'), 7], [P('At the Supermarket/egg', 'Eier'), 7], [P('At the Supermarket/ham', 'Schinken'), 7],
];
const KREIS_FRAGEN = [
  ['Was solltest du am meisten trinken?', ['Wasser', 'Saft', 'Limonade'], 0],
  ['Wovon solltest du viel essen?', ['Gemüse und Obst', 'Öle und Fette', 'Wurst'], 0],
  ['Wovon brauchst du nur wenig?', ['Öle und Fette', 'Gemüse und Obst', 'Brot'], 0],
];

/* ---------------------------------------------------------------- G1-763 Erntekalender (de-su-1-011) */
/** the main German harvest season (Bundeszentrum für Ernährung, Saisonkalender). Left out: Himbeere (Herbsthimbeeren),
 *  Pflaume (August-September), Kartoffel (Frühkartoffeln from June), Gurke, Tomate, Mais (summer to autumn). */
const ERNTE = {
  fruehling: [D('spargel', 'Spargel')],
  sommer: [P('fruits/strawberry', 'Erdbeere'), P('fruits/cherry', 'Kirsche')],
  herbst: [P('fruits/apple', 'Apfel'), P('fruits/pear', 'Birne'), P('vegetables/pumpkin', 'Kürbis')],
  winter: [D('gruenkohl', 'Grünkohl')],
};

/* ---------------------------------------------------------------- G1-764 Laubbäume bestimmen (de-su-1-010) */
const BAEUME = [
  { name: 'Ahorn', blatt: P('miscellaneous/leaf', 'Ahornblatt'), frucht: D('ahornfrucht', 'Ahornfrucht') },
  { name: 'Eiche', blatt: D('eichenblatt', 'Eichenblatt'), frucht: P('miscellaneous/acorn', 'Eichel') },
  { name: 'Buche', blatt: D('buchenblatt', 'Buchenblatt'), frucht: D('buchecker', 'Buchecker') },
  { name: 'Kastanie', blatt: D('kastanienblatt', 'Kastanienblatt'), frucht: D('kastanie', 'Kastanie') },
  { name: 'Linde', blatt: D('lindenblatt', 'Lindenblatt'), frucht: D('lindenfrucht', 'Lindenfrucht') },
];

/* ---------------------------------------------------------------- G1-765 Frühblüher bestimmen (de-su-1-027) */
const FRUEH = [P('flowers/tulip', 'Tulpe'), P('flowers/daffodil', 'Osterglocke'), D('schneegloeckchen', 'Schneeglöckchen'), D('krokus', 'Krokus')];
const ZWIEBEL_TEILE = ['Blüte', 'Blatt', 'Zwiebel', 'Wurzeln'];
const FRUEH_WARUM = ['In der Zwiebel ist Nahrung für die Pflanze.', 'Die Pflanze mag Schnee.', 'Die Pflanze braucht kein Licht.'];

/* ---------------------------------------------------------------- G1-766 Feste im Jahreslauf (de-su-1-023) */
/** the order through the school year (after the summer holidays): Erntedank (1st Sunday in October), Sankt Martin
 *  (11 November), Nikolaus (6 December), Weihnachten (24-26 December), Fasching (February or March, always before
 *  Easter), Ostern (March or April). The Zuckerfest moves through the year (lunar calendar): never ordered. */
const FESTE = [
  { id: 'erntedank', de: 'Erntedank', fig: P('thanksgivinng/harvest', 'Erntedank') },
  { id: 'martin', de: 'Sankt Martin', fig: D('martinslaterne', 'Laterne') },
  { id: 'nikolaus', de: 'Nikolaus', fig: D('nikolaus', 'Nikolaus') },
  { id: 'weihnachten', de: 'Weihnachten', fig: P('tree/fir', 'Weihnachtsbaum') },
  { id: 'fasching', de: 'Fasching', fig: D('faschingsmaske', 'Maske') },
  { id: 'ostern', de: 'Ostern', fig: P('easter/egg', 'Osterei') },
];
/** level 3: «Mein Geburtstag ist im Monat:» (the child's own festival, written, never ordered) shows the birthday cake */
const GEBURTSTAG = D('geburtstagstorte', 'Geburtstagstorte');

/* ---------------------------------------------------------------- G1-767 Sichere und gefährliche Stellen (de-su-1-006) */
const STELLEN = [
  { id: 'zebra', de: 'am Zebrastreifen', fig: V('schritt-walk-across', 'Zebrastreifen'), sicher: true },
  { id: 'ampel', de: 'an der Ampel bei Grün', fig: V('ampel', 'Ampel'), sicher: true },
  { id: 'autos', de: 'zwischen parkenden Autos', fig: D('zwischen-parkenden-autos', 'parkende Autos'), sicher: false },
  { id: 'kurve', de: 'in einer Kurve', fig: D('kurve', 'Kurve'), sicher: false },
  { id: 'einfahrt', de: 'an einer Einfahrt', fig: D('einfahrt', 'Einfahrt'), sicher: false },
];
const SCHRITTE = [
  { id: 'stop-kerb', de: 'am Bordstein stehen bleiben' }, { id: 'look-left', de: 'nach links schauen' },
  { id: 'look-right', de: 'nach rechts schauen' }, { id: 'look-left-again', de: 'noch einmal nach links schauen' },
  { id: 'walk-across', de: 'zügig hinübergehen' },
];

/* ---------------------------------------------------------------- G1-768 Körpersprache von Hund und Katze (de-su-1-032) */
// «warnt» rather than «ist wütend»: a hissing cat or a growling dog may be angry OR afraid; both are warning, so «warnt» is the one right answer
const GEFUEHLE = ['freut sich', 'warnt', 'hat Angst'];
const KOERPER = [
  { tier: 'Hund', art: 'hund-freut-sich', de: 'Der Hund wedelt mit dem Schwanz und will spielen.', g: 0 },
  { tier: 'Hund', art: 'hund-knurrt', de: 'Der Hund knurrt und zeigt die Zähne.', g: 1 },
  { tier: 'Hund', art: 'hund-hat-angst', de: 'Der Hund zieht den Schwanz ein.', g: 2 },
  { tier: 'Katze', art: 'katze-schnurrt', de: 'Die Katze schnurrt.', g: 0 },
  { tier: 'Katze', art: 'katze-faucht', de: 'Die Katze faucht.', g: 1 },
  // not «macht einen Buckel»: that is fear AND threat at once (two right answers)
  { tier: 'Katze', art: 'katze-hat-angst', de: 'Die Katze duckt sich und legt die Ohren an.', g: 2 },
];
const TIER_REGELN = [
  ['Ein Hund knurrt. Ich gehe langsam weg.', true], ['Eine Katze faucht. Ich streichle sie.', false],
  ['Ich frage, bevor ich einen fremden Hund streichle.', true], ['Ein Hund frisst. Ich nehme ihm das Futter weg.', false],
];

module.exports = { TIERE, GABEN, GIBT_L1, GIBT_L2, KETTEN, KAI, ZAHN_GUT, ZAHN_SCHLECHT, ZAHN_SAETZE, WINTER, BAUMTEILE, LAUB_NADEL, TAG, LEBEN, WAHR_L1, WAHR_L2, SICHTBAR, SICHT_SAETZE, ZEICHEN, KRESSE, KRESSE_ERGEBNIS, PFLEGE_L1, PFLEGE_L2, KREIS_ESSEN, KREIS_FRAGEN, ERNTE, BAEUME, FRUEH, ZWIEBEL_TEILE, FRUEH_WARUM, FESTE, GEBURTSTAG, STELLEN, SCHRITTE, GEFUEHLE, KOERPER, TIER_REGELN };

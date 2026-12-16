/**
 * data/kita/kita-de.js — every word and fact of Batch DE-KITA (German Kita pages K-984 … K-998, 2026-12-16; modes in
 * types/_shared/kita-de-modes.js). A figure is { pic: '<library colour theme>/<noun>' } | { art: '<page drawing>' } |
 * { svg: '<drawing in code>' } | { slot: '<name>', de: '<what it must show>' } (a drawing that does not exist yet), with
 * de = the word a five-year-old says for it (the word the adult reads aloud).
 */
'use strict';

/* de-p-1 Erntedank: what lies on the harvest table (singular, plural) */
const ERNTE = [
  { id: 'apfel', f: { pic: 'fruits/apple', de: 'Apfel' }, one: 'Apfel', many: 'Äpfel' },
  { id: 'birne', f: { pic: 'fruits/pear', de: 'Birne' }, one: 'Birne', many: 'Birnen' },
  { id: 'kartoffel', f: { pic: 'vegetables/potato', de: 'Kartoffel' }, one: 'Kartoffel', many: 'Kartoffeln' },
  { id: 'kuerbis', f: { pic: 'vegetables/pumpkin', de: 'Kürbis' }, one: 'Kürbis', many: 'Kürbisse' },
  { id: 'moehre', f: { pic: 'vegetables/carrot', de: 'Möhre' }, one: 'Möhre', many: 'Möhren' },
  { id: 'pflaume', f: { pic: 'fruits/plum', de: 'Pflaume' }, one: 'Pflaume', many: 'Pflaumen' },
  { id: 'mais', f: { pic: 'vegetables/corn', de: 'Maiskolben' }, one: 'Maiskolben', many: 'Maiskolben' },
];

/* de-p-2 Sankt Martin: the legend in the order it is told (the cards of L1 … L3) */
const MARTIN = [
  { id: 'reitet', f: { art: 'martin-reitet', de: 'Martin reitet' }, text: 'Martin reitet auf seinem Pferd durch den Schnee.', lv: 1 },
  { id: 'sieht', f: { art: 'martin-sieht-bettler', de: 'Martin sieht den Bettler' }, text: 'Am Stadttor sitzt ein armer Mann. Er friert.', lv: 2 },
  { id: 'teilt', f: { art: 'martin-teilt-mantel', de: 'Martin teilt den Mantel' }, text: 'Martin teilt seinen Mantel mit dem Schwert.', lv: 1 },
  { id: 'warm', f: { art: 'bettler-warm', de: 'Der Mann ist warm' }, text: 'Der arme Mann hat jetzt einen halben Mantel. Ihm ist warm.', lv: 1 },
  { id: 'umzug', f: { art: 'kinder-laternenumzug', de: 'Laternenumzug' }, text: 'Heute gehen wir mit Laternen und denken an Martin.', lv: 3 },
];
const MARTIN_SLOTS = {
  // each card shows one step only, so the cards cannot be told apart by anything but the story (review 2026-12-16)
  'martin-reitet': 'Sankt Martin als römischer Soldat (Helm) allein auf seinem Pferd im Schnee, Winterabend; sein roter Mantel ist noch GANZ; kein Bettler im Bild',
  'martin-sieht-bettler': 'ein frierender Mann in Lumpen sitzt am Stadttor im Schnee; Martin hält auf dem Pferd an und schaut zu ihm; der rote Mantel ist noch ganz',
  'martin-teilt-mantel': 'Martin auf dem Pferd schneidet seinen roten Mantel mit dem Schwert in zwei Hälften (das Schwert berührt nur den Mantel)',
  'bettler-warm': 'der Mann ist in die eine rote Mantelhälfte gewickelt und lächelt; Martin trägt die andere Hälfte und reitet weiter',
  'kinder-laternenumzug': 'heute: Kinder gehen nachts mit leuchtenden Laternen auf Stäben durch die Straße; vorn reitet Sankt Martin mit rotem Mantel auf seinem Pferd',
};

/* de-p-3 Laternen: the three lanterns (a shape and a colour each, so a pattern never hangs on colour alone) */
const LATERNEN = { kugel: { shape: 'kugel', de: 'rote Kugel' }, stern: { shape: 'stern', de: 'gelber Stern' }, mond: { shape: 'mond', de: 'blauer Mond' } };

/* de-p-4 Plätzchen backen: the steps in their one order */
const BACKEN = [
  { id: 'waschen', f: { art: 'einseifen-wasser-laeuft', de: 'Hände waschen' }, text: 'Hände waschen' },
  { id: 'kneten', f: { art: 'teig-kneten', de: 'Teig kneten' }, text: 'Teig kneten' },
  { id: 'ausrollen', f: { svg: 'teig-ausrollen', de: 'Teig ausrollen' }, text: 'Teig ausrollen' },
  { id: 'ausstechen', f: { svg: 'plaetzchen-ausstechen', de: 'Plätzchen ausstechen' }, text: 'Plätzchen ausstechen' },
  { id: 'backen', f: { svg: 'ofen-plaetzchen', de: 'Backen' }, text: 'Im Ofen backen' },
];
// the steps of a three-step page (wash, knead, bake: each needs the one before)
const BACKEN_L1 = ['waschen', 'kneten', 'backen'];

/* de-p-6 Nikolaus: the boots (colour, cuff, pattern) */
const STIEFEL_FARBEN = ['rot', 'blau', 'gruen', 'gelb', 'lila', 'braun'];
const STIEFEL_MUSTER = ['plain', 'stars', 'dots', 'hearts', 'stripes'];

/* de-p-7 Spuren im Schnee: who made the track */
const SPUREN = [
  { id: 'vogel', f: { pic: 'spring/robin', de: 'Vogel' }, de: 'Vogel' },
  { id: 'hase', f: { art: 'hare', de: 'Hase' }, de: 'Hase' },
  { id: 'kind', f: { svg: 'kind-winter', de: 'Kind' }, de: 'Kind' },
  { id: 'fuchs', f: { pic: 'forest creatures/fox', de: 'Fuchs' }, de: 'Fuchs' },
  { id: 'katze', f: { pic: 'pets/cat', de: 'Katze' }, de: 'Katze' },
  { id: 'reh', f: { pic: 'forest creatures/deer', de: 'Reh' }, de: 'Reh' },
];
const VERSTECKE = [
  { id: 'baum', f: { pic: 'tree/spruce', de: 'Baum' }, de: 'Baum' },
  { id: 'haus', f: { pic: 'miscellaneous/house', de: 'Haus' }, de: 'Haus' },
  { id: 'schlitten', f: { pic: 'winter/sled', de: 'Schlitten' }, de: 'Schlitten' },
];

/* de-p-8 Anziehen: chains whose order is fixed (each piece goes over the one before) */
const KLEIDUNG = {
  socke: { pic: 'accessories/sock', de: 'Socken' }, schuhe: { pic: 'clothing/shoe', de: 'Schuhe' },
  unterhemd: { svg: 'unterhemd', de: 'Unterhemd' }, pullover: { pic: 'clothing/sweater', de: 'Pullover' }, jacke: { pic: 'clothing/jacket', de: 'Jacke' },
  handschuhe: { pic: 'clothing/mitten', de: 'Handschuhe' }, stiefel: { pic: 'clothing/snow_boots', de: 'Winterstiefel' },
};
const KETTEN = {
  1: [['unterhemd', 'pullover', 'jacke']],
  2: [['unterhemd', 'pullover', 'jacke'], ['socke', 'schuhe']],
  3: [['unterhemd', 'pullover', 'jacke', 'handschuhe'], ['socke', 'stiefel']],
};

/* de-p-9 Faschingsmaske: the colours and shapes */
const MASKEN_FARBEN = ['rot', 'blau', 'gelb', 'gruen', 'lila', 'rosa'];
const MASKEN_FORMEN = ['punkt', 'dreieck', 'herz', 'stern'];
const FORM_DE = { punkt: 'Punkt', dreieck: 'Dreieck', herz: 'Herz', stern: 'Stern' };
const FARBE_DE = { rot: 'rot', blau: 'blau', gelb: 'gelb', gruen: 'grün', lila: 'lila', rosa: 'rosa' };

/* de-p-10 Bildkarten Fasching */
const FASCHING = [
  { id: 'maske', f: { art: 'faschingsmaske', de: 'Maske' }, de: 'die Maske' },
  { id: 'krone', f: { pic: 'accessories/crown', de: 'Krone' }, de: 'die Krone' },
  { id: 'zauberstab', f: { pic: 'accessories/wand', de: 'Zauberstab' }, de: 'der Zauberstab' },
  { id: 'umhang', f: { pic: 'accessories/cape', de: 'Umhang' }, de: 'der Umhang' },
  { id: 'luftballon', f: { pic: 'toys/balloon', de: 'Luftballon' }, de: 'der Luftballon' },
  { id: 'luftschlange', f: { svg: 'luftschlange', de: 'Luftschlange' }, de: 'die Luftschlange' },
  { id: 'konfetti', f: { svg: 'konfetti', de: 'Konfetti' }, de: 'das Konfetti' },
  { id: 'clown', f: { svg: 'clown', de: 'Clown' }, de: 'der Clown' },
  { id: 'partyhut', f: { pic: 'accessories/party_hat', de: 'Faschingshut' }, de: 'der Faschingshut' },
];
// things of other festivals (never Fasching)
const NICHT_FASCHING = [
  { id: 'osterei', f: { pic: 'spring/easter_egg', de: 'Osterei' }, fest: 'Ostern' },
  { id: 'adventskranz', f: { svg: 'adventskranz-klein', de: 'Adventskranz' }, fest: 'Advent' },
  { id: 'laterne', f: { art: 'martinslaterne', de: 'Laterne' }, fest: 'Sankt Martin' },
];

/* de-p-11 Feuerwehr */
const FEUERWEHR = [
  { id: 'leiter', f: { pic: 'tools/ladder', de: 'Leiter' } },
  { id: 'schlauch', f: { pic: 'around the house/hose', de: 'Schlauch' } },
  { id: 'feuerloescher', f: { pic: 'around the house/fire_extinguisher', de: 'Feuerlöscher' } },
  { id: 'helm', f: { svg: 'feuerwehrhelm', de: 'Helm' } },
];
const BAECKEREI = [
  { id: 'brot', f: { pic: 'bakery/bread', de: 'Brot' } },
  { id: 'brezel', f: { pic: 'bakery/pretzel', de: 'Brezel' } },
  { id: 'broetchen', f: { pic: 'bakery/bun', de: 'Brötchen' } },
  { id: 'nudelholz', f: { pic: 'kitchen tools/rolling_pin', de: 'Nudelholz' } },
];
const ARZTPRAXIS = [
  { id: 'stethoskop', f: { pic: 'hospital/stethoscope', de: 'Stethoskop' } },
  { id: 'thermometer', f: { pic: 'hospital/thermometer', de: 'Fieberthermometer' } },
  { id: 'pflaster', f: { art: 'pflaster', de: 'Pflaster' } },
];
const NICHT_FEUERWEHR = [
  { id: 'brot', f: { pic: 'bakery/bread', de: 'Brot' } },
  { id: 'kamm', f: { pic: 'around the house/comb', de: 'Kamm' } },
  { id: 'wachsmalstift', f: { pic: 'classroom/crayon', de: 'Wachsmalstift' } },
  { id: 'loeffel', f: { pic: 'kitchen tools/spoon', de: 'Löffel' } },
  { id: 'ball', f: { pic: 'toys/ball', de: 'Ball' } },
];
const BERUFE = {
  // person: the word for the person in the picture (all three pictures show a man), the column head of the sorting levels
  feuerwehr: { f: { pic: 'occupations/firefighter', de: 'Feuerwehr' }, de: 'Feuerwehr', person: 'Feuerwehrmann', zum: 'zum Feuerwehrmann' },
  baeckerei: { f: { pic: 'occupations/baker', de: 'Bäckerei' }, de: 'Bäckerei', person: 'Bäcker', zum: 'zum Bäcker' },
  arzt: { f: { pic: 'occupations/doctor', de: 'Arztpraxis' }, de: 'Arztpraxis', person: 'Arzt', zum: 'zum Arzt' },
};

/* de-p-12 Ostereier */
const EI_TOKEN = ['punkt', 'strich', 'zacke', 'herz', 'blume'];
const TOKEN_DE = { punkt: 'Punkt', strich: 'Strich', zacke: 'Zickzack', herz: 'Herz', blume: 'Blume' };
const EI_FARBEN = ['gelb', 'rosa', 'blau', 'gruen', 'lila'];

/* de-p-13 Von der Raupe zum Schmetterling */
const VERWANDLUNG = [
  { id: 'ei', f: { svg: 'schmetterlingseier', de: 'Eier' }, text: 'Eier auf einem Blatt' },
  { id: 'raupe', f: { pic: 'insects and bugs/caterpillar', de: 'Raupe' }, text: 'Raupe' },
  { id: 'puppe', f: { svg: 'puppe', de: 'Puppe' }, text: 'Puppe' },
  { id: 'schmetterling', f: { svg: 'tagpfauenauge', de: 'Schmetterling' }, text: 'Schmetterling' },
];
const RAUPE_FUTTER = { right: { art: 'eichenblatt', de: 'Blätter' }, wrong: [{ pic: 'bakery/bread', de: 'Brot' }, { svg: 'stein', de: 'Stein' }, { pic: 'summer/sand', de: 'Sand' }] };
// (no Kuchen, no Wurst: in the picture book the caterpillar eats them, a real one never does; review 2026-12-16)

/* de-p-14 Gut gesehen */
// Kita children (a backpack, child proportions) at night: the Leuchtstreifen shine brighter than light clothes (review 2026-12-16)
const SICHTBAR = { dunkel: { svg: 'kind-nacht-dunkel', de: 'Kind in dunkler Kleidung' }, hell: { svg: 'kind-nacht-hell', de: 'Kind in heller Kleidung' }, reflex: { svg: 'kind-nacht-reflex', de: 'Kind mit Leuchtstreifen' } };
// [better seen, less seen] in the dark, seen from a car
const SICHT_PAARE = [['hell', 'dunkel'], ['reflex', 'dunkel'], ['reflex', 'hell']];
const HILFT = [
  { id: 'weste', f: { svg: 'warnweste', de: 'Warnweste' }, right: true },
  { id: 'reflektor', f: { svg: 'reflektor', de: 'Reflektor' }, right: true },
  { id: 'lampe', f: { pic: 'tools/flashlight', de: 'Taschenlampe' }, right: true },
  { id: 'sonnenbrille', f: { pic: 'accessories/sunglasses', de: 'Sonnenbrille' }, right: false },
  { id: 'mantel', f: { pic: 'clothing/coat', de: 'dunkler Mantel' }, right: false },
  { id: 'muetze', f: { pic: 'clothing/beanie', de: 'Mütze' }, right: false },
];

/* de-p-15 Wald-Bingo: what children find on a Waldtag (mushrooms: only looked at) */
const WALD = [
  { id: 'zapfen', f: { art: 'grankotte', de: 'Zapfen' } },
  { id: 'eichenblatt', f: { art: 'eichenblatt', de: 'Eichenblatt' } },
  { id: 'moos', f: { art: 'mossa', de: 'Moos' } },
  { id: 'stock', f: { svg: 'stock', de: 'Stock' } },
  { id: 'kaefer', f: { pic: 'Things That Fly/beetle', de: 'Käfer' } },
  { id: 'pilz', f: { art: 'kantarell', de: 'Pilz' } },
  { id: 'schnecke', f: { pic: 'insects and bugs/snail', de: 'Schnecke' } },
  { id: 'eichel', f: { pic: 'miscellaneous/acorn', de: 'Eichel' } },
  { id: 'eichhoernchen', f: { art: 'ekorre', de: 'Eichhörnchen' } },
  { id: 'kastanie', f: { art: 'kastanie', de: 'Kastanie' } },
  { id: 'amsel', f: { art: 'amsel', de: 'Vogel' } },
  { id: 'ameise', f: { pic: 'insects and bugs/ant', de: 'Ameise' } },
];
// what cannot be counted one by one on a Waldtag (moss grows as a carpet; sticks lie everywhere; ants run): never on the
// 'Wie oft?' level (review 2026-12-16)
const WALD_NICHT_ZAEHLEN = ['moos', 'stock', 'ameise'];

module.exports = { ERNTE, MARTIN, MARTIN_SLOTS, LATERNEN, BACKEN, BACKEN_L1, STIEFEL_FARBEN, STIEFEL_MUSTER, SPUREN, VERSTECKE, KLEIDUNG, KETTEN,
  MASKEN_FARBEN, MASKEN_FORMEN, FORM_DE, FARBE_DE, FASCHING, NICHT_FASCHING, FEUERWEHR, BAECKEREI, ARZTPRAXIS, NICHT_FEUERWEHR, BERUFE,
  EI_TOKEN, TOKEN_DE, EI_FARBEN, VERWANDLUNG, RAUPE_FUTTER, SICHTBAR, SICHT_PAARE, HILFT, WALD, WALD_NICHT_ZAEHLEN };

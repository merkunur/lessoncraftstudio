/**
 * data/sach/su-de-2.js — every word, sentence and fact of Batch SU-2 (German Sachunterricht Klasse 2, Daily Teaching
 * System, 2026-12-08): the banks of G2-676 … G2-702 (types/_shared/su-de-2*.js). A picture is { pic: 'theme/noun' } (a
 * COLOUR library picture, opened at print size: lcs-stage-d/stage-f/sach-de/su2-work/p5-p9.png), { svg: '<name>' } (drawn
 * in code, su-de-2-art.js) or { slot: '<name>' } (a drawing that does not exist yet: the page shows a named empty frame and
 * the type is not published before the drawing is made). Every fact is one a German teacher can confirm; where a second
 * answer could be defended, the item is left out and the reason is written next to the bank.
 * Pictures left out after opening them: pliers (a Seitenschneider, not a Zange to hold with), police_officer /
 * bus_driver_2 / firefighter (US uniforms and a US school bus), stove (shows no flame), kettle (a stovetop kettle),
 * At the Supermarket/salt (the jar says SALT in English), hospital/bandage (a Verband, not a Pflaster), flowers/dandelion
 * (pale cream, reads as a daisy), flowers/buttercup (orange pattern), camping/water (reads as a throwaway PET bottle),
 * miscellaneous/leaf (a red-yellow autumn maple leaf: no caterpillar food), the chef and the cook (Koch is Handwerk to
 * some and Gastronomie to others: two answers in the Berufe sort).
 */
'use strict';
const P = (pic, de) => ({ pic, de });
/** a drawing still to come: slot name, the short German name shown in the empty frame, the brief for the artist */
const S = (slot, de, brief) => ({ slot, de, brief });
const V = (svg, de) => ({ svg, de });

/* ---------------------------------------------------------------- G2-676 Einkaufen mit Taschengeld (#003) */
/** the shop: prices in whole euros (a Kaufladen in class plays with whole euros in Klasse 2; cents come in the sentences) */
const WAREN = {
  broetchen: { ...P('bakery/bun', 'Brötchen'), preis: 1, art: 'brauche' },
  apfel: { ...P('At the Supermarket/apple', 'Apfel'), preis: 1, art: 'brauche' },
  milch: { ...P('breakfast/milk', 'Milch'), preis: 2, art: 'brauche' },
  wasser: { ...P('At the Supermarket/water', 'Wasser'), preis: 1, art: 'brauche' },
  teddy: { ...P('toys/teddy_bear', 'Teddybär'), preis: 4, art: 'wuensche' },
  ball: { ...P('toys/ball', 'Ball'), preis: 3, art: 'wuensche' },
  drachen: { ...P('toys/kite', 'Drachen'), preis: 4, art: 'wuensche' },
  schoko: { ...P('desserts and sweets/chocolate_bar', 'Schokolade'), preis: 2, art: 'wuensche' },
  heft: { ...P('classroom/notebook', 'Heft'), preis: 2, art: null },   // a Heft is needed for school AND it is a thing to want: not in the sort
};
/** what a child pays with: euro coins and the 5-euro note (L1 adds whole euros only) */
const GELD_L1 = [['2 €', '2 €', '1 €'], ['2 €', '1 €', '1 €', '1 €'], ['5', '2 €'], ['5', '1 €', '1 €'], ['2 €', '2 €', '2 €'], ['5', '2 €', '1 €'], ['1 €', '1 €', '2 €', '2 €'], ['5', '5']];
const GELD_SAETZE = [
  ['100 Cent sind 1 Euro.', true], ['Zwei 50-Cent-Stücke sind zusammen 1 Euro.', true], ['Ein 2-Euro-Stück ist mehr wert als ein 5-Euro-Schein.', false],
  ['Ein 20-Cent-Stück ist mehr wert als ein 1-Euro-Stück.', false], ['Fünf 1-Euro-Stücke sind so viel wert wie ein 5-Euro-Schein.', true], ['Ein 10-Euro-Schein ist weniger wert als ein 5-Euro-Schein.', false],
];

/* ---------------------------------------------------------------- G2-677 Werbung und Medien (#004, waits) */
const MEDIEN = { buch: P('classroom/book', 'Buch'), tablet: P('classroom/tablet', 'Tablet'), fernsehen: P('around the house/television', 'Fernsehen'), hoerspiel: S('hoerspiel', 'Hörspiel', 'Hörspiel (CD-Player mit Kopfhörer)') };
/** three ads (drawings to come: the slot name says what each shows); each a promise and whether it CAN be true */
const WERBUNG = [
  { f: S('werbung-schuhe', 'Werbung für Turnschuhe', 'Werbung: Turnschuhe, ein Kind rennt schneller als ein Auto'), versprechen: 'Mit diesen Schuhen rennst du schneller als ein Auto.', kann: false },
  { f: S('werbung-riegel', 'Werbung für einen Schokoriegel', 'Werbung: Schokoriegel, ein Kind hebt ein Haus hoch'), versprechen: 'Dieser Riegel macht dich so stark, dass du ein Haus hochheben kannst.', kann: false },
  { f: S('werbung-saft', 'Werbung für Orangensaft', 'Werbung: Orangensaft mit Orangen'), versprechen: 'Dieser Saft ist aus Orangen gemacht.', kann: true },
  { f: S('werbung-spielzeug', 'Werbung für ein Spielzeugauto', 'Werbung: ein Spielzeugauto, es fährt über den Teppich'), versprechen: 'Dieses Spielzeugauto fährt mit Batterien.', kann: true },
];
const WERBE_SAETZE = [
  ['Werbung will, dass wir etwas kaufen.', true], ['In der Werbung ist immer alles wahr.', false], ['Werbung zeigt Dinge oft schöner, als sie sind.', true],
  ['Was im Fernsehen gezeigt wird, stimmt immer.', false], ['Im Internet gibt es auch Werbung.', true], ['Wer etwas in der Werbung sieht, muss es kaufen.', false],
];

/* ---------------------------------------------------------------- G2-678 Von oben gesehen (#005) */
const PLAN_WORTE = { tisch: 'Tisch', stuhl: 'Stuhl', tafel: 'Tafel', schrank: 'Schrank', tuer: 'Tür', fenster: 'Fenster', pult: 'Pult' };

/* ---------------------------------------------------------------- G2-679 Stadt oder Land (#006, waits) */
const ORT_BILDER = { dorf: S('dorf', 'ein Dorf', 'ein Dorf: wenige Häuser, Felder, ein Bauernhof'), stadt: S('stadt', 'eine Stadt', 'eine Stadt: viele hohe Häuser, Geschäfte, eine Straßenbahn') };
/** what is typical: only things a Klasse-2 book puts on one side (a school, a church, a bakery are in both: left out) */
const ORT_MERKMALE = [
  { f: P('vehicles/tractor', 'Traktor'), text: 'Traktoren fahren auf die Felder.', ort: 'dorf' }, { f: P('farm animals/cow', 'Kühe'), text: 'Kühe stehen auf der Weide.', ort: 'dorf' },
  { text: 'Es gibt viele Felder und Wiesen.', ort: 'dorf' }, { text: 'Hier wohnen nur wenige Menschen.', ort: 'dorf' },
  { text: 'Hier stehen viele hohe Häuser.', ort: 'stadt' }, { text: 'Eine Straßenbahn fährt durch die Straßen.', ort: 'stadt' },
  { text: 'Es gibt sehr viele Geschäfte.', ort: 'stadt' }, { text: 'Auf den Straßen fahren sehr viele Autos.', ort: 'stadt' },
];
/** places of a Ort and what happens there (one place, one purpose) */
const ORTE = [
  { f: S('rathaus', 'Rathaus', 'Rathaus: ein großes, altes Haus mit Turmuhr und Fahne am Marktplatz'), de: 'Rathaus', zweck: 'Hier arbeitet die Bürgermeisterin oder der Bürgermeister.' },
  { f: S('buecherei', 'Bücherei', 'Bücherei mit Bücherregalen'), de: 'Bücherei', zweck: 'Hier kannst du dir etwas zum Lesen ausleihen.' },
  { f: V('schule', 'Schule'), de: 'Schule', zweck: 'Hier lernen Kinder lesen und schreiben.' },
  { f: P('vehicles/fire_truck', 'Feuerwehr'), de: 'Feuerwehr', zweck: 'Von hier fahren Helferinnen und Helfer los, wenn es brennt.' },
  { f: P('activities/playground', 'Spielplatz'), de: 'Spielplatz', zweck: 'Hier klettern und schaukeln Kinder.' },
];

/* ---------------------------------------------------------------- G2-680 Bus und Bahn (#007) */
/** the way with the bus, in order (German rule: never cross in front of or behind the standing bus; wait until it has gone) */
const BUS_SCHRITTE = [
  'Ich warte an der Haltestelle mit Abstand zum Bordstein.',
  'Der Bus hält. Ich steige ein, wenn die Tür offen ist.',
  'Ich setze mich hin oder halte mich gut fest.',
  'Ich steige aus und warte, bis der Bus weggefahren ist.',
  'Ich gehe über die Straße, wo ich alles gut sehen kann.',
];
const BUS_SAETZE = [
  ['An der Haltestelle drängle ich nicht.', true], ['Im Bus halte ich mich fest, wenn ich stehe.', true], ['Ich gehe direkt vor dem Bus über die Straße.', false],
  ['Ich renne zum Bus, auch wenn er schon losfährt.', false], ['Den Schulranzen nehme ich im Bus ab.', true], ['Hinter dem stehenden Bus laufe ich schnell über die Straße.', false],
];
/** the signs: the Haltestelle (Zeichen 224) among two SU-1 signs */
const BUS_FRAGE = ['Wann gehst du über die Straße, wenn du aus dem Bus gestiegen bist?', ['wenn der Bus weggefahren ist und ich alles sehen kann', 'gleich vorne am Bus vorbei, dann bin ich schneller', 'hinter dem Bus, solange er noch an der Haltestelle steht'], 0];
const BUS_ZEICHEN = [{ f: V('s2-haltestelle', 'Haltestelle'), de: 'Haltestelle' }, { f: V('z350', 'Fußgängerüberweg'), de: 'Zebrastreifen' }, { f: V('z239', 'Gehweg'), de: 'Gehweg' }];

/* ---------------------------------------------------------------- G2-681 Roller-Parcours (#008, waits) */
const PARCOURS = [
  { f: V('s2-slalom', 'Slalom'), de: 'Slalom', tun: 'Ich fahre in Schlangenlinien um die Hütchen.' },
  { f: V('s2-bremsen', 'Bremsen an der Linie'), de: 'Bremsen', tun: 'Ich halte genau an der Linie an.' },
  { f: V('s2-engstelle', 'Engstelle'), de: 'Engstelle', tun: 'Ich fahre langsam durch die enge Gasse.' },
  { f: S('schulterblick', 'Schulterblick', 'Kind auf dem Roller schaut über die Schulter nach hinten'), de: 'Schulterblick', tun: 'Ich schaue über die Schulter nach hinten.' },
  { f: S('handzeichen', 'Handzeichen', 'Kind auf dem Roller zeigt mit dem Arm zur Seite'), de: 'Handzeichen', tun: 'Ich zeige mit dem Arm, wohin ich fahre.' },
];
const ROLLER_SAETZE = [
  ['Mit dem Roller fahre ich auf dem Gehweg.', true], ['Ein Helm schützt meinen Kopf.', true], ['Ich bremse mit dem Fuß auf der Bremse über dem Hinterrad.', true],
  ['Ich fahre mit dem Roller zwischen den Autos auf der Straße.', false], ['Beim Fahren schaue ich nur auf meine Füße.', false], ['Bevor ich abbiege, schaue ich über die Schulter.', true],
  ['Durch eine Engstelle fahre ich so schnell ich kann.', false],
];

/* ---------------------------------------------------------------- G2-682 Luft ist nicht nichts (#009) */
const LUFT = [
  { id: 'glas', f: V('s2-luft-glas', 'Glas mit Taschentuch im Wasser'), name: 'Das Glas mit dem Taschentuch', frage: 'Im Glas steckt ein Taschentuch. Drücke das Glas mit der Öffnung nach unten gerade ins Wasser. Was passiert mit dem Taschentuch?', opts: ['Es bleibt trocken.', 'Es wird nass.', 'Es wird ganz nass und schwer.'], right: 0, warum: 'Im Glas ist Luft. Sie lässt das Wasser nicht hinein.' },
  { id: 'ballon', f: V('s2-luft-ballon', 'Luftballon in der Flasche'), name: 'Der Luftballon in der Flasche', frage: 'Der Ballon steckt in der Flasche. Was passiert, wenn du hineinpustest?', opts: ['Er wird kaum größer.', 'Er wird schnell riesig groß.', 'Er platzt.'], right: 0, warum: 'In der Flasche ist Luft. Sie braucht Platz und kann nicht hinaus.' },
  { id: 'blasen', f: V('s2-luft-blasen', 'schräge Flasche unter Wasser'), name: 'Die Flasche unter Wasser', frage: 'Kippe die leere Flasche unter Wasser. Was steigt nach oben?', opts: ['Luftblasen', 'Wassertropfen', 'nichts'], right: 0, warum: 'Die Luft aus der Flasche steigt als Blasen nach oben.' },
];
const LUFT_SAETZE = [['Luft braucht Platz.', true], ['Eine leere Flasche ist voll Luft.', true], ['Luft kann man nicht spüren.', false], ['Luftblasen steigen im Wasser nach oben.', true], ['Luft ist nichts.', false]];

/* ---------------------------------------------------------------- G2-683 Gewitter, Hitze und Glätte (#012) */
const WETTER = {
  gewitter: { f: P('weather/thunderstorm', 'Gewitter'), de: 'Gewitter' },
  hitze: { f: P('weather/hot', 'Hitze'), de: 'Hitze' },
  glaette: { f: P('winter/ice', 'Glätte'), de: 'Glätte' },
};
/** one rule fits one weather only (Bleib drinnen / Zieh feste Schuhe an fit two: left out) */
const WETTER_REGELN = [
  ['Ich gehe in ein Haus oder in ein Auto.', 'gewitter'], ['Ich stelle mich nicht unter einen einzelnen Baum.', 'gewitter'], ['Ich gehe nicht schwimmen, wenn es blitzt.', 'gewitter'],
  ['Ich trinke viel Wasser.', 'hitze'], ['Ich spiele mittags im Schatten.', 'hitze'], ['Ich creme mich mit Sonnencreme ein.', 'hitze'],
  ['Ich gehe langsam mit kleinen Schritten.', 'glaette'], ['Ich halte mich am Geländer fest.', 'glaette'], ['Ich laufe nicht über eine Eisfläche auf dem See.', 'glaette'],
];
/** level 3: the rules as whole sentences (true), beside WETTER_FALSCH */
const WETTER_RICHTIG = ['Bei Gewitter gehe ich in ein Haus oder in ein Auto.', 'Bei Gewitter stelle ich mich nicht unter einen einzelnen Baum.', 'Bei Hitze trinke ich viel Wasser.', 'Bei Hitze spiele ich mittags im Schatten.', 'Bei Glätte gehe ich langsam mit kleinen Schritten.', 'Bei Glätte halte ich mich am Geländer fest.'];
const WETTER_FRAGE = ['Wo bist du bei Gewitter am sichersten?', ['im Haus', 'unter einem großen Baum', 'im Freibad'], 0];
const WETTER_FALSCH = ['Bei Gewitter stelle ich mich unter einen großen Baum.', 'Bei Hitze trinke ich nur ganz wenig.', 'Auf Glatteis renne ich schnell.', 'Bei Gewitter gehe ich im See baden.'];

/* ---------------------------------------------------------------- G2-684 Feuer: nützlich und gefährlich (#013) */
const FEUER_BILDER = [P('christmas/candle', 'Kerze'), P('camping/campfire', 'Lagerfeuer'), P('around the house/fireplace', 'Kamin')];
const FEUER_SAETZE = [
  ['Die Kerze gibt uns Licht.', 'hilft'], ['Das Feuer im Kamin wärmt das Zimmer.', 'hilft'], ['Am Lagerfeuer grillen wir mit Erwachsenen Würstchen.', 'hilft'], ['Auf dem Feuer kochen wir eine Suppe.', 'hilft'],
  ['Die Kerze steht direkt am Vorhang.', 'gefahr'], ['Ein Kind spielt allein mit Streichhölzern.', 'gefahr'], ['Die Kerze brennt, und niemand ist im Zimmer.', 'gefahr'], ['Ein Kind hat ein Feuerzeug in der Hand.', 'gefahr'],
];
const FEUER_REGELN = [
  ['Ich zünde eine Kerze nur an, wenn ein Erwachsener dabei ist.', true], ['Lange Haare binde ich zusammen, bevor ich an eine Kerze gehe.', true], ['Eine brennende Kerze darf ich allein lassen.', false],
  ['Streichhölzer sind ein gutes Spielzeug.', false], ['Weite Ärmel halte ich von der Flamme weg.', true], ['Wenn es brennt, verstecke ich mich unter dem Bett.', false],
];
const FEUER_GLAS = ['Was passiert, wenn man ein Glas über eine brennende Kerze stülpt?', ['Die Flamme geht aus.', 'Die Flamme wird immer größer und heller.', 'Das Glas brennt.'], 0];

/* ---------------------------------------------------------------- G2-685 Brandschutz (#014) */
const BRAND_ZEICHEN = [
  { f: V('s2-rauchmelder', 'Rauchmelder'), de: 'Rauchmelder', tut: 'piept laut, wenn es Rauch gibt' },
  { f: V('s2-feuerloescher', 'Feuerlöscher'), de: 'Feuerlöscher', tut: 'zeigt, wo der Feuerlöscher hängt' },
  { f: V('s2-notausgang', 'Notausgang'), de: 'Notausgang', tut: 'zeigt den Weg nach draußen' },
  { f: V('s2-sammelstelle', 'Sammelstelle'), de: 'Sammelstelle', tut: 'zeigt, wo sich alle draußen treffen' },
];
/** the Probealarm in the order the German alarm plan of a school has it (Fenster zu is the teacher's job: not ordered) */
const ALARM_FRAGE = ['Was nimmst du beim Probealarm mit?', ['nichts', 'meinen Schulranzen', 'mein Lieblingsspielzeug'], 0];
const ALARM = ['Ich höre den Alarm und lasse alles liegen.', 'Ich stelle mich ruhig in einer Reihe auf.', 'Ich folge dem grünen Schild nach draußen.', 'Ich warte an der Sammelstelle, bis alle gezählt sind.'];
const BRAND_SAETZE = [
  ['Beim Alarm nehme ich meinen Schulranzen mit.', false], ['Ich laufe zurück, um meine Jacke zu holen.', false], ['Ich bleibe bei meiner Klasse.', true],
  ['An der Sammelstelle zählt die Lehrerin oder der Lehrer alle Kinder.', true], ['Beim Probealarm rennen und schubsen wir.', false], ['Das grüne Schild zeigt den Weg nach draußen.', true],
];

/* ---------------------------------------------------------------- G2-686 Notruf 112 (#015) */
const NOTRUF_FRAGEN = [
  ['Welche Nummer wählst du, wenn es brennt?', ['112', '110', '123'], 0],
  ['Welche Nummer wählst du, wenn jemand schwer verletzt ist?', ['112', '110', '115'], 0],
  ['Welche Nummer wählst du, wenn du die Polizei brauchst?', ['110', '112', '123'], 0],
];
/** the five W of the emergency call (Wo first: the order German Notruf training uses) and an example answer each */
const FUENF_W = [
  ['Wo ist es passiert?', 'In der Schule, Gartenstraße 5.'], ['Was ist passiert?', 'Ein Kind ist vom Klettergerüst gefallen.'],
  ['Wie viele sind verletzt?', 'Ein Kind.'], ['Welche Verletzungen gibt es?', 'Das Bein tut sehr weh.'], ['Warten auf Rückfragen.', 'Ich lege erst auf, wenn man es mir sagt.'],
];
/** small injuries and the one help each (Beule and Insektenstich both: kühlen; only one of them on a page) */
const HILFE = [
  ['Ein Kind hat sich das Knie aufgeschürft.', 'Ein Pflaster auf die saubere Wunde kleben.'],
  ['Ein Kind hat Nasenbluten.', 'Den Kopf nach vorn beugen und die Nase zusammendrücken.'],
  ['Ein Kind hat eine Beule am Kopf.', 'Mit einem kalten, nassen Tuch kühlen.'],
];
const NOTRUF_SAETZE = [
  ['Den Notruf 112 kann man kostenlos anrufen.', true], ['Beim Notruf lege ich sofort auf.', false], ['Bei Nasenbluten lege ich den Kopf in den Nacken.', false],
  ['Ich sage zuerst, wo es passiert ist.', true], ['Den Notruf wähle ich auch zum Spaß.', false], ['Ich bleibe ruhig und spreche deutlich.', true],
];

/* ---------------------------------------------------------------- G2-687 Berufe (#016) */
/** one job, one field (Koch left out: Handwerk to some, Gastronomie to others) */
const BERUFE = [
  { f: P('occupations/baker', 'Bäcker'), de: 'Bäcker', feld: 'handwerk', tut: 'macht Brot und Brötchen' },
  { f: P('occupations/carpenter', 'Zimmermann'), de: 'Zimmermann', feld: 'handwerk', tut: 'baut Dächer aus Holz' },
  { f: P('occupations/mechanic', 'Mechaniker'), de: 'Mechaniker', feld: 'handwerk', tut: 'repariert Autos' },
  { f: P('occupations/farmer', 'Landwirt'), de: 'Landwirt', feld: 'landwirtschaft', tut: 'baut Getreide an und hält Tiere' },
  { f: P('occupations/doctor', 'Arzt'), de: 'Arzt', feld: 'dienst', tut: 'untersucht kranke Menschen' },
  { f: P('occupations/teacher', 'Lehrerin'), de: 'Lehrerin', feld: 'dienst', tut: 'unterrichtet Kinder in der Schule' },
  { f: P('occupations/nurse', 'Pflegerin'), de: 'Pflegerin', feld: 'dienst', tut: 'wechselt Verbände und bringt Kranken das Essen' },
];
/** Level 3 adds Industrie: sentences only (no picture would show a factory unambiguously) */
const BERUF_SAETZE = [
  ['Sie arbeitet in einer Autofabrik am Fließband.', 'industrie'], ['Er füllt in einer Fabrik mit Maschinen viele Flaschen.', 'industrie'],
  ['Sie melkt jeden Morgen die Kühe.', 'landwirtschaft'], ['Er erntet im Sommer das Getreide.', 'landwirtschaft'],
  ['Sie repariert die Heizung in einem Haus.', 'handwerk'], ['Er streicht die Wände in einer Wohnung.', 'handwerk'],
  ['Sie verkauft im Laden Obst und Gemüse.', 'dienst'], ['Er fährt den Bus durch die Stadt.', 'dienst'],
];
const BERUF_FRAGE = ['Was macht man bei einer Dienstleistung?', ['man hilft anderen, stellt aber nichts her', 'man baut aus Holz Tische, Stühle und Schränke', 'man arbeitet auf dem Feld'], 0];
const FELDER = { handwerk: 'Handwerk', landwirtschaft: 'Landwirtschaft', dienst: 'Dienstleistung', industrie: 'Industrie' };

/* ---------------------------------------------------------------- G2-688 Licht und Sonne (#017) */
/** what gives its OWN light (Mond and Spiegel only send light back: they do not shine themselves) */
const LEUCHTET = [
  { f: P('weather/sun', 'Sonne'), selbst: true }, { f: P('around the house/lamp', 'Lampe'), selbst: true }, { f: P('christmas/candle', 'Kerze'), selbst: true },
  { f: P('camping/flashlight', 'Taschenlampe'), selbst: true }, { f: P('camping/campfire', 'Lagerfeuer'), selbst: true },
  { f: P('space/moon', 'Mond'), selbst: false }, { f: P('around the house/mirror', 'Spiegel'), selbst: false }, { f: P('classroom/book', 'Buch'), selbst: false },
  { f: P('toys/ball', 'Ball'), selbst: false },
];
const SONNE_FRAGEN = [
  ['Warum wird es Nacht?', ['Die Erde dreht sich, und unser Ort zeigt von der Sonne weg.', 'Die Sonne ist müde und geht jeden Abend hinter den Bergen schlafen.', 'Der Mond schiebt die Sonne weg.'], 0],
  ['Wie lange dauert es, bis sich die Erde einmal ganz gedreht hat?', ['einen Tag', 'eine Woche', 'ein Jahr'], 0],
];
const SONNE_SAETZE = [
  ['Die Sonne wärmt die Erde.', true], ['Der Mond leuchtet selbst.', false], ['Ich schaue nie direkt in die Sonne.', true],
  ['Die Sonne dreht sich um die Erde.', false], ['Ein Spiegel wirft Licht zurück.', true], ['Ohne Sonne gäbe es keine Pflanzen.', true],
];

/* ---------------------------------------------------------------- G2-689 Wie ein Schatten entsteht (#019) */
const SCHATTEN_SAETZE = [
  ['Der Schatten liegt auf der Seite, die von der Lampe weg zeigt.', true], ['Je näher ein Ding an der Lampe ist, desto größer ist sein Schatten.', true],
  ['Ohne Licht gibt es keinen Schatten.', true], ['Mittags ist mein Schatten am längsten.', false], ['Der Schatten liegt immer zwischen Lampe und Ding.', false],
  ['Morgens ist mein Schatten lang.', true],
];

/* ---------------------------------------------------------------- G2-690 Wasser ist flüssig (#021) */
/** saugt Wasser auf / saugt kein Wasser auf (wood and cardboard are left out: they soak slowly, two answers) */
const SAUGT = [
  { f: P('kitchen tools/sponge', 'Schwamm'), saugt: true }, { f: P('hospital/tissue', 'Taschentuch'), saugt: true },
  { f: P('around the house/plate', 'Teller'), saugt: false }, { f: P('kitchen tools/glass', 'Glas'), saugt: false },
  { f: P('weather/umbrella', 'Regenschirm'), saugt: false }, { f: P('weather/raincoat', 'Regenjacke'), saugt: false },
];
const WASSER_FRAGEN = [
  ['Das gleiche Wasser ist im Glas, in der Schüssel und in der Flasche. Was siehst du?', ['Das Wasser nimmt die Form des Gefäßes an.', 'Das Wasser hat immer die gleiche Form.', 'In der breiten Schüssel ist viel mehr Wasser als im Glas.'], 0],
  ['Ein Tropfen fällt auf Butterbrotpapier. Was passiert?', ['Er bleibt als runder Tropfen liegen.', 'Er zieht sofort ins Papier ein und ist weg.', 'Er wird zu Eis.'], 0],
];
const WASSER_SAETZE = [
  ['Wasser fließt nach unten.', true], ['Wasser hat eine feste Form.', false], ['Im Gefrierfach wird Wasser zu Eis.', true],
  ['Man kann Wasser in der Hand festhalten wie einen Stein.', false], ['Wasser kann man umfüllen.', true], ['Ein Schwamm saugt Wasser auf.', true],
];

/* ---------------------------------------------------------------- G2-691 Was löst sich in Wasser? (#022, waits) */
/** löst sich / löst sich nicht (Kakao left out: cocoa powder only partly dissolves; Mehl: it clouds and settles) */
const LOESEN = [
  { f: P('kitchen tools/salt_shaker', 'Salz'), loest: true }, { f: S('zucker', 'Zucker', 'Zucker (Würfelzucker und Zuckerdose)'), loest: true },
  { f: P('summer/sand', 'Sand'), loest: false }, { f: P('At the Supermarket/oil', 'Öl'), loest: false },
  { f: P('At the Supermarket/rice', 'Reis'), loest: false }, { f: P('camping/rock', 'Steine'), loest: false },
];
const LOESEN_FRAGEN = [
  ['Wie bekommst du das Salz aus dem Salzwasser zurück?', ['Ich lasse das Wasser in der Sonne verdunsten.', 'Ich gieße das Salzwasser durch ein feines Sieb in eine Schüssel.', 'Ich fische es mit dem Löffel heraus.'], 0],
  ['Wo bleibt das Öl, wenn du es in Wasser gießt?', ['Es schwimmt oben.', 'Es löst sich auf.', 'Es wird zu Wasser.'], 0],
];

/* ---------------------------------------------------------------- G2-692 Gefährliche Flüssigkeiten (#024) */
const FLASCHEN = [
  { f: V('s2-flasche-wasser', 'Wasser'), trinken: true }, { f: V('s2-flasche-saft', 'Saft'), trinken: true }, { f: V('s2-flasche-tee', 'Tee'), trinken: true },
  { f: P('breakfast/milk', 'Milch'), trinken: true },
  { f: V('s2-flasche-ausrufezeichen', 'Reiniger'), trinken: false }, { f: V('s2-flasche-flamme', 'Spiritus'), trinken: false }, { f: V('s2-flasche-totenkopf', 'Gift für Ungeziefer'), trinken: false },
];
/** what the three GHS symbols say (no product is named as carrying one: labels vary by product) */
const GHS = [
  { f: V('s2-ghs-flamme', 'Flamme'), de: 'Flamme', heisst: 'Das kann leicht brennen.' },
  { f: V('s2-ghs-totenkopf', 'Totenkopf'), de: 'Totenkopf', heisst: 'Das ist sehr giftig.' },
  { f: V('s2-ghs-ausrufezeichen', 'Ausrufezeichen'), de: 'Ausrufezeichen', heisst: 'Das kann der Haut oder dem Körper schaden.' },
];
const GEFAHR_SAETZE = [
  ['Putzmittel fülle ich nie in eine Trinkflasche.', true], ['Ich rieche an jeder Flasche, um zu wissen, was drin ist.', false],
  ['Wenn ich etwas Giftiges geschluckt habe, sage ich es sofort einem Erwachsenen.', true], ['Eine Flasche mit Totenkopf darf ich öffnen.', false],
  ['Putzmittel stehen am besten hoch oben oder in einem verschlossenen Schrank.', true], ['Was wie Saft aussieht, kann ich immer trinken.', false],
];

/* ---------------------------------------------------------------- G2-693 Müll vermeiden (#026, waits) */
const PAUSE = [
  { f: S('brotdose', 'Brotdose', 'Brotdose aus Kunststoff mit Klickdeckel, darin ein Butterbrot und Apfelschnitze'), vermeidet: true }, { f: S('trinkflasche', 'Trinkflasche', 'Trinkflasche aus Edelstahl'), vermeidet: true },
  { f: S('alufolie', 'Alufolie', 'Pausenbrot in Alufolie'), vermeidet: false }, { f: S('plastikbeutel', 'Plastikbeutel', 'Pausenbrot im Plastikbeutel'), vermeidet: false },
  { f: P('At the Supermarket/juice', 'Saftpäckchen'), vermeidet: false }, { f: P('beach/juice_box', 'Saftkarton'), vermeidet: false },
];
const MUELL_SAETZE = [
  ['Eine Brotdose kann ich jeden Tag wieder benutzen.', true], ['Ein Saftpäckchen ist nach dem Trinken Müll.', true], ['Eine Trinkflasche werfe ich nach einem Tag weg.', false],
  ['Mit einer Stofftasche einkaufen spart Müll.', true], ['Jeden Tag eine neue Plastiktüte spart Müll.', false],
];
const TONNE_FRAGE = ['In welche Tonne kommt der leere Saftkarton?', ['in die Gelbe Tonne', 'in die Papiertonne', 'in die Biotonne'], 0];

/* ---------------------------------------------------------------- G2-694 Wasser und Strom sparen (#027) */
/** braucht Strom / braucht Wasser (Waschmaschine and Spülmaschine need both: left out) */
const GERAETE = [
  { f: P('around the house/television', 'Fernseher'), braucht: 'strom' }, { f: P('around the house/computer', 'Computer'), braucht: 'strom' },
  { f: P('around the house/fridge', 'Kühlschrank'), braucht: 'strom' }, { f: P('around the house/toaster', 'Toaster'), braucht: 'strom' },
  { f: P('around the house/lamp', 'Lampe'), braucht: 'strom' },
  { f: P('around the house/faucet', 'Wasserhahn'), braucht: 'wasser' }, { f: P('around the house/bathtub', 'Badewanne'), braucht: 'wasser' },
  { f: P('around the house/toilet', 'Toilette'), braucht: 'wasser' }, { f: P('around the house/sink', 'Spüle'), braucht: 'wasser' },
];
const SPAR_FRAGEN = [
  ['Wie sparst du Strom?', ['Ich mache das Licht aus, wenn ich aus dem Zimmer gehe.', 'Ich lasse den Kühlschrank offen.', 'Ich lasse den Fernseher den ganzen Tag laufen, auch wenn niemand schaut.'], 0],
  ['Wie sparst du Wasser?', ['Beim Zähneputzen drehe ich den Wasserhahn zu.', 'Ich lasse beim Zähneputzen das Wasser die ganze Zeit laufen.', 'Ich bade jeden Tag zweimal.'], 0],
];
const SPAR_SAETZE = [
  ['Ein Gerät ganz auszuschalten spart mehr Strom als Stand-by.', true], ['Beim Zähneputzen lasse ich das Wasser laufen.', false],
  ['Duschen braucht meist weniger Wasser als Baden.', true], ['Ein tropfender Wasserhahn verschwendet Wasser.', true], ['Licht brennen lassen spart Strom.', false],
];

/* ---------------------------------------------------------------- G2-695 Unser Schulhof (#028) */
/** what happens where on the plan (one thing per question; the plan numbers each thing once) */
const HOF_FRAGEN = [['sand', 'Wo kannst du eine Sandburg bauen?'], ['kletter', 'Wo kannst du klettern?'], ['bank', 'Wo kannst du dich auf eine Bank setzen?'], ['beet', 'Wo wachsen Blumen?'], ['rad', 'Wo stellst du dein Fahrrad ab?'], ['baum', 'Wo steht ein Baum?']];
const HOF_SAETZE = [
  ['Im Beet trampeln wir nicht herum.', true], ['Den Müll werfe ich in den Mülleimer.', true], ['Auf dem Klettergerüst schubse ich andere Kinder.', false],
  ['Wir gießen die Blumen im Beet.', true], ['Am Baum reiße ich Äste ab.', false],
];

/* ---------------------------------------------------------------- G2-696 Pflanzen der Wiese (#029, waits) */
const WIESE = [
  { f: S('loewenzahn', 'Löwenzahn', 'Löwenzahn mit gelber Blüte und gezackten Blättern'), de: 'Löwenzahn' },
  { f: S('gaensebluemchen', 'Gänseblümchen', 'Gänseblümchen: weiße Blütenblätter, gelbe Mitte'), de: 'Gänseblümchen' },
  { f: P('flowers/clover', 'Klee'), de: 'Klee' },
  { f: S('schafgarbe', 'Schafgarbe', 'Schafgarbe: viele kleine weiße Blüten in einer flachen Dolde, fein gefiederte Blätter'), de: 'Schafgarbe' },
  { f: S('wiesenschaumkraut', 'Wiesenschaumkraut', 'Wiesenschaumkraut: zartlila Blüten'), de: 'Wiesenschaumkraut' },
  { f: S('spitzwegerich', 'Spitzwegerich', 'Spitzwegerich: lange, schmale Blätter, brauner Blütenkopf'), de: 'Spitzwegerich' },
];
const GIFTIG = [{ f: S('hahnenfuss', 'Hahnenfuß', 'Scharfer Hahnenfuß: fünf glänzend gelbe Blütenblätter auf einem langen Stiel'), de: 'Hahnenfuß' }, { f: S('herbstzeitlose', 'Herbstzeitlose', 'Herbstzeitlose: blasslila Blüte ohne Blätter, auf einer Herbstwiese'), de: 'Herbstzeitlose' }];
const GIFT_FRAGE = ['Was machst du, wenn du eine giftige Pflanze siehst?', ['nicht anfassen und nicht essen', 'eine Blüte probieren, um zu sehen, wie sie schmeckt', 'pflücken und mitnehmen'], 0];
const WIESE_SAETZE = [
  ['Der Löwenzahn wird zur Pusteblume.', true], ['Den Hahnenfuß darf man essen.', false], ['Klee hat meist drei Blätter an einem Stiel.', true],
  ['Der Spitzwegerich hat lange, schmale Blätter.', true], ['Die Herbstzeitlose kann man pflücken und essen.', false], ['Das Gänseblümchen hat eine gelbe Mitte.', true],
];

/* ---------------------------------------------------------------- G2-697 Tiere in Wiese und Hecke (#030) */
const TIERE = {
  igel: P('forest creatures/hedgehog', 'Igel'), wurm: P('forest creatures/earthworm', 'Regenwurm'), schnecke: P('forest creatures/snail', 'Schnecke'),
  kaefer: P('forest creatures/ladybug', 'Marienkäfer'), biene: P('forest creatures/bee', 'Biene'), falter: P('forest creatures/butterfly', 'Schmetterling'),
  rotkehlchen: P('birds 2/robin', 'Rotkehlchen'), maus: P('forest creatures/mouse', 'Maus'), ameise: P('forest creatures/ant', 'Ameise'),
  spinne: P('forest creatures/spider', 'Spinne'), heuschrecke: P('forest creatures/grasshopper', 'Heuschrecke'),
};
/** one sentence fits ONE animal of the bank (Ich kann fliegen: bee, butterfly, ladybug, robin: never used) */
const TIER_RAETSEL = [
  ['igel', 'Ich habe Stacheln auf dem Rücken.'], ['schnecke', 'Ich trage mein Haus auf dem Rücken.'], ['kaefer', 'Ich bin rot und habe schwarze Punkte.'],
  ['wurm', 'Ich lebe in der Erde und habe keine Beine.'], ['biene', 'Ich sammle Nektar und mache Honig.'], ['rotkehlchen', 'Ich habe Federn und eine orangerote Brust.'],
  ['spinne', 'Ich habe acht Beine und baue ein Netz.'], ['heuschrecke', 'Ich habe lange Hinterbeine und springe weit.'],
];
/** insects have six legs (spider 8, snail and worm none, hedgehog and mouse 4) */
const INSEKT = { biene: true, kaefer: true, falter: true, ameise: true, heuschrecke: true, spinne: false, schnecke: false, wurm: false, igel: false, maus: false };

/* ---------------------------------------------------------------- G2-698 Nahrungsketten (#031) */
const ESSEN = { salat: P('vegetables/lettuce', 'Salat'), eichel: P('miscellaneous/acorn', 'Eichel'), gras: P('spring/grass', 'Gras') };
/** the arrow means «wird gefressen von»; the first link is always a plant. Gras → Heuschrecke → Rotkehlchen: robins eat
 *  grasshoppers; Rotkehlchen → Katze: house cats catch garden birds */
const KETTEN = [['salat', 'schnecke', 'igel'], ['eichel', 'maus', 'eule'], ['gras', 'heuschrecke', 'rotkehlchen']];
const KETTEN_4 = [['gras', 'heuschrecke', 'rotkehlchen', 'katze']];
const KETTE_TIERE = { eule: P('forest creatures/owl', 'Eule'), katze: P('pets/cat', 'Katze') };
const PFEIL_FRAGE = ['Salat → Schnecke: Was bedeutet der Pfeil?', ['wird gefressen von', 'schläft neben dem nächsten Tier', 'frisst'], 0];
const KETTE_SAETZE = [
  ['Am Anfang einer Nahrungskette steht eine Pflanze.', true], ['Bei „Salat → Schnecke“ heißt der Pfeil: wird gefressen von.', true], ['Die Schnecke frisst den Igel.', false],
  ['Die Maus frisst Eicheln.', true], ['Das Gras frisst die Heuschrecke.', false],
];

/* ---------------------------------------------------------------- G2-699 Werkzeuge (#033) */
const WERKZEUG = [
  { f: P('tools/handsaw', 'Säge'), arbeit: 'sägen', satz: 'Damit teilt man ein Brett in zwei Teile.' },
  { f: P('tools/hammer', 'Hammer'), arbeit: 'nageln', satz: 'Damit schlägt man einen Nagel ins Holz.' },
  { f: P('tools/screwdriver', 'Schraubendreher'), arbeit: 'schrauben', satz: 'Damit dreht man eine Schraube hinein.' },
  { f: P('classroom/scissors', 'Schere'), arbeit: 'schneiden', satz: 'Damit schneidet man Papier.' },
  { f: P('tools/tape_measure', 'Maßband'), arbeit: 'messen', satz: 'Damit misst man, wie lang etwas ist.' },
  { f: P('tools/spirit_level', 'Wasserwaage'), arbeit: 'prüfen, ob es gerade ist', satz: 'Damit prüft man, ob ein Brett gerade liegt.' },
];
const WERKZEUG_FRAGEN = [
  ['Wie trägst du eine Schere?', ['geschlossen, mit der Spitze nach unten', 'offen und mit der Spitze nach oben zu den anderen', 'offen in der Hosentasche'], 0],
  ['Was machst du mit dem Werkzeug nach der Arbeit?', ['Ich lege es an seinen Platz zurück.', 'Ich lasse es einfach auf dem Boden oder auf dem Tisch liegen.', 'Ich nehme es mit in die Pause.'], 0],
  ['Was tust du, bevor du ein Brett sägst?', ['Ich spanne das Brett fest ein.', 'Ich halte das Brett mit dem Fuß.', 'Ich säge ganz schnell los.'], 0],
];
const WERKZEUG_SAETZE = [
  ['Beim Hämmern schaue ich auf den Nagel.', true], ['Mit dem Schraubendreher schlage ich Nägel ein.', false], ['Ich säge nur, wenn ein Erwachsener dabei ist.', true],
  ['Ich gebe eine Säge so weiter, dass die Sägezähne zum anderen Kind zeigen.', false], ['Ich renne mit der offenen Schere durch die Klasse.', false],
];

/* ---------------------------------------------------------------- G2-700 Ein Turm, der stehen bleibt (#034) */
const TURM_PAARE = [
  { stabil: V('s2-turm-breit', 'breiter Turm'), wackelt: V('s2-turm-schmal', 'schmaler Turm'), grund: 'eine breite Grundfläche' },
  { stabil: V('s2-turm-versetzt', 'versetzte Steine'), wackelt: V('s2-turm-gerade', 'Steine genau übereinander'), grund: 'versetzte Steine' },
];
const TURM_SAETZE = [
  ['Eine breite Grundfläche macht den Turm stabiler.', true], ['Versetzte Steine halten besser zusammen als Steine genau übereinander.', true],
  ['Ein Turm wird stabiler, wenn die Grundfläche ganz klein ist.', false], ['Schwere Steine gehören unten in den Turm.', true], ['Ein schmaler, hoher Turm fällt beim Wackeln nie um.', false],
];

/* ---------------------------------------------------------------- G2-701 Fahrzeuge, die rollen (#035) */
const FAHR_SAETZE = [
  ['Bei einem fairen Test ändere ich nur eine Sache.', true], ['Ein Auto mit eckigen Rädern rollt gut.', false], ['Von einer höheren Rampe rollt das Auto meist weiter.', true],
  ['Ich messe die Rollweite immer von derselben Stelle aus.', true], ['Wenn ich zwei Dinge auf einmal ändere, weiß ich, was geholfen hat.', false],
];
/** a fair test: two people, one changes two things (no), one changes one thing (yes); a page shows one of them */
const FAHR_FRAGEN = [['Lena ändert die Rampe und die Räder zugleich. Weiß sie dann, welche Änderung geholfen hat?', ['ja', 'nein'], 1], ['Tom ändert nur die Rampe. Weiß er dann, ob die Rampe geholfen hat?', ['ja', 'nein'], 0]];

/* ---------------------------------------------------------------- G2-702 Nach Plan bauen (#036, waits) */
/** buildings and what they are built from (the slot name says what the drawing must show) */
const BAUWERKE = [
  { f: S('burg', 'Burg', 'Burg aus grauen Natursteinen'), de: 'Burg', stoff: 'stein' },
  { f: S('kirche', 'Kirche', 'Backsteinkirche: rote Ziegelsteine, ein spitzer Kirchturm'), de: 'Kirche', stoff: 'ziegel' },
  { f: P('camping/cabin', 'Blockhütte'), de: 'Blockhütte', stoff: 'holz' },
  { f: S('holzbruecke', 'Holzbrücke', 'Holzbrücke über einen Bach'), de: 'Holzbrücke', stoff: 'holz' },
  { f: S('stadtmauer', 'Stadtmauer', 'Stadtmauer aus roten Backsteinen'), de: 'Stadtmauer', stoff: 'ziegel' },
];
const BAUSTOFF = { holz: P('camping/log', 'Holz'), stein: P('camping/rock', 'Naturstein'), ziegel: S('ziegel', 'Ziegelsteine', 'Ziegelsteine (rote Backsteine)') };
BAUSTOFF.holz.de = 'Holz'; BAUSTOFF.stein.de = 'Naturstein'; BAUSTOFF.ziegel.de = 'Ziegel';

module.exports = {
  WAREN, GELD_L1, GELD_SAETZE, MEDIEN, WERBUNG, WERBE_SAETZE, PLAN_WORTE, ORT_BILDER, ORT_MERKMALE, ORTE, BUS_SCHRITTE, BUS_SAETZE, BUS_ZEICHEN,
  PARCOURS, ROLLER_SAETZE, LUFT, LUFT_SAETZE, WETTER, WETTER_REGELN, WETTER_FALSCH, FEUER_BILDER, FEUER_SAETZE, FEUER_REGELN, FEUER_GLAS,
  WETTER_RICHTIG, WETTER_FRAGE, BERUF_FRAGE, PFEIL_FRAGE, GIFT_FRAGE, BUS_FRAGE, ALARM_FRAGE,
  BRAND_ZEICHEN, ALARM, BRAND_SAETZE, NOTRUF_FRAGEN, FUENF_W, HILFE, NOTRUF_SAETZE, BERUFE, BERUF_SAETZE, FELDER, LEUCHTET, SONNE_FRAGEN, SONNE_SAETZE,
  SCHATTEN_SAETZE, SAUGT, WASSER_FRAGEN, WASSER_SAETZE, LOESEN, LOESEN_FRAGEN, FLASCHEN, GHS, GEFAHR_SAETZE, PAUSE, MUELL_SAETZE, TONNE_FRAGE,
  GERAETE, SPAR_FRAGEN, SPAR_SAETZE, HOF_FRAGEN, HOF_SAETZE, WIESE, GIFTIG, WIESE_SAETZE, TIERE, TIER_RAETSEL, INSEKT, ESSEN, KETTEN, KETTEN_4, KETTE_TIERE, KETTE_SAETZE,
  WERKZEUG, WERKZEUG_FRAGEN, WERKZEUG_SAETZE, TURM_PAARE, TURM_SAETZE, FAHR_SAETZE, FAHR_FRAGEN, BAUWERKE, BAUSTOFF,
};

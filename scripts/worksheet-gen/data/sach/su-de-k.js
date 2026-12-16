/**
 * su-de-k.js — every word and fact of Batch DE-SU-A (German Vorschule Sachthemen, 2026-12-16): K-960 … K-977, the
 * eighteen German Vorschule pages of the NEEDS table of docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md
 * (de-su-1 … de-su-18). The factory is types/_shared/su-de-k.js. A figure is a library colour picture { pic } named with
 * the German word it shows, a page drawing { art } (data/art/colour-art.json sachunterricht/<noun>) or a drawing in code
 * { svg } (types/_shared/su-de-k-art.js). Facts a teacher can confirm; the gate qa/verify-de-su-a.js holds its own table.
 */
'use strict';

/* K-960 Unsere Gruppenregeln: what a child does at six moments of the Kita day; ok = the group's rule, else Stopp */
const REGELN = [
  { id: 'kreis', f: { svg: 'sitzkreis', de: 'Sitzkreis' }, ort: 'Im Morgenkreis',
    ok: 'Ich höre zu, wenn ein Kind erzählt.', stopp: 'Ich rufe dazwischen, wenn ein Kind erzählt.' },
  { id: 'bauen', f: { pic: 'toys/blocks', de: 'Bausteine' }, ort: 'In der Bauecke',
    ok: 'Nach dem Spielen räume ich die Bausteine weg.', stopp: 'Ich werfe mit den Bausteinen.' },
  { id: 'essen', f: { svg: 'teller-besteck', de: 'Teller mit Besteck' }, ort: 'Beim Essen',
    ok: 'Ich bleibe am Tisch sitzen, bis ich fertig bin.', stopp: 'Ich nehme einem anderen Kind das Brot vom Teller.' },
  { id: 'waschen', f: { pic: 'around the house/sink', de: 'Waschbecken' }, ort: 'Im Waschraum',
    ok: 'Vor dem Essen wasche ich mir die Hände.', stopp: 'Ich spritze die anderen Kinder nass.' },
  { id: 'rutsche', f: { pic: 'toys/slide', de: 'Rutsche' }, ort: 'Auf dem Spielplatz',
    ok: 'An der Rutsche warte ich, bis ich dran bin.', stopp: 'Ich schubse ein Kind, damit ich zuerst rutschen kann.' },
  { id: 'malen', f: { pic: 'toys/crayons', de: 'Stifte' }, ort: 'Am Maltisch',
    ok: 'Ich teile die Stifte mit den anderen.', stopp: 'Ich nehme alle Stifte für mich.' },
];

/* K-961 Wer hilft uns in der Kita? the four helpers and the small problems each one solves */
const HELFER = {
  erzieherin: { f: { pic: 'occupations/teacher', de: 'Erzieherin' }, de: 'Erzieherin' },
  leitung: { f: { pic: 'occupations/office_worker', de: 'Kita-Leitung' }, de: 'Kita-Leitung' },
  hausmeister: { f: { pic: 'occupations/janitor', de: 'Hausmeister' }, de: 'Hausmeister' },
  koch: { f: { pic: 'occupations/cook', de: 'Koch' }, de: 'Koch' },
};
const PROBLEME = [
  { id: 'stuhl', f: { pic: 'furniture/chair', de: 'Stuhl' }, de: 'Der Stuhl wackelt. Er ist kaputt.', wer: 'hausmeister' },
  { id: 'lampe', f: { pic: 'around the house/lamp', de: 'Lampe' }, de: 'Die Lampe im Flur geht nicht mehr.', wer: 'hausmeister' },
  { id: 'knie', f: { art: 'pflaster', de: 'Pflaster' }, de: 'Ich bin hingefallen. Mein Knie tut weh.', wer: 'erzieherin' },
  { id: 'flasche', f: { art: 'trinkflasche', de: 'Trinkflasche' }, de: 'Ich finde meine Trinkflasche nicht.', wer: 'erzieherin' },
  { id: 'kochen', f: { pic: 'kitchen tools/pot', de: 'Topf' }, de: 'Wer kocht heute das Mittagessen?', wer: 'koch' },
  { id: 'familie', f: { pic: 'miscellaneous/house', de: 'Haus' }, de: 'Eine neue Familie möchte die Kita ansehen.', wer: 'leitung' },
];

/* K-962 Unser Baum durch das Jahr: one tree picture for each season */
const BAUM_ZEIT = [
  { zeit: 'Frühling', f: { svg: 'bluetenbaum', de: 'Baum mit Blüten' } },
  { zeit: 'Sommer', f: { pic: 'tree/oak', de: 'Baum mit grünen Blättern' } },
  { zeit: 'Herbst', f: { pic: 'miscellaneous/autumn', de: 'Baum mit bunten Blättern' } },
  { zeit: 'Winter', f: { svg: 'kahler-baum', de: 'Baum ohne Blätter' } },
];
const BAUM_SIEHT = ['grüne Blätter', 'bunte Blätter', 'keine Blätter', 'Blüten', 'Früchte'];

/* K-963 Wie Tiere sich auf den Winter vorbereiten */
const WINTER_TUN = {
  vorrat: { de: 'sammelt Vorräte', f: { pic: 'miscellaneous/acorn', de: 'Eichel' } },
  schlaf: { de: 'hält Winterschlaf', f: { svg: 'laubhaufen', de: 'Laubhaufen' } },
  sueden: { de: 'fliegt in den Süden', f: { svg: 'zug-sueden', de: 'Sonne im Süden' } },
};
const WINTER_TIERE = [
  { f: { pic: 'forest creatures/squirrel', de: 'Eichhörnchen' }, tut: 'vorrat' },
  { f: { pic: 'forest creatures/hedgehog', de: 'Igel' }, tut: 'schlaf' },
  { f: { pic: 'forest creatures/bat', de: 'Fledermaus' }, tut: 'schlaf' },
  { f: { pic: 'birds 2/stork', de: 'Storch' }, tut: 'sueden' },
  { f: { pic: 'birds 2/swallow', de: 'Schwalbe' }, tut: 'sueden' },
];

/* K-964 Erntedank: where a harvest grows */
const ERNTE_ORT = ['am Baum', 'in der Erde', 'Getreide vom Feld'];
const ERNTE = [
  { f: { pic: 'fruits/apple', de: 'Apfel' }, ort: 0 },
  { f: { pic: 'fruits/pear', de: 'Birne' }, ort: 0 },
  { f: { pic: 'fruits/plum', de: 'Pflaume' }, ort: 0 },
  { f: { art: 'walnuesse', de: 'Walnüsse' }, ort: 0 },
  { f: { pic: 'vegetables/potato', de: 'Kartoffel' }, ort: 1 },
  { f: { pic: 'vegetables/carrot', de: 'Möhre' }, ort: 1 },
  { f: { pic: 'vegetables/onion', de: 'Zwiebel' }, ort: 1 },
  { f: { pic: 'vegetables/radish', de: 'Radieschen' }, ort: 1 },
  { f: { art: 'weizen', de: 'Weizen' }, ort: 2 },
  { f: { art: 'hafer', de: 'Hafer' }, ort: 2 },
  { f: { pic: 'vegetables/corn', de: 'Mais' }, ort: 2 },
];

/* K-965 Feste bei uns und in anderen Familien (Fest als Brauchtum) */
const FESTE = [
  { fest: 'Sankt Martin', f: { art: 'martinslaterne', de: 'Laterne' } },
  { fest: 'Weihnachten', f: { pic: 'tree/fir', de: 'Weihnachtsbaum' } },
  { fest: 'Ostern', f: { pic: 'easter/egg', de: 'Osterei' } },
  { fest: 'Fasching', f: { art: 'faschingsmaske', de: 'Maske' } },
  { fest: 'Chanukka', f: { art: 'chanukkia', de: 'Chanukka-Leuchter' } },
  { fest: 'Zuckerfest', f: { svg: 'zuckerfest', de: 'Süßigkeiten und Mondsichel' } },
  { fest: 'Geburtstag', f: { art: 'geburtstagstorte', de: 'Geburtstagstorte' } },
  { fest: 'Silvester', f: { art: 'neujahr', de: 'Feuerwerk' } },
];

/* K-966 Unsere Kinderkonferenz: the questions and their picture choices */
const KONFERENZ = [
  { frage: 'Was spielen wir heute draußen?', wahl: [{ f: { pic: 'toys/ball', de: 'Ball' }, de: 'Ball spielen' }, { f: { pic: 'toys/slide', de: 'Rutsche' }, de: 'rutschen' }, { f: { pic: 'toys/sandbox', de: 'Sandkasten' }, de: 'im Sand spielen' }] },
  { frage: 'Welches Tier malen wir?', wahl: [{ f: { pic: 'pets/cat', de: 'Katze' }, de: 'Katze' }, { f: { pic: 'pets/rabbit', de: 'Kaninchen' }, de: 'Kaninchen' }, { f: { pic: 'forest creatures/hedgehog', de: 'Igel' }, de: 'Igel' }] },
  { frage: 'Wohin machen wir einen Ausflug?', wahl: [{ f: { art: 'wald', de: 'Wald' }, de: 'in den Wald' }, { f: { pic: 'farm animals/cow', de: 'Kuh' }, de: 'auf den Bauernhof' }, { f: { pic: 'toys/swing', de: 'Schaukel' }, de: 'auf den Spielplatz' }] },
];

/* K-968 Zähne putzen: the four steps; the snacks (the batch SU-1 pictures) */
const ZAHN_SCHRITTE = [
  { f: { pic: 'around the house/toothpaste', de: 'Zahnpasta' }, de: 'Zahnpasta auf die Bürste' },
  { f: { pic: 'around the house/toothbrush', de: 'Zahnbürste' }, de: 'Zähne putzen' },
  { f: { pic: 'around the house/sink', de: 'Waschbecken' }, de: 'ausspucken' },
  { f: { pic: 'kitchen tools/mug', de: 'Becher' }, de: 'Bürste ausspülen, in den Becher stellen' },
];
const SNACK_GUT = [
  { pic: 'At the Supermarket/apple', de: 'Apfel' }, { pic: 'vegetables/carrot', de: 'Möhre' },
  { pic: 'breakfast/cheese', de: 'Käse' }, { pic: 'vegetables/cucumber', de: 'Gurke' },
];
const SNACK_SCHLECHT = [
  { pic: 'At the Supermarket/candy', de: 'Bonbon' }, { pic: 'desserts and sweets/lollipop', de: 'Lutscher' },
  { pic: 'desserts and sweets/chocolate_bar', de: 'Schokolade' }, { pic: 'At the Supermarket/soda', de: 'Cola' },
];
const WOCHE = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

/* K-969 Wir essen gemeinsam: the steps of a Frühstücksbrot; where each thing lies on the place mat */
const BROT_SCHRITTE = [
  { f: { pic: 'around the house/sink', de: 'Waschbecken' }, de: 'Hände waschen' },
  { f: { pic: 'At the Supermarket/bread', de: 'Brot' }, de: 'Brot auf den Teller legen' },
  { f: { pic: 'breakfast/butter', de: 'Butter' }, de: 'Butter darauf streichen' },
  { f: { pic: 'breakfast/cheese', de: 'Käse' }, de: 'Käse darauf legen' },
];
const PLATZ = [
  { f: { pic: 'kitchen tools/plate', de: 'Teller' }, wo: 'mitte' },
  { f: { pic: 'kitchen tools/mug', de: 'Becher' }, wo: 'oben' },
  { f: { pic: 'kitchen tools/knife', de: 'Messer' }, wo: 'rechts' },
  { f: { pic: 'kitchen tools/fork', de: 'Gabel' }, wo: 'links' },
];
const PLATZ_WORT = { mitte: 'in der Mitte', oben: 'oben rechts', rechts: 'rechts', links: 'links' };

/* K-970 Hilfe holen: the situations (notruf: a call to 112; else tell a grown-up) */
const NOT = [
  { f: { art: 'kerze-am-vorhang', de: 'brennender Vorhang' }, de: 'Der Vorhang brennt.', notruf: true },
  { f: null, de: 'Ein Mensch liegt am Boden und bewegt sich nicht.', notruf: true },
  { f: null, de: 'Aus dem Fenster vom Nachbarhaus kommt dicker Rauch.', notruf: true },
  { f: { art: 'nasenbluten', de: 'Nasenbluten' }, de: 'Ich habe Nasenbluten.', notruf: false },
  { f: { art: 'pflaster', de: 'Pflaster' }, de: 'Mein Knie blutet ein bisschen.', notruf: false },
  { f: { art: 'kuehlakku', de: 'Kühlakku' }, de: 'Ich habe mir den Kopf gestoßen. Es tut ein bisschen weh.', notruf: false },
  { f: { art: 'situation-ball-weg', de: 'Ball weg' }, de: 'Ein Kind nimmt mir den Ball weg.', notruf: false },
];
const NOT_WAHL = ['Notfall', 'kein Notfall'];
const NOT_FRAGEN = ['Wo bin ich?', 'Was ist passiert?', 'Wie heiße ich?'];

/* K-971 Tiere achtsam: the right way and the wrong way to treat an animal */
const ACHTSAM = [
  { f: { pic: 'insects and bugs/snail', de: 'Schnecke' }, gut: 'Ich schaue sie vorsichtig an und setze sie zurück.', schlecht: 'Ich stecke sie in meine Hosentasche und nehme sie mit.', schlecht2: 'Ich lege sie auf den heißen Weg in die Sonne.' },
  { f: { pic: 'insects and bugs/ladybug', de: 'Marienkäfer' }, gut: 'Ich lasse ihn auf meiner Hand krabbeln und wegfliegen.', schlecht: 'Ich halte ihn ganz fest in der Faust.', schlecht2: 'Ich setze ihn in ein Glas und mache den Deckel zu.' },
  { f: { pic: 'birds 2/sparrow', de: 'Spatz' }, gut: 'Ich bleibe weit weg und schaue leise zu.', schlecht: 'Ich renne schnell hin und will ihn mit den Händen fangen.', schlecht2: 'Ich klatsche laut in die Hände, damit er erschrickt.' },
  { f: { pic: 'insects and bugs/worm', de: 'Regenwurm' }, gut: 'Ich lege ihn zurück auf die feuchte Erde.', schlecht: 'Ich lege ihn in die Sonne auf den Weg.', schlecht2: 'Ich lege ihn in einen Becher ohne Erde.' },
  { f: { pic: 'pets/guinea_pig', de: 'Meerschweinchen' }, gut: 'Ich gebe ihm frisches Wasser und Heu.', schlecht: 'Ich trage es herum, auch wenn es zappelt.', schlecht2: 'Ich gebe ihm Schokolade und Bonbons.' },
  { f: { pic: 'pets/cat', de: 'Katze' }, gut: 'Ich streichle sie sanft, wenn sie zu mir kommt.', schlecht: 'Ich ziehe sie am Schwanz.', schlecht2: 'Ich halte sie fest, wenn sie weglaufen will.' },
];

/* K-972 Säen, gießen, ernten: the four steps of sowing (drawings in code); what a seed needs */
const SAAT = [
  { id: 'loch', de: 'ein Loch machen' },
  { id: 'samen', de: 'den Samen hineinlegen' },
  { id: 'zudecken', de: 'mit Erde zudecken' },
  { id: 'giessen', de: 'gießen' },
];
const SAAT_BRAUCHT = [
  { f: { pic: 'around the house/watering_can', de: 'Gießkanne' }, de: 'Wasser', ja: true },
  { f: { svg: 'erde', de: 'Erde' }, de: 'Erde', ja: true },
  { f: { pic: 'At the Supermarket/candy', de: 'Bonbon' }, de: 'Bonbons', ja: false },
  { f: { pic: 'toys/car', de: 'Spielzeugauto' }, de: 'ein Spielzeugauto', ja: false },
];

/* K-973 Kleine Tiere im Garten: how many legs (0, 6 or 8) */
const BEINE = ['keine Beine', '6 Beine', '8 Beine'];
/* only pictures whose legs a child can count at print size (checked enlarged: beetle 6, forest ant 6, forest spider 8) */
const KRABBEL = [
  { f: { pic: 'insects and bugs/worm', de: 'Regenwurm' }, beine: 0 },
  { f: { pic: 'insects and bugs/snail', de: 'Schnecke' }, beine: 0 },
  { f: { pic: 'Things That Fly/beetle', de: 'Käfer' }, beine: 1 },
  { f: { pic: 'forest creatures/ant', de: 'Ameise' }, beine: 1 },
  { f: { pic: 'forest creatures/spider', de: 'Spinne' }, beine: 2 },
];
/* what the group found: no leg count asked, so ladybug and bee may come too */
const FUNDE = KRABBEL.concat([{ f: { pic: 'insects and bugs/ladybug', de: 'Marienkäfer' } }, { f: { pic: 'insects and bugs/bee', de: 'Biene' } }, { f: { pic: 'insects and bugs/butterfly', de: 'Schmetterling' } }]);

/* K-975 Strom-Detektive: what needs electricity (a plug or a battery) */
const STROM = [
  { f: { pic: 'around the house/toaster', de: 'Toaster' }, strom: true, quelle: 'Steckdose' },
  { f: { pic: 'around the house/television', de: 'Fernseher' }, strom: true },
  { f: { pic: 'around the house/refrigerator', de: 'Kühlschrank' }, strom: true, quelle: 'Steckdose' },
  { f: { pic: 'around the house/washing_machine', de: 'Waschmaschine' }, strom: true, quelle: 'Steckdose' },
  { f: { pic: 'classroom/tablet', de: 'Tablet' }, strom: true },
  { f: { pic: 'camping/flashlight', de: 'Taschenlampe' }, strom: true, quelle: 'Batterie' },
  { f: { pic: 'around the house/remote_control', de: 'Fernbedienung' }, strom: true, quelle: 'Batterie' },
  { f: { pic: 'around the house/vacuum_cleaner', de: 'Staubsauger' }, strom: true },
  { f: { pic: 'around the house/kettle', de: 'Wasserkocher' }, strom: true, quelle: 'Steckdose' },
  { f: { pic: 'classroom/scissors', de: 'Schere' }, strom: false },
  { f: { pic: 'kitchen tools/spoon', de: 'Löffel' }, strom: false },
  { f: { pic: 'classroom/book', de: 'Buch' }, strom: false },
  { f: { pic: 'toys/teddy_bear', de: 'Teddy' }, strom: false },
  { f: { pic: 'around the house/broom', de: 'Besen' }, strom: false },
  { f: { pic: 'around the house/watering_can', de: 'Gießkanne' }, strom: false },
  { f: { pic: 'toys/blocks', de: 'Bausteine' }, strom: false },
  { f: { pic: 'toys/crayons', de: 'Stifte' }, strom: false },
];
const STROM_WAHL = ['Strom', 'ohne'];

/* K-976 Reparieren statt wegwerfen */
const WERKZEUG = {
  naehen: { f: { svg: 'nadel-und-faden', de: 'Nadel und Faden' }, de: 'Nadel und Faden' },
  kleben: { f: { svg: 'tesafilm', de: 'Klebefilm' }, de: 'Klebefilm' },
  pumpe: { f: { svg: 'luftpumpe', de: 'Luftpumpe' }, de: 'Luftpumpe' },
  schrauben: { f: { pic: 'tools/screwdriver', de: 'Schraubenzieher' }, de: 'Schraubenzieher' },
};
const KAPUTT = [
  { f: { pic: 'toys/teddy_bear', de: 'Teddy' }, de: 'Der Teddy hat ein Loch.', mit: 'naehen' },
  { f: { pic: 'classroom/book', de: 'Buch' }, de: 'Eine Seite im Buch ist eingerissen.', mit: 'kleben' },
  { f: { pic: 'vehicles/bicycle', de: 'Fahrrad' }, de: 'Der Reifen hat keine Luft mehr.', mit: 'pumpe' },
  { f: { pic: 'furniture/chair', de: 'Stuhl' }, de: 'Am Stuhl ist eine Schraube locker.', mit: 'schrauben' },
  { f: { pic: 'toys/doll', de: 'Puppe' }, de: 'Das Kleid der Puppe hat einen Riss.', mit: 'naehen' },
];

/* K-977 Mein Schulweg: the places to cross (the batch SU-1 drawings) and the steps at the kerb */
const STELLEN = [
  { de: 'am Zebrastreifen', f: { svg: 'zebra', de: 'Zebrastreifen' }, sicher: true },
  { de: 'an der Ampel bei Grün', f: { svg: 'ampel', de: 'Ampel' }, sicher: true },
  { de: 'zwischen parkenden Autos', f: { art: 'zwischen-parkenden-autos', de: 'parkende Autos' }, sicher: false },
  { de: 'in einer Kurve', f: { art: 'kurve', de: 'Kurve' }, sicher: false },
  { de: 'direkt vor einem haltenden Bus', f: { pic: 'vehicles/bus', de: 'Bus' }, sicher: false },
];
const BORD = [
  { id: 'stop-kerb', de: 'am Bordstein stehen bleiben' },
  { id: 'look-left', de: 'nach links schauen' },
  { id: 'look-right', de: 'nach rechts schauen' },
  { id: 'look-left-again', de: 'noch einmal nach links schauen' },
];

/** the lines of each type (the frameworks of the German list: GR Gemeinsamer Rahmen der Länder, BG Bildungsgrundsätze NRW, SBP Sächsischer Bildungsplan) */
const LINES = {
  'K-960': 'BG.4.5.1 BG.6.4.3 SBP.2.2.3.4', 'K-961': 'GR.3.2.0.1 SBP.2.2.3.1', 'K-962': 'BG.8.1.3 BG.9.5.2 BG.8.1.5',
  'K-963': 'BG.8.1.1 SBP.2.5.3.2', 'K-964': 'BG.6.3.3 BG.9.2.1 GR.3.2.6.6', 'K-965': 'BG.6.3.3 BG.4.4.1 BG.6.2.1 SBP.2.2.3.3 SBP.A.2',
  'K-966': 'BG.4.5.2 BG.4.6.1 BG.4.6.2 SBP.2.2.3.4', 'K-967': 'BG.8.3.3 BG.10.1.3 BG.8.2.2', 'K-968': 'GR.3.2.0.4 BG.3.5.4 SBP.2.1.3.3',
  'K-969': 'BG.3.6.2 GR.3.2.6.6 GR.3.2.0.2', 'K-970': 'BG.3.4.1 GR.3.2.0.1', 'K-971': 'BG.9.3.3 GR.3.2.7.1 SBP.2.5.3.2',
  'K-972': 'BG.9.2.1 BG.9.1.1 GR.3.2.7.1', 'K-973': 'BG.9.5.1 BG.8.1.1 SBP.2.5.3.2', 'K-974': 'BG.8.3.5 BG.8.2.2 BG.7.2.6',
  'K-975': 'BG.9.2.4 GR.3.2.3.5 GR.3.2.7.4', 'K-976': 'BG.9.3.2 GR.3.2.7.3 SBP.A.3', 'K-977': 'GR.3.2.0.3 SBP.2.1.3.3',
};

module.exports = {
  REGELN, HELFER, PROBLEME, BAUM_ZEIT, BAUM_SIEHT, WINTER_TUN, WINTER_TIERE, ERNTE_ORT, ERNTE, FESTE, KONFERENZ,
  ZAHN_SCHRITTE, SNACK_GUT, SNACK_SCHLECHT, WOCHE, BROT_SCHRITTE, PLATZ, PLATZ_WORT, NOT, NOT_WAHL, NOT_FRAGEN, ACHTSAM,
  SAAT, SAAT_BRAUCHT, BEINE, KRABBEL, FUNDE, STROM, STROM_WAHL, WERKZEUG, KAPUTT, STELLEN, BORD, LINES,
};

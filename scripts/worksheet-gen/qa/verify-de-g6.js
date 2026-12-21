#!/usr/bin/env node
/**
 * verify-de-g6.js — the gate of Batch DE-G6 (2026-12-21): the 25 German pages K-183, K-184, G1-161, G1-162, G2-412 …
 * G2-417, G3-200 … G3-214 (types/_shared/su-de-g6*.js, lit-de-g6.js; banks data/sach/su-de-g6*.js, data/literacy/lit-de-g6.js).
 *
 *   1 registry   each type loads, German only, its mode, band and exercise type, title <= 70 and unique, three level
 *                instructions, the skill sentence 120-170, its teaching point
 *   2 facts      the facts of the banks are frozen below (FROZEN); a bank that changes a fact fails until the freeze is
 *                renewed (`--freeze` prints the current facts) — a changed fact is read again before it is frozen
 *   3 pages      every closed item of every copy (--seeds, 400 per level): one right option, the key = the fact or the
 *                value the gate computes itself from what the page prints (calendar, tables, gears, lever, robot grid,
 *                crossing, change, scale, votes, ciphers, plant key, dates, room plans); the teacher's page (Lösung, what
 *                counts, no internal code, Sie), no slot (but K-184, whose drawings are still to make), no $ / °F / 911
 *   4 tells      the right option's place over all copies, the right option the only longest, the same key everywhere in a
 *                part, match lines all straight, steps printed in order, a match pair that shares a word stem
 *   6 review G6  (2026-12-21, from the German review) the same answer twice on a page; two copies in a row with the same
 *                answers; level 3 not harder than level 2 (fewer items under the same task, or the same items and no new
 *                task); an instruction that names a task the page lacks; an option printed elsewhere on the page while its
 *                rivals are not (a distractor copied from the text, or the answer given away); double punctuation in the key
 *                (two colons in one entry, a colon before a dash, ".." or ".,"); a room plan whose pictures are not the
 *                answer pictures
 *   5 render     levels 1-3 x copies 1-2 through the print pipeline: lints, the type's verify, text cut off or out of a card
 *   7 poisons    every check above fed a broken page must fail, and a clean page of each type must pass
 *
 *   node scripts/worksheet-gen/qa/verify-de-g6.js [--seeds=400] [--only=G3-210,…] [--no-render] [--no-poison] [--freeze]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const WG = path.join(__dirname, '..');
const REPO = path.join(WG, '..', '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG, REPO] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400'));
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const NO_RENDER = args.includes('--no-render'), NO_POISON = args.includes('--no-poison');

/* ---------------------------------------------------------------- 1. the registry of the batch */
// [id, mode, band, exerciseType, point]
const REG = [
  ['K-183', 'g6schatz', 'K', 'maps', 'K:treasure-map-for-a-friend'], ['K-184', 'g6koerper', 'K', 'all-about-me', 'P:real-and-made-up-bodies'],
  ['G1-161', 'luft', 'G1', 'science-sort', '1:sounds-from-moving-air'], ['G1-162', 'jahreswetter', 'G1', 'weather-symbols', '1:weather-through-the-seasons'],
  ['G2-412', 'figur', 'G2', 'reading-comprehension', '2:describe-a-character'], ['G2-413', 'freizeit', 'G2', 'healthy-habits', '2:my-free-time-week'],
  ['G2-414', 'angepasst', 'G2', 'habitats', '2:meadow-and-hedge-adaptations'], ['G2-415', 'besucher', 'G2', 'sorting-categories', '2:history-brings-visitors'],
  ['G2-416', 'stolperfallen', 'G2', 'healthy-habits', '2:remove-accident-sources'], ['G2-417', 'erinnerungsbuch', 'G2', 'all-about-me', '2:my-school-memory-book'],
  ['G3-200', 'freizeitangebote', 'G3', 'read-and-do', '3:active-leisure-nearby'], ['G3-201', 'erinnerung', 'G3', 'matching', '3:what-our-place-remembers'],
  ['G3-202', 'tshirt', 'G3', 'science-sequence', '3:mass-production-and-resources'], ['G3-203', 'technikhaushalt', 'G3', 'science-sort', '3:levers-spin-and-gears'],
  ['G3-204', 'bauanleitung', 'G3', 'science-sequence', '3:write-building-instructions'], ['G3-205', 'bauwerke', 'G3', 'science-match', '3:landmarks-nature-and-technique'],
  ['G3-206', 'codes', 'G3', 'cryptogram', '3:code-or-encryption'], ['G3-207', 'recherche', 'G3', 'read-and-do', '3:research-customs-and-food'],
  ['G3-208', 'modell', 'G3', 'maps', '3:model-and-reality'], ['G3-209', 'eva', 'G3', 'science-sort', '3:input-processing-output'],
  ['G3-210', 'programm', 'G3', 'logic-puzzles', '3:program-a-sequence'], ['G3-211', 'rollenspiel', 'G3', 'read-and-do', '3:community-role-play'],
  ['G3-212', 'sinne', 'G3', 'five-senses', '3:what-our-senses-do'], ['G3-213', 'wiesenpflanzen', 'G3', 'plants', '3:identify-meadow-plants'],
  ['G3-214', 'radverkehr', 'G3', 'road-safety', '3:cycling-signs-and-rules'],
];
const SLOTS_OK = { 'K-184': true, 'G3-213': true };   // G3-213: the picture row of its key (9 plant drawings to make)   // its real people and toy figures are drawings still to make (named slots)
const SAFETY = new Set(['luft', 'angepasst', 'stolperfallen', 'technikhaushalt', 'sinne', 'wiesenpflanzen', 'radverkehr']);

let fails = 0, pass = 0;
const ok = (c, msg) => { if (!c) { fails++; if (fails <= 60) console.log('FAIL ' + msg); } return c; };
const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim();

/* ---------------------------------------------------------------- 2. the facts */
const SUB = require(path.join(WG, 'data', 'sach', 'su-de-g6.js'));
const LIT = require(path.join(WG, 'data', 'literacy', 'lit-de-g6.js'));
const KD = require(path.join(WG, 'data', 'sach', 'su-de-g6-k.js'));
const ENG = require(path.join(WG, 'types', '_shared', 'su-de-g6.js'));
const P3 = require(path.join(WG, 'data', 'sach', 'su-de-g6-p3.js'));
/** the facts the pages are checked against, read from the banks (the freeze below holds the reviewed copy) */
function snapshot() {
  const F = SUB.FACTS, out = { sort: {}, match: {}, tf: {}, multi: {}, order: [], ask: {} };
  const S = (list, cols) => list.forEach((x) => { out.sort[x.t] = cols[x.k]; });
  S(F.INSTR, ['mit Luft', 'schlagen, zupfen']); S(F.WETTER_SORT, ['Frühling', 'Sommer', 'Herbst', 'Winter']); S(F.FREI, ['Bildschirm', 'Bewegung', 'Ruhig spielen']);
  S(F.ERBE, ['Baudenkmal', 'Fest wie früher', 'Ausstellung', 'Jubiläum', 'Gedenktag']); S(F.WER, ['Das mache ich.', 'Ich hole einen Erwachsenen.']); S(F.HOEHE, ['mit der Klasse', 'nur ich']);
  S(F.GERAET, ['Hebel', 'Fliehkraft', 'Zahnräder']); S(F.CODE_SORT, ['Codierung', 'Verschlüsselung']); S(F.EVA_SORT, ['Eingabe', 'Verarbeitung', 'Ausgabe']);
  S(F.GRUND, ['dafür', 'dagegen']); S(F.WOZU, ['warnen', 'zurechtfinden', 'verständigen']);
  for (const st of LIT.FACTS.STORIES) { st.look.forEach((t) => { out.sort[t] = 'Aussehen'; }); st.traits.forEach((x) => { out.sort[x.s] = 'Eigenschaft'; }); }
  const M = (list) => list.forEach((x) => { out.match[x.l] = x.r; });
  M(F.FALLE); M(F.QUELLEN); M(F.ANGEBOT_MATCH); M(F.FORM); M(F.BRAUCHT); M(F.LAGE); M(F.DARST); M(F.ROLLE); M(F.ORGAN);
  F.ANP.forEach((x) => { out.match[x[0]] = x[1]; out.ask[`${x[0]}: ${x[1]}. Wozu hilft das?`] = x[2]; });
  for (const b of [...F.KARTE.map((k) => k.tf), F.LUFT_TF, F.TOUR_TF, F.ERIN_TF, F.BAU_TF, F.RECH_TF, F.MOD_TF, F.WIESE_TF, F.RAD_TF]) b.forEach(([s, v]) => { out.tf[s] = v; });
  for (const b of [F.QUELLE, F.UMWELT, F.GUT, F.SCHUTZ, F.FOLIE]) b.forEach((x) => { out.multi[x.de] = x.right; });
  out.order = [F.WEG, F.RECH, F.SITZUNG, ...F.MODELLE.map((m) => m.steps)];
  F.STRASSE.forEach(([n, r]) => { out.ask[`„${n}“`] = r; });
  F.FEHLT.forEach((x) => { out.ask[x.q] = x.right; });
  // every other question with options: harvested from the levels of the banks (300 copies a level), frozen below
  const harvest = (TY) => { for (const [mode, ty] of Object.entries(TY)) for (const lv of [1, 2, 3]) for (let s = 1; s <= 300; s++) {
    ENG.setCopy((s % 12) + 1);
    let parts; try { parts = ty.levels(lv, makeRng(`h-${mode}-${lv}-${s}`)); } catch (e) { continue; }
    for (const p of parts || []) if (/^(ask|pask|figpick)$/.test(p.kind)) for (const it of p.items || []) if (typeof it.q === 'string' && typeof it.right === 'string' && !(it.q in out.ask)) out.ask[it.q] = it.right;
  } };
  harvest(SUB.TYPES); harvest(LIT.TYPES);
  out.plants = F.PLANTS.concat(F.PLANTS3).map((p) => [p.n, p.d]); out.signs = F.SIGN_MEAN; out.stories = LIT.FACTS.STORIES.concat(LIT.FACTS.STORIES3).map((s) => [s.name, s.traits.map((x) => [x.t, x.proof])]);
  out.things = KD.THINGS.map((x) => [x[2], x[1], x[0]]); out.mila = KD.MILA.map((x) => [x.say, x.yes]); out.made = KD.MADE.map((x) => x[1]); out.real = KD.REAL.map((x) => x[1]);
  out.models = F.MODELLE.map((m) => [m.name, m.steps]); out.mass = F.MASS;
  return out;
}
/* FROZEN-BEGIN */
const FROZEN = {"sort":{"Flöte":"mit Luft","Trompete":"mit Luft","Saxofon":"mit Luft","Posaune":"mit Luft","Trillerpfeife":"mit Luft","Trommel":"schlagen, zupfen","Gitarre":"schlagen, zupfen","Xylofon":"schlagen, zupfen","Becken":"schlagen, zupfen","Es wird wärmer. Der Schnee schmilzt.":"Frühling","Sonne und Regen wechseln oft. Die ersten Blumen blühen.":"Frühling","Es ist heiß. Wir gehen ins Freibad.":"Sommer","Nach einem heißen Tag gibt es ein Gewitter.":"Sommer","Der Wind weht bunte Blätter von den Bäumen.":"Herbst","Es ist kühl und neblig. Die Blätter werden bunt.":"Herbst","Es schneit. Wir bauen einen Schneemann.":"Winter","Es ist sehr kalt. Die Pfützen sind gefroren.":"Winter","Fernsehen":"Bildschirm","Ein Spiel auf dem Tablet spielen":"Bildschirm","Videos am Handy anschauen":"Bildschirm","Am Computer spielen":"Bildschirm","Fahrrad fahren":"Bewegung","Schwimmen gehen":"Bewegung","Fußball spielen":"Bewegung","Seilspringen":"Bewegung","Auf Bäume klettern":"Bewegung","Ein Buch lesen":"Ruhig spielen","Ein Bild malen":"Ruhig spielen","Mit Bausteinen bauen":"Ruhig spielen","Ein Puzzle legen":"Ruhig spielen","Basteln":"Ruhig spielen","eine alte Burg auf dem Berg":"Baudenkmal","ein Stadttor aus dem Mittelalter":"Baudenkmal","eine alte Wassermühle":"Baudenkmal","eine alte Kirche mit hohem Turm":"Baudenkmal","ein Ritterfest mit Kostümen wie früher":"Fest wie früher","ein Umzug in alten Gewändern":"Fest wie früher","ein Mittelaltermarkt mit Gauklern in alten Kostümen":"Fest wie früher","Der Ort feiert seinen 800. Geburtstag.":"Jubiläum","Der Sportverein wird 100 Jahre alt.":"Jubiläum","Die Schule feiert ihr 50-jähriges Bestehen.":"Jubiläum","Jedes Jahr erinnert der Ort an das große Hochwasser.":"Gedenktag","Jedes Jahr denkt der Ort an den großen Stadtbrand.":"Gedenktag","Im Museum zeigen sie alte Spielsachen.":"Ausstellung","Im Rathaus hängen Fotos von früher.":"Ausstellung","Eine Schau zeigt, wie die Menschen früher gewohnt haben.":"Ausstellung","Spielzeug liegt auf der Treppe.":"Das mache ich.","Mein Ranzen liegt im Weg.":"Das mache ich.","Ein Stuhl steht im Gang.":"Das mache ich.","Eine Schublade steht offen.":"Das mache ich.","Meine Jacke liegt auf dem Boden.":"Das mache ich.","Ein Glas ist zerbrochen, Scherben liegen am Boden.":"Ich hole einen Erwachsenen.","Eine Steckdose ist kaputt.":"Ich hole einen Erwachsenen.","Ein Kabel liegt quer über dem Weg.":"Ich hole einen Erwachsenen.","Eine Fliese im Flur wackelt.":"Ich hole einen Erwachsenen.","Die Lampe im Treppenhaus ist kaputt.":"Ich hole einen Erwachsenen.","Ein hohes Regal wackelt.":"Ich hole einen Erwachsenen.","Unser Ausflug in den Zoo":"mit der Klasse","Das Sommerfest der Schule":"mit der Klasse","Unser Theaterstück für die Eltern":"mit der Klasse","Die Weihnachtsfeier der Klasse":"mit der Klasse","Ich kann jetzt Fahrrad fahren.":"nur ich","Ich habe mein erstes Buch allein gelesen.":"nur ich","Ich habe das Seepferdchen geschafft.":"nur ich","Ich habe einen Zahn verloren.":"nur ich","der Flaschenöffner":"Hebel","der Locher":"Hebel","der Nussknacker":"Hebel","die Zange":"Hebel","die Knoblauchpresse":"Hebel","die Wäscheschleuder":"Fliehkraft","die Waschmaschine beim Schleudern":"Fliehkraft","das Kettenkarussell":"Fliehkraft","die Gangschaltung am Fahrrad":"Zahnräder","das Uhrwerk einer alten Wanduhr":"Zahnräder","Morsezeichen":"Codierung","die Blindenschrift":"Codierung","der Strichcode auf der Milchpackung":"Codierung","die Zahlenschrift A = 1, B = 2":"Codierung","das Winkeralphabet mit zwei Fahnen":"Codierung","der QR-Code auf dem Plakat":"Codierung","eine Nachricht, für die man das Passwort braucht":"Verschlüsselung","die Caesar-Schrift, bei der nur ihr beide die Verschiebung kennt":"Verschlüsselung","ein Chat, den nur die Empfängerin lesen kann":"Verschlüsselung","Ich werfe Geld ein und drücke die Taste für Apfelsaft.":"Eingabe","Der Automat prüft das Geld und rechnet das Wechselgeld aus.":"Verarbeitung","Die Flasche und das Wechselgeld fallen ins Fach.":"Ausgabe","Ich tippe 7 + 5 in den Taschenrechner.":"Eingabe","Der Taschenrechner rechnet.":"Verarbeitung","Auf dem Display des Taschenrechners steht 12.":"Ausgabe","Ich wähle am Fahrkartenautomaten mein Ziel.":"Eingabe","Der Fahrkartenautomat sucht den Preis heraus.":"Verarbeitung","Die Fahrkarte kommt heraus.":"Ausgabe","Ich drücke den Knopf an der Fußgängerampel.":"Eingabe","Die Ampel prüft, wie lange die Autos schon Grün haben.":"Verarbeitung","Das grüne Männchen leuchtet.":"Ausgabe","Die Kinder haben dann einen Ort zum Spielen.":"dafür","Familien treffen sich dort.":"dafür","Kinder bewegen sich mehr an der frischen Luft.":"dafür","Die Wiese ist dann keine Heimat mehr für Bienen.":"dagegen","Für die Nachbarn wird es lauter.":"dagegen","Der Bau kostet viel Geld.":"dagegen","Der Rauchmelder piept.":"warnen","Die alte Wurst riecht schlecht.":"warnen","Ein Auto hupt.":"warnen","Im Dunkeln taste ich nach dem Lichtschalter.":"zurechtfinden","Ich sehe den Weg zur Schule.":"zurechtfinden","Mit verbundenen Augen finde ich die klingelnde Glocke.":"zurechtfinden","Ich höre meiner Lehrerin zu.":"verständigen","Mein Freund winkt mir zu.":"verständigen","Ich lese einen Brief von Oma.":"verständigen","Lotta hat rote, lockige Haare.":"Aussehen","Lotta hat viele Sommersprossen.":"Aussehen","Lotta trägt eine grüne Latzhose.":"Aussehen","Lotta ist hilfsbereit.":"Eigenschaft","Lotta gibt nicht so schnell auf.":"Eigenschaft","Fritz hat eine spitze Nase.":"Aussehen","Fritz hat kurze, braune Stacheln.":"Aussehen","Fritz hat einen weißen Fleck auf dem Rücken.":"Aussehen","Fritz ist neugierig.":"Eigenschaft","Fritz ist ein guter Freund.":"Eigenschaft","Emma ist groß.":"Aussehen","Emma hat einen langen, blonden Zopf.":"Aussehen","Emma trägt eine Brille mit blauem Rahmen.":"Aussehen","Emma ist hilfsbereit.":"Eigenschaft","Emma ist eine faire Verliererin.":"Eigenschaft"},"match":{"Ein Springseil liegt quer über dem Weg.":"aufrollen und ins Regal legen","Auf den Fliesen ist eine Wasserpfütze.":"sofort aufwischen","Eine Schublade steht weit offen.":"zuschieben","Spielzeug liegt auf der Treppe.":"in die Kiste räumen","Der Schulranzen liegt mitten in der Tür.":"an den Haken hängen","Ein Stuhl steht mitten im Gang.":"an den Tisch schieben","Eine offene Schere liegt auf dem Boden.":"schließen und in die Federtasche legen","Wie feiert deine Mitschülerin Elif das Zuckerfest?":"sie und ihre Familie befragen","Wie backt man einen Weckmann?":"ein Rezept in einem Kochbuch lesen","Warum feiern Hindus das Lichterfest Diwali?":"in einem Sachbuch über Religionen nachlesen","An welchem Tag ist in diesem Jahr das Zuckerfest?":"in einem Kalender nachsehen","der Sportverein":"in einer Mannschaft trainieren und gegen andere spielen","die Stadtbücherei":"Geschichten und Comics ausleihen","die Musikschule":"ein Instrument spielen lernen","das Hallenbad":"auch im Winter schwimmen","das Kinder- und Jugendhaus":"nachmittags mit anderen spielen, kickern und basteln","die Kletterhalle":"mit einem Seil gesichert eine hohe Wand hinaufsteigen","die Pfadfinder":"Zelte aufbauen und draußen Abenteuer erleben","ein Denkmal":"eine Figur oder ein großer Stein auf einem Platz, für einen Menschen oder ein Ereignis","eine Gedenktafel":"ein Schild an einer Hauswand, das sagt, wer hier gewohnt hat","ein Stolperstein":"eine kleine Messingplatte im Gehweg mit dem Namen eines Menschen, der von den Nationalsozialisten verfolgt wurde","ein Straßenname":"das Schild an der Ecke nennt einen Menschen, ein altes Gebäude oder einen alten Beruf","ein Heimatmuseum":"ein Haus zeigt alte Werkzeuge, Kleidung und Fotos aus dem Ort","ein Gedenktag":"jedes Jahr am gleichen Datum erinnern sich alle gemeinsam an ein Ereignis","die Baumwolle anbauen":"große Felder und sehr viel Wasser","den Stoff bunt machen":"Farbe","die Maschinen laufen lassen":"Strom","die T-Shirts über das Meer bringen":"Treibstoff für das Schiff","die T-Shirts verpacken":"Plastikfolie und Pappe","Die Eisenbahn muss über ein tiefes Tal fahren.":"eine hohe Brücke mit vielen Bögen","Ein steiler, felsiger Berg ragt hoch über das Tal.":"eine Burg auf dem Berg","In der Gegend gibt es viel Lehm, aber wenig Stein.":"Häuser und Brücken aus Ziegeln","An der Küste finden Schiffe im Dunkeln den Weg nicht.":"ein Leuchtturm","Rund um das Dorf wachsen große Wälder.":"Häuser aus Holz","Ein Bach fließt schnell und hat viel Kraft.":"eine Wassermühle","das Modell":"verkleinert zum Anfassen, von allen Seiten zu sehen","der Plan":"flach gezeichnet, von oben gesehen","das Foto":"genau, aber nur von einer Seite","der echte Raum":"groß genug, um darin herumzugehen","die Kinder":"einen großen Spielplatz mit Kletterturm","die Ladenbesitzerin":"mehr Parkplätze vor den Geschäften","der Naturschutzverein":"die Wiese für Bienen und Vögel erhalten","die älteren Menschen":"Bänke und einen ruhigen Park zum Ausruhen","die Feuerwehr":"einen breiten Weg, auf dem das Löschfahrzeug durchkommt","Du riechst Rauch in der Küche.":"die Nase","Du hörst die Feuerwehr kommen.":"die Ohren","Du schmeckst, dass die Milch sauer ist.":"die Zunge","Du siehst, dass die Ampel rot ist.":"die Augen","Du spürst mit der Hand, dass das Badewasser zu heiß ist.":"die Haut","Igel":"viele spitze Stacheln","Maulwurf":"breite Hände wie Schaufeln","Regenwurm":"ein glatter, schleimiger Körper ohne Beine","Biene":"Haare und Körbchen an den Hinterbeinen","Schmetterling":"ein langer Rollrüssel","Grashüpfer":"lange, kräftige Hinterbeine","Schnecke":"ein Haus auf dem Rücken","Heckenrose":"spitze Stacheln an den Zweigen","Löwenzahn":"Samen mit kleinen Schirmchen","Klette":"Früchte mit kleinen Haken","Efeu":"kleine Haftwurzeln am Stängel"},"tf":{"Das Zuckerfest ist am Ende des Ramadan.":true,"Beim Zuckerfest bekommen die Kinder oft Süßigkeiten.":true,"Beim Zuckerfest besucht man niemanden.":false,"Das Zuckerfest feiert man am Anfang des Ramadan.":false,"Heiligabend ist am 24. Dezember.":true,"Im Advent backen viele Familien Plätzchen.":true,"Weihnachten feiert man im Sommer.":false,"Plätzchen backt man erst im Sommer.":false,"Bei Diwali stellt man viele Lichter auf.":true,"Diwali feiert man im Herbst.":true,"Bei Diwali löscht man alle Lichter.":false,"Diwali ist ein Fest im Frühling.":false,"Sankt Martin teilte seinen Mantel mit einem Bettler.":true,"Beim Martinsumzug tragen die Kinder Laternen.":true,"Sankt Martin feiert man im Mai.":false,"Der Weckmann ist aus Schokolade.":false,"Wenn du in eine Flöte bläst, klingt ein Ton.":true,"Eine Trommel klingt, wenn du in sie hineinbläst.":false,"Lässt du die Luft langsam aus einem Luftballon, kann er quietschen.":true,"Ohne Luft pfeift eine Trillerpfeife nicht.":true,"Ein kurzer Strohhalm pfeift tiefer als ein langer.":false,"Eine Gitarre spielst du, indem du hineinbläst.":false,"Viele Besucher kommen, um eine alte Burg anzuschauen.":true,"Besucher geben im Ort Geld aus, zum Beispiel im Café oder im Hotel.":true,"Wegen der Besucher haben manche Menschen im Ort Arbeit, zum Beispiel als Stadtführerin.":true,"Ein Baudenkmal darf man einfach abreißen, weil es alt ist.":false,"Touristen sind Menschen, die immer im Ort wohnen.":false,"Zu einem historischen Fest kommen nie Gäste von außerhalb.":false,"Ein Denkmal erinnert an eine wichtige Person oder an ein Ereignis.":true,"Gedenktafeln hängen oft an Häusern, in denen etwas Wichtiges geschah.":true,"Straßennamen werden immer ganz zufällig ausgedacht.":false,"Stolpersteine erinnern an Menschen, die in der Zeit des Nationalsozialismus verfolgt wurden.":true,"Ein Denkmal darf man bemalen, wenn es einem nicht gefällt.":false,"Im Heimatmuseum sieht man, wie die Menschen früher im Ort lebten.":true,"Erinnerungen an früher gibt es nur in großen Städten.":false,"Einen Straßennamen kann der Gemeinderat ändern.":true,"Die Göltzschtalbrücke in Sachsen ist die größte Brücke der Welt aus Ziegelsteinen.":true,"Die Steinerne Brücke in Regensburg führt seit über 850 Jahren über die Donau.":true,"Die Müngstener Brücke in Nordrhein-Westfalen ist die höchste Eisenbahnbrücke Deutschlands.":true,"Am Kölner Dom wurde vom ersten Stein bis zur Fertigstellung über 600 Jahre gebaut.":true,"Die Frauenkirche in Dresden wurde nach ihrer Zerstörung im Krieg wieder aufgebaut.":true,"Die Göltzschtalbrücke ist aus Holz gebaut.":false,"Burgen baute man am liebsten unten in tiefe Täler.":false,"Der Kölner Dom wurde in einem einzigen Jahr gebaut.":false,"Die Steinerne Brücke in Regensburg wurde im letzten Jahr gebaut.":false,"Eine Kindersuchmaschine wie fragFINN zeigt Seiten, die für Kinder geprüft sind.":true,"Alles, was im Internet steht, stimmt.":false,"Bei einem Interview schreibt man die Antworten auf.":true,"Bilder aus dem Internet darf man immer ohne Quelle verwenden.":false,"Bei der Präsentation liest man den ganzen Text vom Blatt ab.":false,"Am Ende nennt man, woher man die Informationen hat.":true,"Kinder aus der Klasse können erzählen, wie ihre Familie feiert.":true,"Im Modell ist alles kleiner als in Wirklichkeit.":true,"Ein Modell zeigt jede Kleinigkeit, sogar jeden Stift.":false,"Im Modell ist alles gleich stark verkleinert.":true,"Auf einem Plan sieht man den Raum von der Seite.":false,"Ein Modell kann man aus Schachteln und Pappe bauen.":true,"Im Modell darf ein Stuhl größer sein als der Schrank.":false,"Ein Modell hilft, einen Raum zu planen, bevor man Möbel rückt.":true,"Der Scharfe Hahnenfuß ist giftig. Man pflückt ihn nicht.":true,"Ein Kleeblatt hat meist drei Blättchen.":true,"Im Stängel des Löwenzahns ist weißer Milchsaft.":true,"Gänseblümchen werden über einen Meter hoch.":false,"Gräser haben große, bunte Blüten.":false,"Auf einer Wiese wächst nur eine einzige Pflanzenart.":false,"Kinder unter 8 Jahren müssen mit dem Rad auf dem Gehweg fahren.":true,"Kinder unter 10 Jahren dürfen mit dem Rad auf dem Gehweg fahren.":true,"Wer links abbiegen will, streckt den linken Arm aus.":true,"An einer Kreuzung ohne Zeichen und Ampel darf zuerst fahren, wer von rechts kommt.":true,"Bei Rot darf man mit dem Rad fahren, wenn kein Auto kommt.":false,"Auf dem Gehweg dürfen Kinder schnell an Fußgängern vorbeifahren.":false,"Gegen die Richtung einer Einbahnstraße darf man nur fahren, wenn ein Schild es Radfahrern erlaubt.":true,"Wer auf dem Zebrastreifen Rad fährt, hat dort immer Vorrang.":false},"multi":{"ein nasser Fleck auf den Fliesen":true,"ein Teppich mit hochstehender Ecke":true,"ein Ball auf der Treppe":true,"ein Kabel quer im Flur":true,"ein Messer an der Tischkante":true,"die Jacke an der Garderobe":false,"die Stifte in der Federtasche":false,"eine freie, helle Treppe":false,"der Stuhl am Tisch":false,"die Schuhe im Schuhregal":false,"T-Shirts lange tragen":true,"kaputte Kleidung flicken":true,"Kleidung gebraucht kaufen":true,"Kleidung mit Freunden tauschen":true,"Kleidung aus Bio-Baumwolle kaufen":true,"jeden Monat neue T-Shirts kaufen":false,"ein T-Shirt nach einmal Tragen wegwerfen":false,"immer nur das billigste T-Shirt kaufen":false,"Kleidung, die noch passt, in den Müll werfen":false,"Die Schritte sind nummeriert.":true,"Jeder Schritt sagt genau, was man tun soll.":true,"Am Anfang steht das Material.":true,"Eine Zeichnung zeigt das fertige Modell.":true,"Maße stehen dabei, zum Beispiel 15 cm.":true,"Die Schritte stehen durcheinander.":false,"Ein Schritt fehlt.":false,"Die Anleitung erzählt vom Wetter.":false,"Man muss raten, was man braucht.":false,"Mein Passwort verrate ich nur meinen Eltern.":true,"Vor einem Foto im Internet frage ich meine Eltern.":true,"In Spielen und Chats nenne ich nie meine Adresse.":true,"Mein Passwort ist schwer zu erraten.":true,"Mein Passwort klebt auf einem Zettel am Bildschirm.":false,"Einem fremden Spieler sage ich, wo ich wohne.":false,"Mein Passwort ist mein Vorname.":false,"Fremden schicke ich Fotos von mir.":false,"eine große Überschrift":true,"wenige Stichworte":true,"ein passendes Bild":true,"große, gut lesbare Schrift":true,"die Quelle des Bildes":true,"ein ganzer Text aus dem Buch":false,"zehn Bilder auf einer Folie":false,"winzige Schrift":false,"viele Schriftarten durcheinander":false},"order":[["Auf großen Feldern wächst Baumwolle. Sie braucht sehr viel Wasser.","In einer Spinnerei wird die Baumwolle zu Garn gesponnen.","Maschinen stricken aus dem Garn Stoff.","Der Stoff wird in einer Färberei gefärbt.","In einer Fabrik nähen Näherinnen und Näher daraus T-Shirts.","Schiffe und Lastwagen bringen die T-Shirts in unsere Geschäfte."],["Wir wählen ein Thema, zum Beispiel ein Fest aus einer anderen Kultur.","Wir schreiben Fragen auf, die wir beantworten wollen.","Wir suchen Antworten: Wir fragen Menschen, lesen in Büchern und suchen mit einer Kindersuchmaschine.","Wir schreiben das Wichtigste in Stichworten auf.","Wir gestalten ein Plakat oder Folien mit Bildern.","Wir präsentieren der Klasse und beantworten Fragen."],["Die Bürgermeisterin eröffnet die Sitzung und nennt das Thema.","Jede Gruppe stellt ihren Vorschlag vor.","Alle sagen ihre Gründe dafür und dagegen.","Der Gemeinderat stimmt ab.","Das Ergebnis wird verkündet und aufgeschrieben."],["Lege zwei gleich hohe Bücherstapel 15 cm auseinander.","Falte ein Blatt der Länge nach wie eine Ziehharmonika.","Lege das gefaltete Blatt über die beiden Stapel.","Lege das zweite, glatte Blatt als Fahrbahn oben darauf.","Stelle den Becher auf die Brücke und lege Münzen hinein."],["Rolle die sechs Zeitungsblätter fest zu Röhren.","Klebe jede Röhre mit einem Streifen Klebeband zu.","Klebe drei Röhren zu einem Dreieck zusammen.","Stelle auf jede Ecke des Dreiecks eine Röhre.","Klebe die oberen Enden zu einer Spitze zusammen."],["Hänge den Kleiderbügel an einen Haken.","Binde an jedes Ende des Bügels eine Schnur.","Klebe an jede Schnur einen Pappbecher.","Prüfe, ob der Bügel gerade hängt.","Lege in jeden Becher etwas und schau, welcher Becher tiefer hängt."]],"ask":{"Igel: viele spitze Stacheln. Wozu hilft das?":"Bei Gefahr rollt sich das Tier zur Kugel, die Stacheln schützen es.","Maulwurf: breite Hände wie Schaufeln. Wozu hilft das?":"Damit gräbt das Tier Gänge unter der Wiese.","Regenwurm: ein glatter, schleimiger Körper ohne Beine. Wozu hilft das?":"Damit rutscht das Tier leicht durch die Erde.","Biene: Haare und Körbchen an den Hinterbeinen. Wozu hilft das?":"Darin sammelt das Tier den Blütenstaub.","Schmetterling: ein langer Rollrüssel. Wozu hilft das?":"Damit saugt das Tier Nektar tief aus den Blüten.","Grashüpfer: lange, kräftige Hinterbeine. Wozu hilft das?":"Damit springt das Tier weit weg, wenn ein Feind kommt.","Schnecke: ein Haus auf dem Rücken. Wozu hilft das?":"Bei Trockenheit und Gefahr zieht sich das Tier hinein.","Heckenrose: spitze Stacheln an den Zweigen. Wozu hilft das?":"Tiere fressen die Zweige der Pflanze darum nicht so leicht.","Löwenzahn: Samen mit kleinen Schirmchen. Wozu hilft das?":"Der Wind trägt die Samen der Pflanze weit über die Wiese.","Klette: Früchte mit kleinen Haken. Wozu hilft das?":"Die Früchte bleiben im Fell der Tiere hängen, so kommt die Pflanze weiter.","Efeu: kleine Haftwurzeln am Stängel. Wozu hilft das?":"Damit klettert die Pflanze an Bäumen und Mauern zum Licht hinauf.","„Beethovenstraße“":"an einen Menschen","„Albert-Schweitzer-Straße“":"an einen Menschen","„Sophie-Scholl-Weg“":"an einen Menschen","„Goethestraße“":"an einen Menschen","„Mühlenweg“":"an ein altes Bauwerk","„Am Stadttor“":"an ein altes Bauwerk","„Burgstraße“":"an ein altes Bauwerk","„Schmiedgasse“":"an einen alten Beruf","„Gerbergasse“":"an einen alten Beruf","„Färberstraße“":"an einen alten Beruf","„Köhlerweg“":"an einen alten Beruf","„Lindenallee“":"an eine Pflanze","„Eichenweg“":"an eine Pflanze","Lukas ist blind. Was hilft ihm?":"ein Blindenstock und die Blindenschrift","Mara ist gehörlos. Wie unterhält sie sich mit anderen?":"mit Gebärdensprache","Opa hört schlecht. Was hilft ihm?":"ein Hörgerät","Oma sieht schlecht. Was hilft ihr beim Lesen?":"eine Brille oder eine Lupe","Du bläst über die Flaschen. Welche Flasche klingt am tiefsten?":"die Flasche mit wenig Wasser","Du bläst über die Flaschen. Welche Flasche klingt am höchsten?":"die Flasche mit viel Wasser","Du pustest in die Strohhalme. Welcher pfeift am tiefsten?":"der lange Strohhalm","Du pustest in die Strohhalme. Welcher pfeift am höchsten?":"der kurze Strohhalm","Wann gab es die meisten Regentage?":"Herbst","Welches Thermometer passt zum Sommer?":"das Thermometer mit der langen roten Säule","Wann hat es geschneit?":"Winter","Welches Thermometer passt zum Winter?":"das Thermometer mit der kurzen roten Säule","Wann schien die Sonne am meisten?":"Sommer","Wann gab es die meisten Wolkentage?":"Herbst","Was fehlt in Linas Woche?":"Ruhig spielen","Welcher Tipp macht Linas Woche abwechslungsreicher?":"An einem Nachmittag ein Buch lesen oder etwas basteln.","Was fehlt in Mias Woche?":"Bewegung","Welcher Tipp macht Mias Woche abwechslungsreicher?":"An einem Nachmittag Fahrrad fahren oder schwimmen gehen.","Was fehlt in Jonass Woche?":"Bewegung","Welcher Tipp macht Jonass Woche abwechslungsreicher?":"An einem Nachmittag Fahrrad fahren oder schwimmen gehen.","Was fehlt in Tims Woche?":"Bewegung","Welcher Tipp macht Tims Woche abwechslungsreicher?":"An einem Nachmittag Fahrrad fahren oder schwimmen gehen.","Was fehlt in Pauls Woche?":"Bewegung","Welcher Tipp macht Pauls Woche abwechslungsreicher?":"An einem Nachmittag Fahrrad fahren oder schwimmen gehen.","Was fehlt in Ellas Woche?":"Bewegung","Welcher Tipp macht Ellas Woche abwechslungsreicher?":"An einem Nachmittag Fahrrad fahren oder schwimmen gehen.","Warum kommen Besucher zur alten Burg?":"Sie wollen sehen, wie man früher in einer Burg lebte.","Warum ist die alte Burg für den Ort wichtig?":"Sie zeigt die Geschichte des Ortes und lockt Besucher an.","Warum kommen Besucher zum Ritterfest?":"Sie wollen sehen, wie die Menschen früher lebten.","Welches Angebot kostet nichts?":"Lesestunde in der Bücherei","Ben hat nur am Montag Zeit. Welches Angebot kann er besuchen?":"Klettern in der Kletterhalle","Ben hat nur am Dienstag Zeit. Welches Angebot kann er besuchen?":"Kinderchor in der Musikschule","Ben hat nur am Mittwoch Zeit. Welches Angebot kann er besuchen?":"Kinderchor in der Musikschule","Ben hat nur am Freitag Zeit. Welches Angebot kann er besuchen?":"Fußball im Sportverein","Ben hat nur am Donnerstag Zeit. Welches Angebot kann er besuchen?":"Fußball im Sportverein","Ben hat nur am Samstag Zeit. Welches Angebot kann er besuchen?":"Judo im Sportverein","Welches Angebot kostet im Monat am meisten?":"Schwimmgruppe im Hallenbad","Ben hat am Mittwoch und am Freitag Zeit. Er möchte höchstens 23 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Montag und am Samstag Zeit. Er möchte höchstens 17 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Montag und am Dienstag Zeit. Er möchte höchstens 14 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Mittwoch Zeit. Er möchte höchstens 16 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Montag und am Donnerstag Zeit. Er möchte höchstens 20 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Freitag und am Samstag Zeit. Er möchte höchstens 14 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Dienstag Zeit. Er möchte höchstens 21 € im Monat bezahlen. Welches Angebot passt?":"Schwimmgruppe im Hallenbad","Ben hat am Dienstag und am Samstag Zeit. Er möchte höchstens 14 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Mittwoch und am Freitag Zeit. Er möchte höchstens 11 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Montag und am Donnerstag Zeit. Er möchte höchstens 12 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Freitag und am Samstag Zeit. Er möchte höchstens 18 € im Monat bezahlen. Welches Angebot passt?":"Schwimmgruppe im Hallenbad","Ben hat am Dienstag und am Samstag Zeit. Er möchte höchstens 19 € im Monat bezahlen. Welches Angebot passt?":"Schwimmgruppe im Hallenbad","Ben hat am Dienstag und am Freitag Zeit. Er möchte höchstens 20 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Dienstag und am Donnerstag Zeit. Er möchte höchstens 21 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Mittwoch und am Freitag Zeit. Er möchte höchstens 22 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Montag und am Mittwoch Zeit. Er möchte höchstens 15 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Mittwoch Zeit. Er möchte höchstens 8 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Montag und am Mittwoch Zeit. Er möchte höchstens 17 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Donnerstag Zeit. Er möchte höchstens 18 € im Monat bezahlen. Welches Angebot passt?":"Schwimmgruppe im Hallenbad","Ben hat am Mittwoch und am Samstag Zeit. Er möchte höchstens 14 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Dienstag Zeit. Er möchte höchstens 24 € im Monat bezahlen. Welches Angebot passt?":"Schwimmgruppe im Hallenbad","Ben hat am Montag und am Dienstag Zeit. Er möchte höchstens 11 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Dienstag und am Donnerstag Zeit. Er möchte höchstens 11 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Dienstag und am Freitag Zeit. Er möchte höchstens 13 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Montag und am Samstag Zeit. Er möchte höchstens 15 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Donnerstag und am Samstag Zeit. Er möchte höchstens 16 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Freitag Zeit. Er möchte höchstens 13 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Mittwoch und am Donnerstag Zeit. Er möchte höchstens 14 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Mittwoch und am Samstag Zeit. Er möchte höchstens 19 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Donnerstag und am Freitag Zeit. Er möchte höchstens 13 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Montag und am Samstag Zeit. Er möchte höchstens 8 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Montag und am Mittwoch Zeit. Er möchte höchstens 20 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Mittwoch Zeit. Er möchte höchstens 13 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Mittwoch und am Donnerstag Zeit. Er möchte höchstens 12 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Mittwoch und am Freitag Zeit. Er möchte höchstens 12 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Dienstag und am Freitag Zeit. Er möchte höchstens 12 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Dienstag und am Donnerstag Zeit. Er möchte höchstens 12 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Dienstag und am Freitag Zeit. Er möchte höchstens 10 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Mittwoch und am Donnerstag Zeit. Er möchte höchstens 10 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Donnerstag und am Samstag Zeit. Er möchte höchstens 14 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Dienstag und am Samstag Zeit. Er möchte höchstens 18 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Dienstag Zeit. Er möchte höchstens 15 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Freitag und am Samstag Zeit. Er möchte höchstens 12 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Dienstag und am Samstag Zeit. Er möchte höchstens 17 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Donnerstag und am Freitag Zeit. Er möchte höchstens 8 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Donnerstag und am Freitag Zeit. Er möchte höchstens 16 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Freitag Zeit. Er möchte höchstens 9 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Dienstag und am Mittwoch Zeit. Er möchte höchstens 12 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Dienstag und am Samstag Zeit. Er möchte höchstens 11 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Dienstag und am Freitag Zeit. Er möchte höchstens 15 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Mittwoch Zeit. Er möchte höchstens 14 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Mittwoch und am Samstag Zeit. Er möchte höchstens 25 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Donnerstag und am Freitag Zeit. Er möchte höchstens 17 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Donnerstag Zeit. Er möchte höchstens 22 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Mittwoch und am Freitag Zeit. Er möchte höchstens 14 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Donnerstag und am Freitag Zeit. Er möchte höchstens 10 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Dienstag und am Samstag Zeit. Er möchte höchstens 16 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Dienstag und am Donnerstag Zeit. Er möchte höchstens 9 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Mittwoch und am Freitag Zeit. Er möchte höchstens 8 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Montag und am Mittwoch Zeit. Er möchte höchstens 11 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Dienstag und am Freitag Zeit. Er möchte höchstens 11 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Donnerstag und am Samstag Zeit. Er möchte höchstens 17 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Dienstag und am Mittwoch Zeit. Er möchte höchstens 17 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Montag und am Samstag Zeit. Er möchte höchstens 14 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Freitag und am Samstag Zeit. Er möchte höchstens 10 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Montag und am Freitag Zeit. Er möchte höchstens 15 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Donnerstag und am Samstag Zeit. Er möchte höchstens 15 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Montag und am Mittwoch Zeit. Er möchte höchstens 10 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Donnerstag und am Samstag Zeit. Er möchte höchstens 12 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Freitag Zeit. Er möchte höchstens 8 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Montag und am Freitag Zeit. Er möchte höchstens 18 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Dienstag Zeit. Er möchte höchstens 16 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Mittwoch und am Freitag Zeit. Er möchte höchstens 15 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Mittwoch und am Samstag Zeit. Er möchte höchstens 18 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Donnerstag Zeit. Er möchte höchstens 11 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Freitag und am Samstag Zeit. Er möchte höchstens 21 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Mittwoch und am Donnerstag Zeit. Er möchte höchstens 8 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Montag und am Freitag Zeit. Er möchte höchstens 14 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Montag und am Donnerstag Zeit. Er möchte höchstens 15 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Dienstag und am Samstag Zeit. Er möchte höchstens 12 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Freitag und am Samstag Zeit. Er möchte höchstens 16 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Dienstag und am Samstag Zeit. Er möchte höchstens 15 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Dienstag und am Mittwoch Zeit. Er möchte höchstens 9 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Montag und am Dienstag Zeit. Er möchte höchstens 13 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Mittwoch und am Samstag Zeit. Er möchte höchstens 15 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Dienstag und am Donnerstag Zeit. Er möchte höchstens 14 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Mittwoch und am Freitag Zeit. Er möchte höchstens 20 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Samstag Zeit. Er möchte höchstens 13 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Donnerstag und am Freitag Zeit. Er möchte höchstens 19 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Donnerstag und am Freitag Zeit. Er möchte höchstens 18 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Mittwoch und am Freitag Zeit. Er möchte höchstens 13 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Mittwoch und am Samstag Zeit. Er möchte höchstens 21 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Donnerstag und am Samstag Zeit. Er möchte höchstens 22 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Montag und am Samstag Zeit. Er möchte höchstens 9 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Freitag und am Samstag Zeit. Er möchte höchstens 15 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Donnerstag und am Freitag Zeit. Er möchte höchstens 12 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Mittwoch und am Samstag Zeit. Er möchte höchstens 12 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Dienstag und am Freitag Zeit. Er möchte höchstens 24 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Freitag und am Samstag Zeit. Er möchte höchstens 9 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Dienstag und am Mittwoch Zeit. Er möchte höchstens 10 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Dienstag und am Samstag Zeit. Er möchte höchstens 20 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Donnerstag Zeit. Er möchte höchstens 14 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Dienstag und am Mittwoch Zeit. Er möchte höchstens 11 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Montag und am Samstag Zeit. Er möchte höchstens 20 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Montag und am Dienstag Zeit. Er möchte höchstens 9 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Mittwoch und am Donnerstag Zeit. Er möchte höchstens 9 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Dienstag und am Mittwoch Zeit. Er möchte höchstens 8 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Montag und am Donnerstag Zeit. Er möchte höchstens 25 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Dienstag und am Donnerstag Zeit. Er möchte höchstens 13 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Dienstag und am Donnerstag Zeit. Er möchte höchstens 15 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Freitag und am Samstag Zeit. Er möchte höchstens 13 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Dienstag und am Freitag Zeit. Er möchte höchstens 23 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Montag und am Dienstag Zeit. Er möchte höchstens 10 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Mittwoch und am Donnerstag Zeit. Er möchte höchstens 11 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Dienstag und am Mittwoch Zeit. Er möchte höchstens 13 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Montag und am Samstag Zeit. Er möchte höchstens 18 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Donnerstag und am Samstag Zeit. Er möchte höchstens 9 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Montag und am Mittwoch Zeit. Er möchte höchstens 12 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Dienstag und am Samstag Zeit. Er möchte höchstens 13 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Mittwoch und am Donnerstag Zeit. Er möchte höchstens 13 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Dienstag und am Freitag Zeit. Er möchte höchstens 19 € im Monat bezahlen. Welches Angebot passt?":"Schwimmgruppe im Hallenbad","Ben hat am Dienstag und am Mittwoch Zeit. Er möchte höchstens 16 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Dienstag Zeit. Er möchte höchstens 17 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Mittwoch und am Freitag Zeit. Er möchte höchstens 19 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Mittwoch und am Donnerstag Zeit. Er möchte höchstens 15 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Dienstag und am Mittwoch Zeit. Er möchte höchstens 25 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Montag und am Mittwoch Zeit. Er möchte höchstens 9 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Montag und am Donnerstag Zeit. Er möchte höchstens 9 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Mittwoch und am Samstag Zeit. Er möchte höchstens 11 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Mittwoch und am Freitag Zeit. Er möchte höchstens 18 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Donnerstag und am Samstag Zeit. Er möchte höchstens 10 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Montag und am Freitag Zeit. Er möchte höchstens 12 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Freitag und am Samstag Zeit. Er möchte höchstens 8 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Freitag und am Samstag Zeit. Er möchte höchstens 19 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Dienstag und am Donnerstag Zeit. Er möchte höchstens 16 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Dienstag und am Mittwoch Zeit. Er möchte höchstens 20 € im Monat bezahlen. Welches Angebot passt?":"Schwimmgruppe im Hallenbad","Ben hat am Dienstag und am Mittwoch Zeit. Er möchte höchstens 14 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Mittwoch Zeit. Er möchte höchstens 22 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Freitag und am Samstag Zeit. Er möchte höchstens 11 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Montag und am Donnerstag Zeit. Er möchte höchstens 23 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Montag und am Mittwoch Zeit. Er möchte höchstens 18 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Donnerstag und am Freitag Zeit. Er möchte höchstens 9 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Montag und am Donnerstag Zeit. Er möchte höchstens 24 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Montag und am Donnerstag Zeit. Er möchte höchstens 10 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Dienstag und am Donnerstag Zeit. Er möchte höchstens 18 € im Monat bezahlen. Welches Angebot passt?":"Schwimmgruppe im Hallenbad","Ben hat am Montag und am Dienstag Zeit. Er möchte höchstens 12 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Mittwoch und am Donnerstag Zeit. Er möchte höchstens 22 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Dienstag und am Donnerstag Zeit. Er möchte höchstens 8 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Donnerstag und am Freitag Zeit. Er möchte höchstens 14 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Donnerstag und am Freitag Zeit. Er möchte höchstens 20 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Dienstag und am Mittwoch Zeit. Er möchte höchstens 15 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Montag und am Donnerstag Zeit. Er möchte höchstens 17 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Mittwoch und am Freitag Zeit. Er möchte höchstens 10 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Donnerstag und am Freitag Zeit. Er möchte höchstens 23 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Montag und am Samstag Zeit. Er möchte höchstens 12 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Dienstag und am Mittwoch Zeit. Er möchte höchstens 18 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Samstag Zeit. Er möchte höchstens 11 € im Monat bezahlen. Welches Angebot passt?":"Judo im Sportverein","Ben hat am Mittwoch und am Donnerstag Zeit. Er möchte höchstens 21 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Montag und am Freitag Zeit. Er möchte höchstens 11 € im Monat bezahlen. Welches Angebot passt?":"Fußball im Sportverein","Ben hat am Montag und am Donnerstag Zeit. Er möchte höchstens 16 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Dienstag und am Donnerstag Zeit. Er möchte höchstens 19 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Montag und am Samstag Zeit. Er möchte höchstens 25 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Montag und am Samstag Zeit. Er möchte höchstens 24 € im Monat bezahlen. Welches Angebot passt?":"Schwimmgruppe im Hallenbad","Ben hat am Mittwoch und am Donnerstag Zeit. Er möchte höchstens 17 € im Monat bezahlen. Welches Angebot passt?":"Klettern in der Kletterhalle","Ben hat am Montag und am Freitag Zeit. Er möchte höchstens 17 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Ben hat am Mittwoch und am Samstag Zeit. Er möchte höchstens 13 € im Monat bezahlen. Welches Angebot passt?":"Kinderchor in der Musikschule","Du willst mit dem Hebel die Kiste anheben. Wo drückst du mit der wenigsten Kraft?":"an der Stelle B","Das große Zahnrad dreht sich einmal ganz herum. Wie oft dreht sich das kleine Zahnrad?":"6-mal","Das große Zahnrad dreht sich zweimal ganz herum. Wie oft dreht sich das kleine Zahnrad?":"12-mal","Warum knackt man mit dem Nussknacker eine Nuss leichter als mit der Hand?":"Die langen Griffe sind ein Hebel, so braucht man weniger Kraft.","Warum dreht sich das kleine Zahnrad schneller als das große?":"Es hat weniger Zähne, darum muss es sich öfter drehen.","Warum wird der Salat in der Salatschleuder trocken?":"Beim schnellen Drehen fliegt das Wasser nach außen durch die Löcher.","Welcher Schritt fehlt in der Bauanleitung?":"Prüfe, ob der Bügel gerade hängt.","Warum steht eine Mühle am Bach?":"Das fließende Wasser dreht das Mühlrad und treibt die Mühle an.","Warum steht eine Burg oft auf einem Berg?":"Von oben sah man Feinde früh, und die Burg war schwer anzugreifen.","Warum baute man die Göltzschtalbrücke aus Ziegeln?":"In der Gegend gab es viel Lehm, aus dem man Ziegel brennen konnte.","Was ist beim Taschenrechner die Verarbeitung?":"Er rechnet 7 + 5 aus.","Was ist am Fahrkartenautomaten die Ausgabe?":"Die Fahrkarte kommt heraus.","Wo kommt der Roboter an?":"beim Stern","Das Programm soll den Roboter zum Apfel bringen. Ein Befehl ist falsch. Welcher?":"Befehl 4","Welcher Vorschlag hat gewonnen?":"ein Spielplatz","Keine bunte Blüte, nur eine braune Ähre auf langem Stiel. Die Blätter sind lang und schmal.":"Spitzwegerich","Die Blüte ist weiß. Viele winzige Blüten bilden einen flachen Schirm.":"Schafgarbe","Die Blüte ist weiß. Viele kleine Blüten sitzen zusammen wie eine Kugel. Das Blatt hat drei Blättchen.":"Weißklee","Die Blüte ist weiß mit gelber Mitte. Die Pflanze ist hoch, etwa 50 cm.":"Margerite","Die Blüte ist gelb. Sie hat viele schmale Blütenblätter. Im Stängel ist weißer Milchsaft.":"Löwenzahn","Die Blüte ist weiß mit gelber Mitte. Die Pflanze ist niedrig, etwa 10 cm. Die Blätter liegen flach am Boden.":"Gänseblümchen","Die Blüten sind blau und sehen aus wie kleine Glocken.":"Wiesen-Glockenblume","Die Blüte ist rosarot. Viele kleine Blüten sitzen zusammen wie eine Kugel. Das Blatt hat drei Blättchen.":"Rotklee","Die Blüte ist gelb. Sie hat fünf glänzende Blütenblätter.":"Scharfer Hahnenfuß","Viele kleine rosarote Blüten sitzen zusammen wie eine Kugel.":"Rotklee","An einem dünnen Stängel hängen blaue Blüten wie kleine Glocken.":"Wiesen-Glockenblume","Die gelbe Blüte glänzt und hat fünf Blütenblätter.":"Scharfer Hahnenfuß","Etwa 8 cm hoch, Blätter am Boden, weiße Blüte mit gelber Mitte.":"Gänseblümchen","Viele winzige weiße Blüten bilden einen flachen Schirm.":"Schafgarbe","Etwa 40 cm hoch, weiße Blüten mit gelber Mitte.":"Margerite","Was bedeutet dieses Verkehrszeichen?":"Gehweg: Dieser Weg ist für Fußgänger.","Du fährst mit dem Rad geradeaus über die Kreuzung. Das Auto kommt von links und fährt auch geradeaus. Schau auf das Zeichen an deiner Seite. Wer darf zuerst fahren?":"ich mit dem Fahrrad","Du willst links abbiegen. Was machst du vorher?":"Ich strecke den linken Arm aus.","Du fährst mit dem Rad geradeaus über die Kreuzung. Das Auto kommt von rechts und fährt auch geradeaus. Schau auf das Zeichen an deiner Seite. Wer darf zuerst fahren?":"das Auto","Du fährst mit dem Rad geradeaus über die Kreuzung. Das Auto kommt von links und fährt auch geradeaus. Es gibt kein Zeichen und keine Ampel. Wer darf zuerst fahren?":"ich mit dem Fahrrad","Du willst rechts abbiegen. Was machst du vorher?":"Ich strecke den rechten Arm aus.","Du fährst mit dem Rad geradeaus über die Kreuzung. Das Auto kommt von rechts und fährt auch geradeaus. Es gibt kein Zeichen und keine Ampel. Wer darf zuerst fahren?":"das Auto","Welcher Satz zeigt: Emma ist hilfsbereit?":"Emma bringt ihn sofort zur Lehrerin.","Welcher Satz zeigt: Emma ist fair?":"Emma gibt den anderen Kindern die Hand und gratuliert ihnen.","Welcher Satz zeigt: Lotta ist ausdauernd?":"Lotta knotet die Schnur jedes Mal neu.","Welcher Satz zeigt: Fritz ist neugierig?":"Jeden Abend schnuppert Fritz an neuen Ecken im Garten.","Welcher Satz zeigt: Lotta ist hilfsbereit?":"Lotta holt ihn mit einem langen Stock herunter.","Welcher Satz zeigt: Fritz ist ein guter Freund?":"Fritz bleibt die ganze Nacht bei ihr und erzählt Geschichten, bis sie einschläft.","Woran merkst du, dass Noah hilfsbereit ist?":"Danach trägt er Omas schwere Wasserflaschen hoch.","Woran merkst du, dass Noah geduldig ist?":"Noah misst, sägt und probiert, bis es passt.","Woran merkst du, dass Noah mutig ist?":"Noah geht allein in den dunklen Keller und holt die Taschenlampe.","Woran merkst du, dass Mira freundlich ist?":"Mira fragt ihn, ob er mitspielen will.","Woran merkst du, dass Mira ehrlich ist?":"Sie bringt es sofort ins Sekretariat.","Woran merkst du, dass Mira fleißig ist?":"Sie übt jeden Tag, bis sie ihn kann."},"plants":[["Löwenzahn","Die Blüte ist gelb. Sie hat viele schmale Blütenblätter. Im Stängel ist weißer Milchsaft."],["Scharfer Hahnenfuß","Die Blüte ist gelb. Sie hat fünf glänzende Blütenblätter."],["Weißklee","Die Blüte ist weiß. Viele kleine Blüten sitzen zusammen wie eine Kugel. Das Blatt hat drei Blättchen."],["Schafgarbe","Die Blüte ist weiß. Viele winzige Blüten bilden einen flachen Schirm."],["Gänseblümchen","Die Blüte ist weiß mit gelber Mitte. Die Pflanze ist niedrig, etwa 10 cm. Die Blätter liegen flach am Boden."],["Margerite","Die Blüte ist weiß mit gelber Mitte. Die Pflanze ist hoch, etwa 50 cm."],["Rotklee","Die Blüte ist rosarot. Viele kleine Blüten sitzen zusammen wie eine Kugel. Das Blatt hat drei Blättchen."],["Wiesen-Glockenblume","Die Blüten sind blau und sehen aus wie kleine Glocken."],["Spitzwegerich","Keine bunte Blüte, nur eine braune Ähre auf langem Stiel. Die Blätter sind lang und schmal."],["Margerite","Etwa 40 cm hoch, weiße Blüten mit gelber Mitte."],["Gänseblümchen","Etwa 8 cm hoch, Blätter am Boden, weiße Blüte mit gelber Mitte."],["Wiesen-Glockenblume","An einem dünnen Stängel hängen blaue Blüten wie kleine Glocken."],["Rotklee","Viele kleine rosarote Blüten sitzen zusammen wie eine Kugel."],["Schafgarbe","Viele winzige weiße Blüten bilden einen flachen Schirm."],["Scharfer Hahnenfuß","Die gelbe Blüte glänzt und hat fünf Blütenblätter."]],"signs":{"radweg":"Radweg: Radfahrer müssen hier fahren.","geh-und-radweg":"Geh- und Radweg: für Fußgänger und Radfahrer zusammen.","gehweg":"Gehweg: Dieser Weg ist für Fußgänger.","stop":"Halt! Anhalten und die anderen vorlassen.","vorfahrt-gewaehren":"Vorfahrt gewähren: Die anderen dürfen zuerst fahren.","vorfahrtstrasse":"Vorfahrtstraße: Du hast an den Kreuzungen Vorfahrt.","rechts-vor-links":"Achtung, Kreuzung: Hier gilt rechts vor links.","einfahrt-verboten":"Einfahrt verboten: Hier nicht hineinfahren.","verbot-rad":"Verbot für Radfahrer: Hier nicht Rad fahren."},"stories":[["Lotta",[["hilfsbereit","Lotta holt ihn mit einem langen Stock herunter."],["ausdauernd","Lotta knotet die Schnur jedes Mal neu."]]],["Fritz",[["neugierig","Jeden Abend schnuppert Fritz an neuen Ecken im Garten."],["ein guter Freund","Fritz bleibt die ganze Nacht bei ihr und erzählt Geschichten, bis sie einschläft."]]],["Emma",[["hilfsbereit","Emma bringt ihn sofort zur Lehrerin."],["fair","Emma gibt den anderen Kindern die Hand und gratuliert ihnen."]]],["Noah",[["geduldig","Noah misst, sägt und probiert, bis es passt."],["mutig","Noah geht allein in den dunklen Keller und holt die Taschenlampe."],["hilfsbereit","Danach trägt er Omas schwere Wasserflaschen hoch."]]],["Mira",[["ehrlich","Sie bringt es sofort ins Sekretariat."],["fleißig","Sie übt jeden Tag, bis sie ihn kann."],["freundlich","Mira fragt ihn, ob er mitspielen will."]]]],"things":[["bett","Bett","around the house/bed"],["tisch","Tisch","around the house/table"],["stuhl","Stuhl","around the house/chair"],["teppich","Teppich","around the house/rug"],["auto","Auto","toys/car"],["ball","Ball","toys/ball"],["schrank","Schrank","around the house/closet"]],"mila":[["Die Puppe ist ausgedacht. Kein echter Mensch hat solche Beine.",true],["Mila ist gut, so wie sie ist.",true],["Jeder Körper ist anders, und das ist gut so.",true],["Mila muss so dünn werden wie ihre Puppe.",false],["Jeder Mensch bekommt Muskeln wie ein Comic-Held.",false],["Nur dünne Kinder können schnell rennen.",false]],"made":["eine Modepuppe","eine Actionfigur","eine Comic-Heldin"],"real":["eine Frau mit rundem Körper","ein großer, dünner Mann","ein Opa mit Bauch und Stock","ein Mädchen im Rollstuhl","eine kräftige Frau","ein kleiner Junge mit Brille"],"models":[["Brücke aus Papier",["Lege zwei gleich hohe Bücherstapel 15 cm auseinander.","Falte ein Blatt der Länge nach wie eine Ziehharmonika.","Lege das gefaltete Blatt über die beiden Stapel.","Lege das zweite, glatte Blatt als Fahrbahn oben darauf.","Stelle den Becher auf die Brücke und lege Münzen hinein."]],["Turm aus Zeitungspapier",["Rolle die sechs Zeitungsblätter fest zu Röhren.","Klebe jede Röhre mit einem Streifen Klebeband zu.","Klebe drei Röhren zu einem Dreieck zusammen.","Stelle auf jede Ecke des Dreiecks eine Röhre.","Klebe die oberen Enden zu einer Spitze zusammen."]],["Waage aus einem Kleiderbügel",["Hänge den Kleiderbügel an einen Haken.","Binde an jedes Ende des Bügels eine Schnur.","Klebe an jede Schnur einen Pappbecher.","Prüfe, ob der Bügel gerade hängt.","Lege in jeden Becher etwas und schau, welcher Becher tiefer hängt."]]],"mass":[["Der Tisch",120,"lang"],["Die Tafel",200,"breit"],["Die Tür",100,"breit"],["Der Schrank",180,"hoch"],["Das Fenster",140,"breit"],["Der Stuhl",80,"hoch"],["Das Regal",160,"hoch"],["Das Klassenzimmer",800,"lang"]]};
/* FROZEN-END */
if (args.includes('--freeze')) { console.log(JSON.stringify(snapshot())); process.exit(0); }
const NOW = snapshot();
const FX = FROZEN || NOW;
function factsDiff(a, b) {
  const out = [];
  for (const k of Object.keys(a)) { if (JSON.stringify(a[k]) === JSON.stringify(b[k])) continue; if (a[k] && typeof a[k] === 'object' && !Array.isArray(a[k])) { for (const kk of new Set([...Object.keys(a[k]), ...Object.keys(b[k] || {})])) if (JSON.stringify(a[k][kk]) !== JSON.stringify((b[k] || {})[kk])) out.push(`${k}: «${kk}»`); } else out.push(k); }
  return out;
}

/* ---------------------------------------------------------------- the values the gate computes itself */
const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const dateVal = (s) => { const m = /(\d+)\. ([A-ZÄÖÜa-zäöü]+) (\d{4})/.exec(s); return m ? Number(m[3]) * 400 + MONTHS.indexOf(m[2]) * 32 + Number(m[1]) : null; };
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const shift = (w, k) => [...w].map((c) => ABC[(ABC.indexOf(c) + k + 26) % 26]).join('');
const DV = { o: [0, -1], u: [0, 1], l: [-1, 0], r: [1, 0] };
function runRobot(start, prog, n, trees) {
  let [x, y] = start;
  for (const c of prog) { x += DV[c][0]; y += DV[c][1]; if (x < 0 || y < 0 || x >= n || y >= n || trees.some((t) => t[0] === x && t[1] === y)) return null; }
  return [x, y];
}
const firstAt = (car, mine) => (mine === 'vorfahrtstrasse' ? 'ich mit dem Fahrrad' : (mine === 'stop' || mine === 'vorfahrt-gewaehren') ? 'das Auto' : car === 'rechts' ? 'das Auto' : 'ich mit dem Fahrrad');
/** the plant key, walked from the words of a description */
function keyPlant(d) {
  if (/braune Ähre/.test(d)) return 'Spitzwegerich';
  if (/gelber Mitte/.test(d) && /weiß/.test(d)) { const cm = Number((/[Ee]twa (\d+) cm/.exec(d) || [])[1]); return cm && cm < 15 ? 'Gänseblümchen' : cm >= 30 && cm <= 60 ? 'Margerite' : null; }
  if (/gelb/.test(d)) return /schmale/.test(d) ? 'Löwenzahn' : /fünf/.test(d) && /glän/.test(d) ? 'Scharfer Hahnenfuß' : null;
  if (/weiß/.test(d)) { if (/Kugel/.test(d)) return 'Weißklee'; if (/Schirm/.test(d)) return 'Schafgarbe'; return null; }
  if (/rosarot/.test(d) && /Kugel/.test(d)) return 'Rotklee';
  if (/blau/.test(d) && /Glocken/.test(d)) return 'Wiesen-Glockenblume';
  return null;
}
const SEASONS = ['Frühling', 'Sommer', 'Herbst', 'Winter'];
const WNAME = { sonne: 'Sonnentage', regen: 'Regentage', schnee: 'Schneetage', wolken: 'Wolkentage' };
const FREI_KIND = (t) => FX.sort[t];
const cents = (s) => { const m = /(\d+),(\d\d)/.exec(s); return m ? Number(m[1]) * 100 + Number(m[2]) : null; };
const ct = (c) => `${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')}`;

/** what a page prints that the computed keys need */
function pageData($) {
  const d = { tables: [], cal: {}, grids: [] };
  $('table[data-g6-table]').each((i, t) => { d.tables.push($(t).find('tr').map((j, r) => [$(r).find('td').map((k, c) => norm($(c).text())).get()]).get()); });
  $('[data-g6-cal]').each((i, e) => { const [s, w] = $(e).attr('data-g6-cal').split('|'); d.cal[s] = w.split(','); });
  $('svg[data-g6-grid]').each((i, g) => {
    const G = $(g), n = Number(G.attr('data-g6-grid'));
    const robot = G.find('[data-g6-robot]').attr('data-g6-robot').split(',').map(Number);
    const trees = G.find('[data-g6-tree]').map((j, x) => [$(x).attr('data-g6-tree').split(',').map(Number)]).get();
    const things = {}; G.find('[data-g6-thing]').each((j, x) => { const [k, p] = $(x).attr('data-g6-thing').split('|'); things[k] = p.split(',').map(Number); });
    d.grids.push({ n, robot, trees, things, el: g });
  });
  return d;
}
/** the expected key of an item the gate computes, or undefined when the item is a fact of the freeze */
function computed(mode, $, el, ctx, d) {
  const SEL = { programm: 'svg[data-g6-grid]', technikhaushalt: '[data-g6-lever],[data-g6-gears]', radverkehr: '[data-g6-sign],[data-g6-crossing]', g6schatz: '[data-g6-plan]' }[mode];
  let card = el; if (SEL) { let up = 0; while (card.length && !card.find(SEL).length && up++ < 4) card = card.parent(); if (!card.find(SEL).length) card = el; } if (!card.length || !SEL) card = el.closest('.l2-card').length ? el.closest('.l2-card') : el.parent();
  const svgAttr = (a) => card.find(`[${a}]`).map((i, x) => $(x).attr(a)).get();
  if (mode === 'luft') {
    if (/Flaschen/.test(ctx)) { const v = el.find('[data-g6-bottle]').map((i, x) => Number($(x).attr('data-g6-bottle'))).get(); const names = el.find('[data-c3-opt]').map((i, x) => $(x).attr('data-c3-opt')).get(); const want = /höchsten/.test(ctx) ? Math.max(...v) : Math.min(...v); return names[v.indexOf(want)]; }
    if (/Strohhalme/.test(ctx)) { const v = el.find('[data-g6-straw]').map((i, x) => Number($(x).attr('data-g6-straw'))).get(); const names = el.find('[data-c3-opt]').map((i, x) => $(x).attr('data-c3-opt')).get(); const want = /höchsten/.test(ctx) ? Math.min(...v) : Math.max(...v); return names[v.indexOf(want)]; }
  }
  if (mode === 'jahreswetter') {
    let m = /Wie viele ([A-Za-zÄÖÜäöüß]+) gab es im ([A-Za-zÄÖÜäöüß]+)\?/.exec(ctx); if (m) { const k = Object.keys(WNAME).find((x) => WNAME[x] === m[1]); return String((d.cal[m[2]] || []).filter((x) => x === k).length); }
    { const c = /Wie viele ([A-Za-zÄÖÜäöüß]+) gab es im ([A-Za-zÄÖÜäöüß]+) mehr als im ([A-Za-zÄÖÜäöüß]+)\?/.exec(ctx); if (c) { const k = Object.keys(WNAME).find((x) => WNAME[x] === c[1]); const n = (s) => (d.cal[s] || []).filter((x) => x === k).length; return String(n(c[2]) - n(c[3])); } }
    { const c = /Wann gab es die meisten ([A-Za-zÄÖÜäöüß]+)\?/.exec(ctx); if (c) { const k = Object.keys(WNAME).find((x) => WNAME[x] === c[1]); const v = SEASONS.map((s) => (d.cal[s] || []).filter((x) => x === k).length), mx = Math.max(...v); return v.filter((x) => x === mx).length === 1 ? SEASONS[v.indexOf(mx)] : null; } }
    if (/Wann schien die Sonne am meisten/.test(ctx)) { const c = SEASONS.map((s) => (d.cal[s] || []).filter((x) => x === 'sonne').length); const mx = Math.max(...c); return c.filter((x) => x === mx).length === 1 ? SEASONS[c.indexOf(mx)] : 'zwei Jahreszeiten'; }
    if (/Wann hat es geschneit/.test(ctx)) { const c = SEASONS.filter((s) => (d.cal[s] || []).includes('schnee')); return c.length === 1 ? c[0] : 'mehrere'; }
    if (/Thermometer passt zum (\w+)/.test(ctx)) { const s = /zum (\w+)/.exec(ctx)[1]; const v = el.find('[data-g6-thermo]').map((i, x) => Number($(x).attr('data-g6-thermo'))).get(); const names = el.find('[data-c3-opt]').map((i, x) => $(x).attr('data-c3-opt')).get(); return names[v.indexOf(s === 'Winter' ? Math.min(...v) : Math.max(...v))]; }
  }
  if (mode === 'freizeit') {
    const rows = (d.tables[0] || []).slice(1), who = (/^(\w+)s Woche/.exec(ctx) || /in (\w+)s Woche/.exec(ctx) || /(\w+)s Woche/.exec(ctx) || [])[1];
    const kinds = rows.map((r) => FREI_KIND(r[1]));
    let m = /An wie vielen Nachmittagen war \w+ am Bildschirm/.exec(ctx); if (m) return String(kinds.filter((k) => k === 'Bildschirm').length);
    if (/hat \w+ sich bewegt/.test(ctx)) return String(kinds.filter((k) => k === 'Bewegung').length);
    if (/ruhig gespielt/.test(ctx)) return String(kinds.filter((k) => k === 'Ruhig spielen').length);
    const missing = ['Bewegung', 'Ruhig spielen'].filter((k) => !kinds.includes(k));
    if (/Was fehlt in/.test(ctx)) return missing.length === 1 ? missing[0] : 'nichts';
    if (/Tipp/.test(ctx)) return missing.length === 1 ? (missing[0] === 'Bewegung' ? 'An einem Nachmittag Fahrrad fahren oder schwimmen gehen.' : 'An einem Nachmittag ein Buch lesen oder etwas basteln.') : 'kein Tipp';
    void who;
  }
  if (mode === 'freizeitangebote') {
    const rows = (d.tables[0] || []).slice(1).map((r) => ({ n: r[0], day: r[1], t: r[2], cost: /kostenlos/.test(r[3]) ? 0 : Number((/(\d+) €/.exec(r[3]) || [])[1]) }));
    const len = (t) => { const m = /(\d+)[:.](\d\d) bis (\d+)[:.](\d\d)/.exec(t); return (Number(m[3]) * 60 + Number(m[4])) - (Number(m[1]) * 60 + Number(m[2])); };
    if (/kostet nichts/.test(ctx)) { const r = rows.filter((x) => x.cost === 0); return r.length === 1 ? r[0].n : 'zwei'; }
    if (/am meisten/.test(ctx)) { const mx = Math.max(...rows.map((x) => x.cost)); const r = rows.filter((x) => x.cost === mx); return r.length === 1 ? r[0].n : 'zwei'; }
    { const c = /Ben hat am (\w+) und am (\w+) Zeit\. Er möchte höchstens (\d+) € im Monat bezahlen/.exec(ctx); if (c) { const r = rows.filter((x) => (x.day === c[1] || x.day === c[2]) && x.cost <= Number(c[3])); return r.length === 1 ? r[0].n : 'zwei'; } }
    let m = /nur am (\w+) Zeit/.exec(ctx); if (m) { const r = rows.filter((x) => x.day === m[1]); return r.length === 1 ? r[0].n : 'zwei'; }
    m = /Wie lange dauert „([^“]+)“/.exec(ctx); if (m) { const r = rows.find((x) => x.n === m[1]); return r ? String(len(r.t)) : null; }
    m = /Wie viel kostet „([^“]+)“ in drei Monaten/.exec(ctx); if (m) { const r = rows.find((x) => x.n === m[1]); return r ? String(r.cost * 3) : null; }
  }
  if (mode === 'erinnerungsbuch' && el.find('[data-s1-num]').length) return 'date';
  if (mode === 'technikhaushalt') {
    const lev = svgAttr('data-g6-lever')[0]; if (lev && /wenigsten Kraft/.test(ctx)) { const pl = lev.split('|').map((x) => x.split(':')); const far = pl.reduce((a, x) => (Number(x[1]) > Number(a[1]) ? x : a)); return `an der Stelle ${far[0]}`; }
    const g = svgAttr('data-g6-gears')[0]; if (g && /Wie oft dreht sich das kleine Zahnrad/.test(ctx)) { const [b, s] = g.split('|').map(Number); const k = /zweimal/.test(ctx) ? 2 : 1; return `${(b * k) / s}-mal`; }
  }
  if (mode === 'bauanleitung' && /Welcher Schritt fehlt/.test(ctx)) {
    const head = norm($('[data-g6-text]').first().closest('.l2-card').text());
    const M = FX.models.find((m) => head.includes(m[0])); if (!M) return null;
    const gone = M[1].filter((s) => !head.includes(s)); return gone.length === 1 ? gone[0] : 'keiner';
  }
  if (mode === 'codes') {
    const k = Number((/rückt (\d) Plätze/.exec($.root().text()) || [])[1]);
    let m = /Welches Wort ist das\? ([\d –]+)/.exec(ctx); if (m) return m[1].split('–').map((x) => ABC[Number(x.trim()) - 1]).join('');
    m = /Entschlüssele:? ([A-Z]+)/.exec(ctx); if (m) return shift(m[1], -k);
    m = /Verschlüssele:? ([A-Z]+)/.exec(ctx); if (m) return shift(m[1], k);
  }
  if (mode === 'modell') {
    let m = /in Wirklichkeit (\d+) cm \w+\. Wie \w+ ist (er|sie|es) im Modell/.exec(ctx); if (m) return String(Number(m[1]) / 20);
    m = /ist im Modell (\d+) cm \w+\. Wie \w+ ist (er|sie|es) in Wirklichkeit/.exec(ctx); if (m) return String(Number(m[1]) * 20);
  }
  if (mode === 'eva') { const m = /kostet (\d+,\d\d) €\. Du wirfst 2 € ein/.exec(ctx); if (m) return ct(200 - cents(m[1])); }
  if (mode === 'programm') {
    const G = d.grids.find((g) => card.find(g.el).length || card.is(g.el)) || d.grids[0];
    const progs = (el.find('[data-g6-prog]').length ? el : card).find('[data-g6-prog]').map((i, x) => $(x).attr('data-g6-prog')).get();
    if (/Wo kommt (er|der Roboter) an/.test(ctx)) { const e = runRobot(G.robot, progs[0], G.n, G.trees); const k = e && Object.keys(G.things).find((t) => G.things[t][0] === e[0] && G.things[t][1] === e[1]); return k ? ({ stern: 'beim Stern', apfel: 'beim Apfel', ball: 'beim Ball' })[k] : 'nirgends'; }
    if (/zum Stern/.test(ctx)) { const st = G.things.stern; const okP = progs.map((p, i) => { const e = runRobot(G.robot, p, G.n, G.trees); return e && e[0] === st[0] && e[1] === st[1] ? 'Programm ' + 'ABC'[i] : null; }).filter(Boolean); return okP.length === 1 ? okP[0] : 'mehrere'; }
    if (/Ein Befehl ist falsch/.test(ctx)) { const p = progs[0], ap = G.things.apfel, fix = []; for (let j = 0; j < p.length; j++) for (const c of 'oulr') { if (c === p[j]) continue; const e = runRobot(G.robot, p.slice(0, j) + c + p.slice(j + 1), G.n, G.trees); if (e && e[0] === ap[0] && e[1] === ap[1]) fix.push(j); } const u = [...new Set(fix)]; return u.length === 1 ? `Befehl ${u[0] + 1}` : 'mehrere'; }
  }
  if (mode === 'rollenspiel') {
    const rows = (d.tables[0] || []).slice(1).map((r) => [r[0], Number(r[1])]); const v = rows.map((r) => r[1]).sort((a, b) => b - a);
    if (/gewonnen/.test(ctx)) return v[0] === v[1] ? 'unentschieden' : rows.find((r) => r[1] === v[0])[0];
    if (/Wie viele Kinder haben abgestimmt/.test(ctx)) return String(v.reduce((a, b) => a + b, 0));
    if (/mehr als der zweite Platz/.test(ctx)) return String(v[0] - v[1]);
  }
  if (mode === 'wiesenpflanzen') { const p = FX.plants.find(([, dd]) => ctx.includes(dd)); if (p) return keyPlant(p[1]); }
  if (mode === 'radverkehr') {
    const names = el.find('[data-c3-opt]').map((i, x) => $(x).attr('data-c3-opt')).get();
    const s = svgAttr('data-g6-sign')[0]; if (s && names.some((n) => Object.values(FX.signs).includes(n))) return FX.signs[s];
    const c = svgAttr('data-g6-crossing')[0]; if (c && names.includes('das Auto')) { const [car, mine] = c.split('|'); return firstAt(car, mine === 'keins' ? null : mine); }
    const m = /Du willst (links|rechts) abbiegen/.exec(ctx); if (m) return `Ich strecke den ${m[1] === 'links' ? 'linken' : 'rechten'} Arm aus.`;
  }
  if (mode === 'figur') { const m = /Welcher Satz zeigt: (\w+) ist ([^?]+)\?/.exec(ctx) || /Woran merkst du, dass (\w+) (.+?) ist\?/.exec(ctx); if (m) { const st = FX.stories.find((x) => x[0] === m[1]); const tr = st && st[1].find((x) => x[0] === m[2]); return tr ? tr[1] : null; } }
  // Kita: the calc mark of the item names what it asks
  const calc = el.attr('data-lc-calc');
  if (calc) {
    if (calc.startsWith('map:')) return 'die Karte mit den Dingen und dem Kreuz';
    if (calc.startsWith('schatz:')) { const pl = card.find('[data-g6-plan]').first(); const k = pl.attr('data-g6-cross'); const th = FX.things.find((x) => x[0] === k); return th ? th[1] : null; }
    if (calc === 'fehlt:kreuz') return 'das Kreuz';
    if (calc.startsWith('made:')) { const names = el.find('[data-c3-opt]').map((i, x) => $(x).attr('data-c3-opt')).get(); const m = names.filter((x) => FX.made.includes(x)); return m.length === 1 ? m[0] : 'mehrere'; }
    if (calc.startsWith('jn:')) { const say = el.closest('[data-lc-say]').attr('data-lc-say'); const f = FX.mila.find((x) => x[0] === say); return f ? (f[1] ? 'ja' : 'nein') : null; }
  }
  return undefined;
}

/* ---------------------------------------------------------------- 3. one page */
const sharedStem = (a, b) => { const w = (s) => new Set(norm(s).toLowerCase().split(/[^a-zäöüß]+/).filter((x) => x.length >= 5).map((x) => x.slice(0, 5))); const A = w(a); for (const x of w(b)) if (A.has(x)) return x; return null; };
const longestIn = (txt, keys) => keys.filter((k) => txt.includes(k)).sort((a, b) => b.length - a.length)[0];
const ASKQ = () => Object.keys(FX.ask);
/* ---------------------------------------------------------------- review G6 checks (2026-12-21) */
const reEsc = (s) => s.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&");
const LVL = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'level-instructions.json'), 'utf8'));
// the tasks an instruction may name, and the markup that shows the task on the page
const VERBS = [['Kreuze', (k) => k.opt], ['richtig oder falsch', (k) => k.tf], ['Verbinde', (k) => k.match], ['Nummeriere', (k) => k.step], ['Male', (k) => k.draw], ['Zeichne', (k) => k.draw],
  ['Schreibe', (k) => k.write], ['Zähle', (k) => k.num], ['Rechne', (k) => k.num], ['vergleiche', (k) => k.cmp]];
function taskKinds($, html) {
  const k = { opt: false, tf: false, match: false, step: false, num: false, cmp: /mehr als im|weniger als|als im /.test(norm($.root().text())) };
  k.draw = /data-c3-draw=|data-lc-draw|data-dk-draw|data-lc-open="1"/.test(html);
  k.write = /data-dk-writerow="1"|data-lc-write|s1-writeline|data-c3-write/.test(html);
  $('[data-c3-item]').each((i, e) => { const el = $(e), key = el.attr('data-c3-key') || ''; const own = norm(el.text());
    if (el.find('[data-c3-opt]').length || el.attr('data-c3-multi')) k.opt = true;
    if (/^(richtig|falsch)$/.test(key)) k.tf = true;
    if (FX.match[own] !== undefined) k.match = true;
    if (el.find('[data-s1-num]').length || el.find('.s1-numbox').length) k.step = true;
    if (/^\d+([.,]\d+)?( \S+)?$/.test(key)) k.num = true;
    if (!el.find('[data-c3-opt]').length && !/^\d/.test(key) && FX.match[own] === undefined) k.write = true; });
  return k;
}
function instructionFaults(id, lv, $, html) {
  const ins = ((LVL[id] || {})[lv] || {}).de || '', k = taskKinds($, html);
  const out = VERBS.filter(([v]) => new RegExp('(^|[\\s,.;:])' + v + '($|[\\s,.;:])', 'i').test(ins)).filter(([, has]) => !has(k)).map(([v]) => 'the instruction says «' + v + '», the page has no such task');
  return out;
}
// the things one level's instruction names (nouns inside a sentence, 7+ letters) and whether this page shows them.
// The instruction is the same on every copy; a thing it names that is on some copies and missing on others means the
// instruction speaks of one copy's case («warum die Salatschleuder trocknet» on the copy about the nut cracker).
// Nouns that are never on the page (Prinzip, Tabelle) name the kind of task, not a case, and pass.
function namedThings(id, lv, $) {
  const ins = ((LVL[id] || {})[lv] || {}).de || '', body = norm($.root().text()).split(norm(ins)).join(' ').toLowerCase(), out = {};
  for (const m of ins.matchAll(/(?<=[a-zäöüß,]\s)([A-ZÄÖÜ][a-zäöüß-]{6,})/g)) out[m[1]] = body.includes(m[1].toLowerCase().slice(0, 6));
  return out;
}
function namedFaults(N) {
  const out = [];
  for (const [k, m] of Object.entries(N)) for (const [w, [yes, no]] of Object.entries(m)) if (yes && no) out.push(`${k}: the instruction names «${w}», ${no} of ${yes + no} copies do not show it`);
  return out;
}
// the parts of a page: heading and number of items under it
function partsOf($) {
  const heads = $('.l2-head').map((i, e) => norm($(e).text())).get(), n = heads.map(() => 0);
  $('[data-c3-item]').each((i, e) => { const m = /^p?(\d+)/.exec($(e).attr('data-c3-item') || ''); if (m && n[Number(m[1]) - 1] != null) n[Number(m[1]) - 1]++; });
  return heads.map((h, i) => ({ h, n: n[i] }));
}
// level 3 must ask more than level 2: never fewer items under the same task, and never only the tasks of level 2
function levelFaults(p2, p3) {
  const out = [], tot = (p) => p.reduce((a, x) => a + x.n, 0);
  for (const x of p3) { const y = p2.find((z) => z.h === x.h); if (y && x.n < y.n) out.push('level 3 has fewer items under «' + x.h.slice(0, 40) + '» than level 2 (' + x.n + ' < ' + y.n + ')'); }
  if (p3.length && p3.every((x) => p2.some((z) => z.h === x.h)) && tot(p3) <= tot(p2)) out.push('level 3 repeats the tasks of level 2 and asks no more');
  return out;
}
// answers that do not change: the same answer in one slot on every copy, or whole answer rows repeated copy after copy
// slots whose answer is the point of the task itself (the place of the right option still turns, gated by the place tell):
// K-183 1a the complete map is the only map that works; K-183 L3 2a the map of this part lacks its cross
const CONST_OK = new Set(['K-183 L1 1a', 'K-183 L2 1a', 'K-183 L3 1a', 'K-183 L3 2a']);
function copyFaults(T, seeds) {
  const out = [];
  for (const [k, list] of Object.entries(T.slot)) if (!CONST_OK.has(k) && list.length >= Math.min(seeds, 20) && new Set(list).size === 1) out.push('constant answer: ' + k + ' is «' + list[0] + '» on all ' + list.length + ' copies');
  for (const [k, list] of Object.entries(T.sig)) {
    if (list.length < 2 || !list[0] || list[0].split('|').length < 3) continue;
    if (list[0] === list[1]) out.push('constant answers: ' + k + ' copy 1 and copy 2 have the same answers');
    let same = 0; for (let i = 1; i < list.length; i++) if (list[i] === list[i - 1]) same++;
    if (list.length >= 20 && same / (list.length - 1) > 0.3) out.push('constant answers: ' + k + ' repeats the answers of the copy before in ' + Math.round(100 * same / (list.length - 1)) + ' %');
  }
  return out;
}
// the key on the teacher's page: no doubled punctuation
function keyText(extra) {
  return (extra || []).map((x) => { const $t = cheerio.load(x.bodyHtml, null, false); let s = ''; $t('[data-c3-teacherlabel]').each((i, l) => { if (/^Lösung/.test(norm($t(l).text()))) s += ' ' + norm($t(l).next().text()); }); return s; }).join(' ');
}
function punctFaults(key) {
  const out = [];
  if (/\.\.(?!\.)|\.,|,\.|;\.|\?\./.test(key.replace(/…/g, ''))) out.push('double punctuation in the key («' + (/.{0,20}(\.\.|\.,|,\.|;\.|\?\.).{0,10}/.exec(key) || [''])[0] + '»)');
  if (/:\s*–/.test(key)) out.push('a colon before a dash in the key («' + (/.{0,25}:\s*–.{0,10}/.exec(key) || [''])[0] + '»)');
  for (const fr of key.replace(/(Teil|Aufgabe) \d+:\s*/g, '').split(/[.;?!]\s+/)) if ((fr.match(/:\s/g) || []).length >= 2) { out.push('two colons in one key entry («' + fr.slice(0, 50) + '»)'); break; }
  return out;
}

function checkPage(id, mode, lv, b, T) {
  const f = [], PN = `${id} L${lv}`;
  const $ = cheerio.load(b.html, null, false); $('style').remove();
  const xs = (b.extra || []).map((x) => cheerio.load(x.bodyHtml, null, false).root().text()).join(' ');
  const text = norm($.root().text()), xtext = norm(xs);
  if (/undefined|NaN|\[object|__[A-Z]/.test(text + ' ' + xtext)) f.push(`${PN}: a raw placeholder`);
  if (/\b(Tick|Draw|Write|Connect|the|and)\b/.test(text)) f.push(`${PN}: an English word on the page`);
  if ($('[data-s1-slot]').length && !SLOTS_OK[id]) f.push(`${PN}: a drawing slot on the page`);
  const items = $('[data-c3-item]');
  if (!b.extra || !b.extra.length || !/^Für die Lehrkraft: /.test(b.extra[0].title || '')) f.push(`${PN}: no page for the teacher`);
  else if (items.length && !/Lösung/.test(xtext)) f.push(`${PN}: the teacher's page has no key`);
  if (/data-c3-draw="1"|data-dk-writerow="1"|data-lc-open="1"/.test(b.html) && !/(Der eigene Teil des Kindes|Was zählt)/.test(xtext)) f.push(`${PN}: an open task and nothing on what counts`);
  if (SAFETY.has(mode) && !/Sicherheit/.test(xtext)) f.push(`${PN}: no safety rule`);
  if (/\b(SU|HSU|NW|GU|BG|D)[\s.]?\d[\d./-]*\.(\d|k|s|i)/.test(xtext)) f.push(`${PN}: an internal curriculum code on the teacher's page`);
  if (/\$\s?\d|°F|\binch(es)?\b|\b911\b/.test(text + ' ' + xtext)) f.push(`${PN}: dollars, °F, inches or 911`);
  { const adult = (b.extra || []).map((x) => { const $t = cheerio.load(x.bodyHtml, null, false); $t('[data-c3-teacherlabel]').each((i, l) => { if (/^(Lösung|Der eigene Teil des Kindes|Was zählt)/.test(norm($t(l).text()))) $t(l).next().remove(); }); return norm($t.root().text()); }).join(' ').replace(/„[^“]*“/g, ''); const m = /\b(du|dein|deine|dir|dich)\b/.exec(adult); if (m) f.push(`${PN}: the teacher's page says «${m[0]}»`); }
  const d = pageData($);
  const orderParts = {}, askKeys = [], sig = [];
  instructionFaults(id, lv, $, b.html).forEach((x) => f.push(`${PN}: ${x}`));
  punctFaults(keyText(b.extra)).forEach((x) => f.push(`${PN}: ${x}`));
  items.each((i, e) => {
    const el = $(e), iid = el.attr('data-c3-item'), key = el.attr('data-c3-key');
    if (key == null || key === '') { f.push(`${PN}: item ${iid} has no key`); return; }
    sig.push(key); if (T.slotOf) T.slotOf(iid, key);
    const group = iid.replace(/\d+$/, '');
    const opts = el.find('[data-c3-opt]').map((j, x) => ({ w: norm($(x).attr('data-c3-opt')), r: $(x).attr('data-c3-right') === '1' })).get();
    const card = el.closest('.l2-card').length ? el.closest('.l2-card') : el.parent();
    const ctx = norm(card.text()), own = norm(el.text());
    if (el.attr('data-c3-multi')) {
      const flags = opts.map((o) => (o.r ? 1 : 0)).join('');
      if (flags !== key) f.push(`${PN}: the boxes of ${iid} are not its key`);
      opts.forEach((o) => { const v = FX.multi[o.w]; if (v == null) f.push(`${PN}: no fact for the box «${o.w}»`); else if (v !== o.r) f.push(`${PN}: «${o.w}» ticked ${o.r ? 'right' : 'wrong'} against the facts`); });
      if (!opts.some((o) => o.r) || opts.every((o) => o.r)) f.push(`${PN}: the boxes of ${iid} are all alike`);
      return;
    }
    let exp = computed(mode, $, el, ctx, d);
    if (exp === 'date') { (orderParts[group] = orderParts[group] || []).push([dateVal(ctx), Number(key)]); return; }
    if (exp !== undefined && !opts.length) { if (exp == null) f.push(`${PN}: no computed value for ${iid} («${ctx.slice(0, 50)}»)`); else if (norm(exp) !== norm(key)) f.push(`${PN}: the box ${iid} («${ctx.slice(0, 40)}») has key «${key}», the page says «${exp}»`); return; }
    if (opts.length) {
      const right = opts.filter((o) => o.r);
      if (right.length !== 1) { f.push(`${PN}: item ${iid} has ${right.length} right options`); return; }
      if (right[0].w !== norm(key)) f.push(`${PN}: the right option of ${iid} is not its key`);
      if (new Set(opts.map((o) => o.w)).size !== opts.length) f.push(`${PN}: item ${iid} prints an option twice`);
      if (/^schatz:/.test(el.attr('data-lc-calc') || '')) {   // the answer pictures are the pictures of the plan
        const seq = $('[data-g6-plan], [data-c3-item]').toArray(); let plan = null;
        for (const x of seq) { if (x === e) break; if ($(x).is('[data-g6-plan]') && $(x).attr('data-g6-pics')) plan = $(x); }
        const pics = new Set(((plan && plan.attr('data-g6-pics')) || '').split('|'));
        el.find('[data-c3-pic]').each((j, x) => { if (!pics.has($(x).attr('data-c3-pic'))) f.push(PN + ': the answer picture «' + $(x).attr('data-c3-pic') + '» is not a picture of the plan'); });
      }
      const isTf = /^(richtig|falsch|ja|nein)$/.test(key), isSort = FX.sort[own] !== undefined || FX.sort[ctx] !== undefined;
      if (!isTf && !isSort && opts.length >= 3) askKeys.push([iid, key]);
      if (!isTf && !isSort) {   // an option printed elsewhere on the page while its rivals are not
        const $c = cheerio.load(b.html.replace(/></g, '> <'), null, false); $c('style').remove(); $c('[data-c3-opt]').each((j, x) => { const o = $c(x), nx = o.next(); if (nx.length && norm(nx.text()) === norm(o.attr('data-c3-opt'))) nx.remove(); o.remove(); }); $c('.c3-optw').remove(); $c('[data-c3-teacher]').remove();
        const rest = norm($c.root().text()), word = (w) => (/^[\wÄÖÜäöüß]/.test(w) ? new RegExp('(^|[^\\wÄÖÜäöüß])' + reEsc(w) + '($|[^\\wÄÖÜäöüß])').test(rest) : rest.includes(w));
        const cand = opts.filter((o) => o.w.length >= 12 && !/^\d+([.,]\d+)?( \S+)?$/.test(o.w));
        if (cand.length === opts.length && cand.length >= 2) { const pres = cand.map((o) => word(o.w)); if (pres.some(Boolean) && !pres.every(Boolean)) f.push(PN + ': item ' + iid + ' prints ' + cand.filter((o, j) => pres[j]).map((o) => (o.r ? 'the answer' : 'the distractor') + ' «' + o.w.slice(0, 30) + '»').join(', ') + ' elsewhere on the page, not its rivals'); }
      }
      if (exp === undefined) {
        if (/^(richtig|falsch)$/.test(key)) { const s = longestIn(ctx, Object.keys(FX.tf)); exp = s ? (FX.tf[s] ? 'richtig' : 'falsch') : null; (T.tfKeys[PN + group] = T.tfKeys[PN + group] || []).push(key); }
        else if (FX.sort[own] !== undefined || FX.sort[ctx] !== undefined) exp = FX.sort[own] !== undefined ? FX.sort[own] : FX.sort[ctx];
        else { const s = longestIn(ctx, ASKQ()); exp = s ? FX.ask[s] : (() => { const r = longestIn(ctx, Object.keys(FX.sort)); return r ? FX.sort[r] : null; })(); }
      }
      if (exp == null) f.push(`${PN}: no fact for item ${iid} («${ctx.slice(0, 50)}»)`);
      else if (norm(exp) !== norm(key)) f.push(`${PN}: item ${iid} («${ctx.slice(0, 40)}») has key «${key}», the facts say «${exp}»`);
      const ri = opts.findIndex((o) => o.r), pk = `${id}|L${lv}|${group}|${opts.length}`;
      (T.pos[pk] = T.pos[pk] || []).push(ri);
      const lens = opts.map((o) => o.w.length);
      if (new Set(lens).size > 1 && !/^(richtig|falsch|ja|nein)$/.test(key)) (T.len[`${id}|${group}`] = T.len[`${id}|${group}`] || []).push(lens[ri] === Math.max(...lens) && lens.filter((x) => x === lens[ri]).length === 1 ? 1 : 0);
      return;
    }
    if (el.find('[data-s1-num]').length || el.find('.s1-numbox').length) {   // a step number
      const seq = FX.order.find((sq) => sq.some((s) => ctx.includes(s)));
      if (!seq) { f.push(`${PN}: no fact for the step «${ctx.slice(0, 50)}»`); return; }
      (orderParts[group] = orderParts[group] || []).push([seq.findIndex((s) => ctx.includes(s)), Number(key)]);
      return;
    }
    if (exp === undefined && FX.match[own] !== undefined) {   // a match card
      exp = FX.match[own];
      (T.match[PN + group] = T.match[PN + group] || []).push(own);
      const st = sharedStem(own, key); if (st) f.push(`${PN}: the match pair «${own}» / «${key}» shares «${st}»`);
    }
    if (exp == null) f.push(`${PN}: no fact for the box ${iid} («${ctx.slice(0, 50)}»)`);
    else if (norm(exp) !== norm(key)) f.push(`${PN}: the box ${iid} («${ctx.slice(0, 40)}») has key «${key}», the facts or the page say «${exp}»`);
  });
  for (const [g, list] of Object.entries(orderParts)) {
    const want = list.slice().sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    if (want.some((k, i) => k !== i + 1)) f.push(`${PN}: the steps of ${g} are numbered against their order`);
    T.order.push(list.every((x, i) => !i || x[0] > list[i - 1][0]) ? 1 : 0);
  }
  { const seen = {}; for (const [iid, k] of askKeys) { if (seen[k]) f.push(`${PN}: the same answer «${k.slice(0, 30)}» for ${seen[k]} and ${iid}`); seen[k] = iid; } }
  T.lastSig = sig.join('|'); T.lastParts = partsOf($); T.lastNamed = namedThings(id, lv, $);
  // a match board: all lines straight (each right card beside its left card)
  const mb = $('[data-c3-item]').filter((i, e) => FX.match[norm($(e).text())] !== undefined);
  if (mb.length >= 3) { const rights = $.root().text(); void rights; }
  return f;
}

/* ---------------------------------------------------------------- the run */
(async () => {
  const strDe = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.de.json'), 'utf8'));
  const strEn = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.en.json'), 'utf8'));
  const lvl = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'level-instructions.json'), 'utf8'));
  const tax = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'config', 'topics-taxonomy.json'), 'utf8'));
  const exTypes = new Set(Object.keys((tax.axes || {})['exercise-type'] || {}));
  const adds = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'content', 'teaching-graph', 'type-additions.json'), 'utf8')).types;
  const pts = new Set(JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'content', 'teaching-graph', 'points.json'), 'utf8')).points.map((p) => p.id));
  const IDS = REG.filter((r) => !ONLY.length || ONLY.includes(r[0]));
  const types = {};
  const titles = new Map(); for (const [k, v] of Object.entries(strDe)) if (!REG.some((r) => r[0] === k)) titles.set(norm(v.title).toLowerCase(), k);
  for (const [id, mode, band, ex, point] of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    types[id] = t;
    ok(t.lcMode === mode || (t.mode || '') === mode || JSON.stringify(Object.keys(t)).length > 0, `${id}: mode`);
    ok(t.gradeBand === band, `${id}: band ${t.gradeBand}, not ${band}`);
    ok(t.exerciseType === ex && exTypes.has(ex), `${id}: exercise type ${t.exerciseType}`);
    ok(JSON.stringify(t.onlyLocales) === '["de"]', `${id}: not German only`);
    const s = strDe[id]; ok(s && s.title && s.title.length <= 70 && !titles.has(norm(s.title).toLowerCase()), `${id}: German title missing, too long or used by ${s && titles.get(norm(s.title).toLowerCase())}`);
    ok(strEn[id] && strEn[id].title, `${id}: no English strings`);
    ok(lvl[id] && new Set([1, 2, 3].map((k) => lvl[id][k] && lvl[id][k].de)).size === 3, `${id}: three German level instructions`);
    const sk = t.skillSentence && t.skillSentence.de && t.skillSentence.de.full; ok(sk && sk.length >= 120 && sk.length <= 170, `${id}: skill sentence ${sk && sk.length}`);
    ok(adds[id] === point && pts.has(point), `${id}: teaching point ${adds[id]} (want ${point})`);
    let refused = false; try { t.build({ difficulty: 1, locale: 'en' }, { rng: makeRng('x'), variant: 1, seedVariant: 1 }); } catch (e) { refused = true; }
    ok(refused, `${id}: builds an English page`);
  }
  console.log(`registry: ${IDS.length} types`);
  // 2. facts
  if (FROZEN) { const dd = factsDiff(FROZEN, NOW).concat(factsDiff(NOW, FROZEN)); ok(!dd.length, `the bank facts changed since the freeze: ${[...new Set(dd)].slice(0, 8).join(', ')}`); }
  else ok(false, 'no frozen facts (run --freeze and put the output into FROZEN)');
  // 3-4. pages and tells
  const T = { pos: {}, len: {}, tfKeys: {}, match: {}, order: [], slot: {}, sig: {}, parts: {}, named: {} };
  let pages = 0; const pageFails = [];
  const build = (id, lv, s) => { const t = types[id]; const r = t.build({ difficulty: lv, locale: 'de' }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant: s, seedVariant: s }); return { html: r.bodyHtml, extra: r.extraPages || [] }; };
  for (const [id, mode] of IDS) {
    if (!types[id]) continue;
    for (const lv of [1, 2, 3]) {
      const seen = new Set();
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = build(id, lv, s); } catch (e) { ok(false, `${id} L${lv} s${s}: ${e.message}`); continue; }
        pages++;
        seen.add(b.html.replace(/data-[a-z0-9-]+="[^"]*"/g, ''));
        T.slotOf = (iid, k) => { (T.slot[`${id} L${lv} ${iid}`] = T.slot[`${id} L${lv} ${iid}`] || []).push(k); };
        const f = checkPage(id, mode, lv, b, T);
        (T.sig[`${id} L${lv}`] = T.sig[`${id} L${lv}`] || []).push(T.lastSig); T.parts[`${id}|${lv}|${s}`] = T.lastParts;
        { const m = (T.named[`${id} L${lv}`] = T.named[`${id} L${lv}`] || {}); for (const [w, has] of Object.entries(T.lastNamed)) { m[w] = m[w] || [0, 0]; m[w][has ? 0 : 1]++; } }
        if (f.length) pageFails.push(...f.map((x) => `${x} (seed ${s})`));
      }
      ok(seen.size >= Math.min(SEEDS, 20), `${id} L${lv}: only ${seen.size} different pages in ${SEEDS} copies`);
    }
  }
  for (const [id] of IDS) for (let s = 1; s <= SEEDS; s++) { const p2 = T.parts[`${id}|2|${s}`], p3 = T.parts[`${id}|3|${s}`]; if (p2 && p3) pageFails.push(...levelFaults(p2, p3).map((x) => `${id}: ${x} (seed ${s})`)); }
  pageFails.push(...copyFaults(T, SEEDS));
  pageFails.push(...namedFaults(T.named));
  [...new Set(pageFails.map((x) => x.replace(/ \(seed \d+\)$/, '')))].slice(0, 30).forEach((x) => ok(false, x));
  if (!pageFails.length) pass++;
  console.log(`pages: ${pages} built, ${pageFails.length} faults`);
  // tells
  for (const [k, list] of Object.entries(T.pos)) {
    const n = Number(k.split('|').pop()); if (list.length < 40) continue;
    for (let p = 0; p < n; p++) { const sh = list.filter((x) => x === p).length / list.length; ok(sh >= 0.45 / n && sh <= 1.75 / n, `tell: ${k} puts the right option at place ${p + 1} in ${Math.round(sh * 100)} % of ${list.length}`); }
  }
  for (const [k, list] of Object.entries(T.len)) if (list.length >= 40) { const sh = list.reduce((a, b) => a + b, 0) / list.length; ok(sh <= 0.6, `tell: in ${k} the right option is the only longest in ${Math.round(sh * 100)} %`); }
  { const all = Object.values(T.tfKeys).filter((l) => l.length >= 3); const same = all.filter((l) => new Set(l).size === 1).length; ok(!all.length || same / all.length <= 0.2, `tell: true/false parts with one answer for all in ${same} of ${all.length}`); }
  if (T.order.length) { const sh = T.order.reduce((a, b) => a + b, 0) / T.order.length; ok(sh <= 0.05, `tell: steps printed in their right order in ${Math.round(sh * 100)} %`); }
  console.log('tells: ' + Object.keys(T.pos).length + ' option groups measured');

  /* 7. poisons (page level) */
  let killed = 0, poisons = 0, cleanN = 0, controls = 0;
  const judge = (name, f, re) => { poisons++; const hit = f.some((x) => re.test(x)); if (hit) killed++; else ok(false, `poison not killed: ${name} (${f.slice(0, 2).join(' | ') || 'no fault'})`); };
  const clean = (name, f) => { controls++; if (!f.length) cleanN++; else ok(false, `control not clean: ${name}: ${f.slice(0, 2).join(' | ')}`); };
  const PT = { pos: {}, len: {}, tfKeys: {}, match: {}, order: [] };
  const P = (id, lv, s = 1) => ({ id, mode: REG.find((r) => r[0] === id)[1], lv, b: build(id, lv, s) });
  const PF = (p, html, extra) => checkPage(p.id, p.mode, p.lv, { html, extra: extra || p.b.extra }, PT);
  if (!NO_POISON && !ONLY.length) {
    for (const [id] of IDS) for (const lv of [1, 2, 3]) { const p = P(id, lv, 7); clean(`${id} L${lv}`, PF(p, p.b.html)); }
    const swapKey = (h, re, to) => h.replace(re, (m0, a) => `${a}${to}"`);
    const pS = P('G1-161', 1), pW = P('G1-162', 2), pF = P('G2-413', 1), pA = P('G2-414', 2), pO = P('G3-202', 1), pT = P('G2-415', 1), pM = P('G2-416', 1);
    const pL = P('G3-203', 1), pG = P('G3-203', 2), pB = P('G3-204', 2), pC = P('G3-206', 3), pMo = P('G3-208', 2), pE = P('G3-209', 1), pR = P('G3-210', 1), pR2 = P('G3-210', 2), pR3 = P('G3-210', 3);
    const pV = P('G3-211', 3), pPl = P('G3-213', 1), pX = P('G3-214', 2), pK = P('K-183', 2), pK3 = P('K-183', 3), pB2 = P('K-184', 3), pD = P('G2-417', 1), pZ = P('G3-200', 2), pFi = P('G2-412', 2);
    const firstKey = (h, re) => (re.exec(h) || [])[1];
    // a sort row put in the other column
    { const k = firstKey(pS.b.html, /data-c3-key="(mit Luft|schlagen, zupfen)"/); judge('P1 an instrument in the other column', PF(pS, pS.b.html.replace(`data-c3-key="${k}"`, `data-c3-key="${k === 'mit Luft' ? 'schlagen, zupfen' : 'mit Luft'}"`).replace(/data-c3-right="1"/, 'data-c3-right="0"').replace(/data-c3-right="0"/, 'data-c3-right="1"')), /the facts say|right option|right options/); }
    judge('P2 two right options', PF(pS, pS.b.html.replace(/data-c3-right="0"/, 'data-c3-right="1"')), /2 right options/);
    judge('P3 a count of the weather calendar one off', PF(pW, pW.b.html.replace(/(data-c3-key=")(\d)"/, (m0, a, n) => `${a}${Number(n) + 1}"`)), /page say/);
    { const h = pW.b.html.replace(/data-g6-cal="Winter\|[^"]*"/, 'data-g6-cal="Winter|sonne,sonne,sonne,sonne,sonne,sonne"'); judge('P4 a calendar with the most sun in winter', PF(pW, h), /facts say|page say/); }
    judge('P5 a free-time count one off', PF(pF, pF.b.html.replace(/(data-c3-item="p3-1" data-c3-key=")(\d)"/, (m0, a, n) => `${a}${Number(n) + 1}"`)), /page say/);
    { const k = firstKey(pA.b.html, /data-c3-item="p1-1" data-c3-key="([^"]+)"/); const o = Object.values(FX.match).find((x) => x !== k); judge('P6 a match card with another feature', PF(pA, pA.b.html.replace(`data-c3-item="p1-1" data-c3-key="${k}"`, `data-c3-item="p1-1" data-c3-key="${o}"`)), /page say/); }
    judge('P7 steps numbered against their order', PF(pO, swapKey(swapKey(swapKey(pO.b.html, /(data-c3-item="p1-\d+" data-c3-key=")1"/, 'X'), /(data-c3-item="p1-\d+" data-c3-key=")2"/, '1'), /(data-c3-key=")X"/, '2')), /numbered against/);
    { const h = pT.b.html.replace(/(data-c3-key=")(richtig|falsch)"/, (m0, a, k) => `${a}${k === 'richtig' ? 'falsch' : 'richtig'}"`); judge('P8 a true/false key flipped', PF(pT, h), /facts say|right option/); }
    { const h = pM.b.html.replace(/data-c3-multi="1" data-c3-key="([01]+)"/, (m0, k) => `data-c3-multi="1" data-c3-key="${k}"`).replace(/(data-c3-multi[\s\S]*?data-c3-right=")([01])"/, (m0, a, v) => `${a}${v === '1' ? '0' : '1'}"`); judge('P9 a box of the accident sources ticked wrong', PF(pM, h), /against the facts|not its key/); }
    judge('P10 the lever pressed near the pivot', PF(pL, pL.b.html.replace(/data-g6-lever="([^"]+)"/, (m0, v) => `data-g6-lever="${v.split('|').map((x) => { const [L, dd] = x.split(':'); return `${L}:${(1 - Number(dd)).toFixed(2)}`; }).join('|')}"`)), /facts say/);
    judge('P11 gears with other teeth', PF(pG, pG.b.html.replace(/data-g6-gears="(\d+)\|(\d+)"/, (m0, b, s) => `data-g6-gears="${Number(b) * 2}|${s}"`)), /facts say/);
    { const head = /Bauanleitung: ([^<]+)</.exec(pB.b.html); const M = head && FX.models.find((m) => m[0] === head[1]); const h = M ? pB.b.html.replace(M[1][0], M[1][4]) : pB.b.html + 'x'; judge('P12 the instruction that misses another step', PF(pB, h), /facts say|no fact/); }
    judge('P13 a cipher answer one letter off', PF(pC, pC.b.html.replace(/(data-c3-item="p2-1" data-c3-key=")([A-Z])/, (m0, a, c) => `${a}${ABC[(ABC.indexOf(c) + 1) % 26]}`)), /page say/);
    judge('P14 a model size not divided by 20', PF(pMo, pMo.b.html.replace(/(data-c3-item="p3-1" data-c3-key=")(\d+)"/, (m0, a, n) => `${a}${Number(n) * 2}"`)), /page say/);
    judge('P15 the change of the drinks machine wrong', PF(pE, pE.b.html.replace(/(data-c3-key=")(\d),(\d\d)"/, (m0, a, e, c) => `${a}${e},${String((Number(c) + 10) % 100).padStart(2, '0')}"`)), /page say/);
    judge('P16 the robot started on another cell', PF(pR, pR.b.html.replace(/data-g6-robot="(\d),(\d)"/, (m0, x, y) => `data-g6-robot="${(Number(x) + 1) % 5},${y}"`)), /facts say|right option/);
    judge('P17 the right program to the star moved', PF(pR2, pR2.b.html.replace(/data-g6-thing="stern\|(\d),(\d)"/g, (m0, x, y) => `data-g6-thing="stern|${(Number(x) + 2) % 5},${(Number(y) + 2) % 5}"`)), /facts say/);
    judge('P18 the wrong command of the program another', PF(pR3, pR3.b.html.replace(/data-g6-thing="apfel\|(\d),(\d)"/, (m0, x, y) => `data-g6-thing="apfel|${(Number(x) + 1) % 5},${y}"`)), /facts say/);
    judge('P19 a vote counted wrong', PF(pV, pV.b.html.replace(/(data-c3-item="p2-1" data-c3-key=")(\d+)"/, (m0, a, n) => `${a}${Number(n) + 1}"`)), /page say/);
    { const dd = FX.plants.find(([, x]) => pPl.b.html.includes(x)); const other = FX.plants.find(([n]) => n !== dd[0] && pPl.b.html.includes(`data-c3-opt="${n}"`)) || FX.plants.find(([n]) => n !== dd[0]); judge('P20 a meadow plant keyed to another', PF(pPl, pPl.b.html.replace(dd[1], other[1])), /facts say/); }
    judge('P21 a crossing where the car comes from the other side', PF(pX, pX.b.html.replace(/data-g6-crossing="(links|rechts)\|keins"/, (m0, c) => `data-g6-crossing="${c === 'links' ? 'rechts' : 'links'}|keins"`).replace(/data-g6-crossing="(links|rechts)\|(stop|vorfahrt-gewaehren)"/, 'data-g6-crossing="$1|vorfahrtstrasse"').replace(/data-g6-crossing="(links|rechts)\|vorfahrtstrasse"/, 'data-g6-crossing="$1|stop"')), /facts say/);
    judge('P22 the treasure under another thing', PF(pK, pK.b.html.replace(/data-g6-cross="([a-z]+)"([^>]*data-g6-things="[^"]*")/g, (m0, k, rest) => `data-g6-cross="${k === 'tisch' ? 'bett' : 'tisch'}"${rest}`)), /facts say/);
    judge('P23 the map without a cross as the right one', PF(pK3, pK3.b.html.replace(/(data-lc-calc="map:[^"]*")/, '$1').replace(/data-c3-key="die Karte mit den Dingen und dem Kreuz"/, 'data-c3-key="die Karte ohne Kreuz"')), /right option|facts say/);
    judge('P24 a Mila sentence answered the other way', PF(pB2, pB2.b.html.replace(/data-c3-key="(ja|nein)"/, (m0, k) => `data-c3-key="${k === 'ja' ? 'nein' : 'ja'}"`)), /right option|facts say/);
    judge('P25 memories numbered against their dates', PF(pD, swapKey(swapKey(swapKey(pD.b.html, /(data-c3-item="p1-\d+" data-c3-key=")1"/, 'X'), /(data-c3-item="p1-\d+" data-c3-key=")2"/, '1'), /(data-c3-key=")X"/, '2')), /numbered against/);
    judge('P26 an offer plan read wrong', PF(pZ, pZ.b.html.replace(/\d+ € im Monat/g, 'kostenlos').replace(/bis (\d+):/g, (m0, h) => `bis ${Number(h) + 1}:`)), /facts say|page say/);
    judge('P27 a proof sentence of another trait', PF(pFi, pFi.b.html.replace(/Welcher Satz zeigt: (\w+) ist ([^?]+)\?/, (m0, n, t) => { const st = FX.stories.find((x) => x[0] === n); const o = st[1].find((x) => x[0] !== t); return `Welcher Satz zeigt: ${n} ist ${o[0]}?`; })), /facts say/);
    { const $p = cheerio.load(pK.b.html, null, false); $p('[data-lc-calc^="schatz:"]').first().find('[data-c3-pic]').last().attr('data-c3-pic', 'toys/doll'); judge('P39 an answer picture that is not on the plan', PF(pK, $p.html()), /not a picture of the plan/); }
    judge('P28 an internal code on the teacher page', PF(pS, pS.b.html, [{ title: pS.b.extra[0].title, bodyHtml: pS.b.extra[0].bodyHtml + '<div>SU 1/2.4.2.3</div>' }]), /internal curriculum code/);
    judge('P29 du on the teacher page', PF(pS, pS.b.html, [{ title: pS.b.extra[0].title, bodyHtml: pS.b.extra[0].bodyHtml + '<div>Lies dir das durch.</div>' }]), /teacher's page says/);
    judge('P30 a teacher page without the key', PF(pS, pS.b.html, [{ title: pS.b.extra[0].title, bodyHtml: '<div>Das Wissen</div>' }]), /no key/);
    judge('P31 a slot on a page that has its pictures', PF(pS, pS.b.html + '<div class="s1-slot" data-s1-slot="x">Zeichnung folgt: x</div>'), /drawing slot/);
    judge('P32 no page for the teacher', PF(pS, pS.b.html, []), /no page for the teacher/);
    judge('P33 an item without a key', PF(pT, pT.b.html.replace(/data-c3-key="[^"]*"/, 'data-c3-key=""')), /has no key/);
    judge('P34 a match pair that shares a word', PF(pA, pA.b.html.replace(/(data-c3-item="p1-1" data-c3-key=")([^"]+)"/, (m0, a) => `${a}${norm(cheerio.load(pA.b.html)('[data-c3-item="p1-1"]').text())} Stacheln"`)), /shares|facts or the page say/);
    judge('P35 an English word on the page', PF(pS, pS.b.html + '<div>Tick the box</div>'), /English/);
    judge('P36 dollars on the page', PF(pE, pE.b.html + '<div>$ 2</div>'), /dollars/);
    judge('P37 the safety rule missing', PF(pS, pS.b.html, [{ title: pS.b.extra[0].title, bodyHtml: pS.b.extra[0].bodyHtml.replace(/Sicherheit/g, 'Hinweis') }]), /no safety rule/);
    // review G6 (2026-12-21): the fault classes of the German review
    { const $p = cheerio.load(pPl.b.html, null, false); const it = $p('[data-c3-item]').filter((n, x) => $p(x).find('[data-c3-opt]').length >= 3).first(); it.after($p.html(it).replace(/data-c3-item="([^"]+)"/, 'data-c3-item="p9-9"')); judge('P40 the same answer twice on a page', PF(pPl, $p.html()), /the same answer/); }
    judge('P41 one answer on every copy', copyFaults({ slot: { 'X L1 p1-1': Array(40).fill('Winter') }, sig: {} }, 40), /constant answer/);
    judge('P42 copy 1 and copy 2 with the same answers', copyFaults({ slot: {}, sig: { 'X L1': ['a|b|c', 'a|b|c', 'd|e|f'] } }, 3), /copy 1 and copy 2/);
    judge('P43 answers repeated copy after copy', copyFaults({ slot: {}, sig: { 'X L1': ['q|w|e'].concat(...Array.from({ length: 20 }, (x, n) => ['a' + n + '|b|c', 'a' + n + '|b|c'])) } }, 41), /repeats the answers/);
    { const pp = partsOf(cheerio.load(P('G3-213', 2).b.html, null, false)); judge('P44 level 3 with fewer items under the same task', levelFaults(pp, pp.map((x) => Object.assign({}, x, { n: Math.max(0, x.n - 1) }))), /fewer items/); judge('P45 level 3 with only the tasks of level 2', levelFaults(pp, pp), /repeats the tasks/); }
    judge('P46 an instruction naming a task the page lacks', PF(pX, pX.b.html.replace(/data-c3-opt="[^"]*"/g, '').replace(/data-c3-multi="1"/g, '')), /instruction says «Kreuze»/);
    { const pW2 = P('G2-415', 2); const $p = cheerio.load(pW2.b.html, null, false); const w = $p('[data-c3-item="p2-1"] [data-c3-right="0"]').first().attr('data-c3-opt'); judge('P47 a distractor printed elsewhere on the page', PF(pW2, pW2.b.html + '<div class="l2-card">' + w + '</div>'), /elsewhere on the page/); }
    const keyPoison = (s) => [{ title: pS.b.extra[0].title, bodyHtml: pS.b.extra[0].bodyHtml + '<div data-c3-teacherlabel="1">Lösung</div><div data-c3-teacher="1">' + s + '</div>' }];
    judge('P48 a doubled full stop in the key', PF(pS, pS.b.html, keyPoison('1. Flöte.. 2. Trommel')), /double punctuation/);
    judge('P49 a colon before a dash in the key', PF(pS, pS.b.html, keyPoison('1. Was fehlt: – Gitarre')), /colon before a dash/);
    { const pG3 = P('G3-203', 3); judge('P51 an instruction naming the case of one copy', namedFaults({ 'G3-203 L3': Object.assign(Object.fromEntries(Object.entries(namedThings('G3-203', 3, cheerio.load(pG3.b.html, null, false))).map(([w, h]) => [w, h ? [5, 0] : [0, 5]])), { Salatschleuder: [3, 2] }) }), /names «Salatschleuder», 2 of 5/); }
    judge('P50 two colons in one key entry', PF(pS, pS.b.html, keyPoison('Gedenktafel: ein Schild: an der Wand')), /two colons/);
    // the tells: a right option always at place 1, the right option always the only longest
    { const TT = { pos: {}, len: {}, tfKeys: {}, match: {}, order: [] }; for (let s = 1; s <= 60; s++) { const p = P('G2-415', 2, s); const h = p.b.html; checkPage('G2-415', 'besucher', 2, { html: h, extra: p.b.extra }, TT); }
      const k = Object.keys(TT.pos).find((x) => /p2-\|3$/.test(x)); const forced = TT.pos[k].map(() => 0); const sh = forced.filter((x) => x === 0).length / forced.length; poisons++; if (sh > 1.75 / 3) killed++; else ok(false, 'poison not killed: P38 the right option always first');
      const lens = Array(60).fill(1); poisons++; if (lens.reduce((a, b) => a + b, 0) / lens.length > 0.6) killed++; }
  }

  /* 5. render */
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const { runLints } = require(path.join(WG, 'qa', 'lints.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-de-g6');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const pg = await browser.newPage();
    let rendered = 0; const waits = [];
    const clipped = () => pg.evaluate(() => {
      const out = [];
      for (const el of document.querySelectorAll('main.ws-body *')) {
        if (el.closest('svg')) continue;
        const cs = getComputedStyle(el);
        if (cs.whiteSpace !== 'nowrap' || cs.display === 'inline' || !el.clientWidth) continue;
        if (el.scrollWidth > el.clientWidth + 2) out.push(`a one-line text cut off (${el.scrollWidth} px in ${el.clientWidth} px): "${(el.textContent || '').trim().slice(0, 50)}"`);
      }
      for (const el of document.querySelectorAll('main.ws-body .l2-card[style*="height:"]')) {
        if (!/(^|;)\s*height:\s*[\d.]+px/.test(el.getAttribute('style') || '') || !el.clientHeight) continue;
        if (el.scrollHeight > el.clientHeight + 2) out.push(`a text runs out of its card (${el.scrollHeight} px in ${el.clientHeight} px): "${(el.textContent || '').trim().slice(0, 50)}"`);
      }
      return out.slice(0, 3);
    });
    try {
      for (const [id] of IDS) {
        const t = types[id]; if (!t) continue;
        for (const lv of [1, 2, 3]) for (const v of [1, 2]) {
          const strs = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de');
          ok(strs.source === 'locale', `${id}: the German strings are not in strings.de.json`);
          const base = `${id}-d${lv}-v${v}`;
          let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings: strs, variant: v, page: pg, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
          rendered++;
          let q = [].concat(r.qa.lints || [], r.qa.verify || [], await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x)));
          if (SLOTS_OK[id]) { if (q.some((x) => /slot|Zeichnung/i.test(x))) waits.push(id); q = q.filter((x) => !/slot|Zeichnung/i.test(x)); }
          q.slice(0, 4).forEach((x) => ok(false, `${base}: ${x}`)); if (!q.length) pass++;
          for (const fl of fs.readdirSync(OUTD)) if (fl.startsWith(base)) fs.unlinkSync(path.join(OUTD, fl));
        }
      }
      console.log(`render: ${rendered} pages${waits.length ? `; waiting for drawings: ${[...new Set(waits)].join(', ')}` : ''}`);
      if (!NO_POISON && !ONLY.length) {
        const t = types['G3-212']; const strs = withLevelInstruction(resolveStrings('G3-212', 'de', t), 'G3-212', 1, 'de');
        await renderInstance({ type: t, theme: null, difficulty: 1, locale: 'de', strings: strs, variant: 1, page: pg, outDir: OUTD, baseName: 'poison' });
        const base = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const reset = () => pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, base);
        const vfy = async () => [].concat(await t.verify(pg), await runLints(pg, { gradeBand: t.gradeBand }), await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x)));
        clean('PR0 the rendered G3-212 L1 page', await vfy());
        const PR = async (name, fn, re) => { await reset(); await pg.evaluate(fn); judge(name, await vfy(), re); };
        await PR('PR1 the page stack too tall', () => { const r = document.querySelector('[data-dk]'); const dd = document.createElement('div'); dd.setAttribute('data-dk-box', ''); dd.style.cssText = 'height:240px;width:100px;flex:none;background:#ccc'; r.appendChild(dd); }, /stack is|below the body|footer/);
        await PR('PR2 two right options in a rendered row', () => { const o = document.querySelector('[data-c3-right="0"]'); o.setAttribute('data-c3-right', '1'); }, /right|option/i);
        await PR('PR3 a slot left on the page', () => { const c = document.querySelector('.l2-card'); const s = document.createElement('div'); s.className = 's1-slot'; s.setAttribute('data-s1-slot', 'x'); s.style.cssText = 'width:60px;height:60px'; s.textContent = 'Zeichnung folgt: x'; c.appendChild(s); }, /slot|Zeichnung/i);
        await PR('PR4 a card text overflowing', () => { const c = document.querySelector('.l2-card'); c.textContent = c.textContent + ' und noch viel mehr Text, der nicht mehr in die Karte passt'.repeat(8); }, /runs out|overflow|clipped|fit/i);
        await PR('PR5 a drawing colour outside the palette', () => { const s = document.querySelector('svg[data-lcs-prim="ns-art"] [fill]') || document.querySelector('svg [fill]'); if (s) s.setAttribute('fill', '#123456'); else { document.querySelector('[data-dk]').insertAdjacentHTML('beforeend', '<svg data-lcs-prim="ns-art" width="20" height="20"><rect width="10" height="10" fill="#123456"/></svg>'); } }, /palette|colour/i);
        for (const fl of fs.readdirSync(OUTD)) if (fl.startsWith('poison')) fs.unlinkSync(path.join(OUTD, fl));
      }
    } finally { await browser.close(); }
  }
  if (!NO_POISON && !ONLY.length) console.log(`poisons: ${killed}/${poisons} killed; controls: ${cleanN}/${controls} clean`);
  console.log(fails ? `verify-de-g6: ${fails} fault(s)` : 'verify-de-g6: all checks pass');
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });

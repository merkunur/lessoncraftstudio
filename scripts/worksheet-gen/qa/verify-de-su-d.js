#!/usr/bin/env node
/**
 * verify-de-su-d.js — the gate of Batch DE-SU-D (German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-17):
 * the new German Klasse-3 pages of the su-de-3d engine (types/_shared/su-de-3d.js, data/sach/su-de-3d*.js: the NEEDS rows
 * G3-867 … G3-929, G3-412 … G3-432 and the twins G3-863 … G3-866), the twins G3-860 … G3-862 and the grade-2/3 pages made
 * German (types/_shared/su-de-k-german.js with data/sach/su-de-3d-german.js, -dk.js, -tx.js and -banks.js).
 *
 *   node qa/verify-de-su-d.js [--seeds=400] [--no-render] [--no-poison] [--only=G3-867,...] [--show=60]
 *
 *   1 registry  39 engine types, German only (an English page is refused), grade band G3, title <= 70 and unique among the
 *               German titles, a German and an English instruction per level, three different level instructions,
 *               copies 1 and 2 differ, the exercise type is in the taxonomy; each twin's English type loads
 *   2 bank      every closed entry of every bank (sort, true/false, match, question, order) against the GATE'S OWN facts
 *   3 pages     SEEDS pages a level: every item has a key; ONE right option and it is the key; every key against the
 *               gate's facts or RECOMPUTED from what the page prints (the weather, city, forecast, magnet, paper, transport,
 *               timetable, factory and history tables; the climate values; the ingredients printed bold; the changed
 *               photo rows; the towns, river, lake, forest, hills, motorway, railway, port and airfield of the drawn
 *               district maps, measured; the blocks of each drawn seesaw, counted; the bridge drawings in their order;
 *               the paper clip on each drawn ruler); the order of the steps; no slot, no placeholder, no English word; a
 *               page for the teacher with the key, the safety rule where the class experiments or goes out, the teacher
 *               addressed as "Sie"
 *   4 tells     over the SEEDS pages of a level: the right option's place, a match line straight across, the right option
 *               the longest, the same keys on most copies, a card that shares a word stem with its answer, one answer
 *               pattern on most copies, a copy-dependent answer that does not depend on the copy; the teacher page never
 *               names what the page lacks; a writing task says what counts
 *   5 render    copies 1 and 2 and the heaviest page of each level, through the real print pipeline: every lint and the
 *               type's own verify (stack 620-740, fit, one right option), and no one-line text cut off
 *   6 German    every type made German: SEEDS German pages a level build, carry the German mark and no English word
 *   6b foreign  no German page prints a word of its source-language (en / sv) text (qa/de-su-a-foreign.js)
 *   7 poisons   every check spoiled once, each must fail with its own message; each against a clean control
 */
'use strict';
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const D3 = require(path.join(WG, 'data', 'sach', 'su-de-3d.js'));
const BANKS = require(path.join(WG, 'data', 'sach', 'su-de-3d-banks.js'));
const GERMAN = require(path.join(WG, 'data', 'sach', 'su-de-3d-german.js')).GERMAN;
const FOREIGN = require(path.join(WG, 'qa', 'de-su-a-foreign.js'));
const TAXO = require(path.join(WG, '..', '..', 'frontend', 'config', 'topics-taxonomy.json'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
/** the engine types and their modes (the gate's own list) */
const MODE = {
  'G3-863': 'magnet', 'G3-864': 'wetterdaten', 'G3-865': 'klima', 'G3-866': 'wohnen', 'G3-867': 'eier', 'G3-868': 'reste', 'G3-869': 'kartoffel',
  'G3-886': 'wasser', 'G3-887': 'erstehilfe', 'G3-888': 'karten', 'G3-889': 'medien', 'G3-901': 'einkaufen', 'G3-902': 'werbung', 'G3-903': 'staedtewetter',
  'G3-904': 'vorhersage', 'G3-927': 'jahreszeiten', 'G3-928': 'wolfhund', 'G3-929': 'wasserpflanzen', 'G3-412': 'wassertiere', 'G3-413': 'landkreis',
  'G3-414': 'verkehrswege', 'G3-415': 'gemeinderat', 'G3-416': 'ortsgeschichte', 'G3-417': 'museum', 'G3-418': 'filmgeschichte', 'G3-419': 'zutaten',
  'G3-420': 'bruecken', 'G3-421': 'papierprofile', 'G3-422': 'gleichgewicht', 'G3-423': 'feuerdreieck', 'G3-424': 'loeschen', 'G3-425': 'feuerwehr',
  'G3-426': 'waschen', 'G3-427': 'fabrik', 'G3-428': 'geraete', 'G3-429': 'berufe', 'G3-430': 'verkehrsmittel', 'G3-431': 'region', 'G3-432': 'kompass',
};
const ALL = Object.keys(MODE);
const IDS = ONLY.length ? ALL.filter((x) => ONLY.includes(x)) : ALL;
const GIDS = ONLY.length ? Object.keys(GERMAN).filter((x) => ONLY.includes(x)) : Object.keys(GERMAN);
/** the German-only twins and the English type each one stands in for */
const TWIN_OF = { 'G3-860': 'G3-625', 'G3-861': 'G3-799', 'G3-862': 'G2-622', 'G3-863': 'G3-586', 'G3-864': 'G3-589', 'G3-865': 'G3-591', 'G3-866': 'G3-617' };

let pass = 0; const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const norm = (s) => String(s).replace(/­/g, '').replace(/[\s⁠]+/g, ' ').trim();
const THR = (p, n) => Math.max(0.12, 3.5 * Math.sqrt((p * (1 - p)) / Math.max(1, n)));
const ENGLISH = /\b(the|and|you|your|draw|circle|colou?r|write|match|check|trace|count|look|which|what|how|many|picture|yes|with|this|that|are|they|them|grown-?ups?|teacher|answer key)\b/i;
/** every page of these modes names a safety rule (the class experiments, handles fire, magnets, tools, goes out) */
const SAFETY = new Set(['magnet', 'erstehilfe', 'wasser', 'wolfhund', 'wasserpflanzen', 'feuerdreieck', 'loeschen', 'geraete', 'kompass']);
/** the drawings still to be made (a made-German Swedish page with a slot waits for drawings and is not rendered clean) */
const SLOTS_OK = { };   // G2-746: its four drawings are installed (2026-12-17), no type of the batch waits for one
const DU = /\b(du|dich|dir|dein|deine|deinen|deinem|deiner|deines)\b/i;
const unquoted = (s) => s.replace(/„[^“]*“/g, ' ').replace(/«[^»]*»/g, ' ').replace(/"[^"]*"/g, ' ');
function adultText(bodyHtml) {
  const $ = cheerio.load(bodyHtml || '', null, false); $('style,script').remove();
  if (!$('[data-c3-teacherlabel]').length) return norm($.root().text());
  const out = [];
  $('[data-c3-teacher]').each((i, e) => { const lab = norm($(e).prevAll('[data-c3-teacherlabel]').first().text()); if (!/^(Lösung|Key)\b/.test(lab)) out.push(norm($(e).text())); });
  return out.join(' ');
}

/* ================================================================ the gate's own facts: [what the item says, its answer] */
const R = 'richtig', F = 'falsch';
const FACT = {
  magnet: [[/Dinge an, die er nicht berührt/, R], [/zieht alle Metalle an/, F], [/wirkt durch ein Blatt Papier/, R], [/großer Magnet ist immer stärker/, F], [/Nahe am Magneten ist die Kraft am stärksten/, R],
    [/Ein Magnet zieht Holz an/, F], [/Je weiter die Büroklammer/, 'schwächer'], [/Warum macht man jeden Versuch dreimal/, 'Ein einzelner Wert kann ein Zufall sein.'], [/Was zieht ein Magnet an/, 'einen Eisennagel']],
  wetterdaten: [[/Mit einem Thermometer/, R], [/Thermometer im Schatten/, R], [/in der prallen Sonne/, F], [/zur gleichen Zeit/, R]],
  klima: [[/Regenwald ist es das ganze Jahr warm/, R], [/Regenwald regnet es fast nie/, F], [/im Juli wärmer als im Januar/, R], [/Wüste fällt viel Regen/, F], [/kalten Gebieten wachsen hohe Bäume|Polargebieten wachsen hohe Bäume/, F],
    [/heiß und trocken ist, wachsen nur wenige Pflanzen/, R]],
  wohnen: [[/^[A-D]: (Ruhrgebiet|Hamburg|Rhein-Main)$/, 'viele Menschen'], [/^[A-D]: (Alpen|Seenplatte|Bayerischer Wald)$/, 'wenige Menschen'],
    [/\((Ruhrgebiet|Rhein-Main)\) viele Menschen/, 'viele Arbeitsplätze'], [/\(Hamburg\) viele Menschen/, 'ein großer Hafen']],
  eier: [[/^Code 0/, 'mehr Platz, Öko-Futter, Auslauf ins Freie'], [/^Code 1/, 'draußen auf der Wiese, normales Futter'], [/^Code 2/, 'nur im Stall, nie draußen'], [/^Code 3/, 'eng in Gitterabteilen, nie draußen'],
    [/Auf dem Ei steht 0-/, 'draußen, mit Biofutter'], [/Auf dem Ei steht 1-/, 'tagsüber draußen auf einer Wiese'], [/Auf dem Ei steht 2-/, 'nur im Stall auf dem Boden'], [/Auf dem Ei steht 3-/, 'in Käfigen'],
    [/Bio-Eier sind meistens billiger/, F], [/Farbe der Schale zeigt/, F], [/erste Ziffer auf dem Ei zeigt/, R], [/Was kosten die Bio-Eier/, '4,79 €'], [/Freilandhühner können tagsüber/, R],
    [/Code 2 laufen jeden Tag auf einer Wiese/, F], [/«DE» auf dem Ei heißt/, R]],
  reste: [[/Druckstelle|braunen Flecken|Brot vom Vortag|MHD vorgestern, riecht gut|etwas weich|Nudeln vom Mittag|^eine krumme Möhre$/, 'noch essen'],
    [/Brot mit grünem Schimmel|weißem Schimmel|zu verbrauchen bis» gestern|Marmelade mit Schimmel|sauer riecht und Flocken/, 'wegwerfen'],
    [/wenn man den Schimmel abschneidet/, F], [/krumme Möhre schmeckt genauso gut/, R], [/Nach dem Mindesthaltbarkeitsdatum kann man vieles noch essen/, R]],
  kartoffel: [[/^Blatt$/, 'grün, macht mit Sonnenlicht Nahrung'], [/^Blüte$/, 'weiß oder lila, aus ihr werden Beeren'], [/^Knolle$/, 'wächst unter der Erde, die essen wir'], [/^Mutterknolle$/, 'die Kartoffel, die man gelegt hat'],
    [/^Stängel$/, 'trägt Blätter und Blüten über der Erde'], [/^Wurzel$/, 'holt Wasser aus dem Boden'], [/Was ist giftig/, 'grüne Stellen an der Knolle'], [/Welchen Teil der Kartoffelpflanze essen wir/, 'die Knolle']],
  wasser: [[/Badewasser|Spülwasser|Toilettenpapier|Händewaschen/, 'Abfluss oder WC'], [/Feuchttücher|Haare aus der Bürste|Wattestäbchen|Bratfett/, 'Mülltonne'],
    [/Gift gegen Unkraut|Pinselreiniger|Reste von Lack/, 'Schadstoffsammlung']],
  erstehilfe: [[/^Beule$/, 'mit einem Kühlpack kühlen, in ein Tuch gewickelt'], [/^Nasenbluten$/, 'den Kopf nach vorn beugen und den Nacken kühlen'], [/^Schürfwunde$/, 'den Schmutz mit sauberem Wasser ausspülen'],
    [/^Splitter$/, 'einem Erwachsenen zeigen, der ihn mit der Pinzette entfernt'], [/^kleine Verbrennung$/, 'die Stelle unter fließendes, kühles Wasser halten'], [/Was fragt die Leitstelle zuerst/, 'Wo ist es passiert?'],
    [/schwer verletzt/, '112'], [/Bienenstich|Wespenstich/, 'den Stachel vorsichtig herausnehmen lassen und kühlen']],
  karten: [[/Höhenlinien|Wie steil ist der Weg/, 'Wanderkarte'], [/Bus komme ich zum Zoo|farbige Strecken mit Haltestellen/, 'Liniennetzplan'], [/Regnet es morgen|Sonne, Wolken und Regentropfen/, 'Wetterkarte'],
    [/Straßennamen und Hausnummern|vom Bahnhof zum Rathaus/, 'Stadtplan'], [/Welche Länder grenzen an Deutschland/, 'Europakarte im Atlas'], [/Häuser so groß wie in echt/, F], [/Stadtplan zeigt das Wetter/, F],
    [/Karte zeigt die Erde von oben|Karte zeigt ein Gebiet von oben/, R], [/Legende erklärt die Zeichen/, R]],
  medien: [[/^(Musik hören|ein Hörspiel hören|ein Spiel auf dem Tablet spielen|einen Zeichentrickfilm schauen)$/, 'Unterhaltung'],
    [/^(den Wetterbericht ansehen|die Kindernachrichten schauen|die Öffnungszeiten vom Freibad suchen|im Busfahrplan nachsehen|nachsehen, wann der Zirkus kommt)$/, 'Information'],
    [/^(eine Sprachnachricht schicken|einen Brief an die Brieffreundin schreiben|mit Oma telefonieren)$/, 'Kontakt'], [/^(ein Erklärvideo zum Einmaleins ansehen|am Computer Rechenaufgaben üben|mit einer App Englischwörter üben|mit einer App lesen üben)$/, 'Lernen']],
  einkaufen: [[/^Bio-Siegel$/, 'Lebensmittel aus ökologischem Anbau'], [/^Blauer Engel$/, 'schont die Umwelt, z. B. Recyclingpapier'], [/^Fairtrade$/, 'Bauern bekommen einen fairen Preis'],
    [/neue Plastiktüte ist besser/, F], [/worin trägst du/, 'im Stoffbeutel'], [/Gurken: wie verpackt/, 'lose ohne Folie'], [/Joghurt für die Familie/, 'ein großer Becher'], [/Mehrwegflaschen werden gespült/, R],
    [/Obst aus der Region hat einen kurzen Weg/, R], [/Saft kaufen/, 'in der Mehrwegflasche'], [/verpackt ist, ist immer gesünder/, F], [/Äpfel im Herbst: woher/, 'aus der Region']],
  werbung: [[/Alle Menschen sehen aus wie auf Werbefotos/, F], [/Auf Werbefotos wird oft etwas verändert/, R], [/Echte Haut hat Poren/, 'stimmt'], [/Werbefoto zeigt immer, wie jemand wirklich/, F],
    [/Menschen sehen ganz verschieden aus/, 'stimmt'], [/sofort viele Freunde|nie wieder Pickel|Nur mit diesem Shampoo/, 'Werbung'], [/Werbefotos werden oft am Computer verändert/, 'stimmt'], [/Werbung will, dass wir etwas kaufen/, R]],
  staedtewetter: [],
  vorhersage: [[/Landwirt will Heu machen/, 'ob es trocken bleibt'], [/Seglerin will auf den See/, 'wie stark der Wind weht'], [/Wandergruppe will auf einen Berg/, 'ob ein Gewitter kommt']],
  jahreszeiten: [[/Aprilwetter|ersten warmen Sonnentage/, 'Frühling'], [/Glatteis|Schnee und Frost/, 'Winter'], [/Hitze und Gewitter|lange, warme Abende/, 'Sommer'], [/Nebel am Morgen|Nebel und buntes Laub|Blätter wegwehen/, 'Herbst'],
    [/Welche Stadt ist im (Januar|Februar|September|November|Dezember) wärmer/, 'Hamburg'], [/Welche Stadt ist im (Juni|Juli) wärmer/, 'München'], [/In welchem Monat ist es in München am wärmsten/, 'im Juli'], [/In welchem Monat ist es in München am kältesten/, 'im Januar']],
  wolfhund: [[/Hund stammt vom Wolf ab/, R], [/fremden Hund streicheln/, 'den Halter fragen'], [/Wolf ist ein Haustier/, F], [/fremder Hund kommt auf dich zu/, 'ruhig stehen bleiben'], [/leben heute wieder Wölfe/, R],
    [/Wölfe jagen vor allem Menschen/, F], [/Futter im Napf|an der Leine|vom Menschen gezüchtet|bei einer Familie im Haus/, 'Hund'], [/Menschen meist aus dem Weg|jagt Rehe|im Rudel|wild im Wald/, 'Wolf'],
    [/feine Nase|zeigt die Zähne|mit Ohren und Schwanz/, 'beide']],
  wasserpflanzen: [[/^Schilf$/, ['Hohle, feste Halme halten es im Wind aufrecht.', 'am Ufer im Röhricht']], [/^Seerose$/, ['In Blatt und Stiel ist Luft, darum schwimmen die Blätter.', 'mit Schwimmblättern']],
    [/^Wasserlinse$/, ['Winzige Blättchen voller Luft treiben oben auf dem Teich.', 'frei schwimmend']], [/^Rohrkolben$/, 'am Ufer im Röhricht'], [/^Teichrose$/, 'mit Schwimmblättern'], [/^Froschbiss$/, 'frei schwimmend'],
    [/Seerose wurzelt im Schlamm/, R], [/Röhricht verstecken sich viele Vögel/, R], [/Schilf wächst mitten im tiefen Wasser/, F], [/Wasserlinsen haben lange Wurzeln/, F]],
  wassertiere: [[/^(Forelle|Karpfen|Hecht)$/, ['Kiemen', 'im Wasser']], [/^(Stockente|Höckerschwan|Ringelnatter)$/, ['Lunge', 'an Land']], [/^Biber$/, 'Lunge'], [/^(Grasfrosch|Erdkröte)$/, ['erst Kiemen, dann Lunge', 'im Wasser']],
    [/^Bergmolch$/, 'erst Kiemen, dann Lunge'], [/^Libelle$/, 'im Wasser'], [/Frosch lebt immer nur im Wasser/, F], [/Enten müssen zum Atmen an die Luft/, R], [/Fische atmen mit Kiemen/, R],
    [/Kaulquappen atmen mit einer Lunge/, F], [/aus der Larve eine Libelle wird/, 'Verwandlung']],
  landkreis: [],
  verkehrswege: [[/Autobahn darf man mit dem Fahrrad/, F], [/Autobahn gibt es keine Ampeln/, R], [/Auf eine Autobahn kommt man an jeder Stelle/, F], [/Schiff kann auf dem Fluss schwere Lasten/, R], [/Güterzüge bringen Waren/, R]],
  gemeinderat: [[/^der Gemeinderat$/, 'stimmt über wichtige Fragen im Ort ab'], [/^die Bürgerinnen und Bürger$/, 'wählen den Gemeinderat'], [/^die Bürgermeisterin$/, 'leitet die Gemeinde und die Sitzungen'],
    [/^die Verwaltung im Rathaus$/, 'stellt Ausweise aus und bearbeitet Anträge'], [/Schulgebäude renoviert|Bücherei länger öffnet|Freibad im Sommer öffnet|neuer Spielplatz gebaut|neues Baugebiet/, 'die Gemeinde'],
    [/Sommerferien beginnen|welche Fächer|auf der Autobahn fahren darf|Bundeskanzler/, 'nicht die Gemeinde']],
  ortsgeschichte: [],
  museum: [[/Archiv werden alte Papiere sorgfältig/, R], [/Archiv wirft man alte Urkunden weg/, F], [/Museum darf man alles anfassen/, F], [/Museen bewahren alte Dinge/, R],
    [/hinter Glas/, 'damit sie nicht kaputtgehen'], [/Was ist eine Quelle/, 'etwas aus früherer Zeit, das davon erzählt'], [/Baupläne vom Rathaus|Kirchenbuch|Protokoll einer Ratssitzung|Steuerlisten der Gemeinde/, 'Archiv'],
    [/Faustkeil|Kleid aus dem Jahr 1900|Spinnrad|Dampflok|Ritterrüstung/, 'Museum']],
  filmgeschichte: [[/Turnieren kämpften Ritter|dicke Mauern zum Schutz|meisten Menschen waren Bauern|Page, dann Knappe|Rüstungen aus Metall|Viele Ritter lebten auf einer Burg/, 'wirklich'],
    [/zaubern und fliegen|über eine Burgmauer springen|Riesen halfen|Zauberschwerter|gegen Drachen/, 'erfunden'], [/Drachen gibt es nur in Geschichten/, R], [/Film zeigt immer genau/, F],
    [/Im Sachbuch kann man nachlesen/, R], [/im Film zu sehen ist, ist immer wirklich passiert/, F]],
  zutaten: [],
  bruecken: [[/Hängebrücke hängt die Fahrbahn an Seilen/, R], [/Dreiecke machen ein Fachwerk stabil/, R], [/Bogen leitet die Last zu den beiden Ufern/, R], [/Viereck aus Stäben ist stabiler/, F], [/einfacher Balken trägt über eine sehr lange/, F]],
  papierprofile: [[/Stahl haben auch geformte Träger/, R], [/Flaches Papier trägt am meisten/, F], [/Gefaltetes Papier trägt mehr als flaches/, R]],
  gleichgewicht: [[/nur mit einem gleich schweren Kind/, F], [/Balkenwaage ist im Gleichgewicht, wenn beide Seiten gleich schwer/, R], [/Je weiter außen ein Klotz sitzt/, R]],
  feuerdreieck: [[/Glas wird über eine brennende Kerze|Kerzenlöscher abgedeckt|Sand geschüttet/, 'Luft'], [/ganze Holz im Lagerfeuer ist verbrannt|Gashahn am Herd wird zugedreht/, 'Brennstoff'],
    [/spritzt Wasser auf brennendes Holz|Wasser wird auf die Glut gegossen/, 'Wärme']],
  loeschen: [[/holen Kinder Erwachsene und rufen 112/, R], [/Brennendes Fett löscht man mit Wasser/, F], [/Elektrogerät löscht man mit Wasser/, F], [/Löschdecke nimmt dem Feuer die Luft/, R],
    [/Deckel auf der Pfanne nimmt|Die Löschdecke nimmt dem Feuer …/, 'die Luft'], [/Wasser auf dem Papierkorb nimmt/, 'die Wärme'], [/Gashahn zudreht, nimmt/, 'den Brennstoff'],
    [/Kleidung eines Menschen brennt/, 'Löschdecke umlegen oder am Boden wälzen'], [/Elektrogerät brennt\./, 'kein Wasser! Erwachsene holen, 112 rufen'], [/Papierkorb brennt/, 'mit Wasser löschen'],
    [/Teelicht soll ausgehen/, 'den Kerzenlöscher aufsetzen'], [/Fett brennt in der Pfanne/, 'Deckel drauf, Herd aus, nie Wasser!']],
  feuerwehr: [[/^Atemschutzgerät$/, 'gibt Luft zum Atmen im Rauch'], [/^Drehleiter$/, 'reicht bis in hohe Stockwerke'], [/^Helm$/, 'schützt den Kopf'], [/^Schlauch$/, 'bringt das Wasser zum Brand'],
    [/^Wärmebildkamera$/, 'findet Menschen im dichten Rauch'], [/^Bergen$/, 'ein Unfallauto von der Straße holen'], [/^Löschen$/, 'einen Brand ausmachen'], [/^Retten$/, 'Menschen und Tiere aus Gefahr holen'],
    [/^Schützen$/, 'ausgelaufenes Öl binden, damit die Umwelt sauber bleibt'], [/versteckt man sich unter dem Bett/, F], [/Rauch im Flur bleibt man im Zimmer/, R], [/kommt nur, wenn es brennt/, F],
    [/Notrufnummer der Feuerwehr ist 112/, R], [/löschen Freiwillige/, R]],
  waschen: [[/Waschmaschine, was ein Waschbrett nicht braucht/, 'Strom'], [/Was macht die Waschmaschine heute allein/, 'waschen, spülen, schleudern'], [/Wie lange dauerte der Waschtag/, 'einen ganzen Tag']],
  fabrik: [[/Schneiderin näht ein Hemd ganz allein/, R], [/Fabrik entstehen weniger Hemden/, F], [/immer wieder denselben Arbeitsschritt/, R], [/Maschinen helfen in der Fabrik/, R]],
  geraete: [[/^Batterie$/, 'gibt den Strom'], [/^Feder$/, ['drückt die Batterien an den Kontakt', 'zieht den Hebel zurück']], [/^Glocke$/, 'schwingt und klingt'], [/^Hebel$/, 'wird mit dem Daumen gedrückt'],
    [/^Klöppel$/, 'schlagen gegen die Glocke'], [/^Lämpchen$/, 'leuchtet'], [/^Schalter$/, 'schließt und öffnet den Stromkreis'], [/^Spiegel$/, 'wirft das Licht nach vorn'], [/^Zahnrad$/, 'dreht die Klöppel schnell im Kreis'],
    [/Fahrradklingel braucht eine Batterie/, F], [/Feder bringt den Hebel zurück/, R], [/Klingel klingt, weil die Glocke schwingt/, R]],
  berufe: [[/^Bäcker$/, 'backt Brot und Brötchen'], [/^Erzieher$/, 'betreut Kinder in der Kita'], [/^Feuerwehrfrau$/, 'löscht Brände und rettet Menschen'], [/^Kfz-Mechatronikerin$/, 'repariert Autos'],
    [/^Krankenpfleger$/, 'versorgt Patientinnen und Patienten auf der Station'], [/^Pilotin$/, 'fliegt ein Flugzeug'], [/nur etwas für Jungen/, F], [/passt gut, wenn man die Arbeit gern/, R], [/Jungen können Krankenpfleger/, R],
    [/Mädchen können Feuerwehrfrau/, R], [/Nur Frauen können in einer Kita/, F]],
  verkehrsmittel: [[/keine Abgase und ist schneller als zu Fuß/, 'Fahrrad'], [/zum Bäcker um die Ecke/, 'zu Fuß'], [/Insel in der Nordsee/, 'Fähre'], [/Mit dem Fahrrad entstehen keine Abgase/, R], [/voller Bus macht für jedes Kind weniger Abgase/, R], [/Zu Fuß ist man auf langen Strecken am schnellsten/, F], [/Fähre fährt auf Straßen und Schienen/, F], [/ohne Abgase am langsamsten/, 'zu Fuß'], [/für jedes Kind am meisten Abgase/, 'Auto'], [/für jedes Kind wenig, aber nicht gar keine Abgase/, 'Bus'], [/großen Schrank vom Möbelhaus/, 'Auto mit Anhänger'], [/Stadt, die 300 km weit weg/, 'Bahn']],
  region: [[/^(Ananas|Bananen|Kaffee|Kakao|Orangen|Reis)$/, 'von weit her'], [/^(Äpfel|Kartoffeln|Kirschen|Milch|Möhren|Spargel|Weißkohl)$/, 'von hier'], [/Wann wachsen Erdbeeren/, 'im Juni'],
    [/Wann werden bei uns Äpfel/, 'im Herbst'], [/Wann wird bei uns Spargel/, 'im Mai']],
  kompass: [[/Karten ist Norden oben/, R], [/Kompassnadel zeigt nach Norden/, R], [/Sonne geht im Westen auf/, F], [/Mittags steht die Sonne im Norden/, F], [/Osten liegt gegenüber von Westen/, R],
    [/^Links auf der Windrose/, 'Westen'], [/^Rechts auf der Windrose/, 'Osten'], [/^Unten auf der Windrose/, 'Süden'], [/Sonne am Abend/, 'im Westen'], [/Sonne am Mittag/, 'im Süden'],
    [/Sonne am Morgen/, 'im Osten'], [/Sonne bei uns nie/, 'im Norden']],
};
/** the steps in their true order */
const ORDER = {
  wasser: [/aus dem Waschbecken in das Rohr/, /Kanal unter der Straße/, /Kläranlage/, /saubere Wasser fließt in den Fluss/],
  erstehilfe: [/Ansprechen und anfassen/, /Arm, der dir näher ist/, /anderen Arm über die Brust/, /Person zu dir drehen/],
  kartoffel: [/Saatkartoffeln werden in die Erde gelegt/, /zu Dämmen angehäufelt/, /Kartoffelpflanzen blühen/, /Kartoffeln werden geerntet/],
  wassertiere: [/legt seine Eier ins Wasser/, /schlüpft eine Larve/, /Larve klettert an einem Halm/, /Libelle schlüpft und trocknet/],
  gemeinderat: [/schreiben einen Brief an die Bürgermeisterin/, /bringt den Wunsch in den Gemeinderat/, /spricht darüber und stimmt ab/, /lässt den Spielplatz bauen/],
  waschen: [/am Fluss auf Steinen/, /Waschbrett geschrubbt/, /Walzen der Wringmaschine gedreht/, /schleudert ganz allein/],
  fabrik: [/zu Garn gesponnen/, /Stoff gewebt/, /zugeschnitten/, /zusammengenäht/, /Knöpfe werden angenäht/, /gebügelt und verpackt/],
  geraete: [/Du drückst den Hebel/, /Zahnrad dreht sich/, /Klöppel schlagen gegen die Glocke/, /Glocke schwingt und klingelt/, /Feder zieht den Hebel zurück/,
    /schiebst den Schalter an/, /Stromkreis ist geschlossen/, /Strom fließt von der Batterie/, /Lämpchen leuchtet/],
  region: [/wachsen in Ecuador/, /grün geerntet/, /Kühlschiff/, /Reiferei/, /Lastwagen bringt sie/],
  karten: [], ortsgeschichte: 'YEARS',
};
/** the events of the made-up town and their years (the gate's own table) */
const YEAR = { 'Urkunde genannt': 1150, 'Kirche wird gebaut': 1480, 'Dreißigjährigen Krieg': 1632, 'Eisenbahn kommt': 1847, 'erste Schule': 1902, 'Freibad wird eröffnet': 1962, 'Neubaugebiet': 2005, 'Mensa': 2020 };
const yearOf = (s) => { const k = Object.keys(YEAR).find((x) => s.includes(x)); return k ? YEAR[k] : null; };
const factFor = (mode, ctx) => {
  const hits = (FACT[mode] || []).filter(([re]) => re.test(ctx)).map(([, k]) => [].concat(k));
  if (!hits.length) return null;
  return new Set(hits.flat());
};

/* ================================================================ 2. bank */
function partsOf(mode, T, lv, s) {
  const L = T.levels;
  return typeof L === 'function' ? L(lv, makeRng(`gate-${mode}-${lv}-${s}`)) : (L[lv] || []);
}
const COMPUTED = new Set(['wetterdaten', 'klima', 'staedtewetter', 'vorhersage', 'landkreis', 'verkehrswege', 'ortsgeschichte', 'zutaten', 'papierprofile', 'gleichgewicht', 'werbung', 'fabrik', 'verkehrsmittel', 'magnet', 'wohnen', 'bruecken']);
function bankFaults(TYPES) {
  const f = [];
  const fact = (mode, ctx, key, what) => {
    const e = factFor(mode, norm(ctx));
    if (!e) { if (!COMPUTED.has(mode)) f.push(`fact: ${mode}: no fact for the ${what} «${norm(ctx).slice(0, 60)}»`); return; }
    if (!e.has(norm(key))) f.push(`fact: ${mode}: the ${what} «${norm(ctx).slice(0, 60)}» is «${key}», the facts say «${[...e].join('/')}»`);
  };
  for (const mode of new Set(Object.values(MODE))) {
    const T = TYPES[mode]; if (!T) { f.push(`bank: no mode ${mode}`); continue; }
    if (!T.wissen || !T.sogeht) f.push(`bank: ${mode} has no knowledge or how-to text for the teacher`);
    if (SAFETY.has(mode) && !T.safe) f.push(`bank: ${mode} has no safety rule`);
    for (const lv of [1, 2, 3]) for (let s = 1; s <= (typeof T.levels === 'function' ? 12 : 1); s++) {
      let parts; try { parts = partsOf(mode, T, lv, s); } catch (e) { f.push(`bank: ${mode} L${lv}: ${e.message}`); continue; }
      for (const p of parts) {
        if (p.kind === 'sort') for (const x of p.pool) fact(mode, x.t, p.cols[x.k], 'sort entry');
        if (p.kind === 'tf') for (const [sx, r] of p.bank) fact(mode, sx, r ? R : F, 'statement');
        if (p.kind === 'match') for (const x of p.pairs) fact(mode, x.l, x.r, 'match card');
        if (p.kind === 'ask') for (const x of p.items) { if (x.right == null) { f.push(`bank: ${mode}: a question with no answer`); continue; } if (!x.opts.includes(x.right)) f.push(`bank: ${mode}: «${x.q.slice(0, 50)}»: the answer is no option`); if (!/^(Links|Rechts) \d|Klötze? auf Platz/.test(x.q)) fact(mode, x.q, x.right, 'question'); }
        if (p.kind === 'order' && Array.isArray(ORDER[mode])) {
          const idx = p.steps.map((st) => ORDER[mode].findIndex((re) => re.test(st)));
          if (idx.some((i) => i < 0)) f.push(`fact: ${mode}: a step the gate does not know («${p.steps[idx.findIndex((i) => i < 0)]}»)`);
          else if (idx.some((v, i) => i && v <= idx[i - 1])) f.push(`fact: ${mode}: the steps in the bank are out of order`);
        }
      }
    }
  }
  return f;
}

/* ================================================================ 3. pages */
function buildPage(t, lv, seed, locale = 'de') {
  const b = t.build({ theme: null, difficulty: lv, locale, unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
const textOf = ($, el) => { const k = el.clone(); k.find('[data-c3-opt]').remove(); k.find('svg').remove(); k.find('[data-s1-slot]').remove(); k.find('.s1-numbox').remove(); return norm(k.text()); };
const stems = (s) => (norm(s).toLowerCase().match(/[\p{L}]{4,}/gu) || []);
function sharedStem(a, b) {
  for (const x of stems(a)) for (const y of stems(b)) { const n = Math.min(5, x.length, y.length); if (x.slice(0, n) === y.slice(0, n) && (x.startsWith(y.slice(0, 5)) || y.startsWith(x.slice(0, 5)))) return x; }
  return null;
}
const num = (s) => { const m = /[−-]?\d+(?:[.,]\d+)?/.exec(String(s)); return m ? Number(m[0].replace('−', '-').replace(',', '.')) : NaN; };
/** every table the page prints: rows of cell texts */
const tablesOf = ($) => $('table').map((i, t) => [$(t).find('tr').map((j, r) => [$(r).find('td,th').map((k, c) => norm($(c).text())).get()]).get()]).get();
/** the drawn district map: towns (x, y, name), the district town, and where each feature is */
function mapOf($) {
  const svg = $('svg[data-c3-map]').filter((i, e) => /dasharray="9 6"/.test($.html(e))).first(); if (!svg.length) return null;
  const top = (el) => !$(el).parents('g[transform]').length;
  const texts = svg.find('text').filter((i, e) => top(e)).map((i, e) => ({ x: Number($(e).attr('x')), y: Number($(e).attr('y')), s: norm($(e).text()) })).get();
  const nameAt = (x, y) => { const t = texts.filter((q) => Math.abs(q.y - y - 5) < 3 && q.x > x && q.x - x < 20); return t.length === 1 ? t[0].s : null; };
  const towns = svg.find('circle[r="7"]').filter((i, e) => top(e)).map((i, e) => { const x = Number($(e).attr('cx')), y = Number($(e).attr('cy')); return { x, y, n: nameAt(x, y) }; }).get();
  const cap = svg.find('rect[width="18"]').filter((i, e) => top(e)).map((i, e) => { const x = Number($(e).attr('x')) + 9, y = Number($(e).attr('y')) + 9; return { x, y, n: nameAt(x, y), cap: true }; }).get();
  const all = towns.concat(cap);
  const cen = (els, f) => { const ps = els.toArray().filter((e) => top(e)).flatMap((e) => f($(e))); if (!ps.length) return null; return [ps.reduce((a, p) => a + p[0], 0) / ps.length, ps.reduce((a, p) => a + p[1], 0) / ps.length]; };
  const polyPts = (e) => e.attr('points').trim().split(/\s+/).map((q) => q.split(',').map(Number));
  const F = {};
  F.lake = cen(svg.find('ellipse[rx="34"]'), (e) => [[Number(e.attr('cx')), Number(e.attr('cy'))]]);
  F.forest = cen(svg.find('polygon[fill="#DDEBE8"]'), polyPts);
  F.hills = cen(svg.find('polygon[fill="#C8BFAE"]'), polyPts);
  F.junction = cen(svg.find('circle[r="8"]'), (e) => [[Number(e.attr('cx')), Number(e.attr('cy'))]]);
  F.plane = cen(svg.find('path[stroke-linecap="round"]'), (e) => { const m = /M([\d.]+) ([\d.]+)/.exec(e.attr('d')); return [[Number(m[1]) + 16, Number(m[2])]]; });
  F.port = cen(svg.find('path[stroke-width="2.5"]').filter((i, e) => / v18 /.test($(e).attr('d'))), (e) => { const m = /M([\d.]+) ([\d.]+)/.exec(e.attr('d')); return [[Number(m[1]), Number(m[2]) + 10]]; });
  const lineOf = (sel) => { const e = svg.find(sel).filter((i, x) => top(x)).first(); if (!e.length) return null; const m = /M([\d.]+) ([\d.]+)/.exec(e.attr('d') || ''); if (m) return { x0: Number(m[1]), y0: Number(m[2]) }; return { x1: Number(e.attr('x1')), y1: Number(e.attr('y1')), x2: Number(e.attr('x2')), y2: Number(e.attr('y2')) }; };
  F.river = lineOf('path[stroke="#146B5E"][stroke-width="5"]');
  F.motorway = lineOf('line[stroke="#F2784B"][stroke-width="5"]');
  F.rail = lineOf('line[stroke-dasharray="10 10"]');
  return { all, outer: towns, cap: cap[0], F };
}
const dist = (a, b) => Math.hypot(a.x - b[0], a.y - b[1]);
/** the town at the river is at most 0.4 times as far from it as the next town (review 2026-12-17: at 0.75 a river through the
 * middle of the map passed, and a child saw two towns «am Fluss») */
const RIVER_RATIO = 0.4;
/** the one town clearly nearest to a point (null when two are about as near) */
function nearest(towns, p) {
  if (!p) return null;
  const d = towns.map((t) => [t, dist(t, p)]).sort((a, b) => a[1] - b[1]);
  return d.length > 1 && d[0][1] < 0.75 * d[1][1] ? d[0][0].n : null;
}
const segDist = (t, L) => { const { x1, y1, x2, y2 } = L; const vx = x2 - x1, vy = y2 - y1; const u = Math.max(0, Math.min(1, ((t.x - x1) * vx + (t.y - y1) * vy) / (vx * vx + vy * vy))); return Math.hypot(t.x - x1 - u * vx, t.y - y1 - u * vy); };
function nearLine(towns, L, ratio = 0.75) {
  if (!L) return null;
  const d = towns.map((t) => [t, L.x1 != null ? segDist(t, L) : (L.x0 < 30 ? Math.abs(t.y - L.y0) : Math.abs(t.x - L.x0))]).sort((a, b) => a[1] - b[1]);
  return d[0][1] < ratio * d[1][1] ? d[0][0].n : null;
}
/** the seesaws: for each drawing, the blocks on each side as [place, count] */
function seesawOf($, svg) {
  const w = Number(svg.attr('width')), cx = w / 2, step = (w - 40) / 8;
  const side = (fill) => { const c = {}; svg.find(`rect[fill="${fill}"][width="22"]`).each((i, e) => { const p = Math.round(Math.abs(Number($(e).attr('x')) + 11 - cx) / step); c[p] = (c[p] || 0) + 1; }); return c; };
  return { L: side('#146B5E'), R: side('#F2784B') };
}
/** the bridge drawings in their order */
const bridgeKind = (g) => (/Q80 20/.test(g) ? 'Bogenbrücke' : /M14 62 L34 30/.test(g) ? 'Fachwerkbrücke' : /Q80 62/.test(g) ? 'Hängebrücke' : 'Balkenbrücke');
/** what the page prints that the keys are recomputed from */
function pageData($, mode) {
  const d = { tables: tablesOf($), faults: [] };
  if (mode === 'landkreis' || mode === 'verkehrswege') {
    d.map = mapOf($); if (!d.map) { d.faults.push('no district map'); return d; }
    const m = d.map;
    if (m.outer.length !== 4 || !m.cap || m.all.some((t) => !t.n)) d.faults.push('the map does not show four towns and a district town, each with its name');
    const byY = m.outer.slice().sort((a, b) => a.y - b.y), byX = m.outer.slice().sort((a, b) => a.x - b.x);
    d.dir = { Norden: byY[0].n, Süden: byY[3].n, Westen: byX[0].n, Osten: byX[3].n };
    d.near = mode === 'landkreis'
      ? { Fluss: nearLine(m.all, m.F.river, RIVER_RATIO), See: nearest(m.all, m.F.lake), Wald: nearest(m.all, m.F.forest), Bergen: nearest(m.all, m.F.hills) }
      : { Autobahn: nearest(m.all, m.F.junction), Hafen: nearest(m.all, m.F.port), Flugplatz: nearest(m.all, m.F.plane), Zug: nearLine(m.outer, m.F.rail) };
    for (const [k, v] of Object.entries(d.near)) if (!v) d.faults.push(`the map does not show clearly which town is at the ${k}`);
  }
  if (mode === 'gleichgewicht') d.saws = $('svg[data-c3-figure]').map((i, e) => seesawOf($, $(e))).get();
  if (mode === 'bruecken') { const svg = $('svg[data-c3-figure]').first(); d.bridges = svg.find('g').map((i, g) => bridgeKind($.html(g))).get(); }
  if (mode === 'zutaten') {
    d.packs = $('[data-dk-box]').filter((i, e) => /Zutaten:/.test($(e).text())).map((i, e) => {
      const el = $(e); const name = norm(el.children().first().text());
      const allergen = el.find('b[style*="underline"]').map((j, b) => norm($(b).text())).get();
      const zt = norm(el.children().eq(1).text()).replace(/^Zutaten: /, '').replace(/\.$/, '');
      const first = zt.split(/, | \(/)[0];
      const sugar = Number((/Zucker (\d+) g/.exec(norm(el.text())) || [])[1]);
      return { name, allergen, first, sugar };
    }).get();
  }
  if (mode === 'magnet') d.clips = $('svg[data-c3-figure]').map((i, e) => { const l = $(e).find('line[stroke="#F2784B"]'); if (!l.length) return null; const w = Number($(e).attr('width')); return Math.round(((Number(l.attr('x1')) - 70) / ((w - 90) / 10)) * 2) / 2; }).get();
  return d;
}
const tableRow = (d, head) => { for (const t of d.tables) for (const r of t) if (r[0] === head) return r; return null; };
const colOf = (t, name) => t[0].indexOf(name);
/** the expected answer of an option item from what the page prints (null: no fact) */
function expectOpt(mode, ctx, el, $, d, opts) {
  const fx = factFor(mode, ctx); if (fx) return fx;
  const T0 = d.tables[0]; let m;
  const one = (x) => new Set([x]);
  const argBy = (rows, ci, f) => { const vs = rows.map((r) => num(r[ci].replace(/[^\d−,.-]/g, ''))); const v = f(...vs); return vs.filter((x) => x === v).length === 1 ? rows[vs.indexOf(v)][0] : null; };
  if (mode === 'wetterdaten' && T0) {
    const rows = T0.slice(1), ci = colOf(T0, 'Höchsttemperatur');
    if (/am wärmsten/.test(ctx)) return one(argBy(rows, ci, Math.max));
    if (/am kältesten/.test(ctx)) return one(argBy(rows, ci, Math.min));
    if (/An wie vielen Tagen hat es geregnet/.test(ctx)) return one(String(rows.filter((r) => r[colOf(T0, 'Regen')] === 'ja').length));
  }
  if (mode === 'klima') {
    const rows = $('[data-c3-item]').map((i, e) => textOf($, $(e).closest('.l2-card').length ? $(e).closest('.l2-card') : $(e))).get().filter((s) => /Jan\./.test(s));
    const parse = (s) => { const q = /^(.+?): Jan\. (−?-?\d+) °C, Juli (\d+) °C, (\d+) mm/.exec(s); return q ? { n: q[1], jan: num(q[2]), jul: num(q[3]), mm: num(q[4]) } : null; };
    const P = parse(ctx);
    if (P) return one(P.jan < -5 ? 'kalt' : P.jul >= 30 && P.mm < 300 ? 'heiß und trocken' : P.jan >= 25 && P.mm >= 1500 ? 'heiß und nass' : P.jan >= -5 && P.jan <= 10 && P.jul < 30 ? 'gemäßigt' : '?');
    const ps = rows.map(parse).filter(Boolean).filter((p) => opts.includes(p.n));
    const pick = (f, k) => { const v = f(...ps.map((p) => p[k])); const w = ps.filter((p) => p[k] === v); return w.length === 1 ? one(w[0].n) : null; };
    if (/im Januar am kältesten/.test(ctx)) return pick(Math.min, 'jan');
    if (/im Jahr am meisten|im Jahr der meiste Niederschlag/.test(ctx)) return pick(Math.max, 'mm');
  }
  if (mode === 'magnet' && /aus größerer Entfernung/.test(ctx)) {
    const med = (r) => r.slice(1).map((x) => num(x)).sort((a, b) => a - b)[1];
    const a = tableRow(d, 'Stabmagnet'), b = tableRow(d, 'Hufeisenmagnet'); if (!a || !b) return null;
    return one(med(a) > med(b) ? 'der Stabmagnet' : med(a) < med(b) ? 'der Hufeisenmagnet' : 'beide gleich');
  }
  if (mode === 'staedtewetter' && T0) {
    const rows = T0.slice(1);
    if (/war es wärmer|am wärmsten/.test(ctx)) return one(argBy(rows, 1, Math.max));
    if (/mehr geregnet|am meisten geregnet/.test(ctx)) return one(argBy(rows, 2, Math.max));
    if (/am längsten/.test(ctx)) return one(argBy(rows, 3, Math.max));
  }
  if (mode === 'vorhersage' && T0) {
    if (T0[0][0] === 'Morgen in Lindenau') {
      const v = Object.fromEntries(T0.slice(1).map((r) => [r[0], r[1]]));
      if (/den ganzen Tag trocken/.test(ctx)) return one(/trocken/.test(v.Wetter) && !/Regen|Gewitter/.test(v.Wetter) ? 'ja' : 'nein');
      if (/Wie warm wird es/.test(ctx)) return one(v['höchste Temperatur']);
      if (/Wie weht der Wind/.test(ctx)) return one(v.Wind);
    } else {
      const rows = T0.slice(1);
      if (/Heu machen/.test(ctx)) { const w = rows.filter((r) => /trocken/.test(r[1]) && !/Regen|Gewitter/.test(r[1])); return w.length === 1 ? one(w[0][0]) : null; }
      if (/nicht auf den Berg|droht der Wandergruppe ein Gewitter/.test(ctx)) { const w = rows.filter((r) => /Gewitter/.test(r[1])); return w.length === 1 ? one(w[0][0]) : null; }
    }
  }
  if ((mode === 'landkreis' || mode === 'verkehrswege') && d.map) {
    if (/Kreisstadt/.test(ctx)) return one(d.map.cap.n);
    if ((m = /im (Norden|Süden|Westen|Osten) des Landkreises/.exec(ctx))) return one(d.dir[m[1]]);
    if (/Hafen am Fluss/.test(ctx)) return one(d.near.Hafen);
    if (/am Fluss\?/.test(ctx)) return one(d.near.Fluss); if (/an einem See/.test(ctx)) return one(d.near.See);
    if (/am Wald/.test(ctx)) return one(d.near.Wald); if (/an den Bergen/.test(ctx)) return one(d.near.Bergen);
    if (/Auffahrt zur Autobahn/.test(ctx)) return one(d.near.Autobahn); if (/Hafen am Fluss/.test(ctx)) return one(d.near.Hafen);
    if (/am Flugplatz/.test(ctx)) return one(d.near.Flugplatz);
    if ((m = /Mit dem Zug kommst du von (\S+) nach/.exec(ctx))) return m[1] === d.map.cap.n ? one(d.near.Zug) : null;
  }
  if (mode === 'ortsgeschichte') {
    if (/am weitesten zurück/.test(ctx)) {
      const older = (norm($.root().text()).match(/\b1\d{3}\b|\b20\d{2}\b/g) || []).map(Number).filter((y) => y < Math.min(...opts.map(Number)));
      if (older.length && !/dieser (drei|Jahre)/.test(ctx)) d.faults.push(`a second defensible answer: «${ctx.slice(0, 50)}» asks for any year, and the page prints the older year ${Math.min(...older)}`);
      return one(String(Math.min(...opts.map(Number))));
    }
    if (/Was war zuerst/.test(ctx)) { const ys = opts.map(yearOf); if (ys.some((y) => y == null)) return null; return one(opts[ys.indexOf(Math.min(...ys))]); }
  }
  if (mode === 'zutaten' && d.packs) {
    if ((m = /Wovon ist im (.+) am meisten drin/.exec(ctx))) { const p = d.packs.find((x) => x.name === m[1]); return p ? one(p.first.replace(/\*/g, '')) : null; }
    if (/weniger Zucker/.test(ctx)) { const [a, b] = d.packs; return a.sugar === b.sugar ? null : one(a.sugar < b.sugar ? a.name : b.name); }
  }
  if (mode === 'papierprofile' && T0) {
    const names = T0[0].slice(1), vals = T0[1].slice(1).map(Number);
    const ov = opts.map((o) => vals[names.indexOf(o)]);
    const pickV = (f) => { const v = f(...ov); return ov.filter((x) => x === v).length === 1 ? one(opts[ov.indexOf(v)]) : null; };
    if (/am meisten/.test(ctx)) return pickV(Math.max);
    if (/am wenigsten/.test(ctx)) return pickV(Math.min);
  }
  if (mode === 'gleichgewicht' && (m = /^Links (\d) Kl(?:otz|ötze) auf Platz (\d), rechts (\d) Kl(?:otz|ötze) auf Platz (\d)\.$/.exec(ctx))) {
    const card = el.closest('.l2-card'); const svg = card.find('svg[data-c3-figure]'); if (!svg.length) return null;
    const s = seesawOf($, svg);
    if (s.L[m[2]] !== Number(m[1]) || s.R[m[4]] !== Number(m[3]) || Object.keys(s.L).length !== 1 || Object.keys(s.R).length !== 1) { d.faults.push(`a seesaw drawing does not show «${ctx}»`); return null; }
    const tl = m[1] * m[2], tr = m[3] * m[4];
    return one(tl > tr ? 'links' : tl < tr ? 'rechts' : 'keine');
  }
  if (mode === 'verkehrsmittel' && T0) {
    if (T0[0][1] === 'Minuten') {
      const rows = T0.slice(1);
      if (/am schnellsten/.test(ctx)) return one(argBy(rows, 1, Math.min));
      if (/keine Abgase und ist schneller als zu Fuß/.test(ctx)) { const walk = num(rows.find((r) => r[0] === 'zu Fuß')[1]); const w = rows.filter((r) => r[2] === 'keine' && r[0] !== 'zu Fuß' && num(r[1]) < walk); return w.length === 1 ? one(w[0][0]) : null; }
    } else if ((m = /um (\d+)\.(\d+) Uhr bei Oma sein/.exec(ctx))) {
      const need = m[1] * 60 + Number(m[2]); const mins = (s) => { const q = s.replace(/ Uhr$/, '').split('.'); return q[0] * 60 + Number(q[1]); };
      const dep = T0[0].slice(1), arr = T0[1].slice(1); const ok2 = dep.filter((x, i) => mins(arr[i]) <= need);
      return ok2.length ? one(ok2[ok2.length - 1]) : null;
    }
  }
  return null;
}
/** a box the child writes in: what the page's own print gives (null: none) */
function expectBox(mode, ctx, el, $, d) {
  const T0 = d.tables[0]; let m;
  if (mode === 'magnet' && d.clips && /^cm$/.test(ctx)) { const i = $('[data-c3-item]').index(el); return d.clips[i] != null ? String(d.clips[i]) : null; }
  if (mode === 'magnet' && (m = /Der mittlere Wert des (Stab|Hufeisen)magneten/.exec(ctx))) { const r = tableRow(d, m[1] + 'magnet'); return r ? String(r.slice(1).map((x) => num(x)).sort((a, b) => a - b)[1]) : null; }
  if (mode === 'wetterdaten' && T0) {
    const rows = T0.slice(1), t = rows.map((r) => num(r[colOf(T0, 'Höchsttemperatur')]));
    if (/An wie vielen Tagen hat es geregnet/.test(ctx)) return String(rows.filter((r) => r[colOf(T0, 'Regen')] === 'ja').length);
    if (/wärmste Tag als der kälteste/.test(ctx)) return String(Math.max(...t) - Math.min(...t));
  }
  if (mode === 'staedtewetter' && T0) {
    const v = Object.fromEntries(T0.slice(1).map((r) => [r[0], r]));
    if ((m = /wärmer war es in (\S+) als in (\S+?)\?/.exec(ctx))) return String(num(v[m[1]][1]) - num(v[m[2]][1]));
    if (/in beiden Städten zusammen/.test(ctx)) return String(T0.slice(1).reduce((a, r) => a + num(r[2]), 0));
  }
  if (mode === 'zutaten' && (m = /Zucker steckt in 100 g (.+)\?/.exec(ctx))) { const p = d.packs.find((x) => x.name === m[1]); return p ? String(p.sugar) : null; }
  if (mode === 'papierprofile' && T0 && (m = /mehr trug «(.+)» als «(.+)»/.exec(ctx))) { const n = T0[0], v = T0[1]; return String(Number(v[n.indexOf(m[1])]) - Number(v[n.indexOf(m[2])])); }
  if (mode === 'verkehrsmittel' && T0 && /mit dem Fahrrad als zu Fuß/.test(ctx)) { const v = Object.fromEntries(T0.slice(1).map((r) => [r[0], num(r[1])])); return String(v['zu Fuß'] - v.Fahrrad); }
  if (mode === 'fabrik') {
    const r = d.tables[0] && d.tables[0].find((x) => /Näherinnen und Näher in der Fabrik/.test(x[0])); if (!r) return null;
    const people = Number(/^(\d+)/.exec(r[0])[1]), per = Number(r[1]) / people, tailor = Number(d.tables[0].find((x) => /Schneiderin/.test(x[0]))[1]);
    if (/schafft eine Person in der Fabrik/.test(ctx)) return String(per);
    if (/mehr schafft sie als die Schneiderin/.test(ctx)) return String(per - tailor);
  }
  if (mode === 'bruecken' && d.bridges && /brücke$/.test(ctx)) { const i = d.bridges.indexOf(ctx); return i < 0 ? null : 'ABCD'[i]; }
  if (mode === 'ortsgeschichte' && (m = /^(\d{4}): /.exec(ctx))) {
    const ys = $('[data-c3-item]').map((i, e) => { const c = textOf($, $(e).closest('.l2-card')); const q = /^(\d{4}): /.exec(c); return q ? Number(q[1]) : null; }).get().filter((x) => x != null).sort((a, b) => a - b);
    if (yearOf(ctx) !== Number(m[1])) d.faults.push(`the event «${ctx.slice(0, 50)}» has another year in the gate's table (${yearOf(ctx)})`);
    return String(ys.indexOf(Number(m[1])) + 1);
  }
  return null;
}
function pageFaults(t, lv, built, T, mode) {
  const f = [];
  const PN = `${t.id} L${lv}`;
  const $ = cheerio.load(built.html, null, false); $('style').remove();
  const X = cheerio.load(built.extra.map((x) => x.bodyHtml).join(''), null, false);
  const text = norm($.root().text()), xtext = norm(X.root().text());
  if (/undefined|NaN|\[object|__[A-Z]/.test(text + ' ' + xtext)) f.push(`${PN}: a raw placeholder on the page`);
  if (ENGLISH.test(text)) f.push(`${PN}: an English word on the page («${ENGLISH.exec(text)[0]}»)`);
  if ($('[data-s1-slot]').length) f.push(`${PN}: a drawing slot on the page`);
  const closedN = $('[data-c3-item]').length;
  if (!built.extra.length || !/^Für die Lehrkraft: /.test(built.extra[0].title || '')) f.push(`${PN}: no page for the teacher`);
  else if (closedN && !/Lösung/.test(xtext)) f.push(`${PN}: the teacher's page has no key`);
  else if (!closedN && !/Der eigene Teil des Kindes/.test(xtext)) f.push(`${PN}: a page of the child's own data says nothing on what counts`);
  if (SAFETY.has(mode) && !/Sicherheit/.test(xtext)) f.push(`${PN}: the teacher's page has no safety rule`);
  if (/\b(SU|HSU|NW|GU)\s?\d[\d./]*\.(\d|k|s|i)/.test(xtext)) f.push(`${PN}: an internal curriculum code on the teacher's page`);
  if (/\$\s?\d|°F|\binch(es)?\b|\b911\b/.test(text + ' ' + xtext)) f.push(`${PN}: dollars, °F, inches or 911`);
  { const at = unquoted(built.extra.map((x) => adultText(x.bodyHtml)).join(' ')); if (DU.test(at)) f.push(`${PN}: the teacher's page says «${DU.exec(at)[0]}» (the teacher is addressed as Sie)`); }
  const d = pageData($, mode);
  const keys = [], orderKeys = [];
  $('[data-c3-item]').each((i, e) => {
    const el = $(e), id = el.attr('data-c3-item'), key = el.attr('data-c3-key');
    if (key == null || key === '') { f.push(`${PN}: item ${id} has no key`); return; }
    keys.push(key);
    const group = id.replace(/\d+$/, '');
    const opts = el.find('[data-c3-opt]').map((j, x) => ({ w: norm($(x).attr('data-c3-opt')), r: $(x).attr('data-c3-right') === '1' })).get();
    const card = el.closest('.l2-card').length ? el.closest('.l2-card') : el;
    const own = textOf($, el);
    if (el.attr('data-c3-multi')) {
      const flags = opts.map((o) => (o.r ? 1 : 0)).join('');
      if (flags !== key) f.push(`${PN}: the boxes of ${id} (${flags}) are not its key ${key}`);
      let P = null;
      if (mode === 'zutaten' && d.packs) { const pk = d.packs.length === 1 ? d.packs[0] : d.packs.find((x) => text.includes(`im ${x.name} sind Allergene`)) || d.packs[d.packs.length - 1]; P = (w) => (pk.allergen.includes(w) ? 1 : 0); }
      if (mode === 'werbung') { const rows = (d.tables[0] || []).slice(1); P = (w) => { const r = rows.find((x) => x[0] === w); return r ? (r[1] !== r[2] ? 1 : 0) : null; }; }
      if (!P) f.push(`${PN}: no fact for the boxes of ${id}`);
      else opts.forEach((o) => { const v = P(o.w); if (v == null) f.push(`${PN}: no fact for the box ${o.w}`); else if (v !== (o.r ? 1 : 0)) f.push(`${PN}: ${o.w} is ticked ${o.r ? 'right' : 'wrong'} against the facts`); });
      if (!opts.some((o) => o.r) || opts.every((o) => o.r)) f.push(`${PN}: the boxes of ${id} are all alike`);
      return;
    }
    if (opts.length) {
      const ctx = textOf($, card);
      const right = opts.filter((o) => o.r);
      if (right.length !== 1) { f.push(`${PN}: item ${id} has ${right.length} right options`); return; }
      if (right[0].w !== norm(key)) f.push(`${PN}: the right option of ${id} («${right[0].w}») is not its key «${key}»`);
      if (new Set(opts.map((o) => o.w)).size !== opts.length) f.push(`${PN}: item ${id} prints an option twice`);
      const ri = opts.findIndex((o) => o.r);
      const pk = `${group}|${opts.length}`; (T.pos[pk] = T.pos[pk] || []).push(ri);
      const lens = opts.map((o) => o.w.length);
      (T.lenSets[group] = T.lenSets[group] || new Set()).add(opts.map((o) => o.w).sort().join('|'));
      if (new Set(lens).size > 1) (T.len[group] = T.len[group] || []).push(lens[ri] === Math.max(...lens) && lens.filter((x) => x === lens[ri]).length === 1 ? 1 : 0);
      const exp = expectOpt(mode, ctx, el, $, d, opts.map((o) => o.w));
      if (!exp || [...exp].some((x) => x == null)) f.push(`${PN}: no fact for item ${id} («${ctx.slice(0, 50)}»)`);
      else { const hit = opts.filter((o) => exp.has(o.w)); if (hit.length !== 1 || hit[0].w !== norm(key)) f.push(`${PN}: item ${id} («${ctx.slice(0, 40)}») has key «${key}», the facts say «${[...exp].join('/')}»`); }
      const sortRow = opts.every((o) => !/\s/.test(o.w) || o.w.length < 26) && !/\?$/.test(ctx);
      if (sortRow) { const st = sharedStem(ctx, key); if (st && opts.filter((o) => !o.r).every((o) => !sharedStem(ctx, o.w)) && !/^(richtig|falsch|wirklich|erfunden|stimmt)$/.test(key)) f.push(`${PN}: item ${id} («${ctx.slice(0, 40)}») shares a word with its answer «${key}» (${st})`); }
      return;
    }
    // a box the child writes in, a step number, or a match line
    const ctxBox = textOf($, card);
    const box = expectBox(mode, ctxBox, el, $, d);
    if (box != null) { if (box !== norm(key)) f.push(`${PN}: the box ${id} («${ctxBox.slice(0, 40)}») has the key ${key}, the page gives ${box}`); return; }
    if (/^\d+$/.test(key) && Array.isArray(ORDER[mode])) { orderKeys.push([ctxBox, Number(key)]); return; }
    const fx = factFor(mode, own);
    if (el.find('.s1-numbox,[data-s1-num]').length || !own) {
      // a word box (kompass)
      const fb = factFor(mode, ctxBox);
      if (!fb) f.push(`${PN}: no fact for the box ${id} («${ctxBox.slice(0, 50)}»)`); else if (!fb.has(norm(key))) f.push(`${PN}: the box ${id} («${ctxBox.slice(0, 40)}») has the key ${key}, the facts say «${[...fb].join('/')}»`);
      return;
    }
    const rights = [];
    el.closest('[style*="flex-direction:column"]').children().each((j, r) => { const t2 = textOf($, $(r).children().last()); if (t2) rights.push(t2); });
    if (!rights.includes(norm(key))) f.push(`${PN}: the key «${key}» of ${id} is no card on the right`);
    (T.straight[group] = T.straight[group] || []).push(textOf($, el.next()) === norm(key) ? 1 : 0);
    T.straightN[group] = rights.length;
    if (!fx) f.push(`${PN}: no fact for the match item ${id} («${own.slice(0, 50)}»)`);
    else if (!fx.has(norm(key))) f.push(`${PN}: ${id} («${own.slice(0, 40)}») is matched to «${key}», the facts say «${[...fx].join('/')}»`);
    const st = sharedStem(own, key); if (st && rights.filter((r) => r !== norm(key)).every((r) => !sharedStem(own, r))) f.push(`${PN}: the card ${id} («${own.slice(0, 40)}») shares a word with its answer «${key}» (${st})`);
  });
  if (orderKeys.length) {
    const seq = ORDER[mode];
    const placed = orderKeys.map(([txt, k]) => [seq.findIndex((re) => re.test(txt)), k, txt]);
    if (placed.some(([i]) => i < 0)) f.push(`${PN}: a step card the gate does not know («${placed.find(([i]) => i < 0)[2]}»)`);
    else {
      const want = placed.map(([i]) => i).sort((a, b) => a - b);
      placed.forEach(([i, k, txt]) => { if (want.indexOf(i) + 1 !== k) f.push(`${PN}: the step «${txt.slice(0, 40)}» has the key ${k}, the order says ${want.indexOf(i) + 1}`); });
    }
    const ks = orderKeys.map(([, k]) => k).sort((a, b) => a - b);
    if (ks.some((k, i) => k !== i + 1)) f.push(`${PN}: the step keys are not 1 … ${ks.length}`);
    (T.straight.order = T.straight.order || []).push(...orderKeys.map(([, k], i) => (k === i + 1 ? 1 : 0)));
    T.straightN.order = orderKeys.length;
  }
  if (mode === 'zutaten') {
    const packs = $('[data-dk-box]').filter((i, e) => /Zutaten:/.test($(e).text())).map((i, e) => ({ n: norm($(e).children().first().text()), nut: /Haselnüsse|Walnüsse|Mandeln|Erdnüsse/.test($(e).text()) })).get();
    let m; const said = xtext;
    if ((m = /«das (\S+), weil keine Nüsse drin sind»/.exec(said))) { const p = packs.find((x) => x.n === m[1]); if (!p || p.nut) f.push(`${PN}: the Lösung's example disagrees with the page (${m[1]} has nuts)`); }
    if (/keins von beiden, weil in beiden Nüsse sind/.test(said) && !(packs.length === 2 && packs.every((x) => x.nut))) f.push(`${PN}: the Lösung's example disagrees with the page (not both packs have nuts)`);
  }
  d.faults.forEach((x) => f.push(`${PN}: ${x}`));
  if (keys.length) { const pk = `${lv}`; (T.pat[pk] = T.pat[pk] || []).push(keys.join('|')); }
  if (!closedN && !/Miss |Beobachte|Zähle/.test(text)) f.push(`${PN}: no item on the page`);
  return f;
}
const newT = () => ({ pos: {}, len: {}, lenSets: {}, straight: {}, straightN: {}, pat: {} });
function tellFaults(name, T) {
  const f = [];
  for (const [k, arr] of Object.entries(T.pos)) {
    const n = Number(k.split('|')[1]); if (arr.length < 20) continue;
    const fixed = T.lenSets[k.split('|')[0]] && T.lenSets[k.split('|')[0]].size < 2;
    if (fixed) { for (let i = 0; i < n; i++) { const s = arr.filter((x) => x === i).length / arr.length; if (s > 1 / n + 0.25) f.push(`${name}: ticking column ${i + 1} of ${k.split('|')[0]} in every row is right in ${(s * 100).toFixed(0)} %`); } continue; }
    for (let i = 0; i < n; i++) { const s = arr.filter((x) => x === i).length / arr.length; if (Math.abs(s - 1 / n) > THR(1 / n, arr.length)) f.push(`${name}: the right option of ${k.split('|')[0]} stands at place ${i + 1} in ${(s * 100).toFixed(0)} % (expected about ${(100 / n).toFixed(0)} %)`); }
  }
  for (const [k, arr] of Object.entries(T.straight)) {
    const n = T.straightN[k] || 2; if (arr.length < 20) continue;
    const s = arr.reduce((a, b) => a + b, 0) / arr.length; if (s - 1 / n > THR(1 / n, arr.length)) f.push(`${name}: ${k} runs straight across in ${(s * 100).toFixed(0)} % (expected about ${(100 / n).toFixed(0)} %)`);
  }
  for (const [k, arr] of Object.entries(T.len)) { if (arr.length < 20 || (T.lenSets[k] && T.lenSets[k].size < 2)) continue; const s = arr.reduce((a, b) => a + b, 0) / arr.length; if (s > 0.62) f.push(`${name}: the right option of ${k} is the longest in ${(s * 100).toFixed(0)} %`); }
  for (const [k, arr] of Object.entries(T.pat)) { if (arr.length < 20) continue; const c = {}; arr.forEach((x) => { c[x] = (c[x] || 0) + 1; }); const top = Math.max(...Object.values(c)) / arr.length; if (top > 0.5 && Object.keys(c).length > 1) f.push(`${name}: the same keys on ${(top * 100).toFixed(0)} % of the copies`); else if (Object.keys(c).length === 1 && arr.length >= 20) f.push(`${name}: the same keys on 100 % of the copies`); }
  return f;
}

/* ================================================================ 4b. answer patterns, copy-dependent answers (as in qa/verify-de-su-b.js / -c.js) */
const keyGroups = (html) => { const g = {}; for (const m of html.matchAll(/data-c3-item="([a-z]+\d*-?)\d+"[^>]*?data-c3-key="([^"]*)"/g)) (g[m[1]] = g[m[1]] || []).push(m[2]); return g; };
const shapeOf = (ks) => { const map = new Map(); return ks.map((k) => { if (!map.has(k)) map.set(k, String.fromCharCode(97 + map.size)); return map.get(k); }).join(''); };
const PATS = {};
function collectPattern(name, html) {
  const $ = cheerio.load(html, null, false);
  for (const [g, ks] of Object.entries(keyGroups(html))) {
    if (ks.every((k) => /^\d+$/.test(k))) continue;
    const P = (PATS[`${name}|${g}`] = PATS[`${name}|${g}`] || { shapes: [], keys: new Set(), raws: [], texts: new Set() });
    P.shapes.push(shapeOf(ks)); P.raws.push(ks.join('|')); ks.forEach((k) => P.keys.add(k)); (P.firsts = P.firsts || []).push(ks[0]);
    P.texts.add($(`[data-c3-item^="${g}"]`).map((i, e) => norm($(e).text())).get().join('|'));
  }
}
function patternFaults(P, name) {
  const f = [];
  if (P.shapes.length < 20 || P.keys.size > 4 || P.keys.size < 2) return f;
  // letter keys (A B C D) running down the page in order, or backwards: the child copies the alphabet (review 2026-12-17, G3-420)
  { const run = P.raws.find((r) => { const k = r.split('|'); return k.length >= 4 && new Set(k).size === k.length && k.every((x) => /^[A-Z]$/.test(x)) && (k.join('') === [...k].sort().join('') || k.join('') === [...k].sort().reverse().join('')); });
    if (run) f.push(`${name}: the letters run in order (${run}) on a copy`); }
  if (P.texts && P.texts.size === 1) return f; // the same items in the same order on every copy: a fixed page, no pattern to learn
  // the same first answer on most copies (review 2026-12-17, G3-422: «keine» first on most copies)
  if (P.firsts && P.keys.size >= 3 && Math.max(...P.shapes.map((x) => x.length)) >= 3) { const c = {}; P.firsts.forEach((x) => { c[x] = (c[x] || 0) + 1; }); const [k, v] = Object.entries(c).sort((a, b) => b[1] - a[1])[0];
    if (v / P.firsts.length > 0.55) f.push(`${name}: the first answer is «${k}» on ${(v / P.firsts.length * 100).toFixed(0)} % of the copies`); }
  if (P.shapes.every((x) => new Set(x).size === x.length)) return f;
  const n = Math.max(...P.shapes.map((s) => s.length)); if (n < 2) return f;
  const top = (arr) => { const c = {}; arr.forEach((x) => { c[x] = (c[x] || 0) + 1; }); const [k, v] = Object.entries(c).sort((a, b) => b[1] - a[1])[0]; return [k, v / arr.length]; };
  const [sh, sp] = top(P.shapes), [rw, rp] = top(P.raws);
  if (n >= 3 && sp > 0.6) f.push(`${name}: the answers follow one pattern (${sh}) on ${(sp * 100).toFixed(0)} % of the copies`);
  if (n === 2 && rp > 0.9) f.push(`${name}: the same answers (${rw}) on ${(rp * 100).toFixed(0)} % of the copies`);
  if (P.shapes.every((s) => s.length >= 3 && /^a+$/.test(s))) f.push(`${name}: every item has the same answer on every copy`);
  return f;
}
/** the types whose answers depend on the copy's own data (a table, a map, a drawing): a key on more than 80 % of an
 * item's copies fails, the item named by what it asks */
const FREE = new Set(['G3-863', 'G3-421', 'G3-864', 'G3-903', 'G3-904', 'G3-413', 'G3-414', 'G3-416', 'G3-422', 'G3-420', 'G3-430']);
const FR = {};
function collectFree(id, lv, b) {
  if (!FREE.has(id)) return;
  const mode = MODE[id];
  const $ = cheerio.load(b.html, null, false);
  $('[data-c3-item]').each((i, e) => {
    const el = $(e), k = el.attr('data-c3-key'); if (el.attr('data-c3-multi')) return;
    const card = el.closest('.l2-card').length ? el.closest('.l2-card') : el;
    if (factFor(mode, textOf($, card)) || factFor(mode, textOf($, el))) return;
    const q = textOf($, card).replace(/\d+/g, 'N').slice(0, 60);
    if (/^N: |^Links N/.test(q) && /^\d+$/.test(k)) return;
    if (mode === 'gleichgewicht' && lv === 1) return; // level 1: both sides on the same place, the side with more blocks goes down (one thing changes, by design)
    const o = (FR[`${id} L${lv}|${q}`] = FR[`${id} L${lv}|${q}`] || {}); o[k] = (o[k] || 0) + 1;
  });
}
function freeFaults(Fm, prefix) {
  const f = [];
  for (const [k, o] of Object.entries(Fm)) {
    if (!k.startsWith(prefix)) continue;
    const n = Object.values(o).reduce((x, y) => x + y, 0); if (n < 20) continue;
    const [top, c] = Object.entries(o).sort((x, y) => y[1] - x[1])[0];
    if (c / n > 0.8) f.push(`${k}: the same answer «${top}» on ${(c / n * 100).toFixed(0)} % of the copies (an answer that should depend on the copy)`);
  }
  return f;
}
function teacherFaults(PN, html, extra) {
  const f = [];
  const child = norm(cheerio.load(html, null, false).root().text());
  const pages = (extra || []).filter((x) => /data-c3-teacherpage|data-c3-teacher=/.test(x.bodyHtml || '') || /^Für die (Lehrkraft|Erwachsenen)/.test(x.title || ''));
  const all = norm(pages.map((x) => cheerio.load(x.bodyHtml || '', null, false).root().text()).join(' '));
  const said = norm(pages.map((x) => adultText(x.bodyHtml)).join(' ')).replace(/(Niveau|Stufe) \d: [^.]*\./g, ' ');
  if (/\bkeine?n? [^.]{0,80}\b(abgebildet|gezeichnet)\b|nicht abgebildet/.test(said)) f.push(`${PN}: the teacher page says what is not on the page («${/[^.]*(abgebildet|gezeichnet)[^.]*/.exec(said)[0].trim().slice(0, 80)}»)`);
  const anyWriting = /schreib/i.test(child) || /data-lcs-prim="writing-row"|data-tx-part="write|s1-line|data-dk-write/.test(html);
  const closedWrite = /Schreibe (jede Karte|jedes Ding|jeden Buchstaben|die Zahl|den Buchstaben)/.test(child);
  const openWriting = (!closedWrite && /data-lcs-prim="writing-row"|data-tx-part="write|data-dk-blank="1"/.test(html)) || /\bSchreibe\b(?!(,? wie viele| die Zahl(en)?| jedes Ding| die richtige Zahl| die richtige Nummer| den Buchstaben| jeden Buchstaben| jede Karte| die fehlenden| den mittleren| \d))/.test(child);
  if (/\bschreibt (das Kind|es)\b|\bDanach schreibt\b/.test(said) && !anyWriting) f.push(`${PN}: the teacher page says the child writes; the page has no writing`);
  if (/\b(und )?sortiert\b/.test(said) && !/data-tx-part="sort|data-c3-item="sort|Sortiere|sortiere|Kreuze an/.test(html + child)) f.push(`${PN}: the teacher page says the child sorts; the page has no sorting`);
  if (/Lesen Sie den Kasten vor/.test(said) && /data-tx-part=/.test(html) && !/data-tx-part="learn"/.test(html)) f.push(`${PN}: the teacher page reads a box the page does not have`);
  const closed = /data-c3-key="[^"]+"|data-dk-answer="|data-g1-choice="|data-s1-key="/.test(html);
  if (closed && !/Lösung/.test(all)) f.push(`${PN}: closed items but no «Lösung» for the teacher`);
  if (openWriting && !/zählt|keine falsche Antwort|Der eigene|Es zählt|Gilt auch/.test(all)) f.push(`${PN}: a writing task with no word on what counts`);
  // doubled punctuation (the Lösung formatter once wrote «… ?.», «…;.» and «..»; review 2026-12-17)
  { const m = DOUBLE_PUNCT.exec(all); if (m) f.push(`${PN}: doubled punctuation on the teacher page («${all.slice(Math.max(0, m.index - 30), m.index + 4)}»)`); }
  // the Lehrplan line: Klasse 3/4 only, and NRW only by its real Bereich names (review 2026-12-17)
  { const lp = (/Lehrplanbezug:? (.*?)\.(?=\s*[A-ZÄÖÜ«]|\s*$)/.exec(all) || [])[1];
    if (lp) {
      if (/\b1\/2\b|Klasse 1 und 2|\b1–2\b/.test(lp)) f.push(`${PN}: the Lehrplan line names Klasse 1/2 («${lp.slice(0, 80)}»)`);
      for (const m of lp.matchAll(/NRW Sachunterricht, (.*?)(?= · |$)/g)) for (const b of m[1].split('; ')) if (!NRW_BEREICH.has(b.replace(/^Bereich /, ''))) f.push(`${PN}: the Lehrplan line names an NRW Bereich that does not exist («${b}»)`);
    } }
  return f;
}
const withNuts = (b, f) => b.extra.map((x) => (/^Für die Lehrkraft/.test(x.title || '') ? { ...x, bodyHtml: f(x.bodyHtml) } : x));
const DOUBLE_PUNCT = /(?<![.])\.\.(?![.])|[?!]\.|\.;|[?!];|[.;],|[;:] ?\.(?!\d)/;
/** the six Bereiche of the NRW Lehrplan Sachunterricht (2021), the gate's own list */
const NRW_BEREICH = new Set(['Natur und Leben', 'Körper, Sinne, Ernährung und Gesundheit', 'Raum, Umwelt und Mobilität', 'Demokratie und Gesellschaft', 'Technik, digitale Technologie und Arbeit', 'Zeit und Wandel']);
/** the instruction names a part the page does not have (review 2026-12-17: «Sortiere» on a page of circling, «Lies die Tabelle» with no table) */
function instrFaults(PN, instr, html) {
  const f = [];
  if (!instr) return f;
  const has = (re) => re.test(html);
  if (/\b[Ss]ortiere\b/.test(instr) && !has(/data-c3-item="sort|data-tx-part="sort|data-dk-sort/)) f.push(`${PN}: the instruction says «Sortiere»; the page sorts nothing`);
  if (/Tabelle|Fahrplan/.test(instr) && !has(/<table|data-g3-table|data-s3-chartpart/)) f.push(`${PN}: the instruction names a table; the page has none`);
  return f;
}
/** an option that sits inside another option of the same item: the child can defend both (review 2026-12-17) */
function optFaults(PN, html) {
  const f = [];
  const $ = cheerio.load(html, null, false);
  $('[data-c3-item]').each((i, e) => {
    const os = $(e).find('[data-c3-opt]').map((j, x) => norm($(x).attr('data-c3-opt')).toLowerCase()).get();
    // a negation («nicht fair», «kein Mobbing») or an option that joins two others («erst Kiemen, dann Lunge») is a design, not a second answer
    const joint = (b) => os.filter((c) => c !== b && b.includes(c)).length >= 2;
    for (const a of os) for (const b of os) if (a !== b && a.length >= 3 && !new RegExp(`^(nicht|kein|keine|ohne) (die |der |das )?${a.replace(/^(die|der|das) /, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`).test(b) && !joint(b) && new RegExp(`(^|[\\s,(])${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[\\s,.)])`).test(b)) f.push(`${PN}: item ${$(e).attr('data-c3-item')}: the option «${a}» sits inside «${b}» (a second defensible answer)`);
  });
  return f;
}
/** the right option the longest: for the types made German, over the distinct option sets of a level (sentence options only) */
function collectLen(TL, html) {
  const $ = cheerio.load(html, null, false);
  $('[data-c3-item]').each((i, e) => {
    const os = $(e).find('[data-c3-opt]').map((j, x) => ({ w: norm($(x).attr('data-c3-opt')), r: $(x).attr('data-c3-right') === '1' })).get();
    if (os.length < 2 || !os.some((o) => /\s/.test(o.w) && o.w.length >= 12) || os.filter((o) => o.r).length !== 1) return;
    const k = os.map((o) => o.w).sort().join('|'); if (TL[k] != null) return;
    const r = os.find((o) => o.r).w.length, rest = Math.max(...os.filter((o) => !o.r).map((o) => o.w.length));
    TL[k] = r > rest * 1.15 ? 1 : 0;
  });
}
function lenFaults(name, TL) {
  const v = Object.values(TL); if (v.length < 5) return [];
  const s = v.reduce((a, b) => a + b, 0) / v.length;
  return s > 0.6 ? [`${name}: the right option is clearly the longest in ${(s * 100).toFixed(0)} % of the option sets (${v.length} sets)`] : [];
}

/* ================================================================ 6. the types made German */
function germanFaults(id, t, built, lv) {
  const f = [];
  const PN = `${id} L${lv}`;
  const $ = cheerio.load(built.html, null, false); $('style,script').remove();
  if (!t.suGermanK) f.push(`${PN}: the type is not made German`);
  if (!/data-su-german="k"/.test(built.html)) f.push(`${PN}: the German page carries no German mark`);
  const txt = norm($.root().text());
  if (ENGLISH.test(txt)) f.push(`${PN}: an English word on the German page («${ENGLISH.exec(txt)[0]}»)`);
  if (/\b\d{1,2}(:\d{2})? ?(AM|PM|a\.m\.|p\.m\.)(?![\wÄÖÜ])/.test(txt)) f.push(`${PN}: AM/PM on the German page`);
  if (/\$\s?\d|\d\s?\$|°F|\binch(es)?\b|\b911\b/.test(txt)) f.push(`${PN}: dollars, °F, inches or 911 on the German page`);
  if (/#3C3B6E/i.test(built.html)) f.push(`${PN}: the flag of the United States on the German page`);
  $('[data-s1-slot]').each((i, e) => { const s = $(e).attr('data-s1-slot'); if (!(SLOTS_OK[id] || []).includes(s)) f.push(`${PN}: a drawing slot the gate does not list (${s})`); });
  for (const x of built.extra) {
    const tt = norm(cheerio.load(x.bodyHtml || '', null, false).root().text() + ' ' + (x.title || ''));
    if (ENGLISH.test(tt)) f.push(`${PN}: an English word on an extra page («${ENGLISH.exec(tt)[0]}»)`);
    if (/\b(SU|HSU)\s?\d[\d./]*\.(\d|k|s|i)/.test(tt)) f.push(`${PN}: an internal curriculum code on an extra page`);
    const at = unquoted(adultText(x.bodyHtml));
    if (/^Für die (Lehrkraft|Erwachsenen)/.test(x.title || '') && DU.test(at)) f.push(`${PN}: the adults' page says «${DU.exec(at)[0]}» (the adults are addressed as Sie)`);
  }
  return f;
}

/* ================================================================ main */
module.exports = { mapOf, pageData, expectOpt, expectBox, seesawOf };
if (require.main === module) (async () => {
  const t0 = Date.now();
  const read = (fl) => JSON.parse(fs.readFileSync(path.join(WG, 'i18n', fl), 'utf8'));
  const SE = read('strings.en.json'), SD = read('strings.de.json'), LI = read('level-instructions.json');
  let SS = {}; try { SS = read('strings.sv.json'); } catch (e) { SS = {}; }
  const deW = FOREIGN.germanWords(GERMAN, SD, LI, { TYPES: D3.TYPES, BANKS });
  let fpages = 0;
  const deTitles = {}; for (const [id, v] of Object.entries(SD)) if (v && v.title) (deTitles[v.title.toLowerCase()] = deTitles[v.title.toLowerCase()] || []).push(id);
  const exKeys = new Set(Object.keys((TAXO.axes || {})['exercise-type'] || {}));
  /* 1. registry */
  ok(IDS.length === 39 || ONLY.length, `${IDS.length} types, not 39`);
  const types = {};
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    types[id] = t;
    ok(t.gradeBand === 'G3', `${id}: grade band ${t.gradeBand}`);
    ok(JSON.stringify(t.onlyLocales) === '["de"]', `${id}: onlyLocales is ${JSON.stringify(t.onlyLocales)}`);
    ok(exKeys.has(t.exerciseType), `${id}: the exercise type ${t.exerciseType} is not in the taxonomy`);
    ok(t.sbMode === MODE[id] || t.mode === MODE[id] || new RegExp(`c3-s1-d3-${MODE[id]}"`).test(buildPage(t, 1, 1).html), `${id}: not the mode ${MODE[id]}`);
    let refused = false; try { t.build({ theme: null, difficulty: 2, locale: 'en', unit: null }, { rng: makeRng('en'), variant: 1, seedVariant: 1 }); } catch (e) { refused = /German only|only/.test(e.message); }
    ok(refused, `${id}: an English page is built`);
    for (const [S, loc] of [[SE, 'en'], [SD, 'de']]) ok(S[id] && S[id].title && S[id].title.length <= 70 && S[id].instruction, `${id}: the ${loc} title is missing or over 70 characters, or no instruction`);
    for (const lv of ['1', '2', '3']) for (const loc of ['en', 'de']) ok(LI[id] && LI[id][lv] && LI[id][lv][loc], `${id}: no ${loc} instruction for level ${lv}`);
    ok(LI[id] && new Set(['1', '2', '3'].map((l) => LI[id][l] && LI[id][l].de)).size === 3, `${id}: two levels share an instruction`);
    for (const lv of [1, 2, 3]) { const pp = [1, 2].map((s) => buildPage(t, lv, s).html); const h = pp.map((x) => crypto.createHash('sha1').update(x).digest('hex')); ok(h[0] !== h[1] || !/data-c3-item=/.test(pp[0]), `${id} L${lv}: copies 1 and 2 are the same page`); }
  }
  for (const [tw, src] of Object.entries(TWIN_OF)) { let okk = true; try { loadType(src); } catch (e) { okk = false; } ok(okk, `${tw}: its English type ${src} does not load`); }
  for (const id of [...IDS, ...GIDS]) ok(SD[id] && SD[id].title && deTitles[SD[id].title.toLowerCase()].length === 1, `${id}: the German title «${SD[id] && SD[id].title}» is not unique (${SD[id] && deTitles[(SD[id].title || '').toLowerCase()]})`);
  /* 2. bank */
  const bf = bankFaults(D3.TYPES); bf.forEach((x) => ok(false, 'bank: ' + x)); if (!bf.length) pass++;
  /* 3 + 4. pages and tells */
  const heavy = {};
  let pages = 0;
  for (const id of IDS) {
    const t = types[id]; if (!t) continue;
    for (const lv of [1, 2, 3]) {
      const T = newT(); let worst = [0, 1];
      const seen = new Set();
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message}`); continue; }
        pages++;
        const pf = pageFaults(t, lv, b, T, MODE[id]); pf.forEach((x) => { if (!seen.has(x)) { seen.add(x); ok(false, x + ` (seed ${s})`); } }); if (!pf.length) pass++;
        collectPattern(`${id} L${lv}`, b.html); collectFree(id, lv, b);
        const tq = teacherFaults(`${id} L${lv}`, b.html, b.extra).concat(optFaults(`${id} L${lv}`, b.html), s <= 3 ? instrFaults(`${id} L${lv}`, LI[id] && LI[id][lv] && LI[id][lv].de, b.html) : []); tq.forEach((x) => { if (!seen.has(x)) { seen.add(x); ok(false, x + ` (seed ${s})`); } }); if (!tq.length) pass++;
        if (s <= 40 || s % 10 === 0) { fpages++; const ff = FOREIGN.foreignFaults(`${id} L${lv} seed ${s}`, b, null, FOREIGN.sourceStringWords(id, null, SE, SS, LI), deW); ff.slice(0, 2).forEach((x) => ok(false, x)); if (!ff.length) pass++; }
        if (b.html.length > worst[0]) worst = [b.html.length, s];
      }
      heavy[`${id}|${lv}`] = [...new Set([1, 2, worst[1]])];
      const tf = tellFaults(`${id} L${lv}`, T); tf.forEach((x) => ok(false, x)); if (!tf.length) pass++;
      for (const [k, P] of Object.entries(PATS)) if (k.startsWith(`${id} L${lv}|`)) { const pa = patternFaults(P, k); pa.forEach((x) => ok(false, x)); if (!pa.length) pass++; }
    }
  }
  console.log(`pages: ${pages} built and read`);
  /* 6. German */
  let gpages = 0;
  const glevels = {}, gheavy = {};
  for (const id of GIDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    ok(SD[id] && SD[id].title && SD[id].title.length <= 70 && SD[id].instruction, `${id}: no German title (<= 70) or instruction`);
    if (TWIN_OF[id]) { ok(JSON.stringify(t.onlyLocales) === '["de"]', `${id}: the twin is not German only`); ok(SE[id] && SE[id].title, `${id}: the twin has no English title`); }
    const lvs = Object.keys(t.difficulty).map(Number); glevels[id] = lvs;
    const srcW = FOREIGN.sourceStringWords(id, GERMAN[id], SE, SS, LI);
    const twin = TWIN_OF[id] ? loadType(TWIN_OF[id]) : null;
    for (const lv of lvs) {
      ok(!(LI[id] && LI[id][lv]) || LI[id][lv].de, `${id}: level ${lv} prints its own instruction but has none in German`);
      const seen = new Set();
      let worst = [0, 1];
      const TL = {};
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message.slice(0, 160)}`); break; }
        gpages++;
        const tl = b.html.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '').length; if (tl > worst[0]) worst = [tl, s];
        gheavy[`${id}|${lv}`] = [...new Set([1, 2, worst[1]])];
        collectPattern(`${id} L${lv}`, b.html); collectLen(TL, b.html);
        if (s <= 40 || s % 10 === 0) { const tq = teacherFaults(`${id} L${lv}`, b.html, b.extra).concat(optFaults(`${id} L${lv}`, b.html), s <= 3 ? instrFaults(`${id} L${lv}`, (LI[id] && LI[id][lv] && LI[id][lv].de) || (SD[id] && SD[id].instruction), b.html) : []); tq.forEach((x) => { if (!seen.has(x)) { seen.add(x); ok(false, x + ` (seed ${s})`); } }); if (!tq.length) pass++; }
        if (s <= 40 || s % 10 === 0) { const g = germanFaults(id, t, b, lv); g.forEach((x) => { if (!seen.has(x)) { seen.add(x); ok(false, x + ` (seed ${s})`); } }); if (!g.length) pass++; }
        if (s <= 40 || s % 10 === 0) {
          let src = null;
          try { src = twin ? (twin.difficulty[lv] ? buildPage(twin, lv, s, 'en') : null) : buildPage(t, lv, s, t.suGermanSrc || 'en'); } catch (e) { ok(false, `${id} L${lv} seed ${s}: its source page does not build (${e.message.slice(0, 100)})`); }
          fpages++; const ff = FOREIGN.foreignFaults(`${id} L${lv} seed ${s}`, b, src, srcW, deW);
          ff.forEach((x) => { const k = x.replace(/ seed \d+:/, ':'); if (!seen.has(k)) { seen.add(k); ok(false, x); } }); if (!ff.length) pass++;
        }
      }
      const lf = lenFaults(`${id} L${lv}`, TL); lf.forEach((x) => ok(false, x)); if (!lf.length) pass++;
    }
  }
  for (const id of IDS) for (const lv of [1, 2, 3]) { const fq = freeFaults(FR, `${id} L${lv}|`); fq.forEach((x) => ok(false, x)); if (FREE.has(id) && !fq.length) pass++; }
  for (const id of GIDS) for (const lv of glevels[id] || []) for (const [k, P] of Object.entries(PATS)) if (k.startsWith(`${id} L${lv}|`)) { const pa = patternFaults(P, k); pa.forEach((x) => ok(false, x)); if (!pa.length) pass++; }
  console.log(`German: ${gpages} pages of ${GIDS.length} types made German (${Object.keys(TWIN_OF).filter((x) => GERMAN[x]).length} twins among them)`);
  console.log(`foreign text: ${fpages} German pages read against their source text`);

  /* 7. poisons */
  let killed = 0, poisons = 0, controls = 0, cleanN = 0;
  const clean = (name, faults) => { controls++; if (!faults.length) cleanN++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  if (!NO_POISON) {
    const TY = D3.TYPES;
    clean('BP0 the bank', bankFaults(TY));
    { const E = TY.erstehilfe; const lv3 = E.levels[3].map((p) => (p.kind === 'order' ? { ...p, steps: p.steps.slice().reverse() } : p));
      judge('BP5 the steps of the recovery position reversed in the bank', bankFaults({ ...TY, erstehilfe: { ...E, levels: { ...E.levels, 3: lv3 } } }), /fact: erstehilfe: the steps in the bank are out of order/); }
    { const H = TY.wolfhund; const lv2 = H.levels[2].map((p) => (p.kind === 'sort' ? { ...p, pool: p.pool.map((x) => (/Leine/.test(x.t) ? { ...x, k: 0 } : x)) } : p));
      judge('BP9 a sort entry the facts do not hold (the wolf on the lead)', bankFaults({ ...TY, wolfhund: { ...H, levels: { ...H.levels, 2: lv2 } } }), /fact: wolfhund: the sort entry «geht an der Leine spazieren» is «Wolf»/); }
    { const L = TY.loeschen; const lv1 = L.levels[1].map((p) => (p.kind === 'tf' ? { ...p, bank: p.bank.map(([s, r]) => (/Fett löscht man mit Wasser/.test(s) ? [s, true] : [s, r])) } : p));
      judge('BP1 water on burning fat «richtig» in the bank', bankFaults({ ...TY, loeschen: { ...L, levels: { ...L.levels, 1: lv1 } } }), /Brennendes Fett löscht man mit Wasser.* is «richtig»/); }
    { const K = TY.kompass; judge('BP2 an experiment page without its safety rule', bankFaults({ ...TY, kompass: { ...K, safe: '' } }), /kompass has no safety rule/); }
    { const M = TY.medien; const lv1 = M.levels[1].map((p) => (p.kind === 'sort' ? { ...p, pool: p.pool.concat([{ t: 'Fernsehen am Abend', k: 0 }]) } : p));
      judge('BP3 a sort entry the gate has no fact for', bankFaults({ ...TY, medien: { ...M, levels: { ...M.levels, 1: lv1 } } }), /no fact for the sort entry «Fernsehen am Abend»/); }
    const P = (id, lv, s = 1) => ({ t: types[id] || loadType(id), lv, b: buildPage(types[id] || loadType(id), lv, s), mode: MODE[id] });
    const PF = (p, html, extra) => pageFaults(p.t, p.lv, { ...p.b, html: html == null ? p.b.html : html, extra: extra || p.b.extra }, newT(), p.mode);
    const pW = P('G3-928', 2), pE = P('G3-887', 3), pL = P('G3-413', 1), pV = P('G3-414', 1), pS = P('G3-422', 1), pZ = P('G3-419', 1), pC = P('G3-903', 2), pB = P('G3-430', 3),
      pM = P('G3-863', 1), pR = P('G3-416', 2), pA = P('G3-902', 1), pBr = P('G3-420', 1), pK = P('G3-432', 1), pF = P('G3-427', 2), pMag = P('G3-863', 2), pWe = P('G3-864', 1);
    for (const [n, p] of [['G3-928 L2', pW], ['G3-887 L3', pE], ['G3-413 L1', pL], ['G3-414 L1', pV], ['G3-422 L1', pS], ['G3-419 L1', pZ], ['G3-903 L2', pC], ['G3-430 L3', pB], ['G3-863 L1', pM],
      ['G3-416 L2', pR], ['G3-902 L1', pA], ['G3-420 L1', pBr], ['G3-432 L1', pK], ['G3-427 L2', pF], ['G3-863 L2', pMag], ['G3-864 L1', pWe]]) clean(`PP0 ${n}`, PF(p));
    judge('PP1 two right options', PF(pW, pW.b.html.replace(/data-c3-right="0"/, 'data-c3-right="1"')), /has 2 right options/);
    judge('PP2 an item without a key', PF(pW, pW.b.html.replace(/data-c3-key="[^"]*"/, 'data-c3-key=""')), /has no key/);
    { // a dog trait in the wolf column, key and box agree
      const h = pW.b.html.replace(/data-c3-item="(p1-\d+)" data-c3-key="Hund"([\s\S]*?)data-c3-opt="Hund" data-c3-right="1"([\s\S]*?)data-c3-opt="Wolf" data-c3-right="0"|data-c3-item="(p1-\d+)" data-c3-key="Hund"([\s\S]*?)data-c3-opt="Wolf" data-c3-right="0"([\s\S]*?)data-c3-opt="Hund" data-c3-right="1"/, (m0) => m0.replace('data-c3-key="Hund"', 'data-c3-key="Wolf"').replace('data-c3-opt="Hund" data-c3-right="1"', 'data-c3-opt="Hund" data-c3-right="0"').replace('data-c3-opt="Wolf" data-c3-right="0"', 'data-c3-opt="Wolf" data-c3-right="1"'));
      judge('PP3 a dog trait ticked as the wolf (key and box agree)', PF(pW, h), /the facts say «Hund»/); }
    judge('PP4 the recovery position out of order', PF(pE, pE.b.html.replace(/(data-c3-item="p2-\d+" data-c3-key=")1"/, '$1X"').replace(/(data-c3-item="p2-\d+" data-c3-key=")2"/, '$11"').replace(/(data-c3-key=")X"/, '$12"')), /the order says/);
    { const m = /data-c3-item="p1-1" data-c3-key="([^"]+)"/.exec(pE.b.html); const other = [...new Set([...pE.b.html.matchAll(/data-c3-item="p1-\d+" data-c3-key="([^"]+)"/g)].map((x) => x[1]))].find((k) => k !== m[1]);
      judge('PP5 an injury matched to another first step', PF(pE, pE.b.html.replace(m[0], `data-c3-item="p1-1" data-c3-key="${other}"`)), /is matched to|the facts say/); }
    { // a town name moved on the map: the key no longer names the town at the river
      const h = pL.b.html.replace(/(data-c3-item="p2-1" data-c3-key=")([^"]+)"/, (m0, a, k) => `${a}${k}X"`).replace(/data-c3-opt="([^"]+)" data-c3-right="1"/, 'data-c3-opt="$1X" data-c3-right="1"');
      judge('PP6 a district-map answer the map does not give (key and box agree)', PF(pL, h), /the facts say/); }
    judge('PP7 the lake drawn halfway between two towns', PF(pL, pL.b.html.replace(/<ellipse data-mapsym="See" cx="([\d.]+)" cy="([\d.]+)" rx="34"/, (m0, x, y) => `<ellipse data-mapsym="See" cx="${300}" cy="${86}" rx="34"`)), /does not show clearly which town is at the See|the facts say/);
    judge('PP8 the railway drawn to another town', PF(pV, pV.b.html.replace(/<line data-mapline="Bahnlinie" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"([^>]*)\/><line x1="[\d.]+" y1="[\d.]+" x2="[\d.]+" y2="[\d.]+"/, (m0, x1, y1, x2, y2, rest) => { const [x, y] = y1 === y2 ? [Number(x2) < Number(x1) ? 662 : 10, y1] : [x1, Number(y2) < Number(y1) ? 240 : 10]; return `<line data-mapline="Bahnlinie" x1="${x1}" y1="${y1}" x2="${x}" y2="${y}"${rest}/><line x1="${x1}" y1="${y1}" x2="${x}" y2="${y}"`; })), /the facts say|Zug/);
    judge('PP9 a seesaw drawn with another block count', PF(pS, pS.b.html.replace(/<rect x="([\d.]+)" y="([\d.]+)" width="22" height="18" fill="#146B5E"[^>]*\/>/, '')), /does not show/);
    { const h = pS.b.html.replace(/data-c3-item="p1-1" data-c3-key="(links|rechts|keine)"([\s\S]*?)(?=data-c3-item="p1-2")/, (m0, k, rest) => { const nk = k === 'links' ? 'rechts' : 'links'; return `data-c3-item="p1-1" data-c3-key="${nk}"` + rest.replace(/data-c3-right="1"/, 'data-c3-right="0"').replace(`data-c3-opt="${nk}" data-c3-right="0"`, `data-c3-opt="${nk}" data-c3-right="1"`); });
      judge('PP10 a seesaw that goes down on the other side (key and box agree)', PF(pS, h), /the facts say/); }
    judge('PP11 an allergen printed plain', PF(pZ, pZ.b.html.replace(/<b style="text-decoration:underline">([^<]+)<\/b>/, '$1')), /ticked right against the facts/);
    { // the first city's temperature changed so that the warmest city changes (up when it was not the warmest, down when it was)
      const ts = [...pC.b.html.matchAll(/<td[^>]*>(\d+) °C<\/td>/g)].map((m) => Number(m[1])); const top = ts[0] === Math.max(...ts);
      judge('PP12 a city temperature off the table', PF(pC, pC.b.html.replace(/(<td[^>]*>)(\d+) °C(<\/td>)/, (m0, a, v, c) => `${a}${top ? 1 : Number(v) + 30} °C${c}`)), /the facts say/); }
    { const h0 = pB.b.html, key = (/data-c3-key="(\d+\.\d\d Uhr)"/.exec(h0) || [])[1]; const rows = h0.split('<tr'); const dep = (rows[1].match(/>(\d+\.\d\d Uhr)</g) || []).map((x) => x.slice(1, -1)); const k = dep.indexOf(key);
      let c = -1; rows[2] = rows[2].replace(/>(\d+\.\d\d Uhr)</g, (m0) => (++c === k ? '>9.59 Uhr<' : m0));
      judge('PP13 the bus of the key arrives too late', PF(pB, rows.join('<tr')), /the facts say/); }
    judge('PP14 a ruler that shows another value than its key', PF(pM, pM.b.html.replace(/data-c3-item="r1" data-c3-key="(\d)"/, (m0, n) => `data-c3-item="r1" data-c3-key="${(Number(n) % 7) + 2 === Number(n) ? Number(n) + 1 : (Number(n) % 7) + 2}"`)), /the page gives/);
    judge('PP15 an event of the town at the wrong place in time', PF(pR, pR.b.html.replace(/(data-c3-item="p1-\d+" data-c3-key=")1"/, '$1X"').replace(/(data-c3-item="p1-\d+" data-c3-key=")2"/, '$11"').replace(/(data-c3-key=")X"/, '$12"')), /the page gives/);
    judge('PP16 a photo row ticked though nothing changed', PF(pA, pA.b.html.replace(/data-c3-opt="(Augen|Pullover|Hintergrund)" data-c3-right="0"/, 'data-c3-opt="$1" data-c3-right="1"')), /ticked right against the facts|are not its key/);
    judge('PP17 a bridge letter that is another drawing', PF(pBr, pBr.b.html.replace(/data-c3-key="A"/, 'data-c3-key="Q"')), /the page gives/);
    judge('PP18 east written on the left of the compass rose', PF(pK, pK.b.html.replace(/data-c3-key="Westen"/, 'data-c3-key="Osten"')), /the facts say/);
    judge('PP19 a factory sum the table does not give', PF(pF, pF.b.html.replace(/(Näherinnen und Näher in der Fabrik zusammen<\/td><td[^>]*>)(\d+)/, (m0, a, v) => `${a}${Number(v) + 10}`)), /the page gives/);
    judge('PP20 the magnet rows swapped (the stronger magnet changes)', PF(pMag, pMag.b.html.replace('>Stabmagnet<', '>XX<').replace('>Hufeisenmagnet<', '>Stabmagnet<').replace('>XX<', '>Hufeisenmagnet<')), /the facts say|the page gives/);
    judge('PP21 the warmest day off the weather table', PF(pWe, pWe.b.html.replace(/(<td[^>]*>)(\d+) °C(<\/td>)/, (m0, a, v, c) => `${a}${Number(v) + 40} °C${c}`)), /the facts say|the page gives/);
    judge('PP22 no page for the teacher', PF(pW, null, []), /no page for the teacher/);
    judge('PP23 no safety rule on a fire page', PF(P('G3-424', 1), null, P('G3-424', 1).b.extra.map((x) => ({ ...x, bodyHtml: x.bodyHtml.replace(/Sicherheit/g, 'Hinweis') }))), /no safety rule/);
    judge('PP24 an English word on the page', PF(pW, pW.b.html.replace('Kreuze an.', 'Check the box.')), /an English word on the page/);
    judge('PP25 the teacher addressed with du', PF(pW, null, pW.b.extra.map((x) => ({ ...x, bodyHtml: x.bodyHtml.replace('Zeigen Sie', 'Zeig deinen Kindern') }))), /the teacher is addressed as Sie/);
    judge('PP26 an internal curriculum code on the teacher page', PF(pW, null, pW.b.extra.map((x) => ({ ...x, bodyHtml: x.bodyHtml + '<p>HSU3/4.5.2.2</p>' }))), /internal curriculum code/);
    judge('PP27 a card that names its answer', PF(pW, pW.b.html.replace(/(data-c3-item="p1-1" data-c3-key="(Wolf|Hund|beide)"[\s\S]*?<span class="s1-word"[^>]*>|data-c3-item="p1-1" data-c3-key="(Wolf|Hund|beide)"[\s\S]*?>)([^<]{6,})</, (m0, a, k1, k2, w) => `${a}${w} (${k1 || k2}e)<`)), /shares a word with its answer/);
    judge('PP28 a drawing slot left on a page', PF(pW, pW.b.html.replace('</div>', '</div><div class="s1-slot" data-s1-slot="x">Zeichnung folgt: x</div>')), /a drawing slot on the page/);
    // (a) a constant answer pattern (PA1, PA2 of verify-de-su-b.js; PA3, PA4 of verify-de-su-c.js)
    { const mk = (f) => ({ shapes: Array.from({ length: 400 }, (_, i) => f(i)), raws: Array.from({ length: 400 }, (_, i) => f(i)), keys: new Set(['hilft', 'tut weh']) });
      clean('PA0 shapes that vary', patternFaults(mk((i) => ['abba', 'aaba', 'abaa', 'abbb', 'aabb', 'abab', 'abbaa'][i % 7]), 'PA'));
      judge('PA1 hilft, tut weh, tut weh, hilft on every copy', patternFaults(mk(() => 'abba'), 'PA'), /follow one pattern \(abba\) on 100 %/);
      judge('PA2 two statements always «richtig»', patternFaults({ shapes: Array(400).fill('aa'), raws: Array(400).fill('richtig|richtig'), keys: new Set(['richtig', 'falsch']) }, 'PA'), /the same answers \(richtig\|richtig\)/);
      const vary = { 'X L2|q1': { Ahrensdorf: 196, Gerdingen: 204 } }, fixed = { 'X L2|grid21': { 'der große Magnet': 400 } }, most = { 'X L3|vote4': { links: 370, rechts: 30 } };
      clean('PA3c a copy-dependent answer that varies', freeFaults(vary, 'X L2|'));
      judge('PA3 the big magnet always the stronger one', freeFaults(fixed, 'X L2|'), /the same answer «der große Magnet» on 100 %/);
      judge('PA4 the seesaw nearly always goes down on the left', freeFaults(most, 'X L3|'), /the same answer «links» on 93 %/); }
    // (b) a teacher page that names what the page lacks (PB1, PB3, PB4 of verify-de-su-b.js)
    { const g = loadType('G1-841'), b = buildPage(g, 1, 1);
      clean('PB0 G1-841 L1 teacher page', teacherFaults('PB', b.html, b.extra));
      judge('PB1 «kein Medikament abgebildet» beside a medicine picture', teacherFaults('PB', b.html, b.extra.map((x) => ({ ...x, bodyHtml: x.bodyHtml.replace('Besprechen Sie:', 'Auf dem Blatt ist kein Medikament abgebildet. Besprechen Sie:') }))), /says what is not on the page/);
      const g2 = loadType('G1-852'), b2 = buildPage(g2, 1, 1);
      clean('PB2 G1-852 L1 teacher page', teacherFaults('PB', b2.html, b2.extra));
      judge('PB3 «Danach schreibt das Kind» on a page without writing', teacherFaults('PB', b2.html, b2.extra.map((x) => ({ ...x, bodyHtml: x.bodyHtml.replace('Gehen Sie danach', 'Danach schreibt das Kind seinen Platz auf. Gehen Sie danach') }))), /the child writes; the page has no writing/);
      const g3 = loadType('G1-898'), b3 = buildPage(g3, 2, 1);
      judge('PB4 the box read aloud on a page without a box', teacherFaults('PB', b3.html, b3.extra.map((x) => ({ ...x, bodyHtml: x.bodyHtml.replace('Stufe 1:', 'Lesen Sie den Kasten vor. Stufe 1:') }))), /reads a box the page does not have/); }
    // (c) a closed item without its answer (PC1, PC3 of verify-de-su-b.js), on a page of this batch
    { const b = buildPage(types['G3-928'] || loadType('G3-928'), 3, 1);
      clean('PC0 G3-928 L3 with its Lösung and what counts', teacherFaults('PC', b.html, b.extra));
      judge('PC1 closed items, no teacher page', teacherFaults('PC', b.html, []), /closed items but no «Lösung»/);
      judge('PC3 a writing task with no word on what counts', teacherFaults('PC', b.html, b.extra.map((x) => ({ ...x, bodyHtml: x.bodyHtml.replace(/Der eigene Teil des Kindes/g, 'Hinweis').replace(/zählt/g, 'gilt').replace(/keine falsche Antwort/g, 'eine Antwort') }))), /a writing task with no word on what counts/); }
    // (d) the fix round of 2026-12-17: one check per fault class of the review, each spoiled once against a clean control
    { const withT = (b, f) => b.extra.map((x) => (/^Für die Lehrkraft/.test(x.title || '') ? { ...x, bodyHtml: f(x.bodyHtml) } : x));
      const b = buildPage(types['G3-416'] || loadType('G3-416'), 1, 1);
      clean('PD0 G3-416 L1 teacher page (Lösung, Lehrplan line)', teacherFaults('PD', b.html, b.extra));
      clean('PD0b dates, «z. B.» and step numbers are no doubled punctuation', teacherFaults('PD', b.html, withT(b, (h) => h.replace('</div>', ' Zum Beispiel: z. B. um 8.45 Uhr, 1. Schritt, 2. Schritt … und so weiter.</div>'))));
      judge('PD1 «?.» in the Lösung', teacherFaults('PD', b.html, withT(b, (h) => h.replace('Lösung', 'Lösung: 1. Wer war zuerst? – Die Kirche?.'))), /doubled punctuation/);
      judge('PD2 «;.» in the Lösung', teacherFaults('PD', b.html, withT(b, (h) => h.replace('Lösung', 'Lösung: 1. Wann? – 1480;.'))), /doubled punctuation/);
      const lp = /Lehrplanbezug/.exec(b.extra.map((x) => x.bodyHtml).join(''));
      ok(!!lp, 'PD: the G3-416 teacher page has no Lehrplan line');
      if (lp) {
        judge('PD3 a Klasse 1/2 Lehrplan line', teacherFaults('PD', b.html, withT(b, (h) => h.replace(/Lehrplanbezug:? ?/, 'Lehrplanbezug: Bayern LehrplanPLUS HSU 1/2, Lernbereich 4: Zeit und Wandel · '))), /names Klasse 1\/2/);
        judge('PD4 an NRW Bereich that does not exist', teacherFaults('PD', b.html, withT(b, (h) => h.replace(/Lehrplanbezug:? ?/, 'Lehrplanbezug: NRW Sachunterricht, Bereich Natur und Umwelt · '))), /NRW Bereich that does not exist/);
      }
    }
    { const t2 = types['G3-430'] || loadType('G3-430'); const b1 = buildPage(t2, 1, 1), b2 = buildPage(t2, 2, 1);
      clean('PD5c «Lies die Tabelle» on a page with a table', instrFaults('PD', 'Lies die Tabelle und kreuze an.', b1.html));
      judge('PD5 «Lies die Tabelle» on a page without a table', instrFaults('PD', 'Lies die Tabelle und kreuze an.', b2.html), /names a table/);
      const g = loadType('G3-881'); const bg = buildPage(g, 2, 1);
      clean('PD6c the German G3-881 L2 page with its own instruction', instrFaults('PD', LI['G3-881'] && LI['G3-881'][2] && LI['G3-881'][2].de, bg.html));
      judge('PD6 «Sortiere» on a page with nothing to sort', instrFaults('PD', 'Sortiere die Fahrten.', b2.html), /says «Sortiere»/);
    }
    { const item = (os) => `<div data-c3-item="ask1" data-c3-key="${os[0]}">${os.map((o, i) => `<span data-c3-opt="${o}" data-c3-right="${i ? 0 : 1}"></span>`).join('')}</div>`;
      clean('PD7c three different options', optFaults('PD', item(['Rad und Achse', 'Hebel', 'Keil'])));
      clean('PD7d an option that only shares letters («Autobahn», «Auto»)', optFaults('PD', item(['Autobahn', 'Auto', 'Bus'])));
      judge('PD7 «Rad» beside «Rad und Achse»', optFaults('PD', item(['Rad und Achse', 'Rad', 'Keil'])), /sits inside/); }
    { const t3 = types['G3-416'] || loadType('G3-416'); let done = false;
      for (let sd = 1; sd <= 60 && !done; sd++) {
        const b = buildPage(t3, 1, sd); const $ = cheerio.load(b.html, null, false);
        const opts = $('[data-c3-opt]').map((i, e) => Number($(e).attr('data-c3-opt'))).get().filter((x) => x > 1000);
        const ys = (norm($.root().text()).match(/\b1\d{3}\b|\b20\d{2}\b/g) || []).map(Number);
        if (!opts.length || Math.min(...ys) >= Math.min(...opts)) continue;
        done = true;
        clean('PD8c «Welches dieser drei Jahre …» beside an older year', pageFaults(t3, 1, b, newT(), 'ortsgeschichte'));
        judge('PD8 «Welches Jahr …» beside an older year', pageFaults(t3, 1, { ...b, html: b.html.replace('Welches dieser drei Jahre', 'Welches Jahr') }, newT(), 'ortsgeschichte'), /a second defensible answer/);
      }
      ok(done, 'PD8: no G3-416 L1 copy in 60 prints an older year than its options'); }
    { const t4 = types['G3-419'] || loadType('G3-419'); let both = 0, one = 0;
      for (let sd = 1; sd <= 80 && (!both || !one); sd++) {
        const b = buildPage(t4, 3, sd); const tx = b.extra.map((x) => x.bodyHtml).join('');
        const names = cheerio.load(b.html, null, false)('[data-dk-box]').filter((i, e) => /Zutaten:/.test(cheerio.load(b.html, null, false)(e).text())).length;
        if (!both && /keins von beiden, weil in beiden Nüsse sind/.test(tx)) { both = sd;
          clean('PD9c the Lösung: both packs have nuts', pageFaults(t4, 3, b, newT(), 'zutaten'));
          const nut = /(Knusper-Müsli|Früchte-Müsli|Nuss-Müsli)/.exec(b.html)[1];
          judge('PD9 the Lösung names a pack with nuts as «keine Nüsse»', pageFaults(t4, 3, { ...b, extra: withNuts(b, (h) => h.replace('«bei einer Nussallergie keins von beiden, weil in beiden Nüsse sind»', `bei einer Nussallergie «das ${nut}, weil keine Nüsse drin sind»`)) }, newT(), 'zutaten'), /example disagrees with the page/); }
        if (!one && /weil keine Nüsse drin sind/.test(tx) && names === 2) { one = sd;
          clean('PD10c the Lösung: one pack without nuts', pageFaults(t4, 3, b, newT(), 'zutaten'));
          judge('PD10 the Lösung says both packs have nuts when one has none', pageFaults(t4, 3, { ...b, extra: withNuts(b, (h) => h.replace(/bei einer Nussallergie «das [^»]*»/, '«bei einer Nussallergie keins von beiden, weil in beiden Nüsse sind»')) }, newT(), 'zutaten'), /example disagrees with the page/); }
      }
      ok(both && one, `PD9/PD10: no G3-419 L3 copy in 80 for both nut cases (${both}, ${one})`); }
    { const t5 = types['G3-413'] || loadType('G3-413'); let done = false;
      for (let sd = 1; sd <= 80 && !done; sd++) {
        const b = buildPage(t5, 1, sd); if (!/data-mapline="Fluss" d="M14 22 /.test(b.html)) continue; done = true;
        clean('PD11c the river along the map edge', pageFaults(t5, 1, b, newT(), 'landkreis'));
        judge('PD11 the river through the middle of the map (the old y = 72)', pageFaults(t5, 1, { ...b, html: b.html.replace(/data-mapline="Fluss" d="M14 22 /, 'data-mapline="Fluss" d="M14 72 ') }, newT(), 'landkreis'), /does not show clearly which town is at the Fluss/);
      }
      ok(done, 'PD11: no G3-413 L1 copy in 80 with the river in the north'); }
    { const mk = (raws) => ({ shapes: raws.map((r) => shapeOf(r.split('|'))), raws, keys: new Set(raws.flatMap((r) => r.split('|'))), texts: new Set(raws.map((r, i) => 't' + (i % 7))), firsts: raws.map((r) => r.split('|')[0]) });
      const P4 = ['links|rechts|keine', 'rechts|keine|links', 'keine|links|rechts', 'links|keine|rechts', 'rechts|links|keine', 'keine|rechts|links'];
      clean('PD12c the first answer spread over the copies', patternFaults(mk(Array.from({ length: 60 }, (_, i) => P4[i % 6])), 'PD'));
      judge('PD12 «keine» first on most copies', patternFaults(mk(Array.from({ length: 60 }, (_, i) => (i % 5 ? 'keine|links|rechts' : 'links|keine|rechts'))), 'PD'), /the first answer is «keine»/);
      clean('PD13c letters out of order on every copy', patternFaults(mk(Array.from({ length: 60 }, (_, i) => ['B|D|A|C', 'C|A|D|B', 'D|A|C|B'][i % 3])), 'PD'));
      judge('PD13 the letters A B C D running down the page', patternFaults(mk(Array.from({ length: 60 }, (_, i) => (i === 7 ? 'A|B|C|D' : ['B|D|A|C', 'C|A|D|B'][i % 2]))), 'PD'), /letters run in order/); }
    { clean('PD14c the right option the longest in some sets', lenFaults('PD', { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }));
      judge('PD14 the right option the longest in most sets', lenFaults('PD', { a: 1, b: 1, c: 1, d: 1, e: 0, f: 1 }), /clearly the longest in 83 %/); }
    // tells
    { const T = newT(); for (let i = 0; i < 400; i++) { T.pos['x|2'] = (T.pos['x|2'] || []).concat(i % 2); T.straight.v = (T.straight.v || []).concat(i % 4 === 0 ? 1 : 0); T.straightN.v = 4; T.len.x = (T.len.x || []).concat(i % 2); T.pat['1'] = (T.pat['1'] || []).concat('k' + i); }
      clean('PT0 an even spread', tellFaults('PT', T)); }
    { const T = newT(); T.pos['x|2'] = Array.from({ length: 400 }, (_, i) => (i % 10 < 7 ? 0 : 1)); judge('PT1 the right option mostly first', tellFaults('PT', T), /stands at place 1 in 70 %/); }
    { const T = newT(); T.straight.v = Array.from({ length: 400 }, (_, i) => (i % 2)); T.straightN.v = 4; judge('PT2 match lines mostly straight across', tellFaults('PT', T), /runs straight across in 50 %/); }
    { const T = newT(); T.len.x = Array.from({ length: 400 }, (_, i) => (i % 4 ? 1 : 0)); judge('PT3 the right option mostly the longest', tellFaults('PT', T), /is the longest in 75 %/); }
    { const T = newT(); T.pat['1'] = Array.from({ length: 400 }, (_, i) => (i % 3 ? 'same' : 'k' + i)); judge('PT4 the same keys on most copies', tellFaults('PT', T), /the same keys on 67 %/); }
    { const T = newT(); T.pos['c|2'] = Array.from({ length: 400 }, (_, i) => (i % 5 ? 0 : 1)); T.lenSets.c = new Set(['a|b']); judge('PT5 one sort column right in most rows', tellFaults('PT', T), /ticking column 1 of c in every row is right in 80 %/); }
    // German
    for (const gid of ['G3-790', 'G2-742', 'G3-861'].filter((x) => GERMAN[x])) {
      const g = loadType(gid); const lv = Number(Object.keys(g.difficulty)[0]); const b = buildPage(g, lv, 1);
      clean(`PG0 ${gid} German L${lv}`, germanFaults(gid, g, b, lv));
      if (gid !== 'G3-790') continue;
      judge('PG1 an English word left on a German page', germanFaults(gid, g, { ...b, html: b.html.replace(/(<div[^>]*data-su-german="k"[^>]*>)/, '$1<p>Draw the picture</p>') }, lv), /an English word on the German page/);
      judge('PG2 a German page without the German mark', germanFaults(gid, g, { ...b, html: b.html.replace('data-su-german="k"', '') }, lv), /no German mark/);
      judge('PG3 a type that is not made German', germanFaults(gid, { ...g, suGermanK: false }, b, lv), /not made German/);
      judge('PG4 the adults addressed with du', germanFaults(gid, g, { ...b, extra: [{ title: 'Für die Lehrkraft: x', bodyHtml: '<p>Lies deinem Kind vor.</p>' }] }, lv), /addressed as Sie/);
      judge('PG5 a dollar price left on a German page', germanFaults(gid, g, { ...b, html: b.html.replace(/(<div[^>]*data-su-german="k"[^>]*>)/, '$1<p>Preis: $3</p>') }, lv), /dollars, °F, inches or 911/);
      judge('PG6 a drawing slot the gate does not list', germanFaults(gid, g, { ...b, html: b.html.replace(/(<div[^>]*data-su-german="k"[^>]*>)/, '$1<div data-s1-slot="neu">Zeichnung folgt</div>') }, lv), /a drawing slot the gate does not list/);
    }
    // foreign text: an English source, a Swedish source and a twin
    for (const [pid, srcLoc] of [['G3-790', 'en'], ['G2-742', 'sv'], ['G3-861', 'en']]) {
      if (!GERMAN[pid]) continue;
      const g = loadType(pid); const lv = Object.keys(g.difficulty).map(Number).includes(2) ? 2 : Number(Object.keys(g.difficulty)[0]); const b = buildPage(g, lv, 1);
      const tw = TWIN_OF[pid] ? loadType(TWIN_OF[pid]) : null;
      const src = tw ? buildPage(tw, lv, 1, 'en') : buildPage(g, lv, 1, srcLoc);
      const sw = FOREIGN.sourceStringWords(pid, GERMAN[pid], SE, SS, LI);
      clean(`PF0 ${pid} German L${lv} (foreign text)`, FOREIGN.foreignFaults(pid, b, src, sw, deW));
      const srcOnly = [...FOREIGN.printed(src.html, src.extra).flatMap((x) => FOREIGN.words(x))].find((w) => !deW.has(w) && w.length > 3);
      judge(`PF1 ${pid}: a ${srcLoc} answer key on the German page`, FOREIGN.foreignFaults(pid, { ...b, html: b.html + `<span data-c3-item="pz" data-c3-key="${srcOnly}"></span>` }, src, sw, deW), /source-language word/);
      judge(`PF2 ${pid}: a ${srcLoc} head on the teacher's page`, FOREIGN.foreignFaults(pid, { ...b, extra: [...b.extra, { title: 'Für die Lehrkraft: ' + srcOnly, bodyHtml: '' }] }, src, sw, deW), /source-language word/);
    }
  }

  /* 5. render (and the render poisons) */
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-de-su-d');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const pg = await browser.newPage();
    let rendered = 0;
    const clipped = () => pg.evaluate(() => {
      const out = [];
      for (const el of document.querySelectorAll('main.ws-body *')) {
        if (el.closest('svg')) continue;
        const cs = getComputedStyle(el);
        if (cs.whiteSpace !== 'nowrap' || cs.display === 'inline' || !el.clientWidth) continue;
        if (el.scrollWidth > el.clientWidth + 2) out.push(`a one-line text cut off (${el.scrollWidth} px in ${el.clientWidth} px): "${(el.textContent || '').trim().slice(0, 50)}"`);
      }
      // a card drawn at a fixed height (the l2 cards, the fitted boxes): its text must stay inside it (no print lint reads these)
      for (const el of document.querySelectorAll('main.ws-body .l2-card[style*="height:"], main.ws-body [data-c3-fit][style*="height:"]')) {
        if (el.closest('svg') || !/(^|;)\s*height:\s*[\d.]+px/.test(el.getAttribute('style') || '') || !el.clientHeight) continue;
        if (el.scrollHeight > el.clientHeight + 2) out.push(`a text runs out of its card (${el.scrollHeight} px in ${el.clientHeight} px): "${(el.textContent || '').trim().slice(0, 50)}"`);
      }
      return out.slice(0, 3);
    });
    const waits = [];
    const one = async (id, t, lv, v) => {
      const strs = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de');
      ok(strs.source === 'locale', `${id}: the German strings are not in strings.de.json`);
      const base = `${id}-d${lv}-v${v}`;
      let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings: strs, variant: v, page: pg, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); return; }
      rendered++;
      let q = [].concat(r.qa.lints || [], r.qa.verify || [], await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x)));
      if (SLOTS_OK[id]) { const s = q.filter((x) => /slot|Zeichnung/i.test(x)); if (s.length) waits.push(base); q = q.filter((x) => !/slot|Zeichnung/i.test(x)); }
      q.slice(0, 4).forEach((x) => ok(false, `${base}: ${x}`)); if (!q.length) pass++;
      for (const fl of fs.readdirSync(OUTD)) if (fl.startsWith(base)) fs.unlinkSync(path.join(OUTD, fl));
    };
    try {
      for (const id of IDS) { const t = types[id]; if (!t) continue; for (const lv of [1, 2, 3]) for (const v of heavy[`${id}|${lv}`] || [1, 2]) await one(id, t, lv, v); }
      for (const id of GIDS) { const t = loadType(id); for (const lv of glevels[id] || []) for (const v of gheavy[`${id}|${lv}`] || [1, 2]) await one(id, t, lv, v); }
      console.log(`render: ${rendered} pages${waits.length ? `; waiting for drawings: ${[...new Set(waits.map((x) => x.split('-d')[0]))].join(', ')}` : ''}`);
      if (!NO_POISON) {
        const t = types['G3-928'] || loadType('G3-928'); const strs = withLevelInstruction(resolveStrings('G3-928', 'de', t), 'G3-928', 1, 'de');
        await renderInstance({ type: t, theme: null, difficulty: 1, locale: 'de', strings: strs, variant: 1, page: pg, outDir: OUTD, baseName: 'poison' });
        const base = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const reset = () => pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, base);
        // the poisons are read the way the render section reads a page: the type's own verify AND the print lints
        const { runLints } = require(path.join(WG, 'qa', 'lints.js'));
        const vfy = async () => [].concat(await t.verify(pg), await runLints(pg, { gradeBand: t.gradeBand }), await clipped());
        clean('PR0 the rendered G3-928 L1 page', await vfy());
        const PR = async (name, fn, re) => { await reset(); await pg.evaluate(fn); judge(name, await vfy(), re); };
        await PR('PR1 the page stack too tall', () => { const r = document.querySelector('[data-dk]'); const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:240px;width:100px;flex:none;background:#ccc'; r.appendChild(d); }, /stack is|below the body|footer/);
        await PR('PR2 two right options in a rendered row', () => { const o = document.querySelector('[data-c3-right="0"]'); o.setAttribute('data-c3-right', '1'); }, /right|option/i);
        await PR('PR3 a slot left on the page', () => { const c = document.querySelector('.l2-card'); const s = document.createElement('div'); s.className = 's1-slot'; s.setAttribute('data-s1-slot', 'x'); s.style.cssText = 'width:60px;height:60px'; s.textContent = 'Zeichnung folgt: x'; c.appendChild(s); }, /slot|Zeichnung/i);
        await PR('PR4 a card text overflowing', () => { const c = document.querySelector('[data-c3-fit], .l2-card .s1-sent, .l2-card'); c.textContent = c.textContent + ' und noch viel mehr Text, der nicht mehr in die Karte passt und hinausläuft'.repeat(6); }, /does not fit|runs out|overflow|clipped/i);
        await reset(); clean('PR5c the rendered page has no one-line text cut off', await clipped());
        await reset(); await pg.evaluate(() => { const s = document.createElement('span'); s.style.cssText = 'display:inline-block;width:200px;white-space:nowrap'; s.textContent = 'Ich habe meinen ersten Büchereiausweis bekommen!'; document.querySelector('[data-dk]').appendChild(s); });
        judge('PR5 a one-line sentence wider than its box', await clipped(), /one-line text cut off/);
        // the district map (review 2026-12-17): names never on a line, a symbol or each other, the legend entries apart
        { const tm = types['G3-414'] || loadType('G3-414'); const sm = withLevelInstruction(resolveStrings('G3-414', 'de', tm), 'G3-414', 2, 'de');
          await renderInstance({ type: tm, theme: null, difficulty: 2, locale: 'de', strings: sm, variant: 1, page: pg, outDir: OUTD, baseName: 'poison-map' });
          const mb = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
          const mreset = () => pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, mb);
          const mv = async () => [].concat(await tm.verify(pg), await runLints(pg, { gradeBand: tm.gradeBand }));
          clean('PR6c the rendered G3-414 L2 map', await mv());
          const MR = async (name, fn, re) => { await mreset(); await pg.evaluate(fn); judge(name, await mv(), re); };
          await MR('PR6 a town name on the railway', () => { const l = document.querySelector('svg[data-c3-map] text[data-maplabel]'); const r = document.querySelector('svg[data-c3-map] [data-mapline="Bahnlinie"]'); const p = r.getPointAtLength(r.getTotalLength() / 2); l.setAttribute('x', p.x - 20); l.setAttribute('y', p.y + 5); }, /a map name runs into the Bahnlinie/);
          await MR('PR7 two town names on top of each other', () => { const [a, b] = document.querySelectorAll('svg[data-c3-map] text[data-maplabel]'); b.setAttribute('x', Number(a.getAttribute('x')) + 6); b.setAttribute('y', a.getAttribute('y')); }, /two map names overlap/);
          await MR('PR8 two legend entries on top of each other', () => { const [a, b] = document.querySelectorAll('svg[data-c3-map] [data-legend]'); const ba = a.getBBox(), bb = b.getBBox(); b.setAttribute('transform', `translate(${ba.x - bb.x + 10},${ba.y - bb.y})`); }, /two legend entries overlap/);
          await mreset(); }
        for (const fl of fs.readdirSync(OUTD)) if (fl.startsWith('poison')) fs.unlinkSync(path.join(OUTD, fl));
      }
    } finally { await browser.close(); }
  }
  if (!NO_POISON) console.log(`poisons: ${killed}/${poisons} killed; controls: ${cleanN}/${controls} clean`);
  console.log(`\n${pass} passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  const SHOW = Number(opt('show', 60));
  if (fails.length) { console.log(fails.slice(0, SHOW).map((x) => '  FAIL ' + x).join('\n')); if (fails.length > SHOW) console.log(`  … ${fails.length - SHOW} more`); }
  process.exit(fails.length ? 1 : 0);
})();

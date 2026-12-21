#!/usr/bin/env node
/**
 * verify-su-de-3.js — the gate of Batch SU-3 (German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-08):
 * G3-708 … G3-736 (types/_shared/su-de-3*.js, data/sach/su-de-3.js) and the six English-only types made German
 * (data/sach/su-de-3-german.js).
 *
 *   node qa/verify-su-de-3.js [--seeds=400] [--quick] [--no-render] [--sweep=N] [--only=G3-708,...] [--no-poison]
 *
 * Sections:
 *   1  registry  29 types, German only, title <= 70, an en + de instruction per level, three different levels, American
 *                spelling in English, du (never ihr) in German, levelSetWords, the copies of a level differ
 *   2  bank      every library picture exists, is colour and not refused; no drawing slot (art batch C, 2026-12-08: the
 *                two modes that waited draw their page drawings); a page drawing { art } is an installed, locked page
 *                drawing of the colour-art overlay whose 512 render on disk is the one installed, named as the gate names
 *                it, and only in the banks of getreide and gefahr; every fact of the bank against the GATE'S OWN fact table
 *                (written here, never read from the bank): every true-or-false sentence, every choice question, every
 *                sort (rights, secrets, layers, feasts, conductors, sources …), every order, harvest months; no choice
 *                question whose right answer is the longest option; no bank entry no page reads; the drawings' pointers
 *                (two pointers on a small drawing that read as one place) and the map, blind-spot and step drawings
 *   3  pages     SEEDS pages a level: every item has a key; an item with options has ONE right option and it is the key;
 *                every key against what the gate reads OFF THE PAGE (tally strokes, thermometers, the harvest calendar,
 *                the forecast, the magnets' poles, a circuit followed round its wires, the switch drawn open or shut,
 *                the map's places, the child in the lorry's blind spot, the numbers on a drawing, the timeline) and its
 *                own facts; an order is a permutation; no slot; a page drawing shows the installed overlay render and
 *                meta.art is the page's drawings; no placeholder, no French quotation marks, no space
 *                before punctuation, du-form, a teacher's page
 *   4  tells     over all SEEDS pages of a level: the right option's place, a column ticked "always", the first row's key,
 *                a match line or an order card that sits straight across, the right option the longest one, the same key
 *                pattern on most copies; threshold max(0.12, 3.5·sqrt(p(1-p)/n))
 *   5  render    the heaviest pages of each level and copies 1 and 2 through the real print pipeline: every lint and the
 *                type's own verify (stack 620-740, fit, pictures >= 48 px, slots named and fitting)
 *   6  poisons   every check spoiled once, each must fail with its own message; each against a clean control
 *   7  German    the six English-only types made German: SEEDS German pages a level never refuse, carry the German mark,
 *                keep no English text (no AM/PM, German quotation marks); German title <= 70 and a German instruction per
 *                level; the English page carries no German mark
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
const resolve = require(path.join(WG, 'image-cache', 'resolve.js'));
const { PICTURE_REFUSALS } = require(path.join(WG, 'lib', 'picture-refusals.js'));
const B0 = require(path.join(WG, 'data', 'sach', 'su-de-3.js'));
const ART = require(path.join(WG, 'types', '_shared', 'su-de-3-art.js'));
const MODE_SRC = ['su-de-3-modes.js', 'su-de-3-modes-2.js'].map((f) => fs.readFileSync(path.join(WG, 'types', '_shared', f), 'utf8')).join('\n');

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const SEEDS = Number(opt('seeds', QUICK ? 60 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 2 : 6));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const MODE = {
  'G3-708': 'rechte', 'G3-709': 'wahl', 'G3-710': 'feste', 'G3-711': 'medien', 'G3-712': 'wald', 'G3-713': 'netz',
  'G3-714': 'messen', 'G3-715': 'getreide', 'G3-716': 'brot', 'G3-717': 'kartoffel', 'G3-718': 'saison', 'G3-719': 'zustand',
  'G3-720': 'vorhersage', 'G3-721': 'sparen', 'G3-722': 'magnet', 'G3-723': 'strom', 'G3-724': 'gefahr', 'G3-725': 'energie',
  'G3-726': 'auge', 'G3-727': 'schutz', 'G3-728': 'grenzen', 'G3-729': 'karte', 'G3-730': 'stufen', 'G3-731': 'fahrrad',
  'G3-732': 'verkehr', 'G3-733': 'zeitleiste', 'G3-734': 'steinzeit', 'G3-735': 'quellen', 'G3-736': 'erfindung',
};
// (art batch C, 2026-12-08: no mode waits for drawings any more; a slot on any page is a drawing missing)
const WAITS = new Set([]);
/** the modes that draw page drawings (art batch C) and the drawings each must show */
const ART_MODES = new Set(['getreide', 'gefahr', 'energie', 'brot', 'rechte', 'steinzeit', 'grenzen', 'wahl', 'strom', 'sparen', 'schutz', 'erfindung']);
/** the levels that show page drawings (art wiring 2026-12-08: energie and brot on level 1 only) */
const ART_LEVELS = { getreide: [1, 2, 3], gefahr: [1, 2, 3], energie: [1], brot: [1, 2], rechte: [1, 2, 3], steinzeit: [1, 2, 3], grenzen: [3], wahl: [3], strom: [3], sparen: [1, 2, 3], schutz: [1, 2], erfindung: [1, 2, 3] };
/** the levels whose drawing shows only beside certain items, so a page may show none (batch D: the council beside the rows on who elects it) */
const ART_OPTIONAL = { wahl: [3], schutz: [1, 2] };
/** a word that names a feeling: a Situationskarte caption never holds one (the face carries the feeling; batch D) */
const FEEL = /Gefühl|froh|fröhlich|traurig|Angst|ängstlich|gern|mag |wütend|glücklich|schön|blöd|unangenehm|lacht|weint|freut|fürchtet/;
/** the levels whose sort must not tell its column by a picture */
const PIC_BALANCE = { energie: [1], schutz: [1, 2] };
const CA = require(path.join(WG, 'lib', 'colour-art.js'));
const ART_THEME = 'sachunterricht';
const sha1f = (fl) => crypto.createHash('sha1').update(fs.readFileSync(fl)).digest('hex');
const ART_LOCK = JSON.parse(fs.readFileSync(path.join(WG, '..', '..', 'docs', 'makers', 'art-lock-colour.json'), 'utf8'));
/** the faults of one page drawing token: installed as a page drawing, locked, its 512 render on disk the one installed */
const _artOk = new Map();
function pageArtFaults(noun) {
  if (_artOk.has(noun)) return _artOk.get(noun);
  const f = [], key = ART_THEME + '/' + noun, e = CA.entry(ART_THEME, noun);
  if (!e || !e.page || e.kind !== 'new' || e.vocabKey != null) f.push(`the drawing ${key} is not an installed page drawing`);
  else {
    if (ART_LOCK.files[key] !== e.svgSha1) f.push(`the drawing ${key} is not the locked one`);
    const r = path.join(CA.OVERLAY, 'themes-512', ART_THEME, e.file);
    if (!fs.existsSync(r) || sha1f(r) !== e.render['512']) f.push(`the render of ${key} is not the one installed`);
  }
  _artOk.set(noun, f);
  return f;
}
const IDS = Object.keys(MODE).filter((id) => !ONLY.length || ONLY.includes(id));
const minDistinct = () => 6;

let pass = 0;
const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const norm = (s) => String(s).replace(/­/g, '').replace(/[\s⁠]+/g, ' ').trim();
const esc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const hasWord = (s, w) => new RegExp(`(?<!\\p{L})${esc(w)}(?!\\p{L})`, 'u').test(s);
const inFonts = (ch) => { const c = ch.codePointAt(0); return c <= 0x24f || (c >= 0x2000 && c <= 0x206f) || [0x2191, 0x2192, 0x2193, 0x20ac, 0x2212, 0x2215].includes(c); };
const SPACE_PUNCT = /\s[.,!?;:](?!\d)/;
const FIXED_ORDER = [['ja', 'nein'], ['richtig', 'falsch'], ['A', 'B', 'C', 'D'], ['ziehen sich an', 'stoßen sich ab'], ['leuchtet', 'leuchtet nicht']];
const R = 'richtig', X = 'falsch';
/** speaking to a group («ihr»): euch / euer / eure, or «Ihr» opening a sentence; the pronoun ihr (her, to her) is German too */
const ADDR_IHR = /(?<!\p{L})(euch|euer|eure[mnrs]?)(?!\p{L})|(?:^|[.!?:]\s+)Ihr\s/u;

/* ================================================================ the gate's own facts (never read from the bank) */
const F = {
  sent: [
    // Kinderrechte, Wahl, Gemeinde
    [/Kinderrechte gelten für alle Kinder/, R], [/gelten nur für Kinder in Deutschland/, X], [/Kinder dürfen ihre Meinung sagen/, R], [/Erwachsene dürfen Kinder schlagen/, X], [/Kinderrechte gelten erst für Kinder ab zehn Jahren/, X],
    [/jeder Mensch unter 18 Jahren ein Kind/, R], [/Nur Erwachsene dürfen in der Schule mitbestimmen/, X], [/Vertrag der Vereinten Nationen/, R], [/Kinder müssen arbeiten/, X],
    [/geheimen Wahl sieht niemand/, R], [/Jedes Kind hat eine Stimme/, R], [/meisten Stimmen hat, ist gewählt/, R], [/am lautesten ruft/, X], [/zwei Namen ankreuzen/, X], [/Lehrerin bestimmt allein/, X],
    [/Bürger wählen den Gemeinderat/, R], [/Bürgermeister leitet die Gemeinde/, R], [/Gemeinderat entscheidet zum Beispiel/, R], [/wählen die Kinder der Grundschule/, X], [/nie über Geld entscheiden/, X], [/Bürgermeister entscheidet alles allein/, X],
    // Feste
    [/Ende des Ramadan das Zuckerfest/, R], [/Geburt von Jesus/, R], [/Ostern feiern die Christen im Herbst/, X], [/Auszug der Israeliten/, R], [/Familie und isst zusammen/, R], [/Nur Christen feiern Feste/, X], [/Holi ist ein Fest der Farben/, R], [/Sankt Martin sucht man Ostereier/, X],
    // Medien
    [/schreibe ich nicht zurück/, R], [/einem Erwachsenen, dem ich vertraue/, R], [/Bildschirmfoto von der Nachricht/, R], [/den beleidige ich zurück/, X], [/behalte ich für mich und sage niemandem/, X], [/Person blockieren/, R],
    [/Foto im Internet kann bearbeitet sein/, R], [/im Internet steht, ist immer wahr/, X], [/zweiten Quelle/, R], [/Video im Netz zeigt immer/, X], [/Werbung im Netz will/, R], [/desto besser schläft man/, X],
    // Wald
    [/Moosschicht hält Wasser fest/, R], [/Baumschicht ist das unterste/, X], [/Wurzeln der Bäume stecken in der Wurzelschicht/, R], [/Sträucher sind höher als die Bäume/, X], [/Kobel, in den Bäumen/, R], [/Fuchs wohnt in einem Nest/, X],
    [/^Die Maus frisst Eicheln/, R], [/^Der Fuchs frisst Mäuse/, R], [/Eule jagt nachts Mäuse/, R], [/sammelt im Herbst Eicheln und Nüsse/, R], [/Maus frisst den Fuchs/, X], [/^Die Eule frisst Eicheln/, X], [/Anfang jeder Nahrungskette steht eine Pflanze/, R], [/finden Fuchs und Eule mehr Futter/, X],
    [/Wald ist es an einem sonnigen Sommertag kühler/, R], [/Wiese ist es heller als im Wald/, R], [/Teichufer ist der Boden meist feucht/, R], [/Unter den Bäumen ist es heller/, X], [/Becherlupe sehe ich kleine Tiere größer/, R], [/zum Spielen mit nach Hause/, X], [/lasse ich die Tiere dort frei/, R], [/Thermometer misst, wie hell/, X],
    // Getreide, Brot
    [/Hafer hat keine Ähre, sondern eine Rispe/, R], [/Maiskörner wachsen an einem Kolben/, R], [/Gerste hat lange Grannen/, R], [/Halm ist innen hohl/, R], [/Roggen ist ein Gemüse/, X], [/Haferkörnern macht man Haferflocken/, R], [/Getreide ist ein Gras/, R], [/Weizen wächst unter der Erde/, X], [/Haferflocken werden aus Mais/, X], [/Halm hat keine Knoten/, X], [/im Winter geerntet/, X],
    [/Mehl wird aus Getreidekörnern gemahlen/, R], [/Mähdrescher backt/, X], [/Ohne Getreide gäbe es kein Mehl/, R], [/im Kühlschrank/, X], [/Im Sommer wird das Getreide geerntet/, R], [/Mühle mahlt die Körner/, R],
    // Saison
    [/Bananen kommen meist mit dem Schiff/, R], [/Äpfel aus der Region haben einen kurzen Weg/, R], [/Im Januar wachsen bei uns Erdbeeren/, X], [/Ananas wachsen bei uns im Garten/, X], [/Transportwege .* belasten die Umwelt/, R], [/Obst der Saison muss nicht weit reisen/, R],
    // Wasser
    [/gefriert bei 0 °C zu Eis/, R], [/Wasser kocht bei 100 °C/, R], [/Eis ist Wasser im festen Zustand/, R], [/Wasserdampf ist ein Gas und unsichtbar/, R], [/Eis schmilzt im Gefrierfach/, X], [/verdunstet nur, wenn es kocht/, X], [/Wenn Wasser gefriert, wird es zu Wasserdampf/, X], [/Wasser kann nur flüssig sein/, X],
    [/immer im Kreislauf unterwegs/, R], [/Wolken bestehen aus winzigen/, R], [/blauen Himmel ohne Wolken/, X], [/Sonne lässt Wasser verdunsten/, R], [/Grundwasser ist Wasser in der Luft/, X],
    [/Ohne Wasser kann kein Mensch/, R], [/kleiner Teil des Wassers auf der Erde ist Süßwasser/, R], [/etwa 125 Liter/, R], [/Trinkwasser kommt in Deutschland meist aus dem Grundwasser/, R], [/Meerwasser kann man einfach so trinken/, X], [/Überall auf der Welt gibt es genug sauberes Trinkwasser/, X],
    // Magnete, Strom
    [/^Gleiche Pole stoßen sich ab/, R], [/^Ungleiche Pole ziehen sich an/, R], [/An den Polen ist die Kraft/, R], [/wirkt auch durch Papier/, R], [/wirkt auch durch Wasser/, R], [/desto stärker zieht der Magnet/, X], [/zieht alle Metalle an/, X], [/Zwei Nordpole ziehen sich an/, X],
    [/nur in einem geschlossenen Stromkreis/, R], [/^Metalle leiten den Strom/, R], [/Holz leitet den Strom gut/, X], [/offener Schalter unterbricht/, R], [/nur mit einer Batterie, nie mit der Steckdose/, R], [/leuchtet auch, wenn ein Kabel/, X], [/Lämpchen leuchtet auch ohne Batterie/, X],
    [/nassen Händen fasse ich keinen Stecker/, R], [/am Stecker heraus, nicht am Kabel/, R], [/Steckdose kann lebensgefährlich/, R], [/Bahnwaggon darf ich klettern, wenn kein Zug/, X], [/Batterie aus dem Spielzeug ist so gefährlich/, X], [/Bahnoberleitung darf ich Drachen/, X], [/kaputtes Gerät darf ich allein/, X],
    [/Windrad macht aus Wind Strom/, R], [/Solaranlagen machen nur nachts/, X], [/vor sehr langer Zeit aus Pflanzen und Tieren/, R], [/Kohlendioxid, das das Klima/, R], [/Wind und Sonne gehen irgendwann zu Ende/, X], [/Kohle wächst jedes Jahr neu/, X],
    // Körper
    [/nie direkt in die Sonne schauen/, R], [/Sonnenbrille mit UV-Schutz/, R], [/Beim Lesen braucht man gutes Licht/, R], [/am Bildschirm hilft eine Pause/, R], [/Wimpern halten Staub/, R], [/Laserpointer/, X], [/reibt man kräftig/, X], [/Iris ist bei allen Menschen blau/, X], [/Augenbraue liegt unter dem Auge/, X],
    [/Rauchen schadet der Lunge/, R], [/Alkohol ist für Kinder besonders gefährlich/, R], [/Nikotin in Zigaretten macht süchtig/, R], [/dürfen Kinder Zigaretten kaufen/, X], [/Rauch von anderen schadet mir/, R], [/Alkohol macht Kinder gesund/, X], [/Lärm kann die Ohren für immer/, R], [/Sonnenbrand ist gut/, X],
    [/^Mein Körper gehört mir/, R], [/Nein sagen, auch zu Erwachsenen/, R], [/schlechtes Geheimnis darf ich weitererzählen/, R], [/Wer Hilfe holt, ist eine Petze/, X], [/muss ich meinen Namen nicht sagen/, R], [/einem anderen Erwachsenen/, R], [/muss jeden umarmen/, X], [/116 111\. Der Anruf kostet nichts/, R], [/Nein-Gefühl bin ich selbst schuld/, X],
    // Karte, Stufen, Verkehr
    [/Karte zeigt die Welt von oben/, R], [/Legende erklärt die Kartenzeichen/, R], [/meisten Karten ist Norden oben/, R], [/Maßstab zeigt, wie alt/, X], [/so groß wie in Wirklichkeit/, X], [/Maßstab zeigt, wie weit/, R],
    [/Deutschland hat 16 Bundesländer/, R], [/Hauptstadt von Deutschland ist Berlin/, R], [/Deutschland liegt in Europa/, R], [/Bundesland ist größer als Deutschland/, X], [/Deutschland hat neun Nachbarländer/, R], [/Deutschland ist ein Kontinent/, X], [/Landkreis ist größer als ein Bundesland/, X], [/Nordsee und die Ostsee/, R],
    [/Kinder unter 10 Jahren dürfen/, R], [/zwei Bremsen, die einzeln wirken/, R], [/Vorderlicht leuchtet weiß, das Rücklicht rot/, R], [/Rückstrahler an den Pedalen sind gelb/, R], [/Klingel braucht man nur im Winter/, X], [/braucht kein Licht, wenn es dunkel/, X], [/Helm schützt den Kopf/, R], [/bei Rot über die Ampel/, X],
    [/Lkw abbiegen will, warte ich mit dem Fahrrad mit Abstand/, R], [/Lkw-Fahrer kann mich immer sehen/, X], [/Fahrer im Spiegel nicht sehe/, R], [/Parkende Autos können mir die Sicht/, R], [/Bei Grün kann ich über die Straße gehen, ohne/, X], [/ohne Abgase unterwegs/, R], [/weniger Platz als ein Auto/, X], [/Rechts neben einem Lkw bin ich immer gut zu sehen/, X],
    // Zeit, Steinzeit, Quellen, Erfindungen
    [/^Ein Jahrzehnt hat 10 Jahre/, R], [/^Ein Jahrhundert hat 100 Jahre/, R], [/Jahrhundert hat 10 Jahrzehnte/, R], [/Jahrzehnt hat 100 Jahre/, X], [/1990 wurde Deutschland wiedervereinigt/, R], [/Mauer in Berlin fiel im Jahr 1989/, R], [/Jahrhundert ist kürzer als ein Jahrzehnt/, X],
    [/Altsteinzeit lebten die Menschen als Jäger und Sammler/, R], [/Jungsteinzeit wurden die Menschen sesshaft/, R], [/Jungsteinzeit formten die Menschen Töpfe aus Ton/, R], [/Ötzi, lebte vor etwa 5300 Jahren/, R], [/konnten schon lesen und schreiben/, X], [/Steinzeit gab es schon Autos/, X],
    [/Sage erzählt oft von Riesen/, R], [/In einer Sage ist alles wahr/, X], [/wahren Kern/, R], [/altes Foto ist eine Quelle/, R], [/Museum werden alte Dinge aufbewahrt/, R], [/Quelle muss immer aus Papier/, X], [/Nur Bücher erzählen/, X], [/Oma und Opa können nichts/, X],
    [/Karl Drais erfand 1817 die Laufmaschine/, R], [/ersten Fahrräder hatten schon einen Motor/, X], [/mit der Hand auf einem Waschbrett/, R], [/Niederrad treibt eine Kette/, R], [/Waschmaschine braucht Strom/, R], [/Hochrad hatte zwei gleich große Räder/, X], [/Waschmaschine wurde vor über tausend Jahren erfunden/, X], [/langen Hebel braucht man mehr Kraft/, X], [/wäscht die Wäsche ohne Wasser/, X],
  ],
  chooseQ: [
    [/Was ist ein Kompromiss/, /^Dieses Mal Zoo, nächstes Mal Wald\.$/], [/Wer leitet eine Gemeinde/, 'die Bürgermeisterin'], [/Was macht der Gemeinderat/, 'Er entscheidet über die Gemeinde.'],
    [/keine Mäuse mehr/, 'Die Eule findet weniger Futter.'], [/Was bedeutet der Pfeil/, 'wird gefressen von'], [/Januar besser für die Umwelt/, 'Äpfel aus dem Lager der Region'],
    [/Bei wie viel Grad gefriert/, '0 °C'], [/nach einer Stunde/, 'Auf dem Teller ist Wasser.'], [/nach zwei Tagen/, 'Der Teller ist trocken.'], [/am kalten Deckel/, 'Es bilden sich Tropfen.'], [/am nächsten Tag/, 'Das Wasser ist fest geworden.'],
    [/Was macht die Pupille/, 'Sie lässt Licht ins Auge.'], [/Was bedeutet dieses Schild/, 'Rauchen verboten'], [/Hauptstadt von Deutschland/, 'Berlin'], [/Wie viele Bundesländer/, '16'],
    [/Wie viele Bremsen/, 'zwei'], [/Wo wartest du mit dem Fahrrad/, 'mit Abstand hinter dem Lkw'], [/Waschmaschine den Alltag verändert/, 'Waschen kostet weniger Zeit und Kraft.'],
    [/Welches Getreide hat eine Rispe|^Kreuze an\.$/, 'Hafer'], [/Wie macht der Wind Strom/, 'Er dreht die Flügel eines Windrads.'],
  ],
  rechtBsp: [[/lernt lesen und rechnen/, 'Recht auf Bildung'], [/Fußballspielen/, 'Recht auf Spiel und Freizeit'], [/Fieber/, 'Recht auf Gesundheit'], [/entscheidet gemeinsam/, 'Recht auf Mitbestimmung'], [/schlagen/, 'Recht auf Schutz vor Gewalt'], [/wie das Baby heißt/, 'Recht auf einen Namen'], [/dieselben Regeln/, 'Recht auf Gleichbehandlung'], [/Tagebuch/, 'Recht auf Privatsphäre']],
  rechtWunsch: [[/sauberes Wasser|zur Schule gehen|spielen und sich ausruhen|zum Arzt|Meinung sagen/, 'ist ein Recht'], [/Handy|Eis essen|Pony|fernsehen/, 'ist ein Wunsch']],
  wahlStep: [[/stellen sich vor/, 1], [/bekommt einen Stimmzettel/, 2], [/kreuzt geheim/, 3], [/Wahlurne/, 4], [/zählen die Stimmen/, 5]],
  brauch: [[/Tannenbaum/, 'Weihnachten'], [/bemalte Eier/, 'Ostern'], [/Laternen/, 'Sankt Martin'], [/Ramadan/, 'Zuckerfest'], [/Mazza/, 'Pessach'], [/Acht Abende/, 'Chanukka'], [/Farbpulver/, 'Holi'], [/Öllampen/, 'Diwali'], [/Feuerwerk/, 'Silvester']],
  religion: { Weihnachten: 'Christentum', Ostern: 'Christentum', 'Sankt Martin': 'Christentum', Zuckerfest: 'Islam', Pessach: 'Judentum', Chanukka: 'Judentum', Holi: 'Hinduismus', Diwali: 'Hinduismus' },
  verraten: [[/Passwort|Adresse|Telefonnummer|Foto von mir|Name meiner Schule/, 'bleibt geheim'], [/Lieblings/, 'darf ich sagen']],
  medienQ: [[/keinen Strom/, 'Buch'], [/Oma/, 'Telefon']],
  medienPic: { 'classroom/book': 'Buch', 'around the house/television': 'Fernseher', 'classroom/tablet': 'Tablet', 'around the house/telephone': 'Telefon' },
  layers: ['Baumschicht', 'Strauchschicht', 'Krautschicht', 'Moosschicht', 'Wurzelschicht'],
  schicht: { Buche: 'Baumschicht', Eiche: 'Baumschicht', 'Kobel des Eichhörnchens': 'Baumschicht', Haselstrauch: 'Strauchschicht', Holunder: 'Strauchschicht', Farn: 'Krautschicht', 'Buschwindröschen': 'Krautschicht', Moos: 'Moosschicht', Pilze: 'Moosschicht', Regenwurm: 'Wurzelschicht', Fuchsbau: 'Wurzelschicht', Maulwurf: 'Wurzelschicht' },
  angepasst: { 'forest creatures/woodpecker': /Schnabel/, 'forest creatures/squirrel': /Schwanz/, 'forest creatures/fox': /hört und riecht/, 'forest creatures/earthworm': /Erde/ },
  chain: { Eichel: 1, Maus: 2, Fuchs: 3, Eule: 3 },
  netzPic: { 'miscellaneous/acorn': 'Eichel', 'forest creatures/mouse': 'Maus', 'forest creatures/squirrel': 'Eichhörnchen', 'forest creatures/fox': 'Fuchs', 'birds 2/owl': 'Eule' },
  waldMensch: [[/auf den Wegen|Müll wieder mitnehmen|Bäume pflanzen|Nistkästen/, 'schützt den Wald'], [/Feuer machen|ausreißen|abreißen|abschälen/, 'schadet dem Wald']],
  ort: { wald: 'im Wald', wiese: 'auf der Wiese', teich: 'am Teich' },
  getreide: { weizen: 'Weizen', roggen: 'Roggen', gerste: 'Gerste', hafer: 'Hafer', 'vegetables/corn': 'Mais' },
  /** the page drawings of art batch C and the short German name each carries in the bank */
  /** what a sentence says about the look of one grain (it names that grain's drawing; art batch C native read) */
  grainLook: [[/Grannen/, 'gerste'], [/Kolben/, 'mais'], [/Rispe/, 'hafer'], [/dichte Ähre/, 'weizen'], [/nickend/, 'roggen']],
  art: { weizen: 'Weizenähre', roggen: 'Roggenähre', gerste: 'Gerstenähre', hafer: 'Haferrispe', 'suchbild-strom': 'Suchbild: Gefahren mit Strom',
    windrad: 'Windrad', solaranlage: 'Solaranlage', wasserkraftwerk: 'Wasserkraftwerk',
    kohle: 'Kohle', erdgas: 'Erdgas', erdoel: 'Erdöl', saeen: 'säen', maehdrescher: 'Mähdrescher', muehle: 'Mühle',
    // batch D (2026-12-09)
    'recht-bildung': 'Recht auf Bildung', 'recht-spiel': 'Recht auf Spiel und Freizeit', 'recht-gesundheit': 'Recht auf Gesundheit', 'recht-mitbestimmung': 'Recht auf Mitbestimmung',
    'recht-schutz': 'Recht auf Schutz vor Gewalt', 'recht-name': 'Recht auf einen Namen', 'recht-gleichbehandlung': 'Recht auf Gleichbehandlung', 'recht-privatsphaere': 'Recht auf Privatsphäre',
    jagd: 'Jagd', 'getreide-waechst': 'Getreidefeld', langhaus: 'Langhaus', gemeinderat: 'Gemeinderat',
    'situation-oma-umarmung': 'Umarmung von Oma', 'situation-freunde-spielen': 'Mit einem Freund spielen', 'situation-kitzeln': 'Kitzeln, das nicht aufhört',
    'situation-geheimnis': 'Schlechtes Geheimnis', 'situation-fremder-auto': 'Fremder im Auto', 'situation-ball-weg': 'Ball weggenommen',
    // batch E (2026-12-09)
    'getreide-reif': 'reifes Getreide', 'teig-kneten': 'Teig kneten', ackerbau: 'Ackerbau und Viehzucht',
    aluminiumrulle: 'Alufolie', bueroklammer: 'Büroklammer', radiergummi: 'Radiergummi', glas: 'Glas', plastiklineal: 'Plastiklineal', wollfaden: 'Wollfaden',
    laufmaschine: 'Laufmaschine', hochrad: 'Hochrad', niederrad: 'Niederrad', 'e-bike': 'Elektrofahrrad',
    'ohrstoepsel-konzert': 'Ohrstöpsel', 'kopfhoerer-leise': 'Kopfhörer leise', 'kopfhoerer-laut': 'Kopfhörer laut', 'lautsprecher-nah': 'nah am Lautsprecher',
    dusche: 'duschen', 'wasserhahn-zudrehen': 'Wasserhahn zudrehen', 'spueltaste-klein': 'kleine Spültaste', 'waschmaschine-voll': 'volle Waschmaschine',
    regentonne: 'Regentonne', 'hahn-reparieren': 'Wasserhahn reparieren', 'einseifen-wasser-laeuft': 'einseifen', 'auto-schlauch': 'Auto waschen', 'glas-wegschuetten': 'Glas wegschütten',
    'altoel-gully': 'Altöl in den Gully', 'farbreste-ausguss': 'Farbreste in den Ausguss', 'medikamente-toilette': 'Medikamente in die Toilette', 'muell-am-bach': 'Müll in den Bach',
    'bratfett-restmuell': 'Bratfett in den Restmüll', 'altoel-sammelstelle': 'Altöl zur Sammelstelle', 'medikamente-apotheke': 'Medikamente in die Apotheke' },
  /** what the row beside each batch-E sort drawing must say (the picture shows its own row, never another) */
  rowBild: { aluminiumrulle: /^Alufolie$/, bueroklammer: /^Büroklammer$/, radiergummi: /^Radiergummi$/, glas: /^Glas$/, plastiklineal: /^Plastiklineal$/, wollfaden: /^Wollfaden$/,
    'ohrstoepsel-konzert': /Konzert Ohrstöpsel/, 'kopfhoerer-leise': /Kopfhörer leise/, 'kopfhoerer-laut': /laute Musik lange über Kopfhörer/, 'lautsprecher-nah': /nah vor einem lauten Lautsprecher/,
    dusche: /kurz duschen/, 'wasserhahn-zudrehen': /Zähneputzen den Wasserhahn zudrehen/, 'spueltaste-klein': /kleine Spültaste/, 'waschmaschine-voll': /Waschmaschine nur voll/,
    regentonne: /Regenwasser/, 'hahn-reparieren': /tropfenden Wasserhahn/, 'einseifen-wasser-laeuft': /beim Einseifen/, 'auto-schlauch': /Auto .*Schlauch/, 'glas-wegschuetten': /Glas Wasser wegschütten/,
    'altoel-gully': /Altöl in den Gully/, 'farbreste-ausguss': /Farbreste in den Ausguss/, 'medikamente-toilette': /Medikamente in die Toilette/, 'muell-am-bach': /Müll in den Bach/,
    'bratfett-restmuell': /Bratfett in den Restmüll/, 'altoel-sammelstelle': /Altöl zur Sammelstelle/, 'medikamente-apotheke': /Medikamente in der Apotheke/ },
  /** the bicycle each picture shows (batch E) */
  fahrradBild: { laufmaschine: 1, hochrad: 2, niederrad: 3, 'e-bike': 4 },
  /** the right each Kinderrechte drawing shows (batch D) */
  rechtBild: { 'recht-bildung': 'Recht auf Bildung', 'recht-spiel': 'Recht auf Spiel und Freizeit', 'recht-gesundheit': 'Recht auf Gesundheit', 'recht-mitbestimmung': 'Recht auf Mitbestimmung',
    'recht-schutz': 'Recht auf Schutz vor Gewalt', 'recht-name': 'Recht auf einen Namen', 'recht-gleichbehandlung': 'Recht auf Gleichbehandlung', 'recht-privatsphaere': 'Recht auf Privatsphäre' },
  /** the step of becoming settled each Steinzeit picture shows (batch D) */
  sesshaftBild: { jagd: 1, ackerbau: 2, langhaus: 3 },
  /** the feeling each Situationskarte face shows (batch D) */
  gefuehl: { 'situation-oma-umarmung': 'Ja-Gefühl', 'situation-freunde-spielen': 'Ja-Gefühl', 'situation-kitzeln': 'Nein-Gefühl', 'situation-geheimnis': 'Nein-Gefühl', 'situation-fremder-auto': 'Nein-Gefühl', 'situation-ball-weg': 'Nein-Gefühl' },
  brotStep: [[/sät die Körner/, 1], [/wird im Sommer reif/, 2], [/Mähdrescher/, 3], [/Mühle/, 4], [/Teig geknetet/, 5], [/im Ofen gebacken/, 6]],
  /** the step each bread picture shows (art wiring 2026-12-08) */
  brotBild: { saeen: 1, 'getreide-reif': 2, maehdrescher: 3, muehle: 4, 'teig-kneten': 5, 'bakery/oven': 6 },
  backen: [[/mit den Händen|hinter dem Laden|gleich dort/, 'in der Bäckerei'], [/Maschinen formen|Fließband|Lastwagen bringen/, 'in der Brotfabrik']],
  essbar: [[/gekochte Knolle|Kartoffelbrei/, 'essbar'], [/grünen Früchte|Blätter|Keime|grüne Stellen/, 'giftig']],
  anbau: [[/Saatkartoffeln/, 1], [/[Aa]us den Augen/, 2], [/blüht im Sommer/, 3], [/Nach der Blüte werden die neuen Knollen/, 4], [/gräbt man/, 5]],
  ausKartoffel: { 'At the Supermarket/french_fries': 'aus Kartoffeln', 'At the Supermarket/potato_chips': 'aus Kartoffeln', 'At the Supermarket/bread': 'nicht aus Kartoffeln', 'At the Supermarket/popcorn': 'nicht aus Kartoffeln', 'At the Supermarket/rice': 'nicht aus Kartoffeln' },
  // harvest months in the open field in Germany (a «nein» month must lie three months or more from them)
  ernte: { Erdbeeren: [6, 7], Kirschen: [6, 7], 'Äpfel': [8, 9, 10], Birnen: [8, 9, 10], Pflaumen: [8, 9], 'Kürbisse': [9, 10, 11] },
  monat: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  herkunft: { 'fruits/apple': 'wächst bei uns', 'fruits/pear': 'wächst bei uns', 'vegetables/potato': 'wächst bei uns', 'vegetables/carrot': 'wächst bei uns', 'fruits/plum': 'wächst bei uns', 'vegetables/cabbage': 'wächst bei uns', 'fruits/banana': 'kommt von weit her', 'fruits/pineapple': 'kommt von weit her', 'fruits/orange': 'kommt von weit her' },
  tut: { schmelzen: 'fest wird flüssig', gefrieren: 'flüssig wird fest', verdunsten: 'flüssig wird gasförmig', kondensieren: 'gasförmig wird flüssig' },
  szene: [[/Eis am Stiel tropft|Schneemann wird/, 'schmelzen'], [/friert der See zu|werden aus Wasser Eiswürfel/, 'gefrieren'], [/Pfütze|Wäsche trocknet/, 'verdunsten'], [/beschlägt der kalte Spiegel|Deckel des Kochtopfs/, 'kondensieren']],
  versuch: [[/Eiswürfel liegt eine Stunde/, 'schmelzen'], [/Fensterbank/, 'verdunsten'], [/kalten Deckel/, 'kondensieren'], [/im Gefrierfach/, 'gefrieren']],
  wetterPic: { 'weather/sunny': 'sonne', 'weather/partly_cloudy': 'wolkig', 'weather/cloudy': 'bedeckt', 'weather/rainy': 'regen' },
  kreislauf: { verdunsten: /steigt als Wasserdampf auf/, kondensieren: /bilden sich Wolken/, Niederschlag: /fällt als Regen/, versickern: /in den Boden/ },
  wasserSpar: [[/kurz duschen|Wasserhahn zudrehen|kleine Spültaste|voll beladen|Regenwasser|reparieren/, 'spart Wasser'], [/beim Einseifen laufen|mit dem Schlauch|wegschütten/, 'verschwendet Wasser']],
  wasserSchutz: [[/Altöl in den Gully|Farbreste|Medikamente in die Toilette|Müll in den Bach/, 'verschmutzt das Wasser'], [/Bratfett in den Restmüll|Altöl zur Sammelstelle|in der Apotheke/, 'schützt das Wasser']],
  // school values (litres) a calculation may use
  liter: { bad: [140, 160], dusche: [40, 60], gross: [6, 9], klein: [3, 3] },
  magnetName: ['Stabmagnet', 'Hufeisenmagnet', 'Scheibenmagnet'],
  schalt: { batterie: 'Batterie', lampe: 'Lampe', 'schalter-auf': 'offener Schalter', 'schalter-zu': 'geschlossener Schalter' },
  leiter: { 'tools/nail': 'leitet', 's3-muenze': 'leitet', Alufolie: 'leitet', 'Büroklammer': 'leitet', Radiergummi: 'leitet nicht', 'camping/log': 'leitet nicht', Glas: 'leitet nicht', Plastiklineal: 'leitet nicht', Wollfaden: 'leitet nicht' },
  gefahr: [[/Gabel in die Steckdose/, /Steckdose stecke ich nie/], [/Föhn liegt neben/, /Nähe von Wasser/], [/Kabel ist kaputt/, /Kaputte Kabel fasse/], [/Drachen fliegt/, /weit weg von Stromleitungen/], [/klettert auf einen Strommast/, /Strommasten und Bahnwaggons/]],
  /** the topic of a danger card, of a sentence, of the level-3 question: two of one topic on a page answer each other */
  gefahrTopic: [[/Gabel in die Steckdose/, 'steckdose'], [/Föhn liegt neben|nassen Händen/, 'wasser'], [/Kabel ist kaputt|kaputtes Gerät/, 'kaputt'], [/Drachen/, 'drachen'], [/klettert auf einen Strommast|Bahnwaggon darf ich klettern/, 'klettern']],
  traeger: { Wind: 'erneuerbar', Sonne: 'erneuerbar', Wasser: 'erneuerbar', Kohle: 'geht einmal zu Ende', Erdgas: 'geht einmal zu Ende', 'Erdöl': 'geht einmal zu Ende' },
  /** the source each energy picture shows (art wiring 2026-12-08) */
  traegerBild: { windrad: 'Wind', solaranlage: 'Sonne', wasserkraftwerk: 'Wasser', kohle: 'Kohle', erdgas: 'Erdgas', erdoel: 'Erdöl' },
  energieSpar: [[/Licht ausschalten|ganz ausschalten|kurz und kräftig|Fahrrad statt/, 'spart Energie'], [/Kühlschranktür|gekippt|niemand schaut/, 'verschwendet Energie']],
  schuetzer: { 'accessories/sunglasses': 'die Augen', 'beach/sunscreen': 'die Haut', 'summer/sun_hat': 'den Kopf' },
  schutz: [[/im Schatten spielen|Sonnencreme auftragen|Ohrstöpsel|leise stellen/, 'schützt mich'], [/laute Musik lange|ohne Hut|der raucht|nah vor einem lauten/, 'schadet mir']],
  geheimnis: [[/Überraschungsparty|Geschenk für Oma|Versteck im Garten|zum Geburtstag wünsche/, 'gutes Geheimnis'], [/angefasst|droht|Angst machen|Pausenbrot/, 'schlechtes Geheimnis']],
  karte: { kirche: 'Kirche', schule: 'Schule', rathaus: 'Rathaus', bahnhof: 'Bahnhof', spielplatz: 'Spielplatz', wald: 'Wald', see: 'See', post: 'Post' },
  // the forms of a place in a German sentence
  kasus: { 'die Kirche': 'kirche', 'der Kirche': 'kirche', 'zur Kirche': 'kirche', 'die Schule': 'schule', 'der Schule': 'schule', 'zur Schule': 'schule', 'das Rathaus': 'rathaus', 'vom Rathaus': 'rathaus', 'zum Rathaus': 'rathaus',
    'der Bahnhof': 'bahnhof', 'vom Bahnhof': 'bahnhof', 'zum Bahnhof': 'bahnhof', 'der Spielplatz': 'spielplatz', 'vom Spielplatz': 'spielplatz', 'zum Spielplatz': 'spielplatz', 'der Wald': 'wald', 'vom Wald': 'wald', 'zum Wald': 'wald',
    'der See': 'see', 'vom See': 'see', 'zum See': 'see', 'die Post': 'post', 'der Post': 'post', 'zur Post': 'post' },
  stufe: ['Europa', 'Deutschland', 'Bundesland', 'Landkreis', 'Ort'], // outermost first
  raum: { Bayern: 'Bundesland', Sachsen: 'Bundesland', 'Nordrhein-Westfalen': 'Bundesland', Hessen: 'Bundesland', Niedersachsen: 'Bundesland', Frankreich: 'Nachbarland', Polen: 'Nachbarland', 'Österreich': 'Nachbarland', 'Dänemark': 'Nachbarland', 'die Schweiz': 'Nachbarland', Europa: 'Kontinent', Afrika: 'Kontinent', Asien: 'Kontinent' },
  radZeichen: { 'zeichen-radweg': /müssen Radfahrer fahren/, 'zeichen-radverbot': /Radfahren ist hier verboten/, 'zeichen-radachtung': /Achtung, Radfahrer/ },
  radTeile: ['Klingel', 'Vorderlicht', 'Rücklicht', 'Pedalrückstrahler', 'Speichenrückstrahler'],
  voraus: [[/Ball rollt/, /Kind hinterherlaufen/], [/Bus hält/, /vor oder hinter dem Bus/], [/Rückfahrlichter/, /rückwärts/], [/Lkw will rechts abbiegen/, /Radfahrer neben sich/], [/Inlinern/, /wackeln/]],
  steinzeit: [[/Speeren|Stein, Knochen und Holz|Nadel aus Knochen|Funken/, 'in der Steinzeit'], [/Supermarkt|elektrischen Lampe|Stein und Beton|im Geschäft/, 'heute']],
  sesshaft: [[/umher/, 1], [/Getreide anzubauen/, 2], [/feste Häuser/, 3]],
  sage: [[/Riese|Drache|Wichtel/, 'erfunden (Sage)'], [/Jahreszahl|Museum liegt|Foto zeigt/, 'belegt (Quelle)']],
  quelle: [[/Brief|Urkunde|Tagebuch/, 'Schriftquelle'], [/Foto|Gemälde/, 'Bildquelle'], [/Münze|Werkzeug|Bügeleisen/, 'Sachquelle'], [/erzählt|berichtet/, 'mündliche Quelle']],
  fahrradZeit: [[/Laufmaschine/, 1], [/Hochrad/, 2], [/Niederrad/, 3], [/Elektrofahrrad/, 4]],
  prinzip: [[/auf einem Wagen/, 'Rad'], [/langen Stange/, 'Hebel'], [/Maschine nimmt/, 'Motor']],
  ordnenStufe: { Ort: 1, Landkreis: 2, Bundesland: 3, Deutschland: 4, Europa: 5 },
};
const byRule = (rules, s) => { const hit = [...new Set(rules.filter(([re]) => re.test(s)).map(([, k]) => k))]; return hit.length === 1 ? hit[0] : null; };
const fromMap = (map, s) => { const hit = Object.keys(map).filter((w) => hasWord(s, w)); const v = [...new Set(hit.map((w) => map[w]))]; return v.length === 1 ? v[0] : null; };
/** the band letter of a year on the page's timeline (A = 1930s … J = 2020s) */
const band = (y) => (y >= 1930 && y < 2030 ? 'ABCDEFGHIJ'[Math.floor((y - 1930) / 10)] : null);

/* ================================================================ 2. the bank, against the gate's facts */
const REFUSAL_OK = {};
function bankFaults(B) {
  const f = [];
  const pics = [], slots = [], arts = [];
  const walk = (x, where) => {
    if (!x || typeof x !== 'object') return;
    if (Array.isArray(x)) { x.forEach((y) => walk(y, where)); return; }
    if (typeof x.pic === 'string') pics.push([x.pic, where]);
    if (typeof x.slot === 'string') slots.push([x.slot, where]);
    // a page drawing is a figure { art, de }
    if (typeof x.art === 'string' && Object.keys(x).every((k) => k === 'art' || k === 'de')) arts.push([x.art, where, x.de]);
    for (const v of Object.values(x)) walk(v, where);
  };
  for (const [k, v] of Object.entries(B)) walk(v, k);
  for (const [p, where] of pics) {
    const i = p.lastIndexOf('/'); const theme = p.slice(0, i), noun = p.slice(i + 1);
    try { resolve.fileUri(theme, noun); } catch (e) { f.push(`${where}: the picture ${p} is not in the library`); continue; }
    if (/ (bw|sw)( \d+)?$/i.test(theme)) f.push(`${where}: ${p} is a black-and-white picture`);
    if (PICTURE_REFUSALS.has(theme + '|' + noun) && !REFUSAL_OK[p]) f.push(`${where}: ${p} is a refused picture`);
  }
  const SLOT_BANKS = new Set([...WAITS]);
  for (const [s, where] of slots) if (!SLOT_BANKS.has(where)) f.push(`${where}: the drawing slot ${s} is still a placeholder (a page that does not wait for drawings)`);
  const ART_BANKS = new Set(['GETREIDE', 'SUCHBILD', 'ENERGIETRAEGER', 'BROT_SCHRITT_BILDER', 'RECHTE', 'SESSHAFT_BILDER', 'SITUATIONEN', 'GEMEINDERAT_BILD',
    'LEITER', 'WASSER_SPAREN', 'WASSER_SCHUTZ_BILDER', 'SCHUTZ_BILDER', 'FAHRRAD_BILDER']);
  for (const [a, where, de] of arts) {
    if (!ART_BANKS.has(where)) f.push(`${where}: the page drawing ${a} is in a bank of a page that draws none`);
    pageArtFaults(a).forEach((x) => f.push(`${where}: ${x}`));
    if (F.art[a] !== de) f.push(`${where}: the drawing ${a} is named «${de}», the gate reads «${F.art[a]}»`);
  }
  if ((B.SUCHBILD || {}).art !== 'suchbild-strom') f.push(`SUCHBILD: the Suchbild is not the drawing suchbild-strom`);
  for (const [s, where] of slots) { const x = JSON.stringify(B[where]); if (!new RegExp(`"slot":"${s}","de":"[^"]+","brief":"[^"]{12,}"`).test(x)) f.push(`${where}: the drawing slot ${s} has no short name or no brief for the artist`); }
  // every bank entry is read by a page
  for (const k of Object.keys(B)) if (!new RegExp(`D\\.${k}\\b`).test(MODE_SRC)) f.push(`${k}: no page reads this bank entry`);
  // true-or-false sentences
  const sentOf = (s) => byRule(F.sent, s);
  for (const [name, rows] of Object.entries(B)) if (/SAETZE$/.test(name) && Array.isArray(rows)) for (const [s, t] of rows) if (sentOf(s) !== (t ? R : X)) f.push(`${name}: «${s}» is keyed ${t}, the gate reads ${sentOf(s)}`);
  // sorts and pairs
  for (const r of B.RECHTE) if (byRule(F.rechtBsp, r.bsp) !== r.recht) f.push(`RECHTE: «${r.bsp}» is keyed ${r.recht}, the gate reads ${byRule(F.rechtBsp, r.bsp)}`);
  for (const r of B.RECHTE) if (!r.f || F.rechtBild[r.f.art] !== r.recht) f.push(`RECHTE: «${r.recht}» shows the drawing ${(r.f || {}).art}, the gate reads ${F.rechtBild[(r.f || {}).art]}`);
  (B.SESSHAFT_BILDER || []).forEach((p, i) => { if (F.sesshaftBild[p.art] !== i + 1) f.push(`SESSHAFT_BILDER: step ${i + 1} shows the picture ${p.art}, the gate reads step ${F.sesshaftBild[p.art]}`); });
  if ((B.SESSHAFT_BILDER || []).length !== B.SESSHAFT.length) f.push('SESSHAFT_BILDER: not one picture per step');
  for (const x of B.SITUATIONEN || []) { if (F.gefuehl[x.f.art] !== (x.ja ? 'Ja-Gefühl' : 'Nein-Gefühl')) f.push(`SITUATIONEN: ${x.f.art} is keyed ${x.ja ? 'Ja' : 'Nein'}, the gate reads ${F.gefuehl[x.f.art]}`); if (FEEL.test(x.text)) f.push(`SITUATIONEN: the caption «${x.text}» names a feeling`); }
  if ((B.GEMEINDERAT_BILD || {}).art !== 'gemeinderat') f.push('GEMEINDERAT_BILD: not the drawing gemeinderat');
  // batch E (2026-12-09)
  const rowPic = (where, text, p) => { if (!p) return; const a = p.art || p.pic; if (F.rowBild[a] ? !F.rowBild[a].test(text) : !!p.art) f.push(`${where}: «${text}» shows the drawing ${a}, the gate reads another row`); };
  for (const x of B.LEITER) { if (!x.f) f.push(`LEITER: «${x.text}» has no picture (every row is pictured)`); else rowPic('LEITER', x.f.de, x.f); }
  for (const x of B.WASSER_SPAREN) { if (!x.f) f.push(`WASSER_SPAREN: «${x.text}» has no picture (every row is pictured)`); else rowPic('WASSER_SPAREN', x.text, x.f); }
  for (const [t] of B.WASSER_SCHUTZ) { if (!B.WASSER_SCHUTZ_BILDER[t]) f.push(`WASSER_SCHUTZ: «${t}» has no picture (every row is pictured)`); else rowPic('WASSER_SCHUTZ_BILDER', t, B.WASSER_SCHUTZ_BILDER[t]); }
  for (const [t, p] of Object.entries(B.SCHUTZ_BILDER)) { const r = B.SCHUTZ_SORT.find((x) => x[0] === t); if (!r) f.push(`SCHUTZ_BILDER: «${t}» is no row of SCHUTZ_SORT`); rowPic('SCHUTZ_BILDER', t, p); }
  { const k = Object.keys(B.SCHUTZ_BILDER).map((t) => (B.SCHUTZ_SORT.find((x) => x[0] === t) || [])[1]); if (k.filter((x) => x === 'schuetzt').length !== k.filter((x) => x === 'schadet').length) f.push('SCHUTZ_BILDER: not as many pictured rows in each column'); }
  (B.FAHRRAD_BILDER || []).forEach((p, i) => { if (F.fahrradBild[p.art] !== i + 1) f.push(`FAHRRAD_BILDER: bicycle ${i + 1} shows the picture ${p.art}, the gate reads ${F.fahrradBild[p.art]}`); });
  if ((B.FAHRRAD_BILDER || []).length !== B.FAHRRAD_GESCHICHTE.length) f.push('FAHRRAD_BILDER: not one picture per bicycle');
  // level 3 orders the bicycles on its page: a sentence there never has its answer printed by that list
  for (const [s] of B.ERFINDUNG_SAETZE) if (/Kette|Hochrad|Motor|Pedal|Elektrofahrrad|Niederrad/.test(s)) f.push(`ERFINDUNG_SAETZE: «${s}» is answered by the bicycle list of the same page`);
  for (const r of B.RECHTE) if (r.bsp.includes(r.recht.replace(/^Recht auf (einen |Schutz vor )?/, ''))) f.push(`RECHTE: «${r.bsp}» names its own right`);
  for (const [s, k] of B.RECHT_WUNSCH) if (byRule(F.rechtWunsch, s) !== (k === 'recht' ? 'ist ein Recht' : 'ist ein Wunsch')) f.push(`RECHT_WUNSCH: «${s}» is keyed ${k}, the gate reads ${byRule(F.rechtWunsch, s)}`);
  B.WAHL_SCHRITTE.forEach((s, i) => { if (byRule(F.wahlStep, s) !== i + 1) f.push(`WAHL_SCHRITTE: «${s}» is step ${i + 1}, the gate reads ${byRule(F.wahlStep, s)}`); });
  for (const x of B.FESTE) { if (byRule(F.brauch, x.brauch) !== x.de) f.push(`FESTE: «${x.brauch}» is keyed ${x.de}, the gate reads ${byRule(F.brauch, x.brauch)}`); if (x.brauch.includes(x.de)) f.push(`FESTE: the custom of ${x.de} names its feast`); if ((F.religion[x.de] || null) !== x.rel) f.push(`FESTE: ${x.de} is keyed ${x.rel}, the gate reads ${F.religion[x.de]}`); }
  for (const [s, k] of B.VERRATEN) if (byRule(F.verraten, s) !== (k === 'geheim' ? 'bleibt geheim' : 'darf ich sagen')) f.push(`VERRATEN: «${s}» is keyed ${k}`);
  for (const [k, m] of Object.entries(B.MEDIEN3)) if (F.medienPic[m.pic] !== m.de) f.push(`MEDIEN3: ${k} is named ${m.de}, the gate reads ${F.medienPic[m.pic]}`);
  if (JSON.stringify(B.SCHICHTEN) !== JSON.stringify(F.layers)) f.push(`SCHICHTEN: ${B.SCHICHTEN.join(',')} is not the gate's order of the layers`);
  for (const [s, k] of B.SCHICHT_DINGE) if (F.schicht[s] !== k) f.push(`SCHICHT_DINGE: ${s} is keyed ${k}, the gate reads ${F.schicht[s]}`);
  for (const a of B.ANGEPASST) if (!F.angepasst[a.f.pic] || !F.angepasst[a.f.pic].test(a.satz) || a.satz.includes(a.f.de)) f.push(`ANGEPASST: ${a.f.de} «${a.satz}»`);
  for (const [k, t] of Object.entries(B.NETZ_TIERE)) if (F.netzPic[t.pic] !== t.de) f.push(`NETZ_TIERE: ${k} is named ${t.de}, the gate reads ${F.netzPic[t.pic]}`);
  for (const ch of B.NETZ_KETTEN) { const r = ch.map((k) => F.chain[B.NETZ_TIERE[k].de]); if (r.some((y, i) => y !== i + 1)) f.push(`NETZ_KETTEN: ${ch.join('>')} is not in the gate's order (${r})`); }
  for (const [s, k] of B.WALD_MENSCH) if (byRule(F.waldMensch, s) !== (k === 'schuetzt' ? 'schützt den Wald' : 'schadet dem Wald')) f.push(`WALD_MENSCH: «${s}» is keyed ${k}`);
  { const t = B.MESS_ORTE; const all = Object.values(t).flatMap((o) => o.t); if (all.some((x) => x % 2)) f.push('MESS_ORTE: a temperature is not on a 2 °C mark');
    if (!(Math.max(...t.wald.t) < Math.min(...t.teich.t) && Math.max(...t.teich.t) < Math.min(...t.wiese.t))) f.push('MESS_ORTE: the forest is not always the coolest and the meadow always the warmest'); }
  for (const [k, g] of Object.entries(B.GETREIDE)) if (F.getreide[g.art || g.slot || g.pic] !== B.GETREIDE_NAMEN[k]) f.push(`GETREIDE: ${k} is named ${B.GETREIDE_NAMEN[k]}, the gate reads ${F.getreide[g.art || g.slot || g.pic]}`);
  B.BROT_SCHRITTE.forEach((s, i) => { if (byRule(F.brotStep, s) !== i + 1) f.push(`BROT_SCHRITTE: «${s}» is step ${i + 1}, the gate reads ${byRule(F.brotStep, s)}`); });
  for (const [i, p] of Object.entries(B.BROT_SCHRITT_BILDER)) if (F.brotBild[p.art || p.pic] !== +i + 1) f.push(`BROT_SCHRITT_BILDER: step ${+i + 1} shows the picture ${p.art || p.pic}, the gate reads step ${F.brotBild[p.art || p.pic]}`);
  for (const [s, k] of B.BACKEN) if (byRule(F.backen, s) !== (k === 'baeckerei' ? 'in der Bäckerei' : 'in der Brotfabrik')) f.push(`BACKEN: «${s}» is keyed ${k}`);
  for (const [s, k] of B.KARTOFFEL_ESSBAR) if (byRule(F.essbar, s) !== k) f.push(`KARTOFFEL_ESSBAR: «${s}» is keyed ${k}`);
  B.KARTOFFEL_ANBAU.forEach((s, i) => { if (byRule(F.anbau, s) !== i + 1) f.push(`KARTOFFEL_ANBAU: «${s}» is step ${i + 1}`); });
  for (const x of B.AUS_KARTOFFELN) if (F.ausKartoffel[x.f.pic] !== (x.aus ? 'aus Kartoffeln' : 'nicht aus Kartoffeln')) f.push(`AUS_KARTOFFELN: ${x.f.de} is keyed ${x.aus}`);
  for (const [k, s] of Object.entries(B.SAISON)) if (JSON.stringify(F.ernte[s.f.de]) !== JSON.stringify(s.m)) f.push(`SAISON: ${s.f.de} is harvested in ${s.m}, the gate reads ${F.ernte[s.f.de]}`);
  if (JSON.stringify(B.MONATE) !== JSON.stringify(F.monat)) f.push('MONATE: not the twelve months in order');
  for (const x of B.HERKUNFT) if (F.herkunft[x.f.pic] !== (x.her === 'hier' ? 'wächst bei uns' : 'kommt von weit her')) f.push(`HERKUNFT: ${x.f.de} is keyed ${x.her}`);
  for (const [w, t] of Object.entries(B.VORGANG_TUT)) if (F.tut[w] !== t) f.push(`VORGANG_TUT: ${w} «${t}»`);
  for (const [s, k] of B.ZUSTAND_SZENEN) if (byRule(F.szene, s) !== k) f.push(`ZUSTAND_SZENEN: «${s}» is keyed ${k}, the gate reads ${byRule(F.szene, s)}`);
  for (const p of B.PROTOKOLLE) if (byRule(F.versuch, p.versuch) !== p.wort) f.push(`PROTOKOLLE: «${p.titel}» is keyed ${p.wort}, the gate reads ${byRule(F.versuch, p.versuch)}`);
  for (const [k, w] of Object.entries(B.WETTERBILD)) if (F.wetterPic[w.f.pic] !== k) f.push(`WETTERBILD: ${k} shows ${w.f.pic}`);
  for (const [w, s] of B.KREISLAUF) if (!F.kreislauf[w] || !F.kreislauf[w].test(s)) f.push(`KREISLAUF: ${w} «${s}»`);
  for (const x of B.WASSER_SPAREN) if (byRule(F.wasserSpar, x.text) !== (x.key === 'spart' ? 'spart Wasser' : 'verschwendet Wasser')) f.push(`WASSER_SPAREN: «${x.text}» is keyed ${x.key}`);
  for (const [s, k] of B.WASSER_SCHUTZ) if (byRule(F.wasserSchutz, s) !== (k === 'schuetzt' ? 'schützt das Wasser' : 'verschmutzt das Wasser')) f.push(`WASSER_SCHUTZ: «${s}» is keyed ${k}`);
  for (const [k, v] of Object.entries(B.LITER)) if (!F.liter[k] || v.some((x) => x < F.liter[k][0] || x > F.liter[k][1])) f.push(`LITER: ${k} ${v} is outside the gate's school values ${F.liter[k]}`);
  if (JSON.stringify(B.MAGNETE) !== JSON.stringify(F.magnetName)) f.push('MAGNETE: not the three magnets');
  for (const [k, n] of Object.entries(B.SCHALTZEICHEN)) if (F.schalt[k] !== n) f.push(`SCHALTZEICHEN: ${k} is named ${n}`);
  for (const x of B.LEITER) { const k = x.f ? (x.f.pic || x.f.svg || x.f.de) : x.text; if (F.leiter[k] !== (x.leitet ? 'leitet' : 'leitet nicht')) f.push(`LEITER: ${k} is keyed ${x.leitet}, the gate reads ${F.leiter[k]}`); }
  for (const [a, b] of B.STROM_GEFAHR) if (!F.gefahr.some(([x, y]) => x.test(a) && y.test(b))) f.push(`STROM_GEFAHR: «${a}» → «${b}»`);
  for (const [s, k] of B.ENERGIETRAEGER) if (F.traeger[s] !== (k === 'erneuerbar' ? 'erneuerbar' : 'geht einmal zu Ende')) f.push(`ENERGIETRAEGER: ${s} is keyed ${k}`);
  for (const [s, , p] of B.ENERGIETRAEGER) if (p && F.traegerBild[p.art || p.pic] !== s) f.push(`ENERGIETRAEGER: ${s} shows the picture ${p.art || p.pic}, the gate reads ${F.traegerBild[p.art || p.pic]}`);
  for (const [s, k] of B.ENERGIE_SPAREN) if (byRule(F.energieSpar, s) !== (k === 'spart' ? 'spart Energie' : 'verschwendet Energie')) f.push(`ENERGIE_SPAREN: «${s}» is keyed ${k}`);
  for (const x of B.SCHUETZER) if (F.schuetzer[x.f.pic] !== x.schuetzt) f.push(`SCHUETZER: ${x.f.de} protects ${x.schuetzt}`);
  for (const [s, k] of B.SCHUTZ_SORT) if (byRule(F.schutz, s) !== (k === 'schuetzt' ? 'schützt mich' : 'schadet mir')) f.push(`SCHUTZ_SORT: «${s}» is keyed ${k}`);
  for (const [s, k] of B.GEHEIMNISSE) if (byRule(F.geheimnis, s) !== (k === 'gut' ? 'gutes Geheimnis' : 'schlechtes Geheimnis')) f.push(`GEHEIMNISSE: «${s}» is keyed ${k}`);
  for (const [k, n] of Object.entries(B.KARTE_ORTE)) if (F.karte[k] !== n) f.push(`KARTE_ORTE: ${k} is named ${n}`);
  for (const [k, forms] of Object.entries(B.KARTE_FALL)) for (const fm of forms) if (F.kasus[fm.replace(/^von /, '')] !== k) f.push(`KARTE_FALL: «${fm}» is not a form of ${k}`);
  if (JSON.stringify(B.STUFEN) !== JSON.stringify(F.stufe.slice().reverse())) f.push('STUFEN: not Ort to Europa');
  for (const [s, k] of B.RAUM_NAMEN) if (F.raum[s] !== k) f.push(`RAUM_NAMEN: ${s} is keyed ${k}, the gate reads ${F.raum[s]}`);
  if (JSON.stringify(B.RAD_TEILE) !== JSON.stringify(F.radTeile)) f.push('RAD_TEILE: not the five parts');
  for (const z of B.RAD_ZEICHEN) { const k = z.svg.replace(/^s3-/, ''); if (!F.radZeichen[k] || !F.radZeichen[k].test(z.heisst)) f.push(`RAD_ZEICHEN: ${k} «${z.heisst}»`); }
  for (const [a, b] of B.VORAUS) if (!F.voraus.some(([x, y]) => x.test(a) && y.test(b))) f.push(`VORAUS: «${a}» → «${b}»`);
  for (const [s, y] of B.EREIGNISSE) { if (!s.includes(String(y))) f.push(`EREIGNISSE: «${s}» does not print its year ${y}`); if (!band(y)) f.push(`EREIGNISSE: ${y} is not on the timeline`); }
  for (const [s, k] of B.STEINZEIT) if (byRule(F.steinzeit, s) !== (k === 'steinzeit' ? 'in der Steinzeit' : 'heute')) f.push(`STEINZEIT: «${s}» is keyed ${k}`);
  // a then-or-now sort: no row in the past tense (the tense would answer it)
  for (const [s] of B.STEINZEIT) if (PAST.test(s)) f.push(`STEINZEIT: «${s}» is in the past tense`);
  B.SESSHAFT.forEach((s, i) => { if (byRule(F.sesshaft, s) !== i + 1) f.push(`SESSHAFT: «${s}» is step ${i + 1}`); });
  for (const [s, k] of B.SAGE_QUELLE) if (byRule(F.sage, s) !== (k === 'sage' ? 'erfunden (Sage)' : 'belegt (Quelle)')) f.push(`SAGE_QUELLE: «${s}» is keyed ${k}`);
  const QA = { schriftlich: 'Schriftquelle', Bild: 'Bildquelle', Sache: 'Sachquelle', 'mündlich': 'mündliche Quelle' };
  for (const [s, k] of B.QUELLEN) if (byRule(F.quelle, s) !== QA[k]) f.push(`QUELLEN: «${s}» is keyed ${k}, the gate reads ${byRule(F.quelle, s)}`);
  B.FAHRRAD_GESCHICHTE.forEach((s, i) => { if (byRule(F.fahrradZeit, s) !== i + 1) f.push(`FAHRRAD_GESCHICHTE: «${s}» is step ${i + 1}`); if (/1[89]\d\d/.test(s)) f.push(`FAHRRAD_GESCHICHTE: «${s}» prints its year (the order would read off it)`); });
  for (const [w, s] of B.PRINZIP) if (byRule(F.prinzip, s) !== w) f.push(`PRINZIP: «${s}» is keyed ${w}`);
  // choice questions: the gate's answer, and the right answer never the strictly longest option
  const qs = [];
  const walkQ = (x) => { if (Array.isArray(x)) { if (x.length === 3 && typeof x[0] === 'string' && Array.isArray(x[1]) && typeof x[2] === 'number') qs.push(x); else x.forEach(walkQ); } else if (x && typeof x === 'object') Object.values(x).forEach(walkQ); };
  walkQ(B);
  for (const [q, o, r] of qs) {
    const want = byRule(F.chooseQ, q);
    if (want == null) f.push(`a question the gate does not know: «${q}»`);
    else if (want instanceof RegExp ? !want.test(o[r]) : want !== o[r]) f.push(`«${q}» is keyed «${o[r]}», the gate reads «${want}»`);
    if (!FIXED_ORDER.some((p) => p.join('|') === o.join('|')) && o.every((x, i) => i === r || x.length < o[r].length)) f.push(`«${q}»: the right answer «${o[r]}» is the longest option`);
  }
  // every text of the bank: no French quotation marks, no space before punctuation, every sign in a page font, du-form
  const strs = []; const walkS = (x) => { if (typeof x === 'string') strs.push(x); else if (x && typeof x === 'object') Object.values(x).forEach(walkS); }; walkS(B);
  for (const s of strs) {
    if (/[«»]/.test(s)) f.push(`the bank has French quotation marks («${s.slice(0, 40)}»)`);
    if (SPACE_PUNCT.test(s)) f.push(`the bank: a space before a punctuation mark («${s.slice(0, 40)}»)`);
    const bad = [...s].find((ch) => !inFonts(ch) && ch !== '­'); if (bad) f.push(`the bank: the sign ${bad} is in no page font`);
    if (ADDR_IHR.test(s)) f.push(`the bank speaks to «ihr» («${s.slice(0, 40)}»)`);
  }
  return f;
}
/** the drawings in code: the pointers of the labelled drawings, the lorry's blind spot, the map, the steps, the timeline */
function artFaults(A) {
  const f = [];
  // labelled drawings: each tag's leader ends on its own part; no two pointer ends or tags read as one place
  const labelled = [['getreide', A.getreide(300, Object.fromEntries(Object.keys(A.GETREIDE_PARTS).map((k, i) => [k, i + 1]))), A.GETREIDE_PARTS, 'data-s3-part'],
    ['kartoffel', A.kartoffel(300, Object.fromEntries(Object.keys(A.KARTOFFEL_PARTS).map((k, i) => [k, i + 1]))), A.KARTOFFEL_PARTS, 'data-s3-part'],
    ['auge', A.auge(300, Object.fromEntries(Object.keys(A.AUGE_PARTS).map((k, i) => [k, i + 1]))), A.AUGE_PARTS, 'data-s3-part'],
    ['fahrrad', A.fahrrad(300, Object.fromEntries(Object.keys(A.RAD_PARTS).map((k, i) => [k, i + 1]))), A.RAD_PARTS, 'data-s3-tag']];
  for (const [name, svgS, parts, attr] of labelled) f.push(...pointerFaults(name, svgS, parts, attr));
  // the lorry: exactly one child stands in the blind spot, read off the drawn lorry
  { const L = readLkw(cheerio.load(A.lkw(300, { zone: 'A', hinten: 'B', vorn: 'C', links: 'D' }), null, false));
    if (!L || L.blind.length !== 1) f.push(`lkw: ${L ? L.blind.length : 'no'} children in the blind spot (the gate expects one)`);
    else if (L.blind[0] !== 'A') f.push('lkw: the child in the blind spot is not the one named zone'); }
  // the maps: every place in its own cell; the school and the playground on every map (a page asks the way)
  A.MAPS.forEach((m, i) => { const cells = Object.values(m).map((p) => p.join(',')); if (new Set(cells).size !== cells.length) f.push(`map ${i}: two places in one cell`);
    if (Object.values(m).some(([c, r]) => c < 0 || c > 7 || r < 0 || r > 5)) f.push(`map ${i}: a place off the grid`);
    if (!m.schule || !m.spielplatz) f.push(`map ${i}: no school or no playground`);
    let lines = 0; const ks = Object.keys(m); for (const a of ks) for (const b of ks) if (a < b && (m[a][0] === m[b][0] || m[a][1] === m[b][1])) lines++; if (lines < 4) f.push(`map ${i}: only ${lines} pairs of places in a straight line`); });
  // the steps: the tags sit in their own frames
  { const S = readStufen(cheerio.load(A.stufen(300, [1, 2, 3, 4, 5]), null, false)); if (!S || JSON.stringify(S) !== JSON.stringify({ Europa: '1', Deutschland: '2', Bundesland: '3', Landkreis: '4', Ort: '5' })) f.push(`stufen: the numbers do not sit in their frames (${JSON.stringify(S)})`); }
  // the timeline: A to J left to right, one per decade from 1930
  { const Z = readZeit(cheerio.load(A.zeitleiste(640), null, false)); if (!Z || Object.entries(Z).some(([y, l]) => band(Number(y)) !== l) || Object.keys(Z).length !== 10) f.push(`zeitleiste: the letters are not the decades (${JSON.stringify(Z)})`); }
  return f;
}
function pointerFaults(name, svgS, parts, attr) {
  const f = [];
  const $ = cheerio.load(svgS, null, false);
  const tags = $(`g[${attr}]`).toArray();
  if (tags.length !== Object.keys(parts).length) f.push(`${name}: ${tags.length} tags for ${Object.keys(parts).length} parts`);
  const ends = [], discs = [];
  for (const g of tags) {
    const part = $(g).attr(attr); const c = $(g).find('circle').first(); const tx = Number(c.attr('cx')), ty = Number(c.attr('cy')), r = Number(c.attr('r'));
    discs.push([part, tx, ty, r]);
    const dot = $(g).prev('circle'); const line = dot.prev('line');
    if (!dot.length || !line.length) { f.push(`${name}: the tag of ${part} has no leader`); continue; }
    const dx = Number(dot.attr('cx')), dy = Number(dot.attr('cy'));
    const [px, py] = parts[part];
    if (Math.hypot(dx - px, dy - py) > 0.6) f.push(`${name}: the leader of ${part} ends at ${dx},${dy}, not on the part (${px},${py})`);
    if (Math.hypot(Number(line.attr('x1')) - tx, Number(line.attr('y1')) - ty) > r + 2) f.push(`${name}: the leader of ${part} does not start at its tag`);
    ends.push([part, dx, dy]);
  }
  for (let i = 0; i < ends.length; i++) for (let j = i + 1; j < ends.length; j++) { const d = Math.hypot(ends[i][1] - ends[j][1], ends[i][2] - ends[j][2]); if (d < 18) f.push(`${name}: the pointers of ${ends[i][0]} and ${ends[j][0]} end ${d.toFixed(0)} apart (they read as one place)`); }
  for (let i = 0; i < discs.length; i++) for (let j = i + 1; j < discs.length; j++) { const d = Math.hypot(discs[i][1] - discs[j][1], discs[i][2] - discs[j][2]); if (d < discs[i][3] + discs[j][3] + 4) f.push(`${name}: the tags of ${discs[i][0]} and ${discs[j][0]} touch`); }
  return f;
}

/* ================================================================ readers: what a drawing on the page shows */
/** the lorry seen from above: the children (letter, centre) and which stand in the blind spot, from the drawn lorry */
function readLkw($) {
  const s = $('svg[data-s1-icon="lkw-abbiegen"]').first(); if (!s.length) return null;
  const rect = (fill) => { const r = s.find(`rect[fill="${fill}"]`).first(); return r.length ? { x: +r.attr('x'), y: +r.attr('y'), w: +r.attr('width'), h: +r.attr('height') } : null; };
  const cab = rect('#3F6FD1'), body = rect('#F4EBD9'); if (!cab || !body) return null;
  const left = Math.min(cab.x, body.x), right = Math.max(cab.x + cab.w, body.x + body.w), top = cab.y, bottom = body.y + body.h;
  // the driver sits top left and looks forward: he does not see right beside the lorry (up to 55 units) nor close in front or behind
  const blindAt = (x, y) => (x > right && x < right + 55 && y > top - 15 && y < bottom) || (x > left - 6 && x < right + 6 && ((y > top - 32 && y < top) || (y > bottom && y < bottom + 26)));
  const kids = s.find('g[data-s3-spot]').toArray().map((g) => { const c = $(g).find('circle'); return { letter: norm($(g).find('text').text()), x: +c.attr('cx'), y: +c.attr('cy') }; });
  return { kids, blind: kids.filter((k) => blindAt(k.x, k.y)).map((k) => k.letter) };
}
/** the nested frames: { name: number } by the frame each tag sits in (the largest frame is Europa) */
function readStufen($) {
  const s = $('svg[data-s1-icon="stufen"]').first(); if (!s.length) return null;
  const rects = s.find('rect').toArray().map((r) => ({ x: +$(r).attr('x'), y: +$(r).attr('y'), w: +$(r).attr('width'), h: +$(r).attr('height') })).filter((r) => r.w > 40).sort((a, b) => b.w * b.h - a.w * a.h);
  if (rects.length !== 5) return null;
  const inside = (r, x, y) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h;
  const out = {};
  s.find('g[data-s3-stufe]').each((i, g) => { const c = $(g).find('circle'); const x = +c.attr('cx'), y = +c.attr('cy');
    let k = -1; rects.forEach((r, j) => { if (inside(r, x, y)) k = j; }); if (k >= 0) out[F.stufe[k]] = norm($(g).find('text').text()); });
  return out;
}
/** the timeline: { decade: letter }, left to right */
function readZeit($) {
  const s = $('svg[data-s1-icon="zeitleiste"]').first(); if (!s.length) return null;
  const out = {}; const xs = [];
  s.find('rect[data-s3-decade]').each((i, r) => { xs.push([+$(r).attr('x'), +$(r).attr('data-s3-decade')]); });
  const texts = s.find('text').toArray().map((t) => ({ x: +$(t).attr('x'), y: +$(t).attr('y'), s: norm($(t).text()) })).filter((t) => /^[A-J]$/.test(t.s));
  for (const [x, dec] of xs.sort((a, b) => a[0] - b[0])) { const t = texts.find((q) => q.x > x && q.x < x + 60); if (t) out[dec] = t.s; }
  return out;
}
/** the map: { place: [col, row] }, read from where each sign is drawn */
function readMap($) {
  const s = $('svg[data-s1-icon^="ortskarte-"]').first(); if (!s.length) return null;
  const out = {}; s.find('g[data-s3-place]').each((i, g) => { out[$(g).attr('data-s3-place')] = [+$(g).attr('data-s3-col'), +$(g).attr('data-s3-row')]; });
  return out;
}
/** a circuit: is the lamp in a closed loop with the battery? (followed along the stamped wires) */
function circuitClosed($s) {
  const E = $s.find('[data-s3-e]').toArray().map((g) => $s.constructor ? null : null);
  void E;
  return null;
}
function readCircuit($, svgEl) {
  const edges = $(svgEl).find('g[data-s3-e]').toArray().map((g) => $(g).attr('data-s3-e').split(' ').map(Number));
  const key = (x, y) => `${x},${y}`;
  const isBat = (e) => e[0] === 30 && e[2] === 30 && Math.min(e[1], e[3]) === 60 && Math.max(e[1], e[3]) === 100;
  const bat = edges.find(isBat); if (!bat) return null;
  const adj = {}; for (const e of edges) { if (e === bat) continue; const a = key(e[0], e[1]), b = key(e[2], e[3]); (adj[a] = adj[a] || []).push(b); (adj[b] = adj[b] || []).push(a); }
  const start = key(bat[0], bat[1]), goal = key(bat[2], bat[3]);
  const seen = new Set([start]); const q = [start];
  while (q.length) { const v = q.shift(); for (const w of adj[v] || []) if (!seen.has(w)) { seen.add(w); q.push(w); } }
  return seen.has(goal);
}
/** a circuit symbol, read off its strokes */
function readSchalt($, svgEl) {
  const s = $(svgEl);
  if (s.find('circle[r="14"]').length) return 'lampe';
  if (s.find('line[stroke-width="7"]').length) return 'batterie';
  const lever = s.find('line').toArray().find((l) => +$(l).attr('x1') === 34 && +$(l).attr('y1') === 36 && +$(l).attr('x2') !== 34);
  if (!lever) return null;
  return +$(lever).attr('y2') === 36 ? 'schalter-zu' : 'schalter-auf';
}

/* ================================================================ 3. the pages */
function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'de', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
function context($, e) {
  const el = $(e);
  let c = el.hasClass('l2-card') ? el : el.find('.l2-card').length ? el : el.closest('.l2-card');
  if (!c.length) c = el;
  const k = c.clone();
  k.find('[data-c3-opt]').remove(); k.find('[data-s1-slot]').remove(); k.find('svg text').remove();
  const all = c.find('*').addBack();
  return {
    text: norm(k.text()),
    pics: all.filter('[data-c3-pic]').map((i, x) => $(x).attr('data-c3-pic')).get(),
    icons: all.filter('[data-s1-icon]').map((i, x) => $(x).attr('data-s1-icon')).get(),
    slots: all.filter('[data-s1-slot]').map((i, x) => $(x).attr('data-s1-slot')).get(),
    arts: all.filter('[data-s1-art]').map((i, x) => $(x).attr('data-s1-art')).get(),
  };
}
const tok = (cx) => cx.pics.concat(cx.icons, cx.arts, cx.slots);
const one = (arr) => { const u = [...new Set(arr.filter((x) => x != null))]; return u.length === 1 ? u[0] : null; };
/** the part heading right before an element (the question of a picture choice) */
const headBefore = ($, e) => { let p = $(e); while (p.length && !p.prev().length) p = p.parent(); return norm(p.prev().text()); };
/** the number written on the tag of a part, in the labelled drawing of the page */
function partNumbers($, attr) {
  const out = {}; $(`g[${attr}]`).each((i, g) => { if ($(g).find('circle').length) out[$(g).attr(attr)] = norm($(g).find('text').text()); }); return out;
}
/** what the page shows, read once */
function readPage($, mode) {
  const P = {};
  if (mode === 'wald') { P.layer = {}; const cy = {}; $('g[data-s3-layer]').each((i, g) => { P.layer[$(g).attr('data-s3-layer')] = norm($(g).find('text').text()); cy[$(g).attr('data-s3-layer')] = +$(g).find('circle').attr('cy'); });
    P.layerOrder = Object.keys(cy).sort((a, b) => cy[a] - cy[b]).join(','); }
  if (mode === 'wahl') { P.votes = {}; $('[data-c3-item^="z"]').each((i, e) => { const card = $(e).closest('.l2-card'); const svg = card.find('svg[data-lcs-prim="tally"]'); P.votes[norm(card.find('.s1-word').first().text())] = svg.find('[data-lcs-stroke]').length; P.tallyN = P.tallyN || []; P.tallyN.push([svg.find('[data-lcs-stroke]').length, +svg.attr('data-lcs-n')]); }); }
  if (mode === 'messen') { P.t = {}; $('[data-s3-ort]').each((i, d) => { const s = $(d).find('svg[data-lcs-prim="thermometer"]'); P.t[$(d).attr('data-s3-ort')] = +s.find('[data-lcs-mercury]').attr('data-lcs-mercury'); P.tv = P.tv || []; P.tv.push([+s.find('[data-lcs-mercury]').attr('data-lcs-mercury'), +s.attr('data-lcs-value')]); }); }
  if (['getreide', 'kartoffel', 'auge'].includes(mode)) P.num = partNumbers($, 'data-s3-part');
  if (mode === 'fahrrad') { P.num = partNumbers($, 'data-s3-tag'); P.drawn = $('svg[data-s1-icon^="fahrrad"] g[data-s3-part]').map((i, g) => $(g).attr('data-s3-part')).get(); }
  if (mode === 'stufen') P.num = readStufen($);
  if (mode === 'saison') { P.cal = {}; $('[data-s3-frucht]').each((i, r) => { const name = norm($(r).find('.s1-word').first().text()); P.cal[name] = $(r).find('[data-s3-m]').map((j, c) => +$(c).attr('data-s3-m')).get(); }); }
  if (mode === 'vorhersage') { P.days = []; $('[data-s3-tag]').each((i, d) => { P.days.push({ day: $(d).attr('data-s3-tag'), w: $(d).attr('data-s3-wetter'), pic: $(d).find('[data-c3-pic]').attr('data-c3-pic') }); });
    $('[data-s3-temp]').each((i, s) => { if (P.days[i]) { P.days[i].temp = +$(s).attr('data-s3-temp'); P.days[i].shown = norm($(s).text()); } }); }
  if (mode === 'magnet') { P.cm = {}; $('[data-s3-cm]').each((i, s) => { const [m, v] = $(s).attr('data-s3-cm').split('|'); P.cm[m] = [+v, norm($(s).text())]; }); }
  if (mode === 'karte') P.map = readMap($);
  if (mode === 'verkehr') P.lkw = readLkw($);
  if (mode === 'zeitleiste') P.zeit = readZeit($);
  if (mode === 'zustand') { const v = /Versuch: (.+)/.exec(norm($('.l2-card').filter((i, c) => /^Versuch:/.test(norm($(c).text()))).first().text())); P.versuch = v ? v[1] : null; }
  return P;
}
/** the expected key of one item, read by the gate; null: the gate cannot read it. A RegExp is tested against the key. */
function expect(mode, lv, id, cx, $, P, e) {
  const p = id.replace(/\d+$/, ''), T = cx.text;
  const tf = () => byRule(F.sent, T);
  const q = () => byRule(F.chooseQ, T);
  switch (mode) {
    case 'rechte':
      if (p === 'v') return byRule(F.rechtBsp, T);
      if (p === 'r') return byRule(F.rechtWunsch, T);
      if (p === 's') return tf();
      return null;
    case 'wahl': {
      if (p === 'z') { const name = Object.keys(P.votes).find((nm) => hasWord(T, nm)); return name ? String(P.votes[name]) : null; }
      const v = Object.values(P.votes).sort((a, b) => b - a);
      if (p === 'q' && /meisten Stimmen/.test(T)) { if (v[0] === v[1]) return null; return Object.keys(P.votes).find((nm) => P.votes[nm] === v[0]); }
      if (p === 'd') return v[0] > v[1] ? String(v[0] - v[1]) : null;
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
    }
    case 'feste':
      if (p === 'v') return byRule(F.brauch, T);
      if (p === 'r') return fromMap(F.religion, T);
      if (p === 's') return tf();
      return null;
    case 'medien':
      if (p === 'p') { const want = byRule(F.medienQ, headBefore($, e)); const cards = $(e).find('.l2-card').toArray(); if (cards.some((c) => F.medienPic[$(c).find('[data-c3-pic]').attr('data-c3-pic')] !== norm($(c).find('.s1-word').text()))) return null; return want; }
      if (p === 'r') return byRule(F.verraten, T);
      if (p === 's') return tf();
      return null;
    case 'wald':
      if (p === 't') { const w = F.layers.find((l) => T.startsWith(l)); return w ? P.layer[w] : null; }
      if (p === 'd') { const w = F.schicht[Object.keys(F.schicht).sort((a, b) => b.length - a.length).find((k) => hasWord(T, k))]; return w ? P.layer[w] : null; }
      if (p === 'v') { const re = one(cx.pics.map((x) => F.angepasst[x])); return re || null; }
      if (p === 's') return tf();
      return null;
    case 'netz':
      if (p === 'q') return q();
      if (p === 'r') return byRule(F.waldMensch, T);
      if (p === 's') return tf();
      return null;
    case 'messen': {
      const t = P.t;
      if (p === 'z') {
        const m = /Wie warm ist es (im Wald|auf der Wiese|am Teich)/.exec(T); if (m) { const k = Object.keys(F.ort).find((x) => F.ort[x] === m[1]); return String(t[k]); }
        if (/auf der Wiese wärmer als im Wald/.test(T)) return String(t.wiese - t.wald);
        if (/am Teich wärmer als im Wald/.test(T)) return String(t.teich - t.wald);
        return null;
      }
      if (p === 'q') { const m = /Wo zeigt das Thermometer (\d+) °C/.exec(norm($.root().text())); if (!m) return null; const k = Object.keys(t).filter((x) => t[x] === +m[1]); return k.length === 1 ? F.ort[k[0]] : null; }
      if (p === 's') return tf();
      return null;
    }
    case 'getreide':
      if (p === 'v') return one(tok(cx).map((x) => F.getreide[x]));
      if (p === 't') { const w = Object.keys(P.num).find((k) => T.startsWith(k)); return w ? P.num[w] : null; }
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
    case 'brot':
      if (p === 'r') return byRule(F.backen, T);
      if (p === 's') return tf();
      return null;
    case 'kartoffel':
      if (p === 't') { const w = Object.keys(P.num).find((k) => T.startsWith(k)); return w ? P.num[w] : null; }
      if (p === 'r') return cx.pics.length ? one(cx.pics.map((x) => F.ausKartoffel[x])) : byRule(F.essbar, T);
      return null;
    case 'saison':
      if (p === 'k') { const m = /^Werden im (\S+) bei uns (.+) geerntet\?$/.exec(T); if (!m) return null; const mon = F.monat.indexOf(m[1]) + 1, h = F.ernte[m[2]]; if (!mon || !h) return null;
        if (JSON.stringify(P.cal[m[2]]) !== JSON.stringify(h)) return { test: () => false, desc: `the calendar shows ${P.cal[m[2]]} for ${m[2]}, the gate's months are ${h}` };
        if (h.includes(mon)) return 'ja'; return h.every((x) => Math.min(Math.abs(x - mon), 12 - Math.abs(x - mon)) >= 3) ? 'nein' : { test: () => false, desc: `«${m[1]}» is too near the season of ${m[2]} for a clear «nein»` }; }
      if (p === 'r') return one(cx.pics.map((x) => F.herkunft[x]));
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
    case 'zustand':
      if (p === 'v') return F.tut[T];
      if (p === 'r') return byRule(F.szene, T);
      if (p === 'q') { if (/Fachwort passt zu deiner Beobachtung/.test(T)) return P.versuch ? byRule(F.versuch, P.versuch) : null; return q(); }
      if (p === 's') return tf();
      return null;
    case 'vorhersage': {
      const D = P.days;
      if (p === 'v') { const re = F.kreislauf[T]; return re ? { test: (k) => re.test(k), desc: String(re) } : null; }
      if (p === 's') return tf();
      if (!D || !D.length) return null;
      if (p === 'q' && /Regenschirm/.test(T)) { const r = D.filter((d) => d.w === 'regen'); return r.length === 1 ? r[0].day : null; }
      if (p === 'q' && /am wärmsten/.test(T)) { const mx = Math.max(...D.map((d) => d.temp)); const w = D.filter((d) => d.temp === mx); return w.length === 1 ? w[0].day : null; }
      if (p === 'z') { let m = /Wie warm wird es am (\S+) höchstens/.exec(T); if (m) { const d = D.find((x) => x.day === m[1]); return d ? String(d.temp) : null; }
        m = /am (\S+) wärmer als am (\S+)\?/.exec(T); if (m) { const a = D.find((x) => x.day === m[1]), b = D.find((x) => x.day === m[2]); return a && b && a.temp > b.temp ? String(a.temp - b.temp) : null; } }
      return null;
    }
    case 'sparen':
      if (p === 'r') return byRule(F.wasserSpar, T) || byRule(F.wasserSchutz, T);
      if (p === 'z') { let m = /Vollbad braucht etwa (\d+) Liter Wasser, eine kurze Dusche etwa (\d+) Liter\. Wie viele Liter sparst du/.exec(T); if (m) return String(+m[1] - +m[2]);
        m = /Dusche braucht etwa (\d+) Liter Wasser\. Wie viele Liter brauchen (\d+) Duschen/.exec(T); if (m) return String(+m[1] * +m[2]);
        m = /große Spültaste braucht (\d+) Liter Wasser, die kleine (\d+) Liter\. Wie viele Liter sparst du bei (\d+) Spülungen/.exec(T); if (m) return String(+m[3] * (+m[1] - +m[2])); return null; }
      if (p === 's') return tf();
      return null;
    case 'magnet':
      if (p === 'm') { const s = $(e).closest('.l2-card').find('svg[data-s1-icon^="magnete-"]'); const l = norm(s.find('text[data-s3-end="L"]').text()), r = norm(s.find('text[data-s3-end="R"]').text());
        const col = (end) => s.find(`rect[data-s3-end="${end}"]`).attr('fill'); const want = { N: '#C8102E', S: '#2E8B4A' };
        if (!/^[NS]$/.test(l) || !/^[NS]$/.test(r) || col('L') !== want[l] || col('R') !== want[r]) return null; return l === r ? 'stoßen sich ab' : 'ziehen sich an'; }
      if (p === 'q') { const v = Object.entries(P.cm); if (v.some(([, [n, s]]) => s !== `${n} cm`)) return null; const mx = Math.max(...v.map(([, [n]]) => n)); const w = v.filter(([, [n]]) => n === mx); return w.length === 1 ? w[0][0] : null; }
      if (p === 's') return tf();
      return null;
    case 'strom':
      if (p === 'v') { const s = $(e).find('svg[data-s1-icon^="zeichen-"]')[0]; const k = s ? readSchalt($, s) : null; return k ? F.schalt[k] : null; }
      if (p === 'c') { const s = $(e).closest('.l2-card').find('svg[data-s1-icon^="stromkreis-"]')[0]; const c = s ? readCircuit($, s) : null; return c == null ? null : c ? 'leuchtet' : 'leuchtet nicht'; }
      if (p === 'r') { const k = cx.pics[0] || cx.icons.find((x) => /muenze/.test(x)) && 's3-muenze' || T; return F.leiter[k] || F.leiter[T] || null; }
      if (p === 's') return tf();
      return null;
    case 'gefahr':
      if (p === 'v') { const g = F.gefahr.filter(([a]) => a.test(T)); return g.length === 1 ? { test: (k) => g[0][1].test(k), desc: String(g[0][1]) } : null; }
      if (p === 's') return tf();
      return null;
    case 'energie':
      if (p === 'r' && lv !== 3) { const t = tok(cx); if (t.length && (t.length > 1 || F.traegerBild[t[0]] !== T)) return null; return F.traeger[T] || null; }
      if (p === 'r' || p === 'e') return byRule(F.energieSpar, T);
      if (p === 's') return tf();
      if (p === 'q') return q();
      return null;
    case 'auge':
      if (p === 't') { const w = Object.keys(P.num).find((k) => T.startsWith(k)); return w ? P.num[w] : null; }
      if (p === 'p') { const h = headBefore($, e); const cards = $(e).find('.l2-card').toArray().map((c) => ({ name: norm($(c).find('.s1-word').text()), r: +$(c).find('[data-s3-pupil]').attr('data-s3-pupil') }));
        if (cards.length !== 2 || cards[0].r === cards[1].r) return null; const small = cards.sort((a, b) => a.r - b.r)[0].name, big = cards[1].name;
        if (small !== 'kleine Pupille' || big !== 'große Pupille') return { test: () => false, desc: 'the card named for the pupil shows the other pupil' };
        return /hellen? Licht/.test(h) ? small : /Dunkeln/.test(h) ? big : null; }
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
    case 'schutz':
      if (p === 'v') return one(cx.pics.map((x) => F.schuetzer[x]));
      if (p === 'r') return byRule(F.schutz, T);
      if (p === 'q') return $(e).closest('.l2-card').parent().find('svg[data-s1-icon="rauchverbot"]').length ? q() : null;
      if (p === 's') return tf();
      return null;
    case 'grenzen':
      if (p === 'g') return F.gefuehl[one(cx.arts)] || null;
      if (p === 'r') return byRule(F.geheimnis, T);
      if (p === 'z') return /Nummer gegen Kummer|Nummer hier ab/.test(T) ? '116 111' : null;
      if (p === 's') return tf();
      return null;
    case 'karte': {
      const M = P.map;
      if (p === 'v') { const k = one(cx.icons.map((x) => (/^kartenzeichen-(.+)$/.exec(x) || [])[1])); return k ? F.karte[k] : null; }
      if (p === 's') return tf();
      if (!M) return null;
      if (p === 'z') { const m = /Luftlinie (von der \S+|vom \S+) (zur \S+|zum \S+)\?/.exec(T); if (!m) return null; const a = F.kasus[m[1].replace(/^von /, '')], b = F.kasus[m[2]];
        if (!a || !b || !M[a] || !M[b]) return null; if (M[a][0] !== M[b][0] && M[a][1] !== M[b][1]) return { test: () => false, desc: 'the two places are not in one straight line' };
        return String((Math.abs(M[a][0] - M[b][0]) + Math.abs(M[a][1] - M[b][1])) * 100); }
      if (p === 'q') { const m = /liegt (die \S+|der \S+|das \S+) (von der \S+|vom \S+) aus\?/.exec(T); if (!m) return null; const b = F.kasus[m[1]], a = F.kasus[m[2].replace(/^von /, '')];
        if (!a || !b) return null; const [ca, ra] = M[a], [cb, rb] = M[b]; if (ca !== cb && ra !== rb) return null;
        return rb < ra ? 'Norden' : rb > ra ? 'Süden' : cb > ca ? 'Osten' : 'Westen'; }
      return null;
    }
    case 'stufen':
      if (p === 't') { const w = Object.keys(F.ordnenStufe).find((k) => T.startsWith(k)); return w && P.num ? P.num[w] : null; }
      if (p === 'q') return q();
      if (p === 'r') return fromMap(F.raum, T) || F.raum[T] || null;
      if (p === 's') return tf();
      return null;
    case 'fahrrad':
      if (p === 't') { const w = F.radTeile.find((k) => T.startsWith(k)); return w ? P.num[w] : null; }
      if (p === 'v') { const k = one(cx.icons); const re = F.radZeichen[k]; return re ? { test: (x) => re.test(x), desc: String(re) } : null; }
      if (p === 'q' && /Was fehlt/.test(T)) { const gone = F.radTeile.filter((k) => !P.drawn.includes(k)); return gone.length === 1 ? gone[0] : null; }
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
    case 'verkehr':
      if (p === 'w') return P.lkw && P.lkw.blind.length === 1 ? P.lkw.blind[0] : null;
      if (p === 'q') return q();
      if (p === 'v') { const g = F.voraus.filter(([a]) => a.test(T)); return g.length === 1 ? { test: (k) => g[0][1].test(k), desc: String(g[0][1]) } : null; }
      if (p === 's') return tf();
      return null;
    case 'zeitleiste':
      if (p === 'j') { const m = /(\d{4})/.exec(T); if (!m) return null; const l = band(+m[1]); if (!P.zeit || P.zeit[Math.floor(+m[1] / 10) * 10] !== l) return null; return l; }
      if (p === 'z') { let m = /wurde (\d{4}) geboren\. Wie alt wird sie im Jahr (\d{4})\?/.exec(T); if (m) return String(+m[2] - +m[1]);
        m = /Jahrzehnte liegen zwischen (\d{4}) und (\d{4})\?/.exec(T); if (m) return String((+m[2] - +m[1]) / 10);
        m = /Wie viele Jahre sind (\d+) Jahrzehnte\?/.exec(T); if (m) return String(+m[1] * 10); return null; }
      if (p === 's') return tf();
      return null;
    case 'steinzeit':
      if (p === 'r') return byRule(F.steinzeit, T);
      if (p === 's') return tf();
      return null;
    case 'quellen':
      if (p === 'r') return lv === 1 ? byRule(F.sage, T) : byRule(F.quelle, T);
      if (p === 'g') return byRule(F.sage, T);
      if (p === 's') return tf();
      return null;
    case 'erfindung':
      if (p === 'p') { const cards = $(e).find('.l2-card').toArray().map((c) => [norm($(c).find('.s1-word').text()), $(c).find('[data-s1-icon]').attr('data-s1-icon'), $(c).find('[data-c3-pic]').attr('data-c3-pic')]);
        const brett = cards.find((c) => c[1] === 'waschbrett'); if (!brett || brett[0] !== 'Waschbrett') return null; return /vor über hundert Jahren/.test(headBefore($, e)) ? 'Waschbrett' : null; }
      if (p === 'v') return byRule(F.prinzip, T);
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
  }
  return null;
}
/** order items: [prefix] -> the gate's rank of what the card shows */
const ORDER = {
  wahl: { n: (cx) => byRule(F.wahlStep, cx.text) },
  brot: { n: (cx) => { const s = byRule(F.brotStep, cx.text), t = tok(cx); return t.length && (t.length > 1 || F.brotBild[t[0]] !== s) ? null : s; } },
  kartoffel: { n: (cx) => byRule(F.anbau, cx.text) },
  netz: { a: (cx) => { const k = one(cx.pics.map((x) => F.netzPic[x])); return k && k === cx.text ? F.chain[k] : null; } },
  stufen: { n: (cx) => F.ordnenStufe[cx.text] || null },
  steinzeit: { n: (cx) => { const s = byRule(F.sesshaft, cx.text), t = tok(cx); return t.length !== 1 || F.sesshaftBild[t[0]] !== s ? null : s; } },
  erfindung: { n: (cx) => { const s = byRule(F.fahrradZeit, cx.text), t = tok(cx); return t.length !== 1 || F.fahrradBild[t[0]] !== s ? null : s; } },
};

/** a past-tense verb: a then-or-now sort must not be answerable by its grammar */
const PAST = /(?<!\p{L})(war|waren|wurde|wurden|hatte|hatten|gab|machte|machten|jagten|lebten|bauten|nähten|kauften|wohnten)(?!\p{L})/u;
/** every fault of one built page, and what the tells need */
function pageFaults(id, lv, built, T) {
  const f = [];
  const mode = MODE[id];
  const PN = `${id} L${lv}`;
  const $ = cheerio.load(built.html, null, false);
  $('style').remove();
  const Xp = cheerio.load(built.extra.map((x) => x.bodyHtml).join(''), null, false);
  const all = norm($.root().text() + ' ' + Xp.root().text());
  if (/undefined|NaN|\[object|__[A-Z]|\{\p{L}+\}/u.test(all)) f.push(`${PN}: a raw placeholder on the page`);
  { const bad = [...all].filter((ch) => !inFonts(ch)); if (bad.length) f.push(`${PN}: the sign ${bad[0]} is in no page font`); }
  if (/[«»]/.test(all)) f.push(`${PN}: French quotation marks on the page`);
  if (/[.?!]:/.test(all)) f.push(`${PN}: a full stop or question mark before a colon («${(/S*[.?!]:/.exec(all) || [''])[0]}»)`);
  if (SPACE_PUNCT.test(all.replace(/ …/g, ''))) f.push(`${PN}: a space before a punctuation mark («${(SPACE_PUNCT.exec(all) || [''])[0]}»)`);
  if (ADDR_IHR.test(norm($.root().text()))) f.push(`${PN}: the page speaks to «ihr» (Klasse 3 is du)`);
  if (!built.extra.length || !/^Für die Lehrkraft/.test(built.extra[0].title || '')) f.push(`${PN}: no teacher's page`);
  else if (!/Lösung|Hinweis/.test(Xp.root().text())) f.push(`${PN}: the teacher's page has no key and no note`);
  const slots = [...new Set($('[data-s1-slot]').map((i, e) => $(e).attr('data-s1-slot')).get())].sort();
  if (slots.length && !WAITS.has(mode)) f.push(`${PN}: a drawing slot is still a placeholder: a page that does not wait for drawings (${slots.join(', ')})`);
  // page drawings: each the installed overlay render; meta.art the page's drawings; the Suchbild on every gefahr page
  const arts = [...new Set($('[data-s1-art]').map((i, e) => $(e).attr('data-s1-art')).get())].sort();
  if (arts.length && !ART_MODES.has(mode)) f.push(`${PN}: a page drawing on a page that draws none (${arts.join(', ')})`);
  else if (arts.length && !(ART_LEVELS[mode] || []).includes(lv)) f.push(`${PN}: a page drawing on a level that draws none (${arts.join(', ')})`);
  if ((ART_LEVELS[mode] || []).includes(lv) && !(ART_OPTIONAL[mode] || []).includes(lv) && !arts.length) f.push(`${PN}: a page that draws page drawings shows none`);
  // a sort never tells its column by a picture: the rows without a picture are as many in each column (art wiring 2026-12-08)
  if ((PIC_BALANCE[mode] || []).includes(lv)) {
    const cnt = {};
    $('[data-c3-item^="r"]').each((i, e) => { const k = $(e).attr('data-c3-key'); const c = cnt[k] || (cnt[k] = { rows: 0, pics: 0 }); c.rows++; if ($(e).find('[data-c3-pic], [data-s1-art], [data-s1-icon]').length) c.pics++; });
    const cs = Object.values(cnt);
    if (cs.length < 2) f.push(`${PN}: the gate finds no sort to weigh the pictures of`);
    else if (!cs.some((c) => c.pics)) { /* no picture on the page: nothing can tell a column */ }
    else if (!cs.every((c) => c.rows - c.pics === cs[0].rows - cs[0].pics)) f.push(`${PN}: the sort pictures ${Object.entries(cnt).map(([k, c]) => `${c.pics} of ${c.rows} «${k}»`).join(', ')} rows (a picture tells the column)`);
  }
  // the bread order of level 1: every step card shows its picture
  if (mode === 'brot' && lv === 1 && $('[data-c3-item^="n"]').filter((i, e) => !$(e).closest('.l2-card').find('[data-c3-pic], [data-s1-art]').length).length) f.push(`${PN}: a step card without its picture`);
  // batch D (2026-12-09): each right shows its own drawing; the council only beside a row on who elects it; a
  // Situationskarte caption never names a feeling
  if (mode === 'rechte') $('[data-c3-item^="v"]').each((i, e) => { const cx = context($, e), a = one(cx.arts), k = $(e).attr('data-c3-key'); if (!a || F.rechtBild[a] !== k) f.push(`${PN}: the example keyed «${k}» shows the drawing ${cx.arts.join(',') || 'none'}`); });
  if (mode === 'wahl') $('[data-s1-art="gemeinderat"]').each((i, e) => { const t = norm($(e).closest('.l2-card').text()); if (!/wählen den Gemeinderat|Den Gemeinderat wählen/.test(t)) f.push(`${PN}: the council drawing beside «${t.slice(0, 50)}»`); });
  if (['strom', 'sparen', 'schutz'].includes(mode)) $('[data-c3-item^="r"]').each((i, e) => { const cx = context($, e); for (const a of cx.arts) if (!F.rowBild[a] || !F.rowBild[a].test(cx.text)) f.push(`${PN}: the row «${cx.text}» shows the drawing ${a}`); });
  // a true/false sentence never repeats a sort row or a matching card of its own page (teacher review 2026-12-09)
  if (mode === 'strom' || mode === 'rechte') { const txt = norm($.root().text());
    if (mode === 'strom' && /Holz leitet den Strom gut/.test(txt) && (txt.match(/Holz/g) || []).length >= 2) f.push(`${PN}: the sentence «Holz leitet den Strom gut.» stands beside the row «Holz»`);
    if (mode === 'rechte' && /Erwachsene dürfen Kinder schlagen/.test(txt) && /Tim schlagen/.test(txt)) f.push(`${PN}: the sentence about hitting stands beside the card «Niemand darf Tim schlagen»`); }
  // a sum of the page never answers a sort row (pedagogical check 2026-12-09)
  if (mode === 'sparen') { const txt = norm($.root().text()); $('[data-c3-item^="r"]').each((i, e) => { const t = context($, e).text; if ((/duschen/.test(t) && /wenn du duschst/.test(txt)) || (/Spültaste/.test(t) && /mit der kleinen Taste/.test(txt))) f.push(`${PN}: the sum of the page answers the row «${t}»`); }); }
  if (mode === 'grenzen') $('[data-c3-item^="g"]').each((i, e) => { const t = context($, e).text; if (FEEL.test(t.replace(/Ja-Gefühl|Nein-Gefühl/g, ''))) f.push(`${PN}: the Situationskarte «${t}» names a feeling`); });
  // a true-or-false sentence never names a drawing of part 1 or the answer of the Rispe question, and two sentences never
  // answer each other (native read, art batch C)
  if (mode === 'getreide') {
    // read off the page: the sentences of the s-items and the grains drawn (page drawings, the maize cob)
    const ss = $('[data-c3-item^="s"]').map((i, e) => context($, e).text).get(), txt = norm($.root().text());
    const drawn = $('[data-s1-art], [data-c3-pic]').map((i, e) => $(e).attr('data-s1-art') || ({ 'vegetables/corn': 'mais' })[$(e).attr('data-c3-pic')]).get();
    for (const x of ss) { const g = byRule(F.grainLook, x); if (g && drawn.includes(g)) f.push(`${PN}: the sentence «${x}» names the drawing of ${g} in part 1`); if (/Rispe/.test(x) && /Welches Getreide hat eine Rispe/.test(txt)) f.push(`${PN}: the sentence «${x}» names the answer of the Rispe question`); }
    if (ss.filter((x) => /Haferflocken/.test(x)).length > 1) f.push(`${PN}: two sentences about Haferflocken answer each other`);
  }
  if (mode === 'gefahr') {
    const top = (x) => byRule(F.gefahrTopic, x);
    const given = $('[data-c3-item^="v"]').map((i, e) => top(context($, e).text)).get().filter(Boolean);
    if (/Warum darfst du einen Drachen/.test(norm($.root().text()))) given.push('drachen');
    for (const x of $('[data-c3-item^="s"]').map((i, e) => context($, e).text).get()) if (top(x) && given.includes(top(x))) f.push(`${PN}: the sentence «${x}» is answered by the page (${top(x)})`);
  }
  if (mode === 'gefahr' && JSON.stringify(arts) !== '["suchbild-strom"]') f.push(`${PN}: the page does not show the Suchbild suchbild-strom (${arts.join(', ')})`);
  if (JSON.stringify(arts) !== JSON.stringify([...new Set(built.meta.art || [])].sort())) f.push(`${PN}: meta.art ${JSON.stringify(built.meta.art)} is not the page's drawings ${JSON.stringify(arts)}`);
  $('img[data-s1-art]').each((i, e) => {
    const a = $(e).attr('data-s1-art'), en = CA.entry(ART_THEME, a);
    pageArtFaults(a).forEach((x) => f.push(`${PN}: ${x}`));
    let src = ''; try { src = decodeURIComponent($(e).attr('src') || '').replace(/\\/g, '/'); } catch (x) { /* */ }
    if (!en || !src.endsWith('/cache/overlay/themes-512/' + ART_THEME + '/' + en.file)) f.push(`${PN}: the drawing ${a} does not show the installed render (${src.slice(-70)})`);
  });
  if (WAITS.has(mode) && JSON.stringify(slots) !== JSON.stringify([...new Set(built.meta.slots || [])].sort())) f.push(`${PN}: meta.slots ${JSON.stringify(built.meta.slots)} is not the page's slots ${JSON.stringify(slots)}`);
  // a written answer (a number box) is never printed elsewhere on its page: only long answers, a short number legitimately recurs
  $('[data-c3-item]').each((i, e) => { const k = String($(e).attr('data-c3-key') || ''); const copy = $(e).attr('data-c3-copy') === '1';
    if (copy && !norm($.root().text()).includes(k)) f.push(`${PN}: the page asks to copy «${k}» but does not print it`);
    if (!copy && k.replace(/\s/g, '').length >= 5 && /\d/.test(k) && norm($.root().text()).includes(k)) f.push(`${PN}: the page prints the answer «${k}» it asks for`); });
  const P = readPage($, mode);
  // what the drawings show must be whole before an item is read from them
  if (mode === 'wald' && P.layerOrder !== F.layers.join(',')) f.push(`${PN}: the letters of the forest are not top down ${P.layerOrder}`);
  if (mode === 'wald' && new Set(Object.values(P.layer)).size !== 5) f.push(`${PN}: two layers carry one letter`);
  if (mode === 'wahl') { if ((P.tallyN || []).some(([a, b]) => a !== b)) f.push(`${PN}: a tally does not draw its number of strokes`); }
  if (mode === 'messen' && (P.tv || []).some(([a, b]) => a !== b)) f.push(`${PN}: a thermometer's mercury is not at its value`);
  if (mode === 'vorhersage' && P.days.length) { for (const d of P.days) { if (F.wetterPic[d.pic] !== d.w) f.push(`${PN}: ${d.day} shows ${d.pic} for ${d.w}`); if (d.shown !== `${d.temp} °C`) f.push(`${PN}: ${d.day} prints «${d.shown}» for ${d.temp} °C`); }
    const wet = P.days.filter((d) => d.w === 'regen'); if (wet.length !== 1) f.push(`${PN}: ${wet.length} rainy days (the umbrella question needs one)`); }
  if (mode === 'verkehr' && (!P.lkw || P.lkw.blind.length !== 1)) f.push(`${PN}: not one child in the blind spot`);
  if (mode === 'fahrrad' && P.drawn && P.drawn.length < 4) f.push(`${PN}: the bicycle lacks more than one part`);
  if (['getreide', 'kartoffel', 'auge'].includes(mode) && Object.keys(P.num).length && new Set(Object.values(P.num)).size !== Object.keys(P.num).length) f.push(`${PN}: two parts carry one number`);
  const ids = new Set();
  const groups = {};
  const pat = {};
  $('[data-c3-item]').each((i, e) => {
    const iid = $(e).attr('data-c3-item'); const key = $(e).attr('data-c3-key');
    if (ids.has(iid)) f.push(`${PN}: the item ${iid} twice`); ids.add(iid);
    if (key == null || key === '') { f.push(`${PN}: the item ${iid} has no key`); return; }
    const pfx = iid.replace(/\d+$/, '');
    (pat[pfx] = pat[pfx] || []).push(key);
    const opts = $(e).find('[data-c3-opt]').toArray();
    if (opts.length) {
      const right = opts.filter((o) => $(o).attr('data-c3-right') === '1');
      if (right.length !== 1) f.push(`${PN}: the item ${iid} has not one right option (${right.length})`);
      else if ($(right[0]).attr('data-c3-opt') !== key) f.push(`${PN}: the item ${iid}: the right option «${$(right[0]).attr('data-c3-opt')}» is not the key «${key}»`);
      const labs = opts.map((o) => $(o).attr('data-c3-opt')); if (new Set(labs).size !== labs.length) f.push(`${PN}: the item ${iid} offers an option twice`);
      if (T) { const pos = opts.findIndex((o) => $(o).attr('data-c3-right') === '1'); const cols = $(e).closest('[data-s1-cols]').length;
        const fixed = !cols && FIXED_ORDER.some((o) => o.join('|') === labs.join('|'));
        if (fixed) { (T.cols[opts.length] = T.cols[opts.length] || []).push(pos); if (/^\D+1$/.test(iid)) (T.colFirst[opts.length] = T.colFirst[opts.length] || []).push(pos); }
        const k = `${pfx}|${opts.length}|${cols || fixed ? 'col' : 'pos'}`; (T.pos[k] = T.pos[k] || []).push(pos); if (iid.replace(/\D/g, '') === '1') (T.first[k] = T.first[k] || []).push(pos);
        if (!cols && !fixed && opts.length >= 3 && $(e).find('.l2-card').length === 0 && pos >= 0) { const L = labs.map((x) => x.length); (T.len[`${pfx}`] = T.len[`${pfx}`] || []).push(L.every((x, j) => j === pos || x < L[pos]) ? 1 : 0); } }
    }
    const cx = context($, e);
    if (ORDER[mode] && ORDER[mode][pfx]) {
      const r = ORDER[mode][pfx](cx); if (r == null) { f.push(`${PN}: the gate cannot read the card of ${iid} («${cx.text.slice(0, 40)}» ${tok(cx).join(',')})`); return; }
      (groups[pfx] = groups[pfx] || []).push([iid, key, r]); return;
    }
    const want = expect(mode, lv, iid, cx, $, P, e);
    if (want == null) { f.push(`${PN}: the gate cannot read the item ${iid} («${cx.text.slice(0, 50)}» ${tok(cx).join(',')})`); return; }
    const good = want instanceof RegExp ? want.test(key) : typeof want === 'object' ? want.test(key) : want === key;
    if (!good) f.push(`${PN}: «${cx.text.slice(0, 40)}» (${iid}) is keyed «${key}», the gate reads «${want.desc || want}»`);
  });
  for (const [pfx, g] of Object.entries(groups)) {
    const sorted = g.map((x) => x[2]).sort((a, b) => a - b);
    if (new Set(sorted).size !== sorted.length) f.push(`${PN}: two cards of ${pfx} show the same step`);
    for (const [iid, key, r] of g) { const want = String(sorted.indexOf(r) + 1); if (key !== want) f.push(`${PN}: the card ${iid} is keyed ${key}, the gate reads ${want}`); }
    const keys = g.map((x) => Number(x[1])).sort((a, b) => a - b); if (keys.some((k, i) => k !== i + 1)) f.push(`${PN}: the numbers of ${pfx} are not 1 to ${g.length}`);
    if (T) { const k = `order ${pfx}|${g.length}`; for (const [iid, key] of g) (T.straight[k] = T.straight[k] || []).push(Number(iid.replace(/\D/g, '')) === Number(key) ? 1 : 0); }
  }
  // match boards: a key names a card on the right; how often the line runs straight across
  $('[data-c3-item]').each((i, e) => {
    const row = $(e).parent(); if (!row.children().length || $(e).find('.s1-dot').length !== 1 || !$(e).find('.l2-card').length) return;
    const board = row.parent(); const rights = board.children().map((j, r) => $(r).children().eq(1)).get();
    const key = $(e).attr('data-c3-key');
    const hits = rights.map((r, j) => (norm(r.text()) === key ? j : -1)).filter((j) => j >= 0);
    if (hits.length !== 1) { f.push(`${PN}: the key «${key}» of ${$(e).attr('data-c3-item')} names ${hits.length} cards on the right`); return; }
    if (T) { const k = `match|${rights.length}`; (T.straight[k] = T.straight[k] || []).push(hits[0] === row.index() ? 1 : 0); }
  });
  if (T) $('[data-s1-cols]').each((i, tb) => { const n = Number($(tb).attr('data-s1-cols')); const its = $(tb).find('[data-c3-item]').toArray(); its.forEach((it, j) => { const pos = $(it).find('[data-c3-opt]').toArray().findIndex((o) => $(o).attr('data-c3-right') === '1'); (T.cols[n] = T.cols[n] || []).push(pos); if (j === 0) (T.colFirst[n] = T.colFirst[n] || []).push(pos); }); });
  if (T) for (const [pfx, keys] of Object.entries(pat)) if (keys.length >= 3 && new Set(keys).size < keys.length) (T.pat[`${pfx}|${keys.length}`] = T.pat[`${pfx}|${keys.length}`] || []).push(keys.join('|'));
  return f;
}
const THR = (p, n) => Math.max(0.12, 3.5 * Math.sqrt((p * (1 - p)) / Math.max(1, n)));
function tellFaults(name, T) {
  const f = [];
  for (const [k, arr] of Object.entries(T.pos)) {
    if (/\|col$/.test(k)) continue;
    const n = Number(k.split('|')[1]); if (arr.length < 20) continue;
    for (let i = 0; i < n; i++) { const s = arr.filter((x) => x === i).length / arr.length; if (Math.abs(s - 1 / n) > THR(1 / n, arr.length)) f.push(`${name}: the right option of ${k.split('|')[0]} stands at place ${i + 1} in ${(s * 100).toFixed(0)} % (expected ${(100 / n).toFixed(0)} %)`); }
  }
  for (const [n, arr] of Object.entries(T.cols)) {
    if (arr.length < 20) continue;
    for (let i = 0; i < n; i++) { const s = arr.filter((x) => x === i).length / arr.length; if (s > 1 / n + 0.25) f.push(`${name}: ticking column ${i + 1} in every row is right in ${(s * 100).toFixed(0)} % of the rows`); }
    const first = T.colFirst[n] || []; if (first.length >= 20) for (let i = 0; i < n; i++) { const s = first.filter((x) => x === i).length / first.length, o = arr.filter((x) => x === i).length / arr.length; if (Math.abs(s - o) > THR(o, first.length) && s > 0.5) f.push(`${name}: the first row is column ${i + 1} in ${(s * 100).toFixed(0)} % of the pages (all rows ${(o * 100).toFixed(0)} %)`); }
  }
  for (const [k, arr] of Object.entries(T.straight)) {
    const n = Number(k.split('|')[1]); if (arr.length < 20) continue;
    const s = arr.reduce((a, b) => a + b, 0) / arr.length; if (s - 1 / n > THR(1 / n, arr.length)) f.push(`${name}: ${k.split('|')[0]} runs straight across in ${(s * 100).toFixed(0)} % (expected about ${(100 / n).toFixed(0)} %)`);
  }
  for (const [k, arr] of Object.entries(T.len)) { if (arr.length < 20) continue; const s = arr.reduce((a, b) => a + b, 0) / arr.length; if (s > 0.5) f.push(`${name}: the right option of ${k} is the longest in ${(s * 100).toFixed(0)} %`); }
  for (const [k, arr] of Object.entries(T.pat)) { if (arr.length < 20) continue; const c = {}; arr.forEach((x) => { c[x] = (c[x] || 0) + 1; }); const top = Math.max(...Object.values(c)) / arr.length; if (top > 0.5) f.push(`${name}: the keys of ${k.split('|')[0]} follow one pattern on ${(top * 100).toFixed(0)} % of the copies`); }
  return f;
}
const newT = () => ({ pos: {}, first: {}, cols: {}, colFirst: {}, straight: {}, len: {}, pat: {} });

/* ================================================================ main */
(async () => {
  const t0 = Date.now();
  const read = (f) => JSON.parse(fs.readFileSync(path.join(WG, 'i18n', f), 'utf8'));
  const SE = read('strings.en.json'), SD = read('strings.de.json'), LI = read('level-instructions.json');
  /* 1. registry */
  ok(IDS.length === 29 || ONLY.length, `${IDS.length} types, not 29`);
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    ok(t.s1Mode === MODE[id], `${id}: mode ${t.s1Mode}, the gate expects ${MODE[id]}`);
    ok(t.s1Waits === WAITS.has(MODE[id]), `${id}: waits-for-drawings is ${t.s1Waits}`);
    ok(t.gradeBand === 'G3', `${id}: grade band ${t.gradeBand}`);
    ok(['["de"]', '["de","sv"]'].includes(JSON.stringify(t.onlyLocales)), `${id}: onlyLocales is ${JSON.stringify(t.onlyLocales)}`);
    let refused = false; try { t.build({ theme: null, difficulty: 2, locale: 'en', unit: null }, { rng: makeRng('en'), variant: 1, seedVariant: 1 }); } catch (e) { refused = /German only/.test(e.message); }
    ok(refused, `${id}: an English page is built`);
    for (const [S, loc] of [[SE, 'en'], [SD, 'de']]) ok(S[id] && S[id].title && S[id].title.length <= 70 && S[id].instruction, `${id}: the ${loc} title is missing or over 70 characters, or no instruction`);
    for (const lv of ['1', '2', '3']) for (const loc of ['en', 'de']) ok(LI[id] && LI[id][lv] && LI[id][lv][loc], `${id}: no ${loc} instruction for level ${lv}`);
    ok(LI[id] && new Set(['1', '2', '3'].map((l) => LI[id][l] && LI[id][l].de)).size === 3, `${id}: two levels share an instruction`);
    const en = JSON.stringify([SE[id], Object.values(LI[id] || {}).map((x) => x.en)]), de = JSON.stringify([SD[id], Object.values(LI[id] || {}).map((x) => x.de)]);
    ok(!/[«»„“]/.test(en), `${id}: German or French quotation marks in the English strings`);
    ok(!/[«»]/.test(de), `${id}: French quotation marks in the German strings`);
    ok(!/(colour|favourite|centre|practis|organis|behaviour|neighbour|grey|metre|litre|programme|jumper|rubbish|tidy)/i.test(en), `${id}: British spelling or words in the English strings`);
    ok(!SPACE_PUNCT.test(de) && !SPACE_PUNCT.test(en), `${id}: a space before a punctuation mark in the strings`);
    ok(!ADDR_IHR.test(Object.values(LI[id] || {}).map((x) => x.de).join(' ') + ' ' + ((SD[id] || {}).instruction || '')), `${id}: an instruction speaks to «ihr» (Klasse 3 is du)`);
    ok(typeof t.levelSetWords === 'function', `${id}: no levelSetWords`);
    const sig = {};
    for (const lv of [1, 2, 3]) {
      const ws = [1, 2, 3, 4, 5, 6].map((s) => t.levelSetWords(buildPage(t, lv, s).meta).join('|'));
      ok(ws.every(Boolean), `${id} L${lv}: levelSetWords names no task`);
      const h = [1, 2].map((s) => crypto.createHash('sha1').update(buildPage(t, lv, s).html).digest('hex'));
      ok(h[0] !== h[1], `${id} L${lv}: copies 1 and 2 are the same page`);
      const $ = cheerio.load(buildPage(t, lv, 1).html, null, false); $('style').remove();
      const n = {}; $('[class]').each((i, e) => { for (const c of e.attribs.class.split(/ +/)) n[c] = (n[c] || 0) + 1; });
      sig[lv] = JSON.stringify(n) + $('[data-c3-item]').length;
    }
    ok(sig[1] !== sig[2] && sig[2] !== sig[3] && sig[1] !== sig[3], `${id}: two levels build the same kind of page`);
  }
  /* 2. bank and drawings */
  { const bf = bankFaults(B0); bf.forEach((x) => ok(false, 'bank: ' + x)); if (!bf.length) pass++; }
  { const af = artFaults(ART); af.forEach((x) => ok(false, 'drawing: ' + x)); if (!af.length) pass++; }
  /* 3 + 4. pages and tells */
  let built = 0;
  const heavy = {};
  for (const id of IDS) {
    const t = loadType(id);
    for (const lv of [1, 2, 3]) {
      const seen = new Set(); const T = newT(); const w = [];
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message}`); continue; }
        built++;
        const pf = pageFaults(id, lv, b, T); pf.slice(0, 3).forEach((x) => ok(false, `seed ${s}: ${x}`)); if (!pf.length) pass++;
        const h = crypto.createHash('sha1').update(b.html + JSON.stringify(b.extra.map((x) => x.bodyHtml))).digest('hex');
        if (!seen.has(h)) w.push([s, cheerio.load(b.html, null, false).root().text().length]);
        seen.add(h);
      }
      ok(seen.size >= Math.min(minDistinct(), SEEDS), `${id} L${lv}: only ${seen.size} distinct pages`);
      const tf = tellFaults(`${id} L${lv}`, T); tf.forEach((x) => ok(false, x)); if (!tf.length) pass++;
      heavy[`${id}|${lv}`] = [...new Set([1, 2].concat(w.sort((a, b) => b[1] - a[1]).slice(0, SWEEP).map((x) => x[0])))];
    }
  }
  console.log(`build: ${built} pages (${SEEDS} seeds a level), ${((Date.now() - t0) / 1000).toFixed(0)} s`);

  /* 6. poisons (the build side) */
  let killed = 0, poisons = 0;
  const clean = (name, faults) => { poisons++; if (!faults.length) killed++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  if (!NO_POISON) {
    const fresh = () => JSON.parse(JSON.stringify(B0));
    clean('P0 the bank', bankFaults(fresh()));
    const BP = (name, fn, re) => { const b = fresh(); fn(b); judge(name, bankFaults(b), re); };
    BP('BP1 a wish keyed a right', (b) => { b.RECHT_WUNSCH.find((r) => /Pony/.test(r[0]))[1] = 'recht'; }, /Pony.* is keyed recht/);
    BP('BP2 a feast under the wrong religion', (b) => { b.FESTE.find((x) => x.de === 'Pessach').rel = 'Islam'; }, /Pessach is keyed Islam/);
    BP('BP3 a true sentence keyed false', (b) => { b.MAGNET_SAETZE.find((r) => /Zwei Nordpole/.test(r[0]))[1] = true; }, /Zwei Nordpole ziehen sich an.* is keyed true/);
    BP('BP4 wood a conductor', (b) => { b.LEITER.find((x) => x.f && x.f.de === 'Holz').leitet = true; }, /camping\/log is keyed true/);
    BP('BP5 a layer thing in the wrong layer', (b) => { b.SCHICHT_DINGE.find((r) => r[0] === 'Farn')[1] = 'Baumschicht'; }, /Farn is keyed Baumschicht/);
    BP('BP6 strawberries in January', (b) => { b.SAISON.erdbeere.m = [1, 2]; }, /Erdbeeren is harvested in 1,2/);
    BP('BP7 a food chain reversed', (b) => { b.NETZ_KETTEN[0].reverse(); }, /NETZ_KETTEN: fuchs>maus>eichel/);
    BP('BP8 a picture not in the library', (b) => { b.HERKUNFT[0].f.pic = 'fruits/no_such_apple'; }, /not in the library/);
    BP('BP9 a black-and-white picture', (b) => { b.HERKUNFT[0].f.pic = 'fruits bw/apple'; }, /black-and-white|not in the library/);
    BP('BP10 a drawing slot in a page that does not wait', (b) => { b.HERKUNFT.push({ f: { slot: 'apfelbaum', de: 'Apfelbaum', brief: 'ein Apfelbaum mit roten Äpfeln' }, her: 'hier' }); }, /does not wait for drawings/);
    BP('BP11 a slot without a brief', (b) => { b.GETREIDE.weizen = { slot: 'weizen', de: 'Weizenähre' }; }, /weizen has no short name or no brief/);
    BP('BP11b a drawing slot back where a drawing is', (b) => { b.GETREIDE.weizen = { slot: 'weizen', de: 'Weizenähre', brief: 'Weizen: kurze, dichte Ähre ohne lange Grannen' }; }, /GETREIDE: the drawing slot weizen is still a placeholder/);
    BP('BP25 a page drawing not installed', (b) => { b.GETREIDE.hafer = { art: 'hafer-rispe', de: 'Haferrispe' }; }, /hafer-rispe is not an installed page drawing/);
    BP('BP26 a drawing under another word', (b) => { b.GETREIDE.weizen = { art: 'weizen', de: 'Roggenähre' }; }, /the drawing weizen is named «Roggenähre», the gate reads «Weizenähre»/);
    BP('BP27 the rye ear drawn under wheat', (b) => { b.GETREIDE.weizen = { art: 'roggen', de: 'Roggenähre' }; }, /GETREIDE: weizen is named Weizen, the gate reads Roggen/);
    BP('BP28 the Suchbild swapped for another drawing', (b) => { b.SUCHBILD = { art: 'laerm', de: 'Suchbild: Gefahren mit Strom' }; }, /SUCHBILD: the Suchbild is not the drawing suchbild-strom/);
    BP('BP29 a page drawing in a bank of a page that draws none', (b) => { b.HERKUNFT[0].f = { art: 'weizen', de: 'Weizenähre' }; }, /HERKUNFT: the page drawing weizen is in a bank of a page that draws none/);
    { const real = CA.entry(ART_THEME, 'gerste'), save = real.render['512']; _artOk.clear(); real.render['512'] = '0'.repeat(40);
      judge('BP30 a render that is not the one installed', bankFaults(fresh()), /the render of sachunterricht\/gerste is not the one installed/); real.render['512'] = save; _artOk.clear(); }
    { const save = ART_LOCK.files['sachunterricht/suchbild-strom']; _artOk.clear(); ART_LOCK.files['sachunterricht/suchbild-strom'] = '0'.repeat(40);
      judge('BP31 a drawing that is not the locked one', bankFaults(fresh()), /sachunterricht\/suchbild-strom is not the locked one/); ART_LOCK.files['sachunterricht/suchbild-strom'] = save; _artOk.clear(); }
    BP('BP33 an energy source with another picture', (b) => { b.ENERGIETRAEGER[0][2] = b.ENERGIETRAEGER[3][2]; }, /ENERGIETRAEGER: Wind shows the picture kohle/);
    BP('BP35 a right with the drawing of another right', (b) => { b.RECHTE[0].f = b.RECHTE[1].f; }, /RECHTE: «Recht auf Bildung» shows the drawing recht-spiel/);
    BP('BP36 a Steinzeit step with the picture of another step', (b) => { b.SESSHAFT_BILDER[0] = b.SESSHAFT_BILDER[2]; }, /SESSHAFT_BILDER: step 1 shows the picture langhaus/);
    BP('BP37 a Situationskarte caption that names the feeling', (b) => { b.SITUATIONEN[2].text = 'Mein Bruder kitzelt mich, und ich habe Angst.'; }, /names a feeling/);
    BP('BP38 a Situationskarte keyed the wrong feeling', (b) => { b.SITUATIONEN[4].ja = true; }, /situation-fremder-auto is keyed Ja/);
    BP('BP39 a water row with the picture of another row', (b) => { b.WASSER_SPAREN[2].f = b.WASSER_SPAREN[3].f; }, /WASSER_SPAREN: «die kleine Spültaste der Toilette drücken» shows the drawing waschmaschine-voll/);
    BP('BP40 a water row without its picture', (b) => { delete b.WASSER_SCHUTZ_BILDER['Bratfett in den Restmüll geben']; }, /WASSER_SCHUTZ: «Bratfett in den Restmüll geben» has no picture/);
    BP('BP41 the ear pictures not balanced', (b) => { delete b.SCHUTZ_BILDER['laute Musik lange über Kopfhörer hören']; }, /SCHUTZ_BILDER: not as many pictured rows/);
    BP('BP42 a bicycle with the picture of another', (b) => { b.FAHRRAD_BILDER[1] = b.FAHRRAD_BILDER[2]; }, /FAHRRAD_BILDER: bicycle 2 shows the picture niederrad/);
    BP('BP43 a level-3 sentence the bicycle list answers', (b) => { b.ERFINDUNG_SAETZE.push(['Beim Niederrad treibt eine Kette das Hinterrad an.', true]); }, /answered by the bicycle list/);
    BP('BP44 a conductor with the picture of another', (b) => { b.LEITER[4].f = Object.assign({}, b.LEITER[4].f, { art: 'glas' }); }, /LEITER: «Radiergummi» shows the drawing glas/);
    BP('BP45 a bread step with the picture of another', (b) => { b.BROT_SCHRITT_BILDER[4] = b.BROT_SCHRITT_BILDER[1]; }, /BROT_SCHRITT_BILDER: step 5 shows the picture getreide-reif/);
    BP('BP34 a bread step with the picture of another step', (b) => { b.BROT_SCHRITT_BILDER[0] = b.BROT_SCHRITT_BILDER[3]; }, /BROT_SCHRITT_BILDER: step 1 shows the picture muehle/);
    BP('BP12 the right answer made the longest', (b) => { b.STUFEN_FRAGEN[0][1][0] = 'Berlin an der Spree, die größte Stadt'; }, /is the longest option|the gate reads/);
    BP('BP13 an election step out of order', (b) => { [b.WAHL_SCHRITTE[1], b.WAHL_SCHRITTE[2]] = [b.WAHL_SCHRITTE[2], b.WAHL_SCHRITTE[1]]; }, /WAHL_SCHRITTE: .* is step 2, the gate reads 3/);
    BP('BP14 a custom that names its feast', (b) => { b.FESTE[0].brauch = 'An Weihnachten schmücken viele einen Tannenbaum.'; }, /the custom of Weihnachten names its feast/);
    BP('BP15 French quotation marks', (b) => { b.WALD_SAETZE[0][0] += ' «so»'; }, /French quotation marks/);
    BP('BP16 a space before a punctuation mark', (b) => { b.SESSHAFT[0] = 'Die Menschen zogen als Jäger und Sammler umher .'; }, /a space before a punctuation mark/);
    BP('BP17 a bank entry no page reads', (b) => { b.LEERE_FRAGEN = [['Wie heißt der Mond?', ['Luna', 'Sol'], 0]]; }, /LEERE_FRAGEN: no page reads/);
    BP('BP18 the page speaks to ihr', (b) => { b.WALD_SAETZE[0][0] = 'Die Moosschicht hält Wasser fest wie ein Schwamm. Ihr könnt es ausprobieren.'; }, /speaks to «ihr»/);
    { const b = fresh(); clean('BP18 control: the pronoun ihr (Saras Tagebuch gehört ihr)', bankFaults(b).filter((x) => /«ihr»/.test(x))); }
    BP('BP20 a Stone Age row in the past tense', (b) => { b.STEINZEIT[0] = ['Die Menschen jagten mit Speeren.', 'steinzeit']; }, /is in the past tense/);
    BP('BP19 a year printed on the bicycle history', (b) => { b.FAHRRAD_GESCHICHTE[0] = 'Die Laufmaschine von 1817: Man stößt sich mit den Füßen ab.'; }, /prints its year/);
    BP('BP20 a meadow cooler than the forest', (b) => { b.MESS_ORTE.wiese.t = [14]; }, /the forest is not always the coolest/);
    // drawings
    { const A2 = { ...ART, GETREIDE_PARTS: { ...ART.GETREIDE_PARTS, Knoten: [150, 202] } }; judge('BP21 two pointers that read as one place', artFaults({ ...A2, getreide: (px, n) => ART.getreide(px, n).replace(/cx="143" cy="170"/, 'cx="150" cy="202"').replace(/x2="143" y2="170"/, 'x2="150" y2="202"') }), /Knoten and Halm end \d apart|Halm and Knoten end \d apart/); }
    judge('BP22 the child moved out of the blind spot', artFaults({ ...ART, lkw: (px, l) => ART.lkw(px, l).replace('cx="214" cy="152"', 'cx="290" cy="152"') }), /0 children in the blind spot/);
    judge('BP23 a leader to the wrong part', artFaults({ ...ART, auge: (px, n) => ART.auge(px, n).replace(/x2="182" y2="121"/, 'x2="208" y2="100"').replace(/cx="182" cy="121"/, 'cx="208" cy="100"') }), /leader of Pupille ends at 208,100/);
    judge('BP24 a timeline letter swapped', artFaults({ ...ART, zeitleiste: (px) => ART.zeitleiste(px).replace('>A</text>', '>Q</text>').replace('>B</text>', '>A</text>').replace('>Q</text>', '>B</text>') }), /letters are not the decades/);

    const page = (id, lv, s) => buildPage(loadType(id), lv, s);
    const PP = (name, id, lv, fn, re, s = 3) => { const b = page(id, lv, s); clean(`PC ${name}`, pageFaults(id, lv, b)); judge(name, pageFaults(id, lv, fn(b)), re); };
    const rekey = (item, to) => (b) => ({ ...b, html: b.html.replace(new RegExp(`data-c3-item="${item}" data-c3-key="[^"]*"`), `data-c3-item="${item}" data-c3-key="${to}"`) });
    const keyOf = (b, item) => (new RegExp(`data-c3-item="${item}" data-c3-key="([^"]*)"`).exec(b.html) || [])[1];
    PP('PP1 a tally counted wrong', 'G3-709', 1, (b) => rekey('z1', String(+keyOf(b, 'z1') + 1))(b), /\(z1\) is keyed «\d+», the gate reads/);
    PP('PP2 a thermometer read wrong', 'G3-714', 1, (b) => rekey('z1', String(+keyOf(b, 'z1') + 2))(b), /\(z1\) is keyed «\d+», the gate reads/);
    PP('PP3 a harvest month moved in the calendar', 'G3-718', 1, (b) => ({ ...b, html: b.html.replace(/data-s3-m="(\d+)"/, (m, d) => `data-s3-m="${d === '12' ? 1 : +d + 3}"`) }), /the calendar shows|is keyed «(ja|nein)»/);
    PP('PP4 the rain day keyed sunny', 'G3-720', 1, (b) => { const k = keyOf(b, 'q1'); const o = ['Montag', 'Dienstag', 'Mittwoch'].find((d) => d !== k); return { ...b, html: rekey('q1', o)(b).html.replace(`data-c3-opt="${k}" data-c3-right="1"`, `data-c3-opt="${k}" data-c3-right="0"`).replace(`data-c3-opt="${o}" data-c3-right="0"`, `data-c3-opt="${o}" data-c3-right="1"`) }; }, /\(q1\) is keyed «\S+», the gate reads «\S+»/);
    PP('PP5 a magnet pole repainted', 'G3-722', 1, (b) => ({ ...b, html: b.html.replace(/(<text[^>]*data-s3-end="L"[^>]*>)([NS])</, (m, a, p) => `${a}${p === 'N' ? 'S' : 'N'}<`) }), /cannot read the item m|is keyed «(ziehen sich an|stoßen sich ab)»/);
    PP('PP6 a circuit wire cut', 'G3-723', 2, (b) => ({ ...b, html: b.html.replace(/data-s3-e="250 140 30 140"/g, 'data-s3-e="250 140 120 140"') }), /is keyed «leuchtet», the gate reads «leuchtet nicht»/);
    PP('PP7 the open switch drawn shut', 'G3-723', 1, (b) => ({ ...b, html: b.html.replace(/x1="34" y1="36" x2="64" y2="14"/g, 'x1="34" y1="36" x2="66" y2="36"') }), /is keyed «offener Schalter», the gate reads «geschlossener Schalter»|leuchtet/);
    PP('PP8 a map place moved', 'G3-729', 2, (b) => ({ ...b, html: b.html.replace(/data-s3-col="(\d)"/, (m, c) => `data-s3-col="${c === '7' ? 6 : +c + 1}"`) }), /\(z\d\) is keyed «\d+», the gate reads|not in one straight line|\(q\d\) is keyed/);
    PP('PP9 the blind-spot child keyed wrong', 'G3-732', 1, (b) => { const k = keyOf(b, 'w1'); const o = 'ABCD'.split('').find((x) => x !== k); return { ...b, html: rekey('w1', o)(b).html.replace(`data-c3-opt="${k}" data-c3-right="1"`, `data-c3-opt="${k}" data-c3-right="0"`).replace(`data-c3-opt="${o}" data-c3-right="0"`, `data-c3-opt="${o}" data-c3-right="1"`) }; }, /\(w1\) is keyed «[A-D]», the gate reads «[A-D]»/);
    PP('PP10 a part number swapped on the drawing', 'G3-717', 2, (b) => ({ ...b, html: b.html.replace(/(data-s3-part="Knolle"><circle[^>]*\/><text[^>]*>)(\d)</, (m, a, d) => `${a}${d === '1' ? 2 : 1}<`) }), /two parts carry one number|\(t\d\) is keyed «\d», the gate reads «\d»/);
    PP('PP11 two right options', 'G3-713', 1, (b) => ({ ...b, html: b.html.replace(/data-c3-right="0"/, 'data-c3-right="1"') }), /has not one right option/);
    PP('PP12 a raw placeholder', 'G3-721', 2, (b) => ({ ...b, html: b.html.replace('Kreuze an.', 'Kreuze undefined an.') }), /raw placeholder/);
    PP('PP13 a drawing slot on a page with all its pictures', 'G3-716', 2, (b) => ({ ...b, html: b.html.replace('<img ', '<div data-s1-slot="mehl">Zeichnung folgt: Mehl</div><img ') }), /does not wait for drawings/);
    PP('PP14 no teacher\'s page', 'G3-708', 1, (b) => ({ ...b, extra: [] }), /no teacher's page/);
    PP('PP15 an order card keyed out of order', 'G3-716', 2, (b) => { const k = keyOf(b, 'n1'); return rekey('n1', k === '1' ? '6' : '1')(b); }, /the card n1 is keyed [16], the gate reads|are not 1 to/);
    PP('PP16 meta.art not the page\'s', 'G3-724', 2, (b) => ({ ...b, meta: { ...b.meta, art: [] } }), /meta\.art/);
    PP('PP23 a drawing slot left where a drawing belongs', 'G3-715', 1, (b) => ({ ...b, html: b.html.replace(/<img class="ws-icon" src="[^"]*" alt="" data-s1-art="(weizen|roggen|gerste|hafer)"[^>]*>/, (m, n) => `<div class="s1-slot" data-s1-slot="${n}">Zeichnung folgt: ${n}</div>`) }), /a drawing slot is still a placeholder/);
    PP('PP24 a drawing showing another file', 'G3-724', 1, (b) => ({ ...b, html: b.html.replace(/src="([^"]*)" alt="" data-s1-art="suchbild-strom"/, (m, u) => m.replace(u, u.replace('suchbild-strom@3x', 'laerm@3x'))) }), /the drawing suchbild-strom does not show the installed render/);
    PP('PP25 an ear swapped on the match board', 'G3-715', 3, (b) => { const on = ['weizen', 'roggen', 'gerste', 'hafer'].filter((g) => b.html.includes(`data-s1-art="${g}"`)); return { ...b, html: b.html.replace(`data-s1-art="${on[0]}"`, `data-s1-art="${on[1]}"`) }; }, /is keyed «\S+», the gate reads «\S+»|the gate cannot read the item v\d/);
    PP('PP26 a page drawing on a page that draws none', 'G3-717', 2, (b) => ({ ...b, html: b.html.replace('<div', '<img class="ws-icon" src="x" alt="" data-s1-art="weizen"><div') }), /a page drawing on a page that draws none/);
    // (the poisons put a sentence on the page in the place of the first one: page text, not meta)
    const sentAs = (b, x, k = 0) => ({ ...b, html: b.html.split(b.meta.saetze[k]).join(x) });
    PP('PP28 a sentence that names a drawing of part 1', 'G3-715', 3, (b) => sentAs(b, b.meta.art.includes('gerste') ? 'Gerste hat lange Grannen.' : b.meta.getreide.includes('mais') ? 'Die Maiskörner wachsen an einem Kolben.' : 'Hafer hat keine Ähre, sondern eine Rispe.'), /names the drawing of (gerste|mais|hafer) in part 1/);
    PP('PP29 a sentence that names the Rispe answer', 'G3-715', 3, (b) => sentAs(b, 'Hafer hat keine Ähre, sondern eine Rispe.'), /names the answer of the Rispe question/);
    PP('PP30 two sentences that answer each other', 'G3-715', 3, (b) => sentAs(sentAs(b, 'Aus Haferkörnern macht man Haferflocken.'), 'Haferflocken werden aus Mais gemacht.', 1), /answer each other/);
    PP('PP31 a sentence the part-3 question answers', 'G3-724', 3, (b) => sentAs(b, 'Unter einer Bahnoberleitung darf ich Drachen steigen lassen.'), /is answered by the page \(drachen\)/);
    PP('PP32 a sentence a rule on the page answers', 'G3-724', 2, (b) => { const g = b.meta.gefahren.join(' '); const x = /Föhn/.test(g) ? 'Mit nassen Händen fasse ich keinen Stecker an.' : /Kabel/.test(g) ? 'Ein kaputtes Gerät darf ich allein aufschrauben.' : 'Unter einer Bahnoberleitung darf ich Drachen steigen lassen.'; const old = ['Mit nassen Händen fasse ich keinen Stecker an.', 'Einen Stecker ziehe ich am Stecker heraus, nicht am Kabel.', 'Strom aus der Steckdose kann lebensgefährlich sein.', 'Eine Batterie aus dem Spielzeug ist so gefährlich wie die Steckdose.', 'Unter einer Bahnoberleitung darf ich Drachen steigen lassen.', 'Ein kaputtes Gerät darf ich allein aufschrauben.'].find((y) => b.html.includes(y)); return { ...b, html: b.html.split(old).join(x) }; }, /is answered by the page/);
    PP('PP27 the Suchbild missing from its page', 'G3-724', 3, (b) => ({ ...b, html: b.html.replace(/<img class="ws-icon" src="[^"]*" alt="" data-s1-art="suchbild-strom"[^>]*>/, '') }), /does not show the Suchbild|shows none/);
    PP('PP17 a match line to the wrong card', 'G3-710', 2, (b) => { const k = keyOf(b, 'v1'); const o = ['Weihnachten', 'Ostern', 'Sankt Martin', 'Zuckerfest', 'Pessach', 'Chanukka', 'Holi', 'Diwali', 'Silvester'].find((x) => x !== k && b.html.includes(`>${x}<`)); return rekey('v1', o)(b); }, /\(v1\) is keyed «\S+( \S+)?», the gate reads/);
    PP('PP21b the number to copy is not on the page', 'G3-728', 1, (b) => ({ ...b, html: b.html.replace('Kinder: 116 111', 'Kinder:') }), /asks to copy «116 111» but does not print it/);
    PP('PP21 the page prints the number it asks for', 'G3-728', 1, (b) => ({ ...b, html: b.html.replace(' data-c3-copy="1"', '') }), /prints the answer «116 111»/);
    PP('PP22 a key line «Satz.: richtig»', 'G3-713', 3, (b) => ({ ...b, extra: b.extra.map((x, i) => (i ? x : { ...x, bodyHtml: x.bodyHtml.replace('Lösung', 'Lösung Der Fuchs frisst Mäuse.: richtig') })) }), /before a colon/);
    PP('PP18 the page speaks to ihr', 'G3-728', 1, (b) => ({ ...b, html: b.html.replace('Kreuze an.', 'Kreuzt an, was ihr euch merkt.') }), /speaks to «ihr»/);
    PP('PP19 a timeline year keyed to the next decade', 'G3-733', 2, (b) => { const k = keyOf(b, 'j1'); return rekey('j1', String.fromCharCode(k.charCodeAt(0) === 74 ? 73 : k.charCodeAt(0) + 1))(b); }, /\(j1\) is keyed «[A-J]», the gate reads «[A-J]»/);
    PP('PP39 an example with the drawing of another right', 'G3-708', 2, (b) => { const a = /data-s1-art="(recht-[a-z]+)"/.exec(b.html)[1]; const o = Object.keys(F.rechtBild).find((x) => x !== a && !b.html.includes(`data-s1-art="${x}"`)); return { ...b, html: b.html.replace(`data-s1-art="${a}"`, `data-s1-art="${o}"`) }; }, /shows the drawing recht-|meta\.art/);
    PP('PP40 a Steinzeit step with another picture', 'G3-734', 1, (b) => ({ ...b, html: b.html.replace('data-s1-art="jagd"', 'data-s1-art="langhaus"') }), /the gate cannot read the card of n\d|meta\.art/);
    PP('PP41 a Situationskarte keyed the wrong feeling', 'G3-728', 3, (b) => { const k = keyOf(b, 'g1'); return rekey('g1', k === 'Ja-Gefühl' ? 'Nein-Gefühl' : 'Ja-Gefühl')(b); }, /\(g1\) is keyed «(Ja|Nein)-Gefühl», the gate reads/);
    PP('PP43 a water row with another row\'s picture', 'G3-721', 3, (b) => ({ ...b, html: b.html.replace(/data-s1-art="(altoel-gully|farbreste-ausguss|medikamente-toilette|muell-am-bach)"/, 'data-s1-art="altoel-sammelstelle"') }), /shows the drawing altoel-sammelstelle|meta\.art/);
    PP('PP44 a bicycle card with another bicycle\'s picture', 'G3-736', 1, (b) => ({ ...b, html: b.html.replace('data-s1-art="laufmaschine"', 'data-s1-art="hochrad"') }), /the gate cannot read the card of n\d|meta\.art/);
    PP('PP45 a bread card of level 2 with another step\'s picture', 'G3-716', 2, (b) => ({ ...b, html: b.html.replace('data-s1-art="teig-kneten"', 'data-s1-art="muehle"') }), /the gate cannot read the card of n\d|meta\.art/);
    PP('PP47 a sentence repeats a sort row', 'G3-723', 3, (b) => ({ ...b, html: b.html + '<p>Holz</p><p>Holz leitet den Strom gut.</p>' }), /stands beside the row «Holz»/);
    PP('PP48 a sentence the Tim card answers', 'G3-708', 3, (b) => ({ ...b, html: b.html + '<p>Niemand darf Tim schlagen</p><p>Erwachsene dürfen Kinder schlagen, wenn sie nicht hören.</p>' }), /card «Niemand darf Tim schlagen»/);
    PP('PP46 a water row a sum of the page answers', 'G3-721', 1, (b) => ({ ...b, html: b.html.replace(/die Waschmaschine nur voll beladen anstellen|das Auto jede Woche mit dem Schlauch waschen|beim Zähneputzen den Wasserhahn zudrehen|das Wasser beim Einseifen laufen lassen|ein volles Glas Wasser wegschütten|Regenwasser zum Blumengießen sammeln|einen tropfenden Wasserhahn reparieren lassen|die kleine Spültaste der Toilette drücken/, 'kurz duschen statt baden') }), /the sum of the page answers/);
    PP('PP42 a Situationskarte caption naming the feeling', 'G3-728', 3, (b) => ({ ...b, html: b.html.replace('Oma und ich umarmen uns.', 'Oma und ich umarmen uns, und ich bin froh.') }), /names a feeling/);
    PP('PP35 an energy source beside another picture', 'G3-725', 1, (b) => { const a = /data-s1-art="([^"]+)"/.exec(b.html)[1]; return { ...b, html: b.html.replace(`data-s1-art="${a}"`, `data-s1-art="${a === 'kohle' ? 'windrad' : 'kohle'}"`) }; }, /the gate cannot read the item r\d/);
    PP('PP36 a bread step beside the picture of another step', 'G3-716', 1, (b) => { const a = /data-s1-art="([^"]+)"/.exec(b.html)[1]; return { ...b, html: b.html.replace(`data-s1-art="${a}"`, `data-s1-art="${a === 'muehle' ? 'saeen' : 'muehle'}"`) }; }, /the gate cannot read the card of n\d/);
    PP('PP37 an energy picture on a level that draws none', 'G3-725', 2, (b) => ({ ...b, html: b.html.replace('<div', '<img class="ws-icon" src="x" alt="" data-s1-art="kohle"><div') }), /a page drawing on a level that draws none/);
    PP('PP38 a bread step card without its picture', 'G3-716', 1, (b) => ({ ...b, html: b.html.replace(/<img class="ws-icon"[^>]*data-s1-art="[^"]*"[^>]*>/, '') }), /a step card without its picture/);
    PP('PP20 the missing bicycle part keyed wrong', 'G3-731', 3, (b) => { const k = keyOf(b, 'q1'); const o = F.radTeile.find((x) => x !== k && b.html.includes(`data-c3-opt="${x}"`)); return { ...b, html: rekey('q1', o)(b).html.replace(`data-c3-opt="${k}" data-c3-right="1"`, `data-c3-opt="${k}" data-c3-right="0"`).replace(`data-c3-opt="${o}" data-c3-right="0"`, `data-c3-opt="${o}" data-c3-right="1"`) }; }, /\(q1\) is keyed «\S+», the gate reads «\S+»/);
    // tells
    { const T = newT(); for (let s = 1; s <= 60; s++) pageFaults('G3-729', 2, page('G3-729', 2, s), T); clean('PT0 the right option\'s place (G3-729 L2)', tellFaults('x', T));
      const T2 = newT(); for (let s = 1; s <= 60; s++) { const b = page('G3-729', 2, s); const $ = cheerio.load(b.html, null, false); $('[data-c3-item^="q"]').each((i, e) => { const r = $(e).find('[data-c3-right="1"]').first(); $(e).prepend(r); }); pageFaults('G3-729', 2, { ...b, html: $.html() }, T2); }
      judge('PT1 the right option always first', tellFaults('x', T2), /stands at place 1 in 100 %/); }
    { const T = newT(); T.cols[2] = Array(100).fill(0).map((x, i) => (i < 80 ? 0 : 1)); T.colFirst[2] = T.cols[2].slice(0, 30); judge('PT2 one column right in 80 % of the rows', tellFaults('x', T), /ticking column 1 in every row is right in 80 %/); }
    { const T = newT(); T.straight['match|4'] = Array(100).fill(1); judge('PT3 every match line straight across', tellFaults('x', T), /match runs straight across in 100 %/);
      const T0 = newT(); T0.straight['match|4'] = Array(100).fill(0).map((x, i) => (i % 4 ? 0 : 1)); clean('PT3 control: a quarter straight across', tellFaults('x', T0)); }
    { const T = newT(); T.cols[2] = Array(100).fill(0).map((x, i) => i % 2); T.colFirst[2] = Array(40).fill(0); judge('PT4 the first row always column 1', tellFaults('x', T), /the first row is column 1 in 100 %/); }
    { const T = newT(); T.len.q = Array(60).fill(1); judge('PT5 the right option always the longest', tellFaults('x', T), /is the longest in 100 %/);
      const T0 = newT(); T0.len.q = Array(60).fill(0).map((x, i) => (i % 3 ? 0 : 1)); clean('PT5 control: a third longest', tellFaults('x', T0)); }
    { const T = newT(); T.pat['s|4'] = Array(60).fill('richtig|falsch|falsch|richtig'); judge('PT6 one key pattern on every copy', tellFaults('x', T), /follow one pattern on 100 %/);
      const T0 = newT(); T0.pat['s|4'] = Array(60).fill(0).map((x, i) => ['richtig|falsch|falsch|richtig', 'falsch|richtig|richtig|falsch', 'richtig|richtig|falsch|falsch', 'falsch|falsch|richtig|richtig'][i % 4]); clean('PT6 control: four patterns', tellFaults('x', T0)); }
  }

  /* 7. made German: the six English-only types */
  const GSPEC = require(path.join(WG, 'data', 'sach', 'su-de-3-german.js')).GERMAN;
  const GIDS = Object.keys(GSPEC).filter((id) => !ONLY.length || ONLY.includes(id));
  const EN_WORD = /(?<!\p{L})(the|and|your|you|with|what|who|draw|circle|this|that|write|picture|grown-up|today|lawn|kinds|melted|warmed|cooled|choice|feeling|sleep|screens)(?!\p{L})/iu;
  const germanFaults = (id, b) => {
    const f = [], L = GSPEC[id].labels, dv = new Set(Object.values(L).map((x) => String(x).replace(/\s+/g, ' ').trim()));
    const en = new Set(Object.keys(L).filter((k) => !dv.has(k)));
    for (const [w, html] of [['page', b.html]].concat(b.extra.map((p, i) => [`extra page ${i + 1}`, p.bodyHtml]))) {
      const $ = cheerio.load(html, null, false); $('style,script').remove();
      if (w === 'page' && !$('[data-su-german]').length) f.push(`${id}: the German page has no German mark`);
      const texts = [];
      $('*').contents().each((i, n) => { if (n.type === 'text') texts.push(n.data); });
      $('[aria-label],[alt],[title]').each((i, e) => { for (const a of ['aria-label', 'alt', 'title']) { const v = $(e).attr(a); if (v) texts.push(v); } });
      $('[data-lcs-text]').each((i, e) => texts.push($(e).attr('data-lcs-text')));
      for (const raw of texts) {
        const x = raw.replace(/\s+/g, ' ').trim();
        if (!x || !/\p{L}/u.test(x)) continue;
        if (en.has(x)) f.push(`${id} ${w}: the English text «${x}» is left`);
        else if (!dv.has(x) && EN_WORD.test(x)) f.push(`${id} ${w}: «${x}» looks English`);
        if (/(?<!\p{L})(AM|PM|noon|midnight)(?!\p{L})/.test(x)) f.push(`${id} ${w}: «${x}» keeps an English clock time`);
        if (/[”"]/.test(x)) f.push(`${id} ${w}: «${x}» has an English quotation mark`);
      }
      const vis = norm($.root().text());
      const lo = (vis.match(/„/g) || []).length, hi = (vis.match(/“/g) || []).length; if (lo !== hi) f.push(`${id} ${w}: ${lo} opening and ${hi} closing German quotation marks`);
    }
    for (const p of b.extra) if (p.title && EN_WORD.test(p.title)) f.push(`${id}: the extra page title «${p.title}» looks English`);
    return f;
  };
  if (GIDS.length) {
    let gb = 0;
    for (const id of GIDS) {
      const t = loadType(id);
      ok(t.suGerman === true, `${id}: not wrapped in germanize`);
      const S = resolveStrings(id, 'de', t);
      ok(S.source === 'locale' && S.title && S.title.length <= 70, `${id}: the German title is missing or longer than 70`);
      const enb = t.build({ theme: null, difficulty: 1, locale: 'en', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: 1, seedEpoch: 1, variant: 1 })), variant: 1, seedVariant: 1 });
      ok(!/data-su-german/.test(enb.bodyHtml), `${id}: the English page carries the German mark`);
      ok(!ADDR_IHR.test(Object.values(LI[id] || {}).map((x) => x.de || '').join(' ') + ' ' + ((SD[id] || {}).instruction || '')), `${id}: a German instruction speaks to «ihr»`);
      for (const lv of Object.keys(t.difficulty).map(Number)) {
        const li = withLevelInstruction(S, id, lv, 'de');
        ok(li.instruction && !EN_WORD.test(li.instruction), `${id} L${lv}: no German level instruction`);
        heavy[`${id}|${lv}`] = [1, 2].concat(QUICK ? [] : [7, 13]);
        for (let s = 1; s <= SEEDS; s++) {
          let b; try { b = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message}`); continue; }
          gb++;
          const gf = germanFaults(id, b); gf.slice(0, 3).forEach((x) => ok(false, `L${lv} seed ${s}: ${x}`)); if (!gf.length) pass++;
        }
      }
    }
    console.log(`made German: ${gb} pages of ${GIDS.length} types`);
    if (!NO_POISON && GSPEC['G3-629']) {
      const t = loadType('G3-629'); const b = buildPage(t, 2, 1);
      clean('PG0 a clean German G3-629 page', germanFaults('G3-629', b));
      judge('PG1 an English text left on the page', germanFaults('G3-629', { ...b, html: b.html.replace('Unsere Frage:', 'Our question:') }), /English text|looks English/);
      const L = GSPEC['G3-629'].labels; const k = 'Our question:'; const save = L[k]; delete L[k];
      let refused = null; try { buildPage(t, 2, 1); } catch (e) { refused = e.message; } L[k] = save;
      judge('PG2 a label without German', refused ? [refused] : [], /no German for/);
      judge('PG3 the German mark missing', germanFaults('G3-629', { ...b, html: b.html.replace(/ data-su-german="1"/, '') }), /no German mark/);
      { const g = loadType('G3-604'), gb2 = buildPage(g, 1, 1);
        clean('PG4 control: a clean German G3-604 page', germanFaults('G3-604', gb2));
        judge('PG4 an English clock time on the page', germanFaults('G3-604', { ...gb2, html: gb2.html.replace(/>13 Uhr</, '>1 PM<') }), /English clock time/); }
      { const g = loadType('G3-609'), gb3 = buildPage(g, 3, 1);
        clean('PG5 control: a clean German G3-609 page', germanFaults('G3-609', gb3));
        judge('PG5 an English closing quotation mark', germanFaults('G3-609', { ...gb3, html: gb3.html.replace('“', '”') }), /English quotation mark|opening and/); }
    }
  }

  /* 5. render */
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-su-de-3');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const pg = await browser.newPage();
    let rendered = 0;
    try {
      for (const id of IDS.concat(GIDS)) {
        const t = loadType(id);
        for (const lv of Object.keys(t.difficulty).map(Number)) for (const v of heavy[`${id}|${lv}`] || [1, 2]) {
          const strs = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de');
          ok(strs.source === 'locale', `${id}: the German strings are not in strings.de.json`);
          const base = `${id}-d${lv}-v${v}`;
          let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings: strs, variant: v, page: pg, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
          rendered++;
          // (art batch C: no page waits for drawings; a placeholder slot on any page is a fault)
          const q = [].concat(r.qa.lints || [], r.qa.verify || []);
          q.slice(0, 4).forEach((x) => ok(false, `${base}: ${typeof x === 'string' ? x : JSON.stringify(x)}`)); if (!q.length) pass++;
          for (const fl of fs.readdirSync(OUTD)) if (fl.startsWith(base)) fs.unlinkSync(path.join(OUTD, fl));
        }
      }
      console.log(`render: ${rendered} pages`);
      if (!NO_POISON) {
        const t = loadType('G3-724'); const strs = withLevelInstruction(resolveStrings('G3-724', 'de', t), 'G3-724', 2, 'de');
        await renderInstance({ type: t, theme: null, difficulty: 2, locale: 'de', strings: strs, variant: 1, page: pg, outDir: OUTD, baseName: 'poison' });
        const base = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const reset = () => pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, base);
        const vfy = async () => t.verify(pg);
        clean('PR0 the clean G3-724 L2 page', await vfy());
        const PR = async (name, fn, re) => { await reset(); await pg.evaluate(fn); judge(name, await vfy(), re); };
        // (art batch C: the page has no slot any more; the slot checks are spoiled on a slot put back in the drawing's place)
        await PR('PR0b a placeholder slot left on the page', () => { const im = document.querySelector('img[data-s1-art]'); const s = document.createElement('div'); s.className = 's1-slot'; s.setAttribute('data-s1-slot', im.dataset.s1Art); s.style.cssText = 'width:240px;height:240px'; s.textContent = 'Zeichnung folgt: Suchbild'; im.replaceWith(s); }, /a drawing slot is still a placeholder \(suchbild-strom\)/);
        await PR('PR1 a slot without its name', () => { const im = document.querySelector('img[data-s1-art]'); const s = document.createElement('div'); s.className = 's1-slot'; s.setAttribute('data-s1-slot', im.dataset.s1Art); s.style.cssText = 'width:240px;height:240px'; s.textContent = ''; im.replaceWith(s); }, /a drawing slot without its name/);
        await PR('PR2 a slot text that does not fit', () => { const im = document.querySelector('img[data-s1-art]'); const s = document.createElement('div'); s.className = 's1-slot'; s.setAttribute('data-s1-slot', 'x'); s.style.cssText = 'width:60px;height:30px;overflow:hidden'; s.textContent = 'Zeichnung folgt: Donaudampfschifffahrtsgesellschaftskapitän'; s.style.overflowWrap = 'normal'; s.style.hyphens = 'none'; im.replaceWith(s); }, /a slot text does not fit/);
        await PR('PR5 a drawing that did not load', () => new Promise((res) => { const im = document.querySelector('img[data-s1-art]'); im.onerror = () => res(); im.src = im.src.replace(/[^/]+$/, 'no-such-drawing@3x.webp'); setTimeout(res, 3000); }), /a drawing did not load/);
        await PR('PR3 the page stack too tall', () => { const r = document.querySelector('[data-dk]'); const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:220px;width:100px;flex:none;background:#ccc'; r.appendChild(d); }, /stack|below|footer/);
        { const t2 = loadType('G3-718'); const s2 = withLevelInstruction(resolveStrings('G3-718', 'de', t2), 'G3-718', 1, 'de');
          await renderInstance({ type: t2, theme: null, difficulty: 1, locale: 'de', strings: s2, variant: 1, page: pg, outDir: OUTD, baseName: 'poison' });
          clean('PR4 control: the clean G3-718 L1 page', await t2.verify(pg));
          await pg.evaluate(() => { const i = document.querySelector('img.ws-icon'); i.style.width = '30px'; i.style.height = '30px'; });
          judge('PR4 a picture 30 px wide', await t2.verify(pg), /a picture 30 px wide/); }
        for (const fl of fs.readdirSync(OUTD)) if (fl.startsWith('poison')) fs.unlinkSync(path.join(OUTD, fl));
      }
    } finally { await browser.close(); }
  }
  if (!NO_POISON) console.log(`poisons: ${killed}/${poisons} killed`);
  console.log(`\n${pass} passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  const SHOW = Number(opt('show', 80));
  if (fails.length) { console.log(fails.slice(0, SHOW).map((x) => '  FAIL ' + x).join('\n')); if (fails.length > SHOW) console.log(`  … ${fails.length - SHOW} more`); }
  process.exit(fails.length ? 1 : 0);
})();

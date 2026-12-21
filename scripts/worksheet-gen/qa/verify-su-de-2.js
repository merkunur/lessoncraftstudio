#!/usr/bin/env node
/**
 * verify-su-de-2.js — the gate of Batch SU-2 (German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-08):
 * G2-676 … G2-702 (types/_shared/su-de-2*.js, data/sach/su-de-2.js) and the eight English-only types made German
 * (data/sach/su-de-2-german.js).
 *
 *   node qa/verify-su-de-2.js [--seeds=400] [--quick] [--no-render] [--sweep=N] [--only=G2-676,...] [--no-poison]
 *
 * Sections:
 *   1  registry  27 types, German only, title <= 70, an en + de instruction per level, three different levels,
 *                American spelling in English, du (never ihr) in German, levelSetWords, the copies of a level differ
 *   2  bank      every library picture exists, is colour and not refused; no drawing slot is left (art batch B,
 *                2026-12-08: every page drawing { art } is an installed, locked drawing sachunterricht/<noun> of the
 *                colour-art overlay whose render on disk is the one installed, and shows what the GATE'S OWN table says
 *                it shows: its word, an ad that can or cannot be true, a poisonous plant, a building's material); every fact of the bank against the GATE'S OWN fact table (prices, coins, fire, 112/110,
 *                GHS signs, light sources, what dissolves, food chains, fields of work …), written here and never read
 *                from the bank; no choice question whose right answer is the longest option; the Schulhof plan's
 *                number discs each sit nearer their own thing than any other thing
 *   3  pages     SEEDS pages a level: every item has a key; an item with options has ONE right option and it is the
 *                key; every key against what the gate reads off the page (the coins in a purse, the plan's door and
 *                windows, the numbers on the Schulhof plan, the drawing on a picture card) and its own fact table; an
 *                order is a permutation; a page drawing shows the installed overlay render; no slot; meta.art is the
 *                page's drawings; no placeholder, no French quotation marks, no space before
 *                punctuation, a teacher's page
 *   4  tells     over all SEEDS pages of a level: the right option's place, a column ticked "always", the first row's
 *                key, a match line or an order card that sits straight across, the right option the longest one, the
 *                same key pattern on most copies; threshold max(0.12, 3.5·sqrt(p(1-p)/n))
 *   5  render    the heaviest pages of each level and copies 1 and 2 through the real print pipeline: every lint and
 *                the type's own verify (stack 620-740, fit, pictures >= 48 px, slots named and fitting)
 *   6  poisons   every check spoiled once, each must fail with its own message; each against a clean control
 *   7  German    the eight English-only types made German: SEEDS German pages a level never refuse, carry the German
 *                mark, keep no English text; German title <= 70 and a German instruction per level; the English page
 *                carries no German mark; G3-585 shows no penny (a 1/2/5-cent coin is magnetic in the euro area)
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
const B0 = require(path.join(WG, 'data', 'sach', 'su-de-2.js'));
const ART = require(path.join(WG, 'types', '_shared', 'su-de-2-art.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const SEEDS = Number(opt('seeds', QUICK ? 60 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 2 : 6));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const MODE = {
  'G2-676': 'geld', 'G2-677': 'medien', 'G2-678': 'grundriss', 'G2-679': 'ort', 'G2-680': 'bus', 'G2-681': 'parcours',
  'G2-682': 'luft', 'G2-683': 'wetter', 'G2-684': 'feuer', 'G2-685': 'brand', 'G2-686': 'notruf', 'G2-687': 'berufe',
  'G2-688': 'licht', 'G2-689': 'schatten', 'G2-690': 'wasser', 'G2-691': 'loesen', 'G2-692': 'gefahr', 'G2-693': 'muell',
  'G2-694': 'energie', 'G2-695': 'schulhof', 'G2-696': 'wiese', 'G2-697': 'tiere2', 'G2-698': 'kette', 'G2-699': 'werkzeug',
  'G2-700': 'turm', 'G2-701': 'fahrzeug', 'G2-702': 'bauen',
};
// (art batch B, 2026-12-08: no mode waits for drawings any more; a slot on any page is a drawing missing)
const WAITS = new Set([]);
/** the modes that draw page drawings (art batch B) */
const ART_MODES = new Set(['medien', 'ort', 'parcours', 'loesen', 'muell', 'wiese', 'bauen', 'feuer']);
/** the levels whose sort must not tell its column by a picture (art wiring 2026-12-08) */
const PIC_BALANCE = { feuer: [2] };
const CA = require(path.join(WG, 'lib', 'colour-art.js'));
const ART_THEME = 'sachunterricht';
const sha1f = (f) => crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex');
const ART_LOCK = JSON.parse(fs.readFileSync(path.join(WG, '..', '..', 'docs', 'makers', 'art-lock-colour.json'), 'utf8'));
/** the faults of one page drawing token: installed as a page drawing, locked, its 512 render on disk the one installed */
const _artOk = new Map();
function artFaults(noun) {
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
/** levels whose content is the same on every copy except the order (all of a small bank shown): fewer distinct pages */
const minDistinct = () => 6;

let pass = 0;
const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const norm = (s) => String(s).replace(/­/g, '').replace(/[\s⁠]+/g, ' ').trim();
const esc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** a whole word (Unicode letters; \b is ASCII-only) */
const hasWord = (s, w) => new RegExp(`(?<!\\p{L})${esc(w)}(?!\\p{L})`, 'u').test(s);
const inFonts = (ch) => { const c = ch.codePointAt(0); return c <= 0x24f || (c >= 0x2000 && c <= 0x206f) || [0x2192, 0x20ac].includes(c); };
const SPACE_PUNCT = /\s[.,!?;:](?!\d)/;
const FIXED_ORDER = [['ja', 'nein'], ['richtig', 'falsch'], ['kann stimmen', 'stimmt nicht']];
const R = 'richtig', X = 'falsch';

/* ================================================================ the gate's own facts (never read from the bank) */
const F = {
  money: { 'muenze-1eur': 1, 'muenze-2eur': 2, 'schein-5': 5, 'schein-10': 10, 'schein-20': 20 },
  // the shop's prices in whole euros (Klasse 2 Kaufladen) and what a child needs or wishes for
  price: { 'Brötchen': 1, Apfel: 1, 'Äpfel': 1, Milch: 2, 'Flasche Milch': 2, 'Flaschen Milch': 2, Wasser: 1, 'Flasche Wasser': 1, 'Flaschen Wasser': 1, 'Teddybär': 4, 'Teddybären': 4, Ball: 3, 'Bälle': 3, Drachen: 4, Schokolade: 2, 'Tafel Schokolade': 2, 'Tafeln Schokolade': 2, Heft: 2, Hefte: 2 },
  need: { 'Brötchen': 'brauche ich', Apfel: 'brauche ich', Milch: 'brauche ich', Wasser: 'brauche ich', 'Teddybär': 'wünsche ich mir', Ball: 'wünsche ich mir', Drachen: 'wünsche ich mir', Schokolade: 'wünsche ich mir' },
  // every true-or-false sentence of the batch, judged here
  sent: [
    [/100 Cent sind 1 Euro/, R], [/Zwei 50-Cent-Stücke sind zusammen 1 Euro/, R], [/2-Euro-Stück ist mehr wert als ein 5-Euro-Schein/, X], [/20-Cent-Stück ist mehr wert als ein 1-Euro-Stück/, X], [/Fünf 1-Euro-Stücke sind so viel wert wie ein 5-Euro-Schein/, R], [/10-Euro-Schein ist weniger wert als ein 5-Euro-Schein/, X],
    [/Werbung will, dass wir etwas kaufen/, R], [/immer alles wahr/, X], [/schöner, als sie sind/, R], [/im Fernsehen gezeigt wird, stimmt immer/, X], [/Internet gibt es auch Werbung/, R], [/muss es kaufen/, X],
    [/drängle ich nicht/, R], [/halte ich mich fest, wenn ich stehe/, R], [/direkt vor dem Bus über die Straße/, X], [/renne zum Bus/, X], [/Schulranzen nehme ich im Bus ab/, R], [/Hinter dem stehenden Bus/, X],
    [/Roller fahre ich auf dem Gehweg/, R], [/Helm schützt meinen Kopf/, R], [/Bremse über dem Hinterrad/, R], [/zwischen den Autos auf der Straße/, X], [/nur auf meine Füße/, X], [/abbiege, schaue ich über die Schulter/, R], [/Engstelle fahre ich so schnell ich kann/, X],
    [/^Luft braucht Platz/, R], [/leere Flasche ist voll Luft/, R], [/Luft kann man nicht spüren/, X], [/Luftblasen steigen im Wasser nach oben/, R], [/^Luft ist nichts/, X],
    [/Gewitter gehe ich in ein Haus oder in ein Auto/, R], [/Gewitter stelle ich mich nicht unter einen einzelnen Baum/, R], [/Hitze trinke ich viel Wasser/, R], [/Hitze spiele ich mittags im Schatten/, R], [/Glätte gehe ich langsam/, R], [/Glätte halte ich mich am Geländer/, R],
    [/Gewitter stelle ich mich unter einen großen Baum/, X], [/Hitze trinke ich nur ganz wenig/, X], [/Glatteis renne ich schnell/, X], [/Gewitter gehe ich im See baden/, X],
    [/Kerze nur an, wenn ein Erwachsener dabei ist/, R], [/Lange Haare binde ich zusammen/, R], [/brennende Kerze darf ich allein lassen/, X], [/Streichhölzer sind ein gutes Spielzeug/, X], [/Ärmel halte ich von der Flamme weg/, R], [/verstecke ich mich unter dem Bett/, X],
    [/Alarm nehme ich meinen Schulranzen mit/, X], [/laufe zurück, um meine Jacke/, X], [/bleibe bei meiner Klasse/, R], [/Sammelstelle zählt die Lehrerin/, R], [/Probealarm rennen und schubsen/, X], [/grüne Schild zeigt den Weg nach draußen/, R],
    [/Notruf 112 kann man kostenlos/, R], [/Notruf lege ich sofort auf/, X], [/Kopf in den Nacken/, X], [/sage zuerst, wo es passiert ist/, R], [/Notruf wähle ich auch zum Spaß/, X], [/bleibe ruhig und spreche deutlich/, R],
    [/Sonne wärmt die Erde/, R], [/Mond leuchtet selbst/, X], [/nie direkt in die Sonne/, R], [/Sonne dreht sich um die Erde/, X], [/Spiegel wirft Licht zurück/, R], [/Ohne Sonne gäbe es keine Pflanzen/, R],
    [/Seite, die von der Lampe weg zeigt/, R], [/Je näher ein Ding an der Lampe ist, desto größer/, R], [/Ohne Licht gibt es keinen Schatten/, R], [/Mittags ist mein Schatten am längsten/, X], [/immer zwischen Lampe und Ding/, X], [/Morgens ist mein Schatten lang/, R],
    [/Wasser fließt nach unten/, R], [/Wasser hat eine feste Form/, X], [/Gefrierfach wird Wasser zu Eis/, R], [/in der Hand festhalten wie einen Stein/, X], [/Wasser kann man umfüllen/, R], [/Schwamm saugt Wasser auf/, R],
    [/Putzmittel fülle ich nie in eine Trinkflasche/, R], [/rieche an jeder Flasche/, X], [/Giftiges geschluckt habe, sage ich es sofort/, R], [/Totenkopf darf ich öffnen/, X], [/hoch oben oder in einem verschlossenen Schrank/, R], [/wie Saft aussieht, kann ich immer trinken/, X],
    [/Brotdose kann ich jeden Tag wieder/, R], [/Saftpäckchen ist nach dem Trinken Müll/, R], [/Trinkflasche werfe ich nach einem Tag weg/, X], [/Stofftasche einkaufen spart Müll/, R], [/neue Plastiktüte spart Müll/, X],
    [/ganz auszuschalten spart mehr Strom/, R], [/Zähneputzen lasse ich das Wasser laufen/, X], [/Duschen braucht meist weniger Wasser/, R], [/tropfender Wasserhahn verschwendet/, R], [/Licht brennen lassen spart Strom/, X],
    [/Beet trampeln wir nicht/, R], [/Müll werfe ich in den Mülleimer/, R], [/Klettergerüst schubse ich/, X], [/gießen die Blumen im Beet/, R], [/Baum reiße ich Äste ab/, X],
    [/Löwenzahn wird zur Pusteblume/, R], [/Hahnenfuß darf man essen/, X], [/Klee hat meist drei Blätter/, R], [/Spitzwegerich hat lange, schmale/, R], [/Herbstzeitlose kann man pflücken/, X], [/Gänseblümchen hat eine gelbe Mitte/, R],
    [/Anfang einer Nahrungskette steht eine Pflanze/, R], [/„Salat → Schnecke“ heißt der Pfeil: wird gefressen von/, R], [/Schnecke frisst den Igel/, X], [/Maus frisst Eicheln/, R], [/Gras frisst die Heuschrecke/, X],
    [/Hämmern schaue ich auf den Nagel/, R], [/Schraubendreher schlage ich Nägel/, X], [/säge nur, wenn ein Erwachsener dabei/, R], [/Sägezähne zum anderen Kind zeigen/, X], [/renne mit der offenen Schere/, X],
    [/breite Grundfläche macht den Turm stabiler/, R], [/Versetzte Steine halten besser/, R], [/stabiler, wenn die Grundfläche ganz klein/, X], [/Schwere Steine gehören unten/, R], [/schmaler, hoher Turm fällt beim Wackeln nie um/, X],
    [/fairen Test ändere ich nur eine Sache/, R], [/eckigen Rädern rollt gut/, X], [/höheren Rampe rollt das Auto meist weiter/, R], [/Rollweite immer von derselben Stelle/, R], [/zwei Dinge auf einmal ändere, weiß ich/, X],
  ],
  // every choice question of the batch and its one right answer
  chooseQ: [
    [/Gewitter am sichersten/, 'im Haus'], [/bei einer Dienstleistung/, /stellt aber nichts her/], [/Was bedeutet der Pfeil/, 'wird gefressen von'],
    [/giftige Pflanze siehst/, 'nicht anfassen und nicht essen'], [/aus dem Bus gestiegen bist/, /Bus weggefahren ist/], [/beim Probealarm mit/, 'nichts'],
    [/Glas über eine brennende Kerze/, 'Die Flamme geht aus.'], [/Warum wird es Nacht/, /Erde dreht sich/], [/einmal ganz gedreht/, 'einen Tag'],
    [/gleiche Wasser ist im Glas/, /Form des Gefäßes/], [/Tropfen fällt auf Butterbrotpapier/, /runder Tropfen/], [/Salz aus dem Salzwasser/, /verdunsten/],
    [/Öl, wenn du es in Wasser/, 'Es schwimmt oben.'], [/leere Saftkarton/, 'in die Gelbe Tonne'], [/Wie sparst du Strom/, /Licht aus/], [/Wie sparst du Wasser/, /Wasserhahn zu/],
    [/Beine hat ein Insekt/, '6'], [/Beine hat eine Spinne/, '8'], [/Lena ändert die Rampe und die Räder/, 'nein'], [/Tom ändert nur die Rampe/, 'ja'],
    [/Wie trägst du eine Schere/, /geschlossen, mit der Spitze nach unten/], [/Werkzeug nach der Arbeit/, /an seinen Platz zurück/], [/bevor du ein Brett sägst/, /fest ein/],
    [/wenn es brennt/, '112'], [/schwer verletzt/, '112'], [/Polizei brauchst/, '110'],
  ],
  wetter: [[/Haus oder in ein Auto|einzelnen Baum|nicht schwimmen, wenn es blitzt/, 'Gewitter'], [/viel Wasser|mittags im Schatten|Sonnencreme/, 'Hitze'], [/kleinen Schritten|Geländer|Eisfläche/, 'Glätte']],
  feuer: [[/Kerze gibt uns Licht|Kamin wärmt|grillen wir|kochen wir/, 'hilft uns'], [/am Vorhang|allein mit Streichhölzern|niemand ist im Zimmer|Feuerzeug in der Hand/, 'ist gefährlich']],
  /** the one sentence each fire picture shows (art wiring 2026-12-08): a picture beside another sentence is a fault */
  feuerBild: { 'christmas/candle': /Kerze gibt uns Licht/, 'around the house/fireplace': /Kamin wärmt/, 'camping/campfire': /grillen wir/, 'kerze-am-vorhang': /am Vorhang/, streichhoelzer: /allein mit Streichhölzern/, feuerzeug: /Feuerzeug in der Hand/ },
  feld: [[/Autofabrik|in einer Fabrik/, 'Industrie'], [/melkt|erntet/, 'Landwirtschaft'], [/Heizung|streicht die Wände/, 'Handwerk'], [/verkauft im Laden|fährt den Bus/, 'Dienstleistung']],
  feldPic: { 'occupations/baker': 'Handwerk', 'occupations/carpenter': 'Handwerk', 'occupations/mechanic': 'Handwerk', 'occupations/farmer': 'Landwirtschaft', 'occupations/doctor': 'Dienstleistung', 'occupations/teacher': 'Dienstleistung', 'occupations/nurse': 'Dienstleistung' },
  berufTut: { 'occupations/baker': /Brot/, 'occupations/carpenter': /Dächer aus Holz/, 'occupations/mechanic': /Autos/, 'occupations/farmer': /Getreide/, 'occupations/doctor': /untersucht/, 'occupations/teacher': /unterrichtet/, 'occupations/nurse': /Verbände/ },
  licht: { 'weather/sun': 1, 'around the house/lamp': 1, 'christmas/candle': 1, 'camping/flashlight': 1, 'camping/campfire': 1, 'space/moon': 0, 'around the house/mirror': 0, 'classroom/book': 0, 'toys/ball': 0 },
  saugt: { 'kitchen tools/sponge': 1, 'hospital/tissue': 1, 'around the house/plate': 0, 'kitchen tools/glass': 0, 'weather/umbrella': 0, 'weather/raincoat': 0 },
  loest: { 'kitchen tools/salt_shaker': 1, zucker: 1, 'summer/sand': 0, 'At the Supermarket/oil': 0, 'At the Supermarket/rice': 0, 'camping/rock': 0 },
  trinken: { 'flasche-wasser': 1, 'flasche-saft': 1, 'flasche-tee': 1, 'breakfast/milk': 1, 'flasche-ausrufezeichen': 0, 'flasche-flamme': 0, 'flasche-totenkopf': 0 },
  ghs: { 'ghs-flamme': /brennen/, 'ghs-totenkopf': /giftig/, 'ghs-ausrufezeichen': /Haut/ },
  muell: { brotdose: 1, trinkflasche: 1, aluminiumrulle: 0, plastikbeutel: 0, 'At the Supermarket/juice': 0, 'beach/juice_box': 0 },
  strom: { 'around the house/television': 'braucht Strom', 'around the house/computer': 'braucht Strom', 'around the house/fridge': 'braucht Strom', 'around the house/toaster': 'braucht Strom', 'around the house/lamp': 'braucht Strom', 'around the house/vacuum_cleaner': 'braucht Strom', 'around the house/faucet': 'braucht Wasser', 'around the house/bathtub': 'braucht Wasser', 'around the house/toilet': 'braucht Wasser', 'around the house/sink': 'braucht Wasser' },
  insekt: { 'forest creatures/bee': 1, 'forest creatures/ladybug': 1, 'forest creatures/butterfly': 1, 'forest creatures/ant': 1, 'forest creatures/grasshopper': 1, 'forest creatures/spider': 0, 'forest creatures/snail': 0, 'forest creatures/earthworm': 0, 'forest creatures/hedgehog': 0, 'forest creatures/mouse': 0 },
  riddle: [[/Stacheln/, 'Igel'], [/Haus auf dem Rücken/, 'Schnecke'], [/schwarze Punkte/, 'Marienkäfer'], [/keine Beine/, 'Regenwurm'], [/Honig/, 'Biene'], [/orangerote Brust/, 'Rotkehlchen'], [/acht Beine/, 'Spinne'], [/springe weit/, 'Heuschrecke']],
  // the rank in a food chain (a plant first)
  chain: { Salat: 1, Eichel: 1, Gras: 1, Schnecke: 2, Maus: 2, Heuschrecke: 2, Igel: 3, Eule: 3, Rotkehlchen: 3, Katze: 4 },
  tool: { 'tools/handsaw': /säg|teilt man ein Brett/, 'tools/hammer': /Nagel|nageln/, 'tools/screwdriver': /[Ss]chraube/, 'classroom/scissors': /schneid/, 'tools/tape_measure': /mess|misst/, 'tools/spirit_level': /prüf/ },
  medium: { 'classroom/book': 'Buch', 'classroom/tablet': 'Tablet', 'around the house/television': 'Fernsehen', hoerspiel: 'Hörspiel' },
  ad: { 'werbung-schuhe': 'stimmt nicht', 'werbung-riegel': 'stimmt nicht', 'werbung-saft': 'kann stimmen', 'werbung-spielzeug': 'kann stimmen' },
  legend: { 'legende-tisch': 'Tisch', 'legende-stuhl': 'Stuhl', 'legende-tafel': 'Tafel', 'legende-schrank': 'Schrank', 'legende-tuer': 'Tür', 'legende-fenster': 'Fenster', 'legende-pult': 'Pult' },
  bus: [[/Haltestelle mit Abstand/, 1], [/steige ein/, 2], [/setze mich hin/, 3], [/steige aus/, 4], [/über die Straße, wo ich alles/, 5]],
  alarm: [[/lasse alles liegen/, 1], [/in einer Reihe/, 2], [/grünen Schild/, 3], [/Sammelstelle/, 4]],
  brandName: { rauchmelder: 'Rauchmelder', feuerloescher: 'Feuerlöscher', notausgang: 'Notausgang', sammelstelle: 'Sammelstelle' },
  brandTut: { rauchmelder: /Rauch/, feuerloescher: /Feuerlöscher hängt/, notausgang: /Weg nach draußen/, sammelstelle: /treffen/ },
  hilfe: [[/Knie aufgeschürft/, /Pflaster/], [/Nasenbluten/, /nach vorn beugen/], [/Beule/, /kühlen/]],
  fuenfW: [[/^Wo ist es passiert/, /Gartenstraße/], [/^Was ist passiert/, /Klettergerüst/], [/Wie viele sind verletzt/, /^Ein Kind\.$/], [/Welche Verletzungen/, /Bein/], [/Rückfragen/, /lege erst auf/]],
  luft: { 'luft-glas': 'Es bleibt trocken.', 'luft-ballon': 'Er wird kaum größer.', 'luft-blasen': 'Luftblasen' },
  ort: [[/Traktoren|Kühe|Felder und Wiesen|wenige Menschen/, 'eher im Dorf'], [/hohe Häuser|Straßenbahn|Geschäfte|viele Autos/, 'eher in der Stadt']],
  ortZweck: { Rathaus: /Bürgermeister/, 'Bücherei': /zum Lesen ausleihen/, Schule: /lesen und schreiben/, Feuerwehr: /wenn es brennt/, Spielplatz: /schaukeln/ },
  station: { 'parcours-slalom': 'Slalom', 'parcours-bremsen': 'Bremsen', 'parcours-engstelle': 'Engstelle', schulterblick: 'Schulterblick', handzeichen: 'Handzeichen' },
  stationTun: { Slalom: /Schlangenlinien/, Bremsen: /an der Linie/, Engstelle: /enge Gasse/, Schulterblick: /über die Schulter/, Handzeichen: /mit dem Arm/ },
  plant: { loewenzahn: 'Löwenzahn', gaensebluemchen: 'Gänseblümchen', 'flowers/clover': 'Klee', schafgarbe: 'Schafgarbe', wiesenschaumkraut: 'Wiesenschaumkraut', spitzwegerich: 'Spitzwegerich' },
  stoff: { Burg: 'Naturstein', Kirche: 'Ziegel', 'Blockhütte': 'Holz', 'Brücke': 'Holz', Stadtmauer: 'Ziegel' },
  // what each page drawing of art batch B shows (opened one by one 2026-12-08; never read from the bank)
  art: { hoerspiel: 'Hörspiel', 'werbung-schuhe': 'Werbung für Turnschuhe', 'werbung-riegel': 'Werbung für einen Schokoriegel', 'werbung-saft': 'Werbung für Orangensaft', 'werbung-spielzeug': 'Werbung für ein Spielzeugauto',
    dorf: 'ein Dorf', stadt: 'eine Stadt', rathaus: 'Rathaus', 'buecherei': 'Bücherei', schulterblick: 'Schulterblick', handzeichen: 'Handzeichen',
    zucker: 'Zucker', brotdose: 'Brotdose', trinkflasche: 'Trinkflasche', aluminiumrulle: 'Alufolie', plastikbeutel: 'Plastikbeutel',
    loewenzahn: 'Löwenzahn', gaensebluemchen: 'Gänseblümchen', schafgarbe: 'Schafgarbe', wiesenschaumkraut: 'Wiesenschaumkraut', spitzwegerich: 'Spitzwegerich', hahnenfuss: 'Hahnenfuß', herbstzeitlose: 'Herbstzeitlose',
    burg: 'Burg', kirche: 'Kirche', holzbruecke: 'Brücke', stadtmauer: 'Stadtmauer', ziegel: 'Ziegel',
    'kerze-am-vorhang': 'Kerze am Vorhang', streichhoelzer: 'Streichhölzer', feuerzeug: 'Feuerzeug' },
  // the material a building's picture shows (the drawing, not the bank: grey natural stone, red brick, wood)
  stoffTok: { burg: 'Naturstein', kirche: 'Ziegel', holzbruecke: 'Holz', stadtmauer: 'Ziegel', 'camping/cabin': 'Holz' },
  // the two poisonous plants of the warning field
  giftig: { hahnenfuss: 'Hahnenfuß', herbstzeitlose: 'Herbstzeitlose' },
  hofQ: [[/Sandburg/, 'sand'], [/klettern/, 'kletter'], [/Bank setzen/, 'bank'], [/Blumen/, 'beet'], [/Fahrrad/, 'rad'], [/Baum/, 'baum']],
  // the plan's elements by their fill (the gate reads the drawing, not the bank)
  planFill: { tisch: '#E9C98F', stuhl: '#7FB7A8', schrank: '#F3E3C3', pult: '#D9B48A' },
  hofFill: { sand: '#F4DFA0', bank: '#B07A4E', beet: '#A9784F', rad: '#D9D4C7', haus: '#E8B4A0' },
};
const byRule = (rules, s) => { const hit = [...new Set(rules.filter(([re]) => re.test(s)).map(([, k]) => k))]; return hit.length === 1 ? hit[0] : null; };
const fromMap = (map, s) => { const hit = Object.keys(map).filter((w) => hasWord(s, w)); const v = [...new Set(hit.map((w) => map[w]))]; return v.length === 1 ? v[0] : null; };
/** what the gate pays for «2 Äpfel und 1 Ball» */
const cost = (s) => { let sum = 0; for (const part of s.replace(/s*€$/, '').replace(/^Du kaufst /, '').replace(/\.$/, '').split(' und ')) { const m = /^(\d+) (.+)$/.exec(part.trim()); if (!m || F.price[m[2]] == null) return null; sum += Number(m[1]) * F.price[m[2]]; } return sum; };

/* ================================================================ 2. the bank, against the gate's facts */
/** refused pictures (lib/picture-refusals.js) used here for what they show, each opened on a contact sheet: an
 *  auditable list, never a loosened check */
const REFUSAL_OK = {
  'weather/thunderstorm': 'named «Gewitter»: a dark cloud with lightning over a house (opened on a contact sheet)',
  'winter/ice': 'named «Glätte», head of the ice column: a sheet of ice with cracks (opened on a contact sheet)',
  'weather/sun': 'named «Sonne»: one plain yellow sun (opened on a contact sheet)',
  'classroom/scissors': 'named «Schere»: one pair of craft scissors (opened on a contact sheet)',
};
function bankFaults(B) {
  const f = [];
  const pics = [], slots = [], arts = [];
  const walk = (x, where) => {
    if (!x || typeof x !== 'object') return;
    if (Array.isArray(x)) { x.forEach((y) => walk(y, where)); return; }
    if (typeof x.pic === 'string') pics.push([x.pic, where]);
    if (typeof x.slot === 'string') slots.push([x.slot, where]);
    // a page drawing is a figure { art, de } (WAREN's own `art` is the kind of thing, brauche/wuensche, not a drawing)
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
  const ART_BANKS = new Set(['MEDIEN', 'WERBUNG', 'ORT_BILDER', 'ORTE', 'PARCOURS', 'LOESEN', 'PAUSE', 'WIESE', 'GIFTIG', 'BAUWERKE', 'BAUSTOFF', 'FEUER_SAETZE']);
  for (const [a, where, de] of arts) {
    if (!ART_BANKS.has(where)) f.push(`${where}: the page drawing ${a} is in a bank of a page that draws none`);
    artFaults(a).forEach((x) => f.push(`${where}: ${x}`));
    if (F.art[a] !== de) f.push(`${where}: the drawing ${a} is named «${de}», the gate reads «${F.art[a]}»`);
  }
  for (const g of B.GIFTIG) if (F.giftig[g.f.art] !== g.de) f.push(`GIFTIG: the poisonous plant ${g.de} is drawn as ${g.f.art || g.f.pic || g.f.slot}`);
  // a building's word never names its material (native read 2026-12-08: «Holzbrücke» → Holz)
  for (const b of B.BAUWERKE) if (/holz|stein|ziegel|backstein/i.test(b.de)) f.push(`BAUWERKE: the word «${b.de}» names its own material`);
  for (const b of B.BAUWERKE) { const tk = b.f.art || b.f.pic; if (F.stoffTok[tk] !== F.stoff[b.de]) f.push(`BAUWERKE: the drawing ${tk} shows ${F.stoffTok[tk]}, ${b.de} is built of ${F.stoff[b.de]}`); }
  for (const [s, where] of slots) { const x = JSON.stringify(B[where]); if (!new RegExp(`"slot":"${s}","de":"[^"]+","brief":"[^"]{12,}"`).test(x)) f.push(`${where}: the drawing slot ${s} has no short name or no brief for the artist`); }
  // facts
  for (const [k, w] of Object.entries(B.WAREN)) { if (F.price[w.de] !== w.preis) f.push(`WAREN: ${w.de} costs ${w.preis} €, the gate reads ${F.price[w.de]}`); if (w.art && F.need[w.de] !== (w.art === 'brauche' ? 'brauche ich' : 'wünsche ich mir')) f.push(`WAREN: ${w.de} is keyed ${w.art}, the gate reads ${F.need[w.de]}`); if (!w.art && F.need[w.de]) f.push(`WAREN: ${w.de} has no need/wish, the gate reads ${F.need[w.de]}`); void k; }
  const sentOf = (s) => byRule(F.sent, s);
  for (const [name, rows] of Object.entries(B)) if (/SAETZE$/.test(name) && Array.isArray(rows) && rows.length && typeof rows[0][1] === 'boolean') for (const [s, t] of rows) if (sentOf(s) !== (t ? R : X)) f.push(`${name}: «${s}» is keyed ${t}, the gate reads ${sentOf(s)}`);
  for (const s of B.WETTER_RICHTIG) if (sentOf(s) !== R) f.push(`WETTER_RICHTIG: «${s}», the gate reads ${sentOf(s)}`);
  for (const s of B.WETTER_FALSCH) if (sentOf(s) !== X) f.push(`WETTER_FALSCH: «${s}», the gate reads ${sentOf(s)}`);
  for (const [s, w] of B.WETTER_REGELN) if (byRule(F.wetter, s) !== B.WETTER[w].de) f.push(`WETTER_REGELN: «${s}» is keyed ${w}, the gate reads ${byRule(F.wetter, s)}`);
  for (const [s, k] of B.FEUER_SAETZE) if (byRule(F.feuer, s) !== (k === 'hilft' ? 'hilft uns' : 'ist gefährlich')) f.push(`FEUER_SAETZE: «${s}» is keyed ${k}, the gate reads ${byRule(F.feuer, s)}`);
  for (const [s, , p] of B.FEUER_SAETZE) if (p) { const t = p.pic || p.art; if (!F.feuerBild[t] || !F.feuerBild[t].test(s)) f.push(`FEUER_SAETZE: «${s}» shows the picture ${t}, which is not that sentence`); }
  for (const [s, k] of B.BERUF_SAETZE) if (byRule(F.feld, s) !== B.FELDER[k]) f.push(`BERUF_SAETZE: «${s}» is keyed ${k}, the gate reads ${byRule(F.feld, s)}`);
  for (const b of B.BERUFE) { if (F.feldPic[b.f.pic] !== B.FELDER[b.feld]) f.push(`BERUFE: ${b.de} is keyed ${b.feld}, the gate reads ${F.feldPic[b.f.pic]}`); if (!F.berufTut[b.f.pic] || !F.berufTut[b.f.pic].test(b.tut)) f.push(`BERUFE: ${b.de} «${b.tut}», the gate reads ${F.berufTut[b.f.pic]}`); if (b.tut.toLowerCase().includes(b.de.toLowerCase().slice(0, 4))) f.push(`BERUFE: «${b.tut}» names its own job (${b.de})`); }
  for (const x of B.LEUCHTET) if (F.licht[x.f.pic] !== (x.selbst ? 1 : 0)) f.push(`LEUCHTET: ${x.f.de} is keyed ${x.selbst}, the gate reads ${F.licht[x.f.pic]}`);
  for (const x of B.SAUGT) if (F.saugt[x.f.pic] !== (x.saugt ? 1 : 0)) f.push(`SAUGT: ${x.f.de} is keyed ${x.saugt}, the gate reads ${F.saugt[x.f.pic]}`);
  for (const x of B.LOESEN) if (F.loest[x.f.pic || x.f.art || x.f.slot] !== (x.loest ? 1 : 0)) f.push(`LOESEN: ${x.f.de} is keyed ${x.loest}, the gate reads ${F.loest[x.f.pic || x.f.art || x.f.slot]}`);
  for (const x of B.FLASCHEN) if (F.trinken[x.f.pic || x.f.svg.replace(/^s2-/, '')] !== (x.trinken ? 1 : 0)) f.push(`FLASCHEN: ${x.f.de} is keyed ${x.trinken}`);
  for (const x of B.GHS) if (!F.ghs[x.f.svg.replace(/^s2-/, '')] || !F.ghs[x.f.svg.replace(/^s2-/, '')].test(x.heisst)) f.push(`GHS: ${x.de} «${x.heisst}»`);
  for (const x of B.PAUSE) if (F.muell[x.f.pic || x.f.art || x.f.slot] !== (x.vermeidet ? 1 : 0)) f.push(`PAUSE: ${x.f.de} is keyed ${x.vermeidet}, the gate reads ${F.muell[x.f.pic || x.f.art || x.f.slot]}`);
  for (const x of B.GERAETE) if (F.strom[x.f.pic] !== 'braucht ' + (x.braucht === 'strom' ? 'Strom' : 'Wasser')) f.push(`GERAETE: ${x.f.de} is keyed ${x.braucht}, the gate reads ${F.strom[x.f.pic]}`);
  for (const [k, ins] of Object.entries(B.INSEKT)) if (F.insekt[B.TIERE[k].pic] !== (ins ? 1 : 0)) f.push(`INSEKT: ${B.TIERE[k].de} is keyed ${ins}, the gate reads ${F.insekt[B.TIERE[k].pic]}`);
  for (const [k, s] of B.TIER_RAETSEL) if (byRule(F.riddle, s) !== B.TIERE[k].de) f.push(`TIER_RAETSEL: «${s}» is keyed ${B.TIERE[k].de}, the gate reads ${byRule(F.riddle, s)}`);
  const look = (k) => B.ESSEN[k] || B.TIERE[k] || B.KETTE_TIERE[k];
  for (const ch of B.KETTEN.concat(B.KETTEN_4)) { const r = ch.map((x) => F.chain[look(x).de]); if (r.some((y, i) => y !== i + 1)) f.push(`KETTEN: ${ch.join('>')} is not in the gate's order (${r})`); }
  for (const w of B.WERKZEUG) if (!F.tool[w.f.pic] || !F.tool[w.f.pic].test(w.arbeit) || !F.tool[w.f.pic].test(w.satz)) f.push(`WERKZEUG: ${w.f.de} «${w.arbeit}» / «${w.satz}»`);
  for (const [k, m] of Object.entries(B.MEDIEN)) if (F.medium[m.pic || m.art || m.slot] !== m.de) f.push(`MEDIEN: ${k} is named ${m.de}, the gate reads ${F.medium[m.pic || m.art || m.slot]}`);
  for (const a of B.WERBUNG) if (F.ad[a.f.art || a.f.slot] !== (a.kann ? 'kann stimmen' : 'stimmt nicht')) f.push(`WERBUNG: ${a.f.art || a.f.slot} is keyed ${a.kann}, the gate reads ${F.ad[a.f.art || a.f.slot]}`);
  for (const [k, w] of Object.entries(B.PLAN_WORTE)) if (F.legend['legende-' + k] !== w) f.push(`PLAN_WORTE: ${k} is named ${w}`);
  B.BUS_SCHRITTE.forEach((s, i) => { if (byRule(F.bus, s) !== i + 1) f.push(`BUS_SCHRITTE: «${s}» is step ${i + 1}, the gate reads ${byRule(F.bus, s)}`); });
  B.ALARM.forEach((s, i) => { if (byRule(F.alarm, s) !== i + 1) f.push(`ALARM: «${s}» is step ${i + 1}, the gate reads ${byRule(F.alarm, s)}`); });
  for (const z of B.BRAND_ZEICHEN) { const k = z.f.svg.replace(/^s2-/, ''); if (F.brandName[k] !== z.de || !F.brandTut[k].test(z.tut)) f.push(`BRAND_ZEICHEN: ${k} «${z.de}» «${z.tut}»`); }
  for (const [a, b] of B.HILFE) if (!F.hilfe.some(([x, y]) => x.test(a) && y.test(b))) f.push(`HILFE: «${a}» → «${b}»`);
  for (const [a, b] of B.FUENF_W) if (!F.fuenfW.some(([x, y]) => x.test(a) && y.test(b))) f.push(`FUENF_W: «${a}» → «${b}»`);
  for (const e of B.LUFT) if (F.luft[e.f.svg.replace(/^s2-/, '')] !== e.opts[e.right]) f.push(`LUFT: ${e.id} is keyed «${e.opts[e.right]}», the gate reads «${F.luft[e.f.svg.replace(/^s2-/, '')]}»`);
  for (const m of B.ORT_MERKMALE) if (byRule(F.ort, m.text) !== (m.ort === 'dorf' ? 'eher im Dorf' : 'eher in der Stadt')) f.push(`ORT_MERKMALE: «${m.text}» is keyed ${m.ort}`);
  for (const o of B.ORTE) if (!F.ortZweck[o.de] || !F.ortZweck[o.de].test(o.zweck)) f.push(`ORTE: ${o.de} «${o.zweck}»`);
  for (const p of B.PARCOURS) { const k = p.f.art || p.f.slot || p.f.svg.replace(/^s2-/, 'parcours-'); if (F.station[k] !== p.de || !F.stationTun[p.de].test(p.tun)) f.push(`PARCOURS: ${k} «${p.de}» «${p.tun}»`); }
  for (const w of B.WIESE) if (F.plant[w.f.pic || w.f.art || w.f.slot] !== w.de) f.push(`WIESE: ${w.f.pic || w.f.art || w.f.slot} is named ${w.de}`);
  for (const b of B.BAUWERKE) if (F.stoff[b.de] !== B.BAUSTOFF[b.stoff].de) f.push(`BAUWERKE: ${b.de} is keyed ${b.stoff}, the gate reads ${F.stoff[b.de]}`);
  for (const [k, q] of B.HOF_FRAGEN) if (byRule(F.hofQ, q) !== k) f.push(`HOF_FRAGEN: «${q}» is keyed ${k}, the gate reads ${byRule(F.hofQ, q)}`);
  // choice questions: the gate's answer, and the right answer never the strictly longest option
  const qs = [];
  const walkQ = (x) => { if (Array.isArray(x)) { if (x.length === 3 && typeof x[0] === 'string' && Array.isArray(x[1]) && typeof x[2] === 'number') qs.push(x); else x.forEach(walkQ); } else if (x && typeof x === 'object') Object.values(x).forEach(walkQ); };
  walkQ(B);
  for (const [q, o, r] of qs) {
    const want = byRule(F.chooseQ, q);
    if (want == null) f.push(`a question the gate does not know: «${q}»`);
    else if (want instanceof RegExp ? !want.test(o[r]) : want !== o[r]) f.push(`«${q}» is keyed «${o[r]}», the gate reads «${want}»`);
    const fixed = FIXED_ORDER.some((p) => p.join('|') === o.join('|'));
    if (!fixed && o.every((x, i) => i === r || x.length < o[r].length)) f.push(`«${q}»: the right answer «${o[r]}» is the longest option`);
  }
  // the Schulhof plan: each number disc sits nearer its own thing than any other thing (two pointers that read as one place)
  for (const lay of [0, 1]) {
    const svgS = ART.schulhof(lay, 300, { sand: 1, kletter: 2, bank: 3, beet: 4, rad: 5, baum: 6 });
    for (const [k, d] of Object.entries(hofLabelDistances(svgS))) { const own = d[k], other = Math.min(...Object.entries(d).filter(([j]) => j !== k).map(([, v]) => v)); if (!(own + 6 <= other)) f.push(`the Schulhof plan ${lay}: the number of ${k} is ${own.toFixed(0)} from it and ${other.toFixed(0)} from another thing`); }
  }
  // every text of the bank: no French quotation marks, no space before punctuation, every sign in a page font
  const strs = []; const walkS = (x) => { if (typeof x === 'string') strs.push(x); else if (x && typeof x === 'object') Object.values(x).forEach(walkS); }; walkS(B);
  for (const s of strs) {
    if (/[«»]/.test(s)) f.push(`the bank has French quotation marks («${s.slice(0, 40)}»)`);
    if (SPACE_PUNCT.test(s)) f.push(`the bank: a space before a punctuation mark («${s.slice(0, 40)}»)`);
    const bad = [...s].find((ch) => !inFonts(ch) && ch !== '­'); if (bad) f.push(`the bank: the sign ${bad} is in no page font`);
  }
  return f;
}
/** the distance of every number disc of a Schulhof plan to each thing (rectangles and circles read off the drawing) */
function hofLabelDistances(svgS) {
  const $ = cheerio.load(svgS, null, false);
  const things = {};
  const add = (k, d) => (things[k] = things[k] || []).push(d);
  $('rect').each((i, r) => { const a = (n) => Number($(r).attr(n)); const fill = $(r).attr('fill'), stroke = $(r).attr('stroke');
    const k = Object.keys(F.hofFill).find((j) => F.hofFill[j] === fill) || (fill === 'none' && stroke === '#B5651D' ? 'kletter' : null);
    if (k) add(k, (x, y) => Math.hypot(Math.max(a('x') - x, 0, x - a('x') - a('width')), Math.max(a('y') - y, 0, y - a('y') - a('height')))); });
  $('circle[r="20"]').each((i, c) => { const cx = Number($(c).attr('cx')), cy = Number($(c).attr('cy')); add('baum', (x, y) => Math.max(0, Math.hypot(x - cx, y - cy) - 20)); });
  const out = {};
  $('text[data-s2-num]').each((i, t) => { const k = $(t).attr('data-s2-num'); const x = Number($(t).attr('x')), y = Number($(t).attr('y')) - 5.5;
    out[k] = Object.fromEntries(Object.entries(things).map(([j, fs]) => [j, Math.min(...fs.map((fn) => fn(x, y)))])); });
  return out;
}

/* ================================================================ 3. the pages */
function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'de', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
/** what the gate reads in the context of an item: its words (without the options' labels and the slot captions), its
 *  library pictures, its code drawings, its page drawings, its drawing slots */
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
/** a picture-card item: the label of the one card whose drawing passes `pred` (null: none or more than one) */
function cardWith($, e, pred) {
  const hit = $(e).find('.l2-card').toArray().filter((c) => $(c).find('[data-s1-icon]').toArray().some((s) => pred($(s).attr('data-s1-icon'))));
  return hit.length === 1 ? $(hit[0]).find('[data-c3-opt]').attr('data-c3-opt') : null;
}
const side = (x) => (x < 150 ? 'links' : 'rechts');
/** what the classroom plan shows, read off the drawing */
function readPlan($) {
  const s = $('svg[data-s1-icon^="grundriss-"]').first(); if (!s.length) return null;
  const rects = s.find('rect').toArray().map((r) => ({ fill: $(r).attr('fill'), x: Number($(r).attr('x')) }));
  const count = (k) => rects.filter((r) => r.fill === F.planFill[k]).length;
  const door = /^M(\d+(?:\.\d+)?) 220 L/.exec(s.find('path[d^="M"]').toArray().map((p) => $(p).attr('d')).find((d) => / A40 40 /.test(d)) || '');
  const win = s.find('line[stroke-width="5"]').first();
  const schrank = rects.find((r) => r.fill === F.planFill.schrank), pult = rects.find((r) => r.fill === F.planFill.pult);
  return { tische: count('tisch'), stuehle: count('stuhl'), schraenke: count('schrank'), door: door ? 'unten ' + side(Number(door[1])) : null,
    fenster: win.length ? side(Number(win.attr('x1'))) : null, schrank: schrank ? side(schrank.x) : null, pult: pult ? 'oben ' + side(pult.x) : null };
}
/** what the Schulhof plan shows: the number at each thing, and how many benches and trees */
function readHof($) {
  const s = $('svg[data-s1-icon^="schulhof-"]').first(); if (!s.length) return null;
  const num = {}; s.find('text[data-s2-num]').each((i, t) => { num[$(t).attr('data-s2-num')] = norm($(t).text()); });
  return { num, baenke: s.find(`rect[fill="${F.hofFill.bank}"]`).length, baeume: s.find('circle[r="20"]').length };
}
/** the expected key of one item, read by the gate; null: the gate cannot read it. A RegExp is tested against the key. */
function expect(mode, lv, id, cx, $, P, e) {
  const p = id.replace(/\d+$/, ''), T = cx.text;
  const tf = () => byRule(F.sent, T);
  const q = () => byRule(F.chooseQ, T);
  switch (mode) {
    case 'geld':
      if (p === 'b') { const v = cx.icons.map((x) => F.money[x]); return v.length && v.every((x) => x != null) ? String(v.reduce((a, b) => a + b, 0)) : null; }
      if (p === 'r' && lv === 1) return fromMap(F.need, T);
      if (p === 'r' && lv === 2) { const c = cost(T); return c == null ? null : c <= 5 ? 'reicht' : 'reicht nicht'; }
      if (p === 'u') { const c = cost(T); return c == null ? null : String(5 - c); }
      if (p === 'k') { const c = cost(T); return c == null ? null : String(c); }
      if (p === 's') return tf();
      return null;
    case 'medien':
      if (p === 'v') return one(tok(cx).map((x) => F.medium[x]));
      if (p === 'a') return one(cx.arts.concat(cx.slots).map((x) => F.ad[x]));
      if (p === 's') return tf();
      return null;
    case 'grundriss': {
      const G = P.plan; if (!G) return null;
      if (p === 'v') return one(cx.icons.map((x) => F.legend[x]));
      if (p === 'z') return /Tische/.test(T) ? String(G.tische) : /Stühle/.test(T) ? String(G.stuehle) : /Schränke/.test(T) ? String(G.schraenke) : null;
      if (p === 'q') return /Tür/.test(T) ? G.door : /Fenster/.test(T) ? G.fenster : /Pult/.test(T) ? G.pult : null;
      if (p === 's') { const m = /^(Die Tür ist|Die Fenster sind|Der Schrank steht|Das Pult steht) (.+)\.$/.exec(T); if (!m) return null; const real = { 'Die Tür ist': G.door, 'Die Fenster sind': G.fenster, 'Der Schrank steht': G.schrank, 'Das Pult steht': G.pult }[m[1]]; return real === m[2] ? R : X; }
      return null;
    }
    case 'ort':
      if (p === 'r') return byRule(F.ort, T);
      if (p === 'v') { const name = Object.keys(F.ortZweck).find((k) => hasWord(T, k)); return name ? F.ortZweck[name] : null; }
      return null;
    case 'bus':
      if (p === 'z') return cardWith($, e, (x) => x === 'haltestelle');
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
    case 'parcours':
      if (p === 'v' && lv === 1) return one(tok(cx).map((x) => F.station[x]));
      if (p === 'v') { const st = one(tok(cx).map((x) => F.station[x])); return st ? F.stationTun[st] : null; }
      if (p === 's') return tf();
      return null;
    case 'luft':
      if (p === 'e') return one(cx.icons.map((x) => F.luft[x]));
      if (p === 's') return tf();
      return null;
    case 'wetter':
      if (p === 'v') { const w = ['Gewitter', 'Hitze', 'Glätte'].find((x) => hasWord(T, x)); return w ? { test: (k) => byRule(F.wetter, k) === w, desc: 'a rule for ' + w } : null; }
      if (p === 'r') return byRule(F.wetter, T);
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
    case 'feuer':
      // a pictured row: its one picture shows that sentence (art wiring 2026-12-08)
      if (p === 'r') { const t = tok(cx); if (t.length && (t.length > 1 || !F.feuerBild[t[0]] || !F.feuerBild[t[0]].test(T))) return null; return byRule(F.feuer, T); }
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
    case 'brand':
      if (p === 'v') { const k = one(cx.icons.map((x) => (F.brandName[x] ? x : null))); return k ? (lv === 1 ? F.brandName[k] : F.brandTut[k]) : null; }
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
    case 'notruf':
      if (p === 'q') return q();
      if (p === 'v') { const h = F.hilfe.concat(F.fuenfW).filter(([a]) => a.test(T)); return h.length === 1 ? h[0][1] : null; }
      if (p === 's') return tf();
      return null;
    case 'berufe':
      if (p === 'v') return one(cx.pics.map((x) => F.berufTut[x]));
      if (p === 'r') return lv === 2 ? one(cx.pics.map((x) => F.feldPic[x])) : byRule(F.feld, T);
      if (p === 'q') return q();
      return null;
    case 'licht':
      if (p === 'r') { const v = one(cx.pics.map((x) => F.licht[x])); return v == null ? null : v ? 'ist eine Lichtquelle' : 'ist keine Lichtquelle'; }
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
    case 'schatten':
      if (p === 'b') return cardWith($, e, (x) => /^schatten-boden-.*-richtig$/.test(x));
      if (p === 'w') return cardWith($, e, (x) => x === 'schatten-wand-near');
      if (p === 's') return tf();
      return null;
    case 'wasser':
      if (p === 'r') { const v = one(cx.pics.map((x) => F.saugt[x])); return v == null ? null : v ? 'saugt Wasser auf' : 'saugt kein Wasser auf'; }
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
    case 'loesen':
      if (p === 'r') { const v = one(tok(cx).map((x) => F.loest[x])); return v == null ? null : v ? 'löst sich' : 'löst sich nicht'; }
      if (p === 'q') return q();
      return null;
    case 'gefahr':
      if (p === 'r') { const v = one(tok(cx).map((x) => F.trinken[x])); return v == null ? null : v ? 'darf ich trinken' : 'Finger weg! Erwachsene fragen'; }
      if (p === 'v') return one(cx.icons.map((x) => F.ghs[x]));
      if (p === 's') return tf();
      return null;
    case 'muell':
      if (p === 'r') { const v = one(tok(cx).map((x) => F.muell[x])); return v == null ? null : v ? 'vermeidet Müll' : 'macht Müll'; }
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
    case 'energie':
      if (p === 'r') return one(cx.pics.map((x) => F.strom[x]));
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
    case 'schulhof': {
      const H = P.hof; if (!H) return null;
      if (p === 'h') { const k = byRule(F.hofQ, T); return k && H.num[k] ? H.num[k] : null; }
      if (p === 'z') return /Bänke/.test(T) ? String(H.baenke) : /Bäume/.test(T) ? String(H.baeume) : null;
      if (p === 's') return tf();
      return null;
    }
    case 'wiese':
      if (p === 'v') return one(tok(cx).map((x) => F.plant[x]));
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
    case 'tiere2':
      if (p === 'v') return byRule(F.riddle, T);
      if (p === 'q') return q();
      if (p === 'r') { const v = one(cx.pics.map((x) => F.insekt[x])); return v == null ? null : v ? 'ist ein Insekt' : 'ist kein Insekt'; }
      return null;
    case 'kette':
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
    case 'werkzeug':
      if (p === 'v') return one(cx.pics.map((x) => F.tool[x]));
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
    case 'turm':
      if (p === 't') return cardWith($, e, (x) => x === 'turm-breit' || x === 'turm-versetzt');
      if (p === 'q') return P.turmGrund;
      if (p === 's') return tf();
      return null;
    case 'fahrzeug':
      if (p === 'r') return cardWith($, e, (x) => /^rampe-hoch/.test(x) || x === 'raeder-rund');
      if (p === 'q') return q();
      if (p === 's') return tf();
      return null;
    case 'bauen':
      if (p === 'r') { const a = fromMap(F.stoff, T), b = one(tok(cx).map((x) => F.stoffTok[x])); return a && a === b ? a : null; }
      return null;
  }
  return null;
}
/** order items: [prefix] -> the gate's rank of what the card shows */
const ORDER = {
  bus: { n: (cx) => byRule(F.bus, cx.text) },
  brand: { n: (cx) => byRule(F.alarm, cx.text) },
  kette: { a: (cx) => fromMap(F.chain, cx.text), b: (cx) => fromMap(F.chain, cx.text), c: (cx) => fromMap(F.chain, cx.text) },
  bauen: { n: (cx) => one(cx.icons.map((x) => (/^modell-(\d)$/.exec(x) || [])[1]).map((x) => (x ? Number(x) : null))) },
};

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
  if (SPACE_PUNCT.test(all.replace(/ …/g, ''))) f.push(`${PN}: a space before a punctuation mark («${(SPACE_PUNCT.exec(all) || [''])[0]}»)`);
  if (/(?<!\p{L})(ihr|euch|euer|eure)(?!\p{L})/u.test(norm($.root().text()))) f.push(`${PN}: the page speaks to «ihr» (Klasse 2 is du)`);
  if (!built.extra.length || !/^Für die Lehrkraft/.test(built.extra[0].title || '')) f.push(`${PN}: no teacher's page`);
  else if (!/Lösung|Hinweis/.test(Xp.root().text())) f.push(`${PN}: the teacher's page has no key and no note`);
  const slots = [...new Set($('[data-s1-slot]').map((i, e) => $(e).attr('data-s1-slot')).get())].sort();
  if (slots.length && !WAITS.has(mode)) f.push(`${PN}: a drawing slot is still a placeholder: a page that does not wait for drawings (${slots.join(', ')})`);
  // page drawings: each the installed overlay render; meta.art the page's drawings
  const arts = [...new Set($('[data-s1-art]').map((i, e) => $(e).attr('data-s1-art')).get())].sort();
  if (arts.length && !ART_MODES.has(mode)) f.push(`${PN}: a page drawing on a page that draws none (${arts.join(', ')})`);
  if (JSON.stringify(arts) !== JSON.stringify([...new Set(built.meta.art || [])].sort())) f.push(`${PN}: meta.art ${JSON.stringify(built.meta.art)} is not the page's drawings ${JSON.stringify(arts)}`);
  $('img[data-s1-art]').each((i, e) => {
    const a = $(e).attr('data-s1-art'), en = CA.entry(ART_THEME, a);
    artFaults(a).forEach((x) => f.push(`${PN}: ${x}`));
    let src = ''; try { src = decodeURIComponent($(e).attr('src') || '').replace(/\\/g, '/'); } catch (x) { /* */ }
    if (!en || !src.endsWith('/cache/overlay/themes-512/' + ART_THEME + '/' + en.file)) f.push(`${PN}: the drawing ${a} does not show the installed render (${src.slice(-70)})`);
  });
  // a sort never tells its column by a picture: the rows without a picture are as many in each column (art wiring 2026-12-08)
  if ((PIC_BALANCE[mode] || []).includes(lv)) {
    const cnt = {};
    $('[data-c3-item^="r"]').each((i, e) => { const k = $(e).attr('data-c3-key'); const c = cnt[k] || (cnt[k] = { rows: 0, pics: 0 }); c.rows++; if ($(e).find('[data-c3-pic], [data-s1-art], [data-s1-icon]').length) c.pics++; });
    const cs = Object.values(cnt);
    if (cs.length < 2) f.push(`${PN}: the gate finds no sort to weigh the pictures of`);
    else if (!cs.every((c) => c.rows - c.pics === cs[0].rows - cs[0].pics)) f.push(`${PN}: the sort pictures ${Object.entries(cnt).map(([k, c]) => `${c.pics} of ${c.rows} «${k}»`).join(', ')} rows (a picture tells the column)`);
  }
  if (WAITS.has(mode) && JSON.stringify(slots) !== JSON.stringify([...new Set(built.meta.slots || [])].sort())) f.push(`${PN}: meta.slots ${JSON.stringify(built.meta.slots)} is not the page's slots ${JSON.stringify(slots)}`);
  const P = { plan: readPlan($), hof: readHof($) };
  if (mode === 'grundriss' && !P.plan) f.push(`${PN}: no classroom plan`);
  if (mode === 'schulhof' && (!P.hof || Object.keys(P.hof.num).length !== 6)) f.push(`${PN}: the Schulhof plan does not number its six things`);
  if (mode === 'turm') { const ic = $('[data-c3-item="t1"] [data-s1-icon]').map((i, x) => $(x).attr('data-s1-icon')).get(); P.turmGrund = ic.includes('turm-breit') ? 'eine breite Grundfläche' : ic.includes('turm-versetzt') ? 'versetzte Steine' : null; }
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
        // the length tell: a choice of words whose right option is the longest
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
    const idx = rights.findIndex((r) => norm(r.text()).includes(key));
    if (idx < 0) { f.push(`${PN}: the key «${key}» of ${$(e).attr('data-c3-item')} names no card on the right`); return; }
    if (T) { const k = `match|${rights.length}`; (T.straight[k] = T.straight[k] || []).push(idx === row.index() ? 1 : 0); }
  });
  if (T) $('[data-s1-cols]').each((i, tb) => { const n = Number($(tb).attr('data-s1-cols')); const its = $(tb).find('[data-c3-item]').toArray(); its.forEach((it, j) => { const pos = $(it).find('[data-c3-opt]').toArray().findIndex((o) => $(o).attr('data-c3-right') === '1'); (T.cols[n] = T.cols[n] || []).push(pos); if (j === 0) (T.colFirst[n] = T.colFirst[n] || []).push(pos); }); });
  // the key pattern of a block of rows (true/false, a table): the same pattern on most copies is a tell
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
  ok(IDS.length === 27 || ONLY.length, `${IDS.length} types, not 27`);
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    ok(t.s1Mode === MODE[id], `${id}: mode ${t.s1Mode}, the gate expects ${MODE[id]}`);
    ok(t.s1Waits === WAITS.has(MODE[id]), `${id}: waits-for-drawings is ${t.s1Waits}`);
    ok(t.gradeBand === 'G2', `${id}: grade band ${t.gradeBand}`);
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
    ok(!/(?<!\p{L})(ihr|euch|euer|eure|Ihr)(?!\p{L})/u.test(Object.values(LI[id] || {}).map((x) => x.de).join(' ')), `${id}: an instruction speaks to «ihr» (Klasse 2 is du)`);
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
  /* 2. bank */
  { const bf = bankFaults(B0); bf.forEach((x) => ok(false, 'bank: ' + x)); if (!bf.length) pass++; }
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
    BP('BP1 a price changed', (b) => { b.WAREN.ball.preis = 2; }, /Ball costs 2 €, the gate reads 3/);
    BP('BP2 a toy keyed a need', (b) => { b.WAREN.teddy.art = 'brauche'; }, /Teddybär is keyed brauche/);
    BP('BP3 a true sentence keyed false', (b) => { b.SONNE_SAETZE.find((r) => /Mond/.test(r[0]))[1] = true; }, /Mond leuchtet selbst.* is keyed true, the gate reads falsch/);
    BP('BP4 the moon a light source', (b) => { b.LEUCHTET.find((x) => x.f.de === 'Mond').selbst = true; }, /Mond is keyed true/);
    BP('BP5 oil dissolves', (b) => { b.LOESEN.find((x) => x.f.de === 'Öl').loest = true; }, /Öl is keyed true/);
    BP('BP6 a poison bottle to drink', (b) => { b.FLASCHEN.find((x) => /totenkopf/.test(x.f.svg)).trinken = true; }, /Gift für Ungeziefer is keyed true/);
    BP('BP7 the police on 112', (b) => { b.NOTRUF_FRAGEN[2][2] = 1; }, /Polizei brauchst.* is keyed «112», the gate reads «110»/);
    BP('BP8 a food chain reversed', (b) => { b.KETTEN[0].reverse(); }, /KETTEN: igel>schnecke>salat/);
    BP('BP9 the spider an insect', (b) => { b.INSEKT.spinne = true; }, /Spinne is keyed true/);
    BP('BP10 a picture not in the library', (b) => { b.WAREN.apfel.pic = 'At the Supermarket/no_such_apple'; }, /not in the library/);
    BP('BP11 a black-and-white picture', (b) => { b.WAREN.ball.pic = 'toys bw/ball'; }, /black-and-white|not in the library/);
    BP('BP12 a drawing slot in a page that does not wait', (b) => { b.LEUCHTET.push({ f: { slot: 'gluehwuermchen', de: 'Glühwürmchen', brief: 'ein leuchtendes Glühwürmchen' }, selbst: true }); }, /does not wait for drawings/);
    BP('BP13 a slot without a brief', (b) => { b.WIESE[0].f = { slot: 'loewenzahn', de: 'Löwenzahn' }; }, /loewenzahn has no short name or no brief/);
    BP('BP13b a drawing slot back where a drawing is', (b) => { b.PAUSE[0].f = { slot: 'brotdose', de: 'Brotdose', brief: 'eine Brotdose mit Butterbrot' }; }, /PAUSE: the drawing slot brotdose is still a placeholder/);
    BP('BP22 a page drawing not installed', (b) => { b.WIESE[1].f = { art: 'gaensebluemchen-rosa', de: 'Gänseblümchen' }; }, /gaensebluemchen-rosa is not an installed page drawing/);
    BP('BP23 a drawing under another word', (b) => { b.WIESE[0].f = { art: 'hahnenfuss', de: 'Löwenzahn' }; }, /the drawing hahnenfuss is named «Löwenzahn», the gate reads «Hahnenfuß»/);
    BP('BP24 a harmless plant in the warning field', (b) => { b.GIFTIG[0].f = { art: 'loewenzahn', de: 'Hahnenfuß' }; }, /GIFTIG: the poisonous plant Hahnenfuß is drawn as loewenzahn/);
    BP('BP29 a building whose word names its material', (b) => { const x = b.BAUWERKE.find((y) => y.de === 'Brücke'); x.de = 'Holzbrücke'; x.f.de = 'Holzbrücke'; }, /the word «Holzbrücke» names its own material/);
    BP('BP30 a fire picture on another sentence', (b) => { b.FEUER_SAETZE[0][2] = b.FEUER_SAETZE.find((r) => r[1] === 'gefahr' && r[2])[2]; }, /FEUER_SAETZE: «.*» shows the picture \S+, which is not that sentence/);
    BP('BP25 the brick church drawn as the stone castle', (b) => { b.BAUWERKE.find((x) => x.de === 'Kirche').f = { art: 'burg', de: 'Burg' }; }, /BAUWERKE: the drawing burg shows Naturstein, Kirche is built of Ziegel/);
    BP('BP26 an ad that can be true drawn as one that cannot', (b) => { b.WERBUNG.find((a) => a.kann).f = { art: 'werbung-riegel', de: 'Werbung für einen Schokoriegel' }; }, /WERBUNG: werbung-riegel is keyed true, the gate reads stimmt nicht/);
    { const real = CA.entry(ART_THEME, 'burg'), save = real.render['512']; _artOk.clear(); real.render['512'] = '0'.repeat(40);
      judge('BP27 a render that is not the one installed', bankFaults(fresh()), /the render of sachunterricht\/burg is not the one installed/); real.render['512'] = save; _artOk.clear(); }
    { const save = ART_LOCK.files['sachunterricht/zucker']; _artOk.clear(); ART_LOCK.files['sachunterricht/zucker'] = '0'.repeat(40);
      judge('BP28 a drawing that is not the locked one', bankFaults(fresh()), /sachunterricht\/zucker is not the locked one/); ART_LOCK.files['sachunterricht/zucker'] = save; _artOk.clear(); }
    BP('BP14 the right answer made the longest', (b) => { b.WETTER_FRAGE[1][0] = 'im Haus oder in einem Auto mit geschlossenen Türen und Fenstern'; }, /is the longest option|the gate reads/);
    BP('BP15 an alarm step out of order', (b) => { [b.ALARM[0], b.ALARM[1]] = [b.ALARM[1], b.ALARM[0]]; }, /ALARM: .* is step 1, the gate reads 2/);
    BP('BP16 a job that names itself', (b) => { b.BERUFE[1].tut = 'zimmert Dächer aus Holz'; }, /names its own job \(Zimmermann\)/);
    BP('BP17 French quotation marks', (b) => { b.WASSER_SAETZE[0][0] += ' «so»'; }, /French quotation marks/);
    BP('BP18 a space before a punctuation mark', (b) => { b.ALARM[0] = 'Ich höre den Alarm und lasse alles liegen .'; }, /a space before a punctuation mark/);
    BP('BP19 a building keyed the wrong material', (b) => { b.BAUWERKE[0].stoff = 'holz'; }, /Burg is keyed holz, the gate reads Naturstein/);
    BP('BP20 a weather rule under the wrong weather', (b) => { b.WETTER_REGELN[0][1] = 'hitze'; }, /Haus oder in ein Auto.* is keyed hitze, the gate reads Gewitter/);
    { const save = ART.HOF[0].baum[0].slice(); ART.HOF[0].baum[0] = [96, 112]; judge('BP21 a tree under the number of the benches', bankFaults(fresh()), /Schulhof plan 0: the number of bank/); ART.HOF[0].baum[0] = save; }

    const page = (id, lv, s) => buildPage(loadType(id), lv, s);
    const PP = (name, id, lv, fn, re, s = 3) => { const b = page(id, lv, s); clean(`PC ${name}`, pageFaults(id, lv, b)); judge(name, pageFaults(id, lv, fn(b)), re); };
    const rekey = (item, to) => (b) => ({ ...b, html: b.html.replace(new RegExp(`data-c3-item="${item}" data-c3-key="[^"]*"`), `data-c3-item="${item}" data-c3-key="${to}"`) });
    PP('PP1 a purse summed wrong', 'G2-676', 1, (b) => { const k = Number(/data-c3-item="b1" data-c3-key="(\d+)"/.exec(b.html)[1]); return rekey('b1', String(k + 1))(b); }, /\(b1\) is keyed «\d+», the gate reads/);
    PP('PP2 a door on the wrong side', 'G2-678', 2, (b) => ({ ...b, html: b.html.replace(/A40 40 0 0 1/, 'A40 40 0 0 1').replace(/<path d="M(30|230) 220 L/, (m, x) => `<path d="M${x === '30' ? '230' : '30'} 220 L`) }), /is keyed «unten (links|rechts)», the gate reads «unten (rechts|links)»|is keyed «(richtig|falsch)»/);
    PP('PP3 a Schulhof number moved', 'G2-695', 2, (b) => ({ ...b, html: b.html.replace(/data-s2-num="sand">(\d)</, (m, d) => `data-s2-num="sand">${d === '1' ? '2' : '1'}<`) }), /\(h\d\) is keyed «\d», the gate reads «\d»|the Schulhof plan does not number/);
    PP('PP4 two right options', 'G2-683', 1, (b) => ({ ...b, html: b.html.replace(/data-c3-right="0"/, 'data-c3-right="1"') }), /has not one right option/);
    PP('PP5 a raw placeholder', 'G2-690', 2, (b) => ({ ...b, html: b.html.replace('Kreuze an.', 'Kreuze undefined an.') }), /raw placeholder/);
    PP('PP6 French quotation marks', 'G2-684', 1, (b) => ({ ...b, html: b.html.replace('Kreuze an.', '«Kreuze» an.') }), /French quotation marks/);
    PP('PP7 a space before a punctuation mark', 'G2-688', 3, (b) => ({ ...b, html: b.html.replace('Kreuze an.', 'Kreuze an .') }), /a space before a punctuation mark/);
    PP('PP8 a drawing slot on a page with all its pictures', 'G2-694', 2, (b) => ({ ...b, html: b.html.replace('<img ', '<div data-s1-slot="lampe">Zeichnung folgt: Lampe</div><img ') }), /does not wait for drawings/);
    PP('PP9 no teacher\'s page', 'G2-680', 1, (b) => ({ ...b, extra: [] }), /no teacher's page/);
    PP('PP10 a food chain card keyed out of order', 'G2-698', 1, (b) => { const k = /data-c3-item="a1" data-c3-key="(\d)"/.exec(b.html)[1]; return rekey('a1', k === '1' ? '3' : '1')(b); }, /the card a1 is keyed [13], the gate reads|are not 1 to/);
    PP('PP11 the wrong shadow keyed right', 'G2-689', 1, (b) => ({ ...b, html: b.html.replace('data-c3-key="Schatten weg von der Lampe"', 'data-c3-key="Schatten zur Lampe hin"').replace(/(data-c3-opt="Schatten weg von der Lampe" data-c3-right=")1/, '$10').replace(/(data-c3-opt="Schatten zur Lampe hin" data-c3-right=")0/, '$11') }), /is keyed «Schatten zur Lampe hin», the gate reads «Schatten weg von der Lampe»/);
    PP('PP12 meta.art not the page\'s', 'G2-696', 2, (b) => ({ ...b, meta: { ...b.meta, art: [] } }), /meta\.art/);
    PP('PP16 a drawing slot left where a drawing belongs', 'G2-693', 2, (b) => ({ ...b, html: b.html.replace(/<img class="ws-icon" src="[^"]*" alt="" data-s1-art="(brotdose|trinkflasche|alufolie|plastikbeutel)"[^>]*>/, (m, n) => `<div class="s1-slot" data-s1-slot="${n}">Zeichnung folgt: ${n}</div>`) }), /a drawing slot is still a placeholder/);
    PP('PP17 a drawing showing another file', 'G2-702', 2, (b) => ({ ...b, html: b.html.replace(/src="([^"]*)" alt="" data-s1-art="burg"/, (m, u) => m.replace(u, u.replace('burg@3x', 'kirche@3x'))) }), /the drawing burg does not show the installed render/);
    PP('PP18 an ad that cannot be true drawn on a card keyed «kann stimmen»', 'G2-677', 3, (b) => ({ ...b, html: b.html.replace(/data-s1-art="werbung-(saft|spielzeug)"/, 'data-s1-art="werbung-riegel"') }), /the gate cannot read the item a\d|is keyed «kann stimmen», the gate reads «stimmt nicht»/);
    PP('PP19 a page drawing on a page that draws none', 'G2-694', 2, (b) => ({ ...b, html: b.html.replace('<img ', '<img data-s1-art="zucker" ') }), /a page drawing on a page that draws none/);
    PP('PP20 a building whose drawing shows another material', 'G2-702', 2, (b) => ({ ...b, html: b.html.replace(/data-s1-art="holzbruecke"/, 'data-s1-art="stadtmauer"') }), /the gate cannot read the item r\d \(«Brücke/);
    PP('PP21 a fire picture beside another sentence', 'G2-684', 2, (b) => { const a = /data-s1-art="([^"]+)"/.exec(b.html)[1]; const o = ['kerze-am-vorhang', 'streichhoelzer', 'feuerzeug'].find((x) => x !== a); return { ...b, html: b.html.replace(`data-s1-art="${a}"`, `data-s1-art="${o}"`) }; }, /the gate cannot read the item r\d/);
    PP('PP22 a fire sort that pictures one column more', 'G2-684', 2, (b) => ({ ...b, html: b.html.replace(/<img class="ws-icon"[^>]*data-s1-art="[^"]*"[^>]*>/, '') }), /a picture tells the column/);
    PP('PP13 a match line to the wrong card', 'G2-697', 2, (b) => { const k = /data-c3-item="v1" data-c3-key="([^"]*)"/.exec(b.html)[1]; return rekey('v1', k === 'Igel' ? 'Biene' : 'Igel')(b); }, /\(v1\) is keyed «(Biene|Igel)», the gate reads/);
    PP('PP14 the page speaks to ihr', 'G2-699', 1, (b) => ({ ...b, html: b.html.replace('Kreuze an.', 'Kreuzt an, was ihr wisst.') }), /speaks to «ihr»/);
    PP('PP15 a GHS sign keyed wrong', 'G2-692', 3, (b) => { const k = /data-c3-item="v1" data-c3-key="([^"]*)"/.exec(b.html)[1]; return rekey('v1', k === 'Das ist sehr giftig.' ? 'Das kann leicht brennen.' : 'Das ist sehr giftig.')(b); }, /\(v1\) is keyed «Das (ist sehr giftig|kann leicht brennen)\.», the gate reads/);
    // tells
    { const T = newT(); for (let s = 1; s <= 60; s++) pageFaults('G2-694', 3, page('G2-694', 3, s), T); clean('PT0 the right option\'s place (G2-694 L3)', tellFaults('x', T));
      const T2 = newT(); for (let s = 1; s <= 60; s++) { const b = page('G2-694', 3, s); const $ = cheerio.load(b.html, null, false); $('[data-c3-item^="q"]').each((i, e) => { const r = $(e).find('[data-c3-right="1"]').first(); $(e).prepend(r); }); pageFaults('G2-694', 3, { ...b, html: $.html() }, T2); }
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

  /* 7. made German: the eight English-only types */
  const GSPEC = require(path.join(WG, 'data', 'sach', 'su-de-2-german.js')).GERMAN;
  const GIDS = Object.keys(GSPEC).filter((id) => !ONLY.length || ONLY.includes(id));
  const EN_WORD = /(?<!\p{L})(the|and|your|you|with|what|who|draw|circle|this|that|write|picture|grown-up|today|penny|cent|streamer)(?!\p{L})/iu;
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
      }
    }
    for (const p of b.extra) if (p.title && EN_WORD.test(p.title)) f.push(`${id}: the extra page title «${p.title}» looks English`);
    // G3-585: the euro area's 1-, 2- and 5-cent coins are copper-plated steel and ARE magnetic: no copper penny keyed «not pulled»
    if (id === 'G3-585') { // the visible text (the row's internal id stays «penny»)
      const $g = cheerio.load(b.html, null, false); $g('style').remove(); const vis = norm($g.root().text());
      if (/(?<!\p{L})(penny|Penny|1-Cent|2-Cent|5-Cent)(?!\p{L})/u.test(vis) || !/20-Cent-Münze/.test(vis)) f.push('G3-585: a penny or a 1-cent coin on the German page');
      $g('[data-g2-drawn="penny"] circle').first().each((i, c) => { if ($g(c).attr('fill') !== '#E0A800') f.push('G3-585: the coin is not drawn golden'); });
    }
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
      ok(!/(?<!\p{L})(ihr|euch|euer|eure)(?!\p{L})/u.test(Object.values(LI[id] || {}).map((x) => x.de || '').join(' ') + ' ' + (SD[id] || {}).instruction), `${id}: a German instruction speaks to «ihr»`);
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
    if (!NO_POISON) {
      const t = loadType('K-714'); const b = buildPage(t, 3, 1);
      clean('PG0 a clean German K-714 page', germanFaults('K-714', b));
      judge('PG1 an English text left on the page', germanFaults('K-714', { ...b, html: b.html.replace('das machen wir zusammen', 'we do this together') }), /English text|looks English/);
      const L = GSPEC['K-714'].labels; const k = 'we do this together'; const save = L[k]; delete L[k];
      let refused = null; try { buildPage(t, 3, 1); } catch (e) { refused = e.message; } L[k] = save;
      judge('PG2 a label without German', refused ? [refused] : [], /no German for/);
      judge('PG3 the German mark missing', germanFaults('K-714', { ...b, html: b.html.replace(/ data-su-german="1"/, '') }), /no German mark/);
      { const g = loadType('G3-585'), gb2 = buildPage(g, 2, 1);
        clean('PG4 control: a clean German G3-585 page', germanFaults('G3-585', gb2));
        judge('PG4 the penny back on the German page', germanFaults('G3-585', { ...gb2, html: gb2.html.replace('20-Cent-Münze', '1-Cent-Münze') }), /a penny or a 1-cent coin/); }
    }
  }

  /* 5. render */
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-su-de-2');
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
          const q = [].concat(r.qa.lints || [], r.qa.verify || []); q.slice(0, 4).forEach((x) => ok(false, `${base}: ${typeof x === 'string' ? x : JSON.stringify(x)}`)); if (!q.length) pass++;
          for (const fl of fs.readdirSync(OUTD)) if (fl.startsWith(base)) fs.unlinkSync(path.join(OUTD, fl));
        }
      }
      console.log(`render: ${rendered} pages`);
      if (!NO_POISON) {
        const t = loadType('G2-696'); const strs = withLevelInstruction(resolveStrings('G2-696', 'de', t), 'G2-696', 2, 'de');
        await renderInstance({ type: t, theme: null, difficulty: 2, locale: 'de', strings: strs, variant: 1, page: pg, outDir: OUTD, baseName: 'poison' });
        const base = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const reset = () => pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, base);
        clean('PR0 the clean G2-696 L2 page', await t.verify(pg));
        const PR = async (name, fn, re) => { await reset(); await pg.evaluate(fn); judge(name, await t.verify(pg), re); };
        await PR('PR1 a picture 30 px wide', () => { const i = document.querySelector('img.ws-icon'); i.style.width = '30px'; i.style.height = '30px'; }, /a picture 30 px wide/);
        // (art batch B: the page has no slot any more; the slot checks are spoiled on a slot put back in a drawing's place)
        await PR('PR2 a slot without its name', () => { const im = document.querySelector('img[data-s1-art]'); const s = document.createElement('div'); s.className = 's1-slot'; s.setAttribute('data-s1-slot', im.dataset.s1Art); s.style.cssText = 'width:60px;height:60px'; s.textContent = ''; im.replaceWith(s); }, /a drawing slot without its name/);
        await PR('PR3 a slot text that does not fit', () => { const im = document.querySelector('img[data-s1-art]'); const s = document.createElement('div'); s.className = 's1-slot'; s.setAttribute('data-s1-slot', 'x'); s.style.cssText = 'width:60px;height:60px;overflow:hidden'; s.textContent = 'Zeichnung folgt: Donaudampfschifffahrtsgesellschaftskapitän'; s.style.overflowWrap = 'normal'; s.style.hyphens = 'none'; im.replaceWith(s); }, /a slot text does not fit/);
        await PR('PR6 a placeholder slot left on the page', () => { const im = document.querySelector('img[data-s1-art]'); const s = document.createElement('div'); s.className = 's1-slot'; s.setAttribute('data-s1-slot', im.dataset.s1Art); s.style.cssText = 'width:60px;height:60px'; s.textContent = 'Zeichnung folgt: ' + im.dataset.s1Art; im.replaceWith(s); }, /a drawing slot is still a placeholder/);
        await PR('PR7 a drawing that did not load', () => new Promise((res) => { const im = document.querySelector('img[data-s1-art]'); im.onerror = () => res(); im.src = im.src.replace(/[^/]+$/, 'no-such-drawing@3x.webp'); setTimeout(res, 3000); }), /a drawing did not load/);
        await PR('PR4 the page stack too tall', () => { const r = document.querySelector('[data-dk]'); const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:220px;width:100px;flex:none;background:#ccc'; r.appendChild(d); }, /stack|below|footer/);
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

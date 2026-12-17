#!/usr/bin/env node
/**
 * verify-de-su-c.js — the gate of Batch DE-SU-C (German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-17):
 * the ten new German Klasse-2 pages G2-900 … G2-909 (types/_shared/su-de-2c.js, data/sach/su-de-2c.js), the German
 * twins G2-910 … G2-915 and the grade-2 pages made German (types/_shared/su-de-k-german.js with the tables
 * data/sach/su-de-2c-german.js + su-de-2c-dk.js and the banks data/sach/su-de-2c-banks.js).
 *
 *   node qa/verify-de-su-c.js [--seeds=400] [--no-render] [--no-poison] [--only=G2-900,...] [--show=60]
 *
 *   1 registry  10 types, German only (an English page is refused), grade band G2, title <= 70 and unique among the German
 *               titles, a German and an English instruction per level, three different level instructions, copies differ
 *   2 bank      every library picture exists, is colour, is not refused or retired, is none the brief forbids; every page
 *               drawing { art } is installed; no slot; every fact of the bank against the GATE'S OWN table
 *   3 pages     SEEDS pages a level: every item has a key; ONE right option and it is the key; every key against the
 *               gate's facts — the card's sentence or word, or RECOMPUTED from what the page prints (the prices on the
 *               market and flea-market boards, the value of each drawn thermometer, the strokes of each tally, the cress
 *               table); the order of the steps; no slot, no placeholder, no English word; a page for the teacher with the
 *               key, the safety rule, and the teacher addressed as "Sie"
 *   4 tells     over the SEEDS pages of a level: the right option's place, a match line straight across, the right option
 *               the longest, the same keys on most copies, a card that shares a word stem with its answer, one answer
 *               pattern on most copies; the teacher page never names what the page lacks; a writing task says what counts
 *   5 render    copies 1 and 2 and the heaviest page of each level of the new types, and copies 1 and 2 and the copy with
 *               the most text of every level of the types made German, through the real print pipeline: every lint and the type's own verify (stack
 *               620-740, fit, pictures >= 48 px, one right option)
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
const resolve = require(path.join(WG, 'image-cache', 'resolve.js'));
const { PICTURE_REFUSALS } = require(path.join(WG, 'lib', 'picture-refusals.js'));
const CA = require(path.join(WG, 'lib', 'colour-art.js'));
const B0 = require(path.join(WG, 'data', 'sach', 'su-de-2c.js'));
const BANKS = require(path.join(WG, 'data', 'sach', 'su-de-2c-banks.js'));
const GERMAN = require(path.join(WG, 'data', 'sach', 'su-de-2c-german.js')).GERMAN;
const FOREIGN = require(path.join(WG, 'qa', 'de-su-a-foreign.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const ALL = Array.from({ length: 10 }, (_, i) => 'G2-' + (900 + i));
const IDS = ONLY.length ? ALL.filter((x) => ONLY.includes(x)) : ALL;
const GIDS = ONLY.length ? Object.keys(GERMAN).filter((x) => ONLY.includes(x)) : Object.keys(GERMAN);
const TWIN_OF = { 'G2-910': 'G1-845', 'G2-911': 'G2-831', 'G2-912': 'G2-832', 'G2-913': 'G1-832', 'G2-914': 'G1-901', 'G2-915': 'G1-668' };

let pass = 0; const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const norm = (s) => String(s).replace(/­/g, '').replace(/[\s⁠]+/g, ' ').trim();
const THR = (p, n) => Math.max(0.12, 3.5 * Math.sqrt((p * (1 - p)) / Math.max(1, n)));
const ENGLISH = /\b(the|and|you|your|draw|circle|colou?r|write|match|check|trace|count|look|which|what|how|many|picture|yes|with|this|that|are|they|them|grown-?ups?|teacher|answer key)\b/i;
const FORBIDDEN = new Set(['vehicles/fire_truck', 'pets/hamster', 'pets/gerbil']);
/** every new page names a safety rule for the teacher (the class measures, tests in water, goes out, handles money) */
const SAFETY = new Set(['luft', 'bau', 'thermo', 'kresse', 'arzt', 'markt', 'floh', 'sage', 'feier', 'floss']);
/** the drawings still to be made: none in this batch (every building and cup is drawn) */
const SLOTS_OK = {};
const ALL_SLOTS = new Set(Object.values(SLOTS_OK).flat());
const DU = /\b(du|dich|dir|dein|deine|deinen|deinem|deiner|deines)\b/i;
const unquoted = (s) => s.replace(/„[^“]*“/g, ' ').replace(/"[^"]*"/g, ' ');
function adultText(bodyHtml) {
  const $ = cheerio.load(bodyHtml || '', null, false); $('style,script').remove();
  if (!$('[data-c3-teacherlabel]').length) return norm($.root().text());
  const out = [];
  $('[data-c3-teacher]').each((i, e) => { const lab = norm($(e).prevAll('[data-c3-teacherlabel]').first().text()); if (!/^(Lösung|Key)\b/.test(lab)) out.push(norm($(e).text())); });
  return out.join(' ');
}

/* ================================================================ the gate's own facts */
const ANY = (...xs) => new Set(xs);
const each = (ws, set) => Object.assign({}, ...ws.map((w) => ({ [w]: set })));
const SCHMUTZIG = 'macht die Luft schmutzig', SAUBER = 'hält die Luft sauber';
const R = ANY('richtig'), F = ANY('falsch');
const FACT = {
  luft: Object.assign(
    each(['Ein Auto fährt mit Benzin.', 'Am Lagerfeuer wird Holz verbrannt.', 'Kohle wird verbrannt, damit wir Strom haben.', 'Ein Flugzeug bringt Menschen in den Urlaub.', 'Ein Auto wartet mit laufendem Motor vor der Schule.', 'Im Kamin wird Holz verbrannt.'], ANY(SCHMUTZIG)),
    each(['Ein Kind fährt mit dem Fahrrad zur Schule.', 'Die Klasse geht zu Fuß zum Spielplatz.', 'Die Klasse pflanzt einen Baum.', 'Ein Windrad macht Strom aus Wind.', 'Eine Solaranlage macht Strom aus Sonnenlicht.', 'Der Fahrer stellt beim Warten den Motor aus.'], ANY(SAUBER)),
    { 'Bäume und andere Pflanzen geben Sauerstoff an die Luft ab.': R, 'Abgase von Autos machen die Luft sauberer.': F, 'Rauch von einem Feuer macht die Luft schmutzig.': R, 'Ein Windrad macht Strom, ohne dass Abgase entstehen.': R }),
  bau: { Burg: ANY('Hier wohnten ein Ritter und seine Familie. Dicke Mauern schützten vor Feinden.'), Stadtmauer: ANY('Sie lief rund um den Ort und schützte die Menschen darin.'),
    Rathaus: ANY('Hier trafen sich schon früher die Leute, die für den Ort entschieden.'), 'Mühle': ANY('Hier wurde Getreide zu Mehl gemahlen.'), 'Brücke': ANY('Auf ihr kamen Menschen und Wagen trocken über den Fluss.'),
    'Vom Kirchturm aus hielt früher ein Türmer Ausschau nach Feuer.': R, 'Eine Stadtmauer wurde gebaut, damit die Kinder darauf spielen konnten.': F, 'Früher wurden viele Häuser aus Holz und Lehm gebaut.': R, 'Die Burgen wurden vor ungefähr zehn Jahren gebaut.': F },
  thermo: { '0 °C': ANY('Wasser wird zu Eis.'), '20 °C': ANY('So warm ist es in unserem Klassenzimmer.'), '37 °C': ANY('So warm ist ein gesunder Mensch.'), '100 °C': ANY('Wasser kocht.'),
    'Bei 0 °C gefriert Wasser zu Eis.': R, 'Bei −5 °C ist es wärmer als bei 5 °C.': F, 'Je höher die rote Säule steigt, desto wärmer ist es.': R, 'Unter 0 °C schreibt man ein Plus vor die Zahl.': F },
  kresse: { 'Kresse braucht Wasser, um zu wachsen.': R, 'Kresse wächst ohne Wasser am besten.': F, 'Die Samen im trockenen Becher sind nicht gekeimt.': R, 'Kresse braucht nie Wasser.': F,
    'Kresse braucht Licht, damit sie grün wird.': R, 'Kresse im Dunkeln wird grün und kräftig.': F, 'Ohne Wasser keimen die Samen nicht.': R, 'Im Hellen braucht Kresse kein Wasser.': F,
    'Die höchste Kresse ist auch die gesündeste.': F, 'Kresse braucht Licht und Wasser.': R, 'Im Dunkeln wächst Kresse in die Höhe, bleibt aber gelb.': R, 'Ohne Wasser wächst Kresse im Hellen gut.': F,
    'Was hat der anderen Kresse gefehlt?': ANY('Wasser') },
  arzt: Object.assign(
    each(['Lea hat seit gestern hohes Fieber.', 'Tom muss geimpft werden.', 'Mia hat seit zwei Tagen Ohrenschmerzen.', 'Ben soll zur Vorsorge-Untersuchung.'], ANY('zum Kinderarzt')),
    each(['Ali hat beim Kauen Zahnschmerzen.', 'Emma geht zur Kontrolle, ob ihre Zähne gesund sind.', 'Paul ist hingefallen, am Schneidezahn fehlt eine Ecke.'], ANY('zum Zahnarzt')),
    each(['Nora hat sich am Knie ein bisschen geschürft.', 'Max hat sich ein bisschen in den Finger geschnitten.', 'Ein Milchzahn von Lina wackelt.'], ANY('Eltern helfen zu Hause'))),
  sage: Object.assign(
    each(['Hameln war schon vor langer Zeit eine Stadt.', 'Früher gab es in den Städten oft viele Ratten.', 'Vor langer Zeit zogen viele junge Leute aus Hameln weg.'], ANY('kann so gewesen sein')),
    each(['Ratten tanzen hinter einer Flöte her.', 'Ein Flötenspieler bringt alle Ratten mit Musik ins Wasser.', 'Mit Flötenmusik lockt ein Mann alle Kinder einer Stadt fort.'], ANY('ist erfunden')),
    { 'Eine Sage spielt an einem Ort, den es wirklich gibt.': R, 'Ein Märchen beginnt oft mit „Es war einmal“.': R, 'In einer Sage ist alles genau so passiert.': F, 'Hameln liegt in den Alpen.': F,
      'Die Geschichte spielt in der Stadt Hameln.': R, 'Der Mann spielte auf einer Trommel.': F, 'Die Ratten folgten der Musik.': R, 'Die Bürger bezahlten den Mann sofort.': F,
      'Wo liegt Hameln?': ANY('an der Weser in Niedersachsen'), 'Was ist eine Sage?': ANY('eine alte Geschichte, die ein bisschen wahr ist') }),
  feier: { Neujahr: ANY('1. Januar', 'Wir feiern, dass ein neues Jahr beginnt.'), 'Tag der Arbeit': ANY('1. Mai', 'Wir denken an alle Menschen mit einem Beruf und an ihre Rechte.'),
    'Tag der Deutschen Einheit': ANY('3. Oktober', 'Seit 1990 sind Ost und West wieder ein Land.'), Weihnachten: ANY('25. und 26. Dezember', 'Christen feiern die Geburt von Jesus.'),
    Ostern: ANY('im März oder April', 'Christen feiern, dass Jesus auferstanden ist.'), Pfingsten: ANY('sieben Wochen nach Ostern', 'Christen feiern, dass die Freunde von Jesus den Heiligen Geist bekamen.') },
  floss: { 'Alle Flöße bekommen dieselben Münzen.': R, 'Ein Floß testen wir in der Wanne, das andere in einem Bach mit Wellen.': F, 'Wir legen die Münzen eine nach der anderen auf.': R, 'Auf ein Floß legen wir 1-Cent-Münzen, auf das andere 2-Euro-Münzen.': F },
};
/** the multi-picks: 1 = a right box */
const PICK = {
  burg: { Zinnen: 1, Burggraben: 1, 'Zugbrücke': 1, Bergfried: 1, Aufzug: 0, Garage: 0, Solaranlage: 0, Parkplatz: 0 },
  mit: { Versichertenkarte: 1, Impfpass: 1, 'gelbes U-Heft': 1, Fahrradhelm: 0, Schwimmbrille: 0, Hausaufgabenheft: 0 },
};
/** the steps in their true order */
const ORDER = {
  arzt: ['An der Anmeldung die Versichertenkarte abgeben.', 'Im Wartezimmer warten, bis man aufgerufen wird.', 'Die Ärztin untersucht das Kind.', 'Mit dem Rezept in die Apotheke gehen.'],
  sage: ['Vor langer Zeit gab es in der Stadt Hameln sehr viele Ratten.', 'Ein Mann mit einer Flöte versprach, die Stadt von den Ratten zu befreien.', 'Er spielte auf der Flöte, und alle Ratten folgten ihm in den Fluss Weser.', 'Die Bürger wollten ihn danach nicht bezahlen.', 'Da spielte er wieder, und die Kinder der Stadt folgten ihm fort.'],
  feier: ['neujahr', 'ostern', 'arbeit', 'pfingsten', 'einheit', 'weihnachten'],
};
/** the cress test: what each cup looks like after a week, its label, its height in cm on days 2, 4, 6 and its colour */
const KRESSE = { lw: { look: 'gruen', de: 'hell und gegossen', k1: 'gegossen', cm: [1, 4, 7], farbe: 'grün' }, l: { look: 'leer', de: 'hell, nicht gegossen', k1: 'nicht gegossen', cm: [0, 0, 0], farbe: '–' },
  w: { look: 'gelb', de: 'dunkel und gegossen', cm: [1, 5, 8], farbe: 'gelb' }, x: { look: 'leer', de: 'dunkel, nicht gegossen', cm: [0, 0, 0], farbe: '–' } };
const KRESSE_Q = { 'Welche Kresse ist gewachsen?': 'lw', 'Welche Kresse ist grün und kräftig?': 'lw', 'Welche Kresse ist lang, aber dünn und gelb?': 'w', 'Welcher Becher stand im Hellen, hat aber kein Wasser bekommen?': 'l', 'Welche Kresse ist grün und gesund?': 'lw', 'Welche Kresse ist am höchsten gewachsen?': 'TOP' };
/** a purchase in a sentence -> the word on the board */
const AKK = { 'eine Tüte Äpfel': 'Äpfel', 'einen Sack Kartoffeln': 'Kartoffeln', 'einen Karton Eier': 'Eier', 'ein Stück Käse': 'Käse', 'einen Kopf Salat': 'Salat', 'ein Brot': 'Brot', 'eine Schale Erdbeeren': 'Erdbeeren', 'ein Bund Möhren': 'Möhren', 'eine Tüte Tomaten': 'Tomaten', 'einen Strauß Sonnenblumen': 'Sonnenblumen',
  'den Ball': 'Ball', 'den Teddy': 'Teddy', 'den Drachen': 'Drachen', 'die Puppe': 'Puppe', 'die Bausteine': 'Bausteine', 'das Buch': 'Buch', 'das Puzzle': 'Puzzle', 'den Roboter': 'Roboter',
  'der Ball': 'Ball', 'der Teddy': 'Teddy', 'der Drachen': 'Drachen', 'der Roboter': 'Roboter' };
/** what a ware costs at a German Wochenmarkt (whole euros, the gate's own table) */
const PREIS = { 'Äpfel': [2, 3], Kartoffeln: [3, 4], Eier: [2, 3], 'Käse': [4, 5], Salat: [1, 2], Brot: [3, 4], Erdbeeren: [3, 4], 'Möhren': [1, 2], Tomaten: [2, 3], Sonnenblumen: [4, 5] };
const MENGE = { 'Äpfel': '1 Tüte', Kartoffeln: '1 Sack', Eier: '1 Karton', 'Käse': '1 Stück', Salat: '1 Kopf', Brot: '1 Laib', Erdbeeren: '1 Schale', 'Möhren': '1 Bund', Tomaten: '1 Tüte', Sonnenblumen: '1 Strauß' };
const PRON = { Lena: 'sie', Tim: 'er', Aylin: 'sie', Jonas: 'er', Mila: 'sie', Emil: 'er', Sofia: 'sie', Noah: 'er' };
const REFUSAL_OK = {};

/* ================================================================ 2. bank */
function picFaults(p, where) {
  const f = [];
  const i = p.indexOf('/'), theme = p.slice(0, i), noun = p.slice(i + 1);
  let src = null; try { src = resolve.sourceFile(theme, noun); } catch (e) { src = null; }
  if (!src || !fs.existsSync(src)) f.push(`${where}: the picture ${p} does not exist`);
  if (/(^|[ _-])bw($|[ _-])|black.?and.?white/i.test(theme)) f.push(`${where}: ${p} is a black-and-white picture`);
  if (FORBIDDEN.has(p.toLowerCase())) f.push(`${where}: ${p} is a picture the brief forbids`);
  if (PICTURE_REFUSALS.has(theme + '|' + noun) && !REFUSAL_OK[p]) f.push(`${where}: ${p} is a refused picture`);
  if (resolve.retiredPicture(theme, noun)) f.push(`${where}: ${p} is a retired picture`);
  return f;
}
function figureFaults(root, name) {
  const f = [];
  const walk = (x, where) => {
    if (Array.isArray(x)) return x.forEach((y, i) => walk(y, `${where}[${i}]`));
    if (!x || typeof x !== 'object') return;
    if (typeof x.pic === 'string' && x.pic.includes('/')) f.push(...picFaults(x.pic, where));
    if (typeof x.art === 'string') { let u = ''; try { u = CA.pageArtUri('sachunterricht', x.art); } catch (e) { u = ''; } if (!u) f.push(`${where}: the page drawing ${x.art} is not installed`); }
    if (x.slot && !ALL_SLOTS.has(x.slot)) f.push(`${where}: a drawing slot (${x.slot}) the gate does not list`);
    for (const [k, v] of Object.entries(x)) walk(v, `${where}.${k}`);
  };
  walk(root, name);
  return f;
}
function bankFaults(B) {
  const f = figureFaults(B, 'B0');
  const fact = (cond, msg) => { if (!cond) f.push('fact: ' + msg); };
  const has = (mode, w, k) => FACT[mode][w] && FACT[mode][w].has(k);
  fact(JSON.stringify(B.LUFT_COLS) === JSON.stringify([SCHMUTZIG, SAUBER]), 'the air columns in the bank');
  for (const x of B.LUFT) fact(has('luft', x.t, B.LUFT_COLS[x.k]), `«${x.t}» ${B.LUFT_COLS[x.k]} in the bank`);
  for (const [s, r] of B.LUFT_TF) fact(has('luft', s, r ? 'richtig' : 'falsch'), `«${s}» ${r} in the bank`);
  for (const b of B.BAU) fact(has('bau', b.de, b.zweck) && b.f.de === b.de, `${b.de}: «${b.zweck}» in the bank`);
  for (const [s, r] of B.BAU_TF) fact(has('bau', s, r ? 'richtig' : 'falsch'), `«${s}» ${r} in the bank`);
  for (const x of B.BURG_TEILE) fact(PICK.burg[x.de] === (x.right ? 1 : 0), `${x.de} ${x.right ? 'is' : 'is not'} a part of a castle in the bank`);
  for (const x of B.TEMP_SZENE) fact(has('thermo', `${x.c} °C`, x.t), `${x.c} °C: «${x.t}» in the bank`);
  for (const [s, r] of B.TEMP_TF) fact(has('thermo', s, r ? 'richtig' : 'falsch'), `«${s}» ${r} in the bank`);
  for (const c of B.KRESSE) { const k = KRESSE[c.id]; fact(k && k.de === c.de && JSON.stringify(k.cm) === JSON.stringify(c.cm) && (c.wasser ? (c.licht ? 'grün' : 'gelb') : '–') === k.farbe, `the cress cup ${c.id} (${c.de}, ${c.cm}) in the bank`); }
  for (const [s, r] of [...B.KRESSE_TF1, ...B.KRESSE_TF2, ...B.KRESSE_TF3]) fact(has('kresse', s, r ? 'richtig' : 'falsch'), `«${s}» ${r} in the bank`);
  for (const [s, k] of B.ARZT) fact(has('arzt', s, B.ARZT_COLS[k]), `«${s}» ${B.ARZT_COLS[k]} in the bank`);
  for (const x of B.ARZT_MIT) fact(PICK.mit[x.de] === (x.right ? 1 : 0), `${x.de} ${x.right ? 'goes' : 'does not go'} to the doctor in the bank`);
  fact(JSON.stringify(B.ARZT_ABLAUF) === JSON.stringify(ORDER.arzt), 'the order of a visit to the doctor in the bank');
  for (const x of B.MARKT) fact(AKK[x.akk] === x.de && MENGE[x.de] === x.menge && x.f.de === x.de, `the market word ${x.de} (${x.akk}, ${x.menge}) in the bank`);
  for (const x of B.FLOH) fact(AKK[x.akk] === x.de && AKK[x.nom] === x.de && x.f.de === x.de, `the flea-market word ${x.de} in the bank`);
  for (const [n, p] of Object.entries(B.ER)) fact(PRON[n] === p.toLowerCase(), `${n} is «${p}» in the bank`);
  fact(JSON.stringify(B.SAGE) === JSON.stringify(ORDER.sage), 'the order of the legend in the bank');
  for (const [s, k] of B.SAGE_SORT) fact(has('sage', s, B.SAGE_COLS[k]), `«${s}» ${B.SAGE_COLS[k]} in the bank`);
  for (const [s, r] of [...B.SAGE_TF, ...B.SAGE_TF1]) fact(has('sage', s, r ? 'richtig' : 'falsch'), `«${s}» ${r} in the bank`);
  for (const q of [B.HAMELN_WO, B.SAGE_WAS]) fact(has('sage', q.q, q.right) && q.wrong.every((w) => !has('sage', q.q, w)), `«${q.q}» ${q.right} in the bank`);
  fact(JSON.stringify(B.FEST.map((x) => x.id)) === JSON.stringify(ORDER.feier), 'the order of the holidays in the bank');
  for (const x of B.FEST) fact(has('feier', x.de, x.wann) && has('feier', x.de, x.warum), `${x.de}: «${x.wann}», «${x.warum}» in the bank`);
  for (const [s, r] of B.FLOSS_TF) fact(has('floss', s, r ? 'richtig' : 'falsch'), `«${s}» ${r} in the bank`);
  return f;
}

/* ================================================================ 3. pages */
function buildPage(t, lv, seed, locale = 'de') {
  const b = t.build({ theme: null, difficulty: lv, locale, unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
const TOK = '[data-c3-pic],[data-s1-art],[data-s1-slot]';
const tokensIn = ($, el) => el.find(TOK).addBack(TOK).map((i, x) => $(x).attr('data-c3-pic') || $(x).attr('data-s1-art') || $(x).attr('data-s1-slot')).get();
const textOf = ($, el) => { const k = el.clone(); k.find('[data-c3-opt]').remove(); k.find('svg').remove(); k.find('[data-s1-slot]').remove(); return norm(k.text()); };
const stems = (s) => (norm(s).toLowerCase().match(/[\p{L}]{4,}/gu) || []);
function sharedStem(a, b) {
  for (const x of stems(a)) for (const y of stems(b)) { const n = Math.min(5, x.length, y.length); if (x.slice(0, n) === y.slice(0, n) && (x.startsWith(y.slice(0, 5)) || y.startsWith(x.slice(0, 5)))) return x + '/' + y; }
  return null;
}
const minus = (v) => `${v} °C`.replace('-', '−');
const euroN = (s) => Number((/(\d+) €/.exec(s) || [])[1]);
/** what the page prints that the keys are recomputed from */
function pageData($, mode) {
  const d = { prices: {}, faults: [] };
  $('[data-su2-price]').each((i, e) => {
    const [w, p] = $(e).attr('data-su2-price').split('|'); d.prices[w] = Number(p);
    const txt = textOf($, $(e));
    if (!txt.includes(`${p} €`) || !txt.includes(w)) d.faults.push(`the card of ${w} does not print its price ${p} €`);
    if (mode === 'markt' && !txt.includes(`${MENGE[w]}: ${p} €`)) d.faults.push(`the market card of ${w} does not print «${MENGE[w]}: ${p} €»`);
    if (mode === 'markt' && !(PREIS[w] && Number(p) >= PREIS[w][0] && Number(p) <= PREIS[w][1])) d.faults.push(`${w} costs ${p} € on the market, not what it costs at a German Wochenmarkt (${PREIS[w]})`);
  });
  d.temps = $('[data-su2-temp]').map((i, e) => { const v = Number($(e).attr('data-su2-temp')); const s = Number($(e).find('svg[data-lcs-prim="thermometer"]').attr('data-lcs-value')); if (s !== v) d.faults.push(`a thermometer marked ${v} draws ${s}`); return s; }).get();
  d.cups = $('[data-su2-cond]').map((i, e) => { const c = $(e).attr('data-su2-cond'); const L = (/Becher ([A-D])/.exec(textOf($, $(e))) || [])[1]; return { c, L, el: $(e) }; }).get();
  d.letterOf = {}; d.cups.forEach((x, i) => { d.letterOf[x.c] = 'Becher ' + x.L; if (x.L !== 'ABCD'[i]) d.faults.push(`the ${i + 1}. cup is labelled ${x.L}`); });
  d.rafts = $('[data-su2-tally]').map((i, e) => { const n = Number($(e).find('svg').attr('data-lcs-n')); const card = $(e).closest('.l2-card'); const g = (/Gruppe (Rot|Blau|Grün)/.exec(textOf($, card)) || [])[1]; return { n, g: 'Gruppe ' + g, card }; }).get();
  return d;
}
function cupFaults($, d, lv) {
  const f = [];
  for (const x of d.cups) {
    const k = KRESSE[x.c]; if (!k) { f.push(`an unknown cup ${x.c}`); continue; }
    const txt = textOf($, x.el);
    if (lv < 3) {
      const look = x.el.find('svg[data-su2-cup]').attr('data-su2-cup');
      if (look !== k.look) f.push(`the cup ${x.c} is drawn ${look}, the test gives ${k.look}`);
      if (!txt.endsWith(lv === 1 ? k.k1 : k.de)) f.push(`the cup ${x.c} is labelled «${txt}»`);
    } else {
      const nums = (txt.match(/(\d+) cm/g) || []).map((s) => Number(s.split(' ')[0]));
      if (JSON.stringify(nums) !== JSON.stringify(k.cm)) f.push(`the cup ${x.c} prints ${nums} cm, the test gives ${k.cm}`);
      if (!txt.includes(k.de) || !txt.endsWith(k.farbe)) f.push(`the cup row ${x.c} is «${txt}»`);
    }
  }
  return f;
}
/** the expected answer of an option item from what the page prints (null: no fact) */
function expectOpt(mode, ctx, el, $, d) {
  const F0 = FACT[mode] || {};
  if (F0[ctx]) return F0[ctx];
  if (mode === 'thermo') { const v = Number(el.closest('.l2-card').find('[data-su2-temp]').attr('data-su2-temp')); return Number.isFinite(v) ? ANY(minus(v)) : null; }
  if (mode === 'kresse') {
    let c = KRESSE_Q[ctx]; if (!c) return null;
    if (c === 'TOP') c = Object.keys(KRESSE).filter((k) => d.letterOf[k]).sort((a, b) => KRESSE[b].cm[2] - KRESSE[a].cm[2])[0];
    return d.letterOf[c] ? ANY(d.letterOf[c]) : null;
  }
  const P = d.prices;
  const price = (s) => { const w = AKK[s] || s; return w && w in P ? P[w] : NaN; };
  const list = (s) => s.split(/, | und /);
  const pron = (n, p) => PRON[n] === p.toLowerCase();
  let m;
  if (mode === 'markt' || mode === 'floh') {
    if (ctx === 'Welche Ware ist am teuersten?' || ctx === 'Welche Sache hat am meisten Geld gebracht?') { const mx = Math.max(...Object.values(P)); const w = Object.keys(P).filter((k) => P[k] === mx); return w.length === 1 ? ANY(w[0]) : null; }
    if (ctx === 'Was kostet am wenigsten?') { const mn = Math.min(...Object.values(P)); const w = Object.keys(P).filter((k) => P[k] === mn); return w.length === 1 ? ANY(w[0]) : null; }
    if ((m = /^(\p{L}+) kauft zweimal (.+)\. Wie viel bezahlt (sie|er)\?$/u.exec(ctx))) return pron(m[1], m[3]) ? ANY(`${2 * price(m[2])} €`) : null;
    if ((m = /^(\p{L}+) kauft (.+)\. Wie viel bezahlt (sie|er)\?$/u.exec(ctx))) return pron(m[1], m[3]) ? ANY(`${list(m[2]).reduce((a, s) => a + price(s), 0)} €`) : null;
    if ((m = /^(\p{L}+) hat (\d+) €\. (Sie|Er) kauft (.+)\. Wie viel Geld bekommt (sie|er) zurück\?$/u.exec(ctx))) return pron(m[1], m[3]) && pron(m[1], m[5]) ? ANY(`${Number(m[2]) - list(m[4]).reduce((a, s) => a + price(s), 0)} €`) : null;
    if ((m = /^Reichen (\d+) € für (.+)\?$/u.exec(ctx))) return ANY(list(m[2]).reduce((a, s) => a + price(s), 0) <= Number(m[1]) ? 'ja' : 'nein');
    if ((m = /^Wir verkaufen (.+)\. Wie viel Geld kommt in die Kasse\?$/u.exec(ctx))) return ANY(`${list(m[1]).reduce((a, s) => a + price(s), 0)} €`);
    if ((m = /^(\p{L}+) kauft (.+) und bezahlt mit einem 5-€-Schein\. Wie viel bekommt (sie|er) zurück\?$/u.exec(ctx))) return pron(m[1], m[3]) ? ANY(`${5 - price(m[2])} €`) : null;
    if ((m = /^Was ist teurer: (.+) oder (.+)\?$/u.exec(ctx))) { const a = price(m[1]), b = price(m[2]); return a === b ? null : ANY(AKK[a > b ? m[1] : m[2]]); }
    if ((m = /^Was ist am teuersten: (.+), (.+) oder (.+)\?$/u.exec(ctx))) { const ps = [m[1], m[2], m[3]].map(price); const mx = Math.max(...ps); return ps.filter((x) => x === mx).length !== 1 ? null : ANY(AKK[m[1 + ps.indexOf(mx)]]); }
  }
  if (mode === 'floss') {
    const by = Object.fromEntries(d.rafts.map((r) => [r.g, r.n]));
    const ns = d.rafts.map((r) => r.n);
    if ((m = /^Wie viele Münzen hat das Floß der (Gruppe \p{L}+) getragen\?$/u.exec(ctx))) return ANY(String(by[m[1]]));
    if (ctx === 'Welches Floß hat mehr Münzen getragen?' || ctx === 'Welches Floß hat am meisten Münzen getragen?') return ANY(d.rafts.find((r) => r.n === Math.max(...ns)).g);
    if (ctx === 'Welches Floß hat am wenigsten Münzen getragen?') return ANY(d.rafts.find((r) => r.n === Math.min(...ns)).g);
    if (ctx === 'Wie viele Münzen mehr hat es getragen?') return ANY(String(Math.max(...ns) - Math.min(...ns)));
  }
  return null;
}
/** a box the child writes a number in: the number the page's own print gives (null: none) */
function expectNum(mode, id, el, $, d, html) {
  if (mode === 'thermo' && /^t\d/.test(id)) { const v = Number(el.closest('.l2-card').find('svg[data-lcs-prim="thermometer"]').attr('data-lcs-value')); return String(v); }
  if (mode === 'thermo' && /^n\d/.test(id)) { const v = Number(el.attr('data-su2-rank-of')); const day = norm(el.parent().text()); const i = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'].indexOf(day); if (d.temps[i] !== v) return 'X'; return String(d.temps.slice().sort((a, b) => a - b).indexOf(v) + 1); }
  if (mode === 'kresse') { const m = /in Becher ([A-D]) am Tag (\d)/.exec(norm(cheerio.load(html, null, false).root().text())); if (!m) return 'X'; const c = Object.keys(d.letterOf).find((k) => d.letterOf[k] === 'Becher ' + m[1]); return String(KRESSE[c].cm[[2, 4, 6].indexOf(Number(m[2]))]); }
  if (mode === 'floh' && /^z\d/.test(id)) { const t = textOf($, el.closest('.l2-card')); const m = /(\d+) €\s*(\d+) €/.exec(t); return m ? String(Number(m[2]) - Number(m[1])) : 'X'; }
  if (mode === 'floh' && id === 's1') { let s = 0; $('[data-c3-item^="z"]').each((i, e) => { s += Number(/(\d+) €/.exec(textOf($, $(e).closest('.l2-card')))[1]); }); return String(s); }
  if (mode === 'floss') { const r = d.rafts.find((x) => x.card.find(`[data-c3-item="${id}"]`).length); return r ? String(r.n) : 'X'; }
  return null;
}
function pageFaults(t, lv, built, T) {
  const f = [];
  const PN = `${t.id} L${lv}`;
  const mode = t.sbMode;
  const $ = cheerio.load(built.html, null, false); $('style').remove();
  const X = cheerio.load(built.extra.map((x) => x.bodyHtml).join(''), null, false);
  const text = norm($.root().text()), xtext = norm(X.root().text());
  if (/undefined|NaN|\[object|__[A-Z]/.test(text + ' ' + xtext)) f.push(`${PN}: a raw placeholder on the page`);
  if (ENGLISH.test(text)) f.push(`${PN}: an English word on the page («${ENGLISH.exec(text)[0]}»)`);
  $('[data-s1-slot]').each((i, e) => { const s = $(e).attr('data-s1-slot'); if (!(SLOTS_OK[t.id] || []).includes(s)) f.push(`${PN}: a drawing slot on the page the gate does not list (${s})`); });
  if (!built.extra.length || !/^Für die Lehrkraft: /.test(built.extra[0].title || '')) f.push(`${PN}: no page for the teacher`);
  else if (!/Lösung/.test(xtext)) f.push(`${PN}: the teacher's page has no key`);
  if (SAFETY.has(mode) && !/Sicherheit/.test(xtext)) f.push(`${PN}: the teacher's page has no safety rule`);
  { const at = unquoted(built.extra.map((x) => adultText(x.bodyHtml)).join(' ')); if (DU.test(at)) f.push(`${PN}: the teacher's page says «${DU.exec(at)[0]}» (the teacher is addressed as Sie)`); }
  const d = pageData($, mode);
  d.faults.forEach((x) => f.push(`${PN}: ${x}`));
  if (mode === 'kresse') cupFaults($, d, lv).forEach((x) => f.push(`${PN}: ${x}`));
  const keys = [];
  const orderKeys = [];
  $('[data-c3-item]').each((i, e) => {
    const el = $(e), id = el.attr('data-c3-item'), key = el.attr('data-c3-key');
    if (key == null || key === '') { f.push(`${PN}: item ${id} has no key`); return; }
    keys.push(key);
    const group = id.replace(/\d+$/, '');
    const opts = el.find('[data-c3-opt]').map((j, x) => ({ w: norm($(x).attr('data-c3-opt')), r: $(x).attr('data-c3-right') === '1' })).get();
    const card = el.hasClass('l2-card') ? el : el.closest('.l2-card').length ? el.closest('.l2-card') : el;
    const ctx = textOf($, card), toks = tokensIn($, card);
    if (el.attr('data-c3-multi')) {
      const flags = opts.map((o) => (o.r ? 1 : 0)).join('');
      if (flags !== key) f.push(`${PN}: the boxes of ${id} (${flags}) are not its key ${key}`);
      const P = mode === 'bau' ? PICK.burg : mode === 'arzt' ? PICK.mit : mode === 'floh' ? Object.fromEntries(Object.entries(d.prices).map(([w, p]) => [w, p <= 3 ? 1 : 0])) : {};
      opts.forEach((o) => { if (!(o.w in P)) f.push(`${PN}: no fact for the box ${o.w}`); else if (P[o.w] !== (o.r ? 1 : 0)) f.push(`${PN}: ${o.w} is ticked ${o.r ? 'right' : 'wrong'} against the facts`); });
      if (!opts.some((o) => o.r) || opts.every((o) => o.r)) f.push(`${PN}: the boxes of ${id} are all alike`);
      return;
    }
    if (opts.length) {
      const right = opts.filter((o) => o.r);
      if (right.length !== 1) { f.push(`${PN}: item ${id} has ${right.length} right options`); return; }
      if (right[0].w !== norm(key)) f.push(`${PN}: the right option of ${id} («${right[0].w}») is not its key «${key}»`);
      if (new Set(opts.map((o) => o.w)).size !== opts.length) f.push(`${PN}: item ${id} prints an option twice`);
      const ri = opts.findIndex((o) => o.r);
      const pk = `${group}|${opts.length}`; (T.pos[pk] = T.pos[pk] || []).push(ri);
      const lens = opts.map((o) => o.w.length);
      (T.lenSets[group] = T.lenSets[group] || new Set()).add(opts.map((o) => o.w).sort().join('|'));
      if (new Set(lens).size > 1) (T.len[group] = T.len[group] || []).push(lens[ri] === Math.max(...lens) && lens.filter((x) => x === lens[ri]).length === 1 ? 1 : 0);
      const exp = expectOpt(mode, ctx, el, $, d);
      if (!exp) f.push(`${PN}: no fact for item ${id} («${ctx.slice(0, 50)}»)`);
      else { const hit = opts.filter((o) => exp.has(o.w)); if (hit.length !== 1 || hit[0].w !== norm(key)) f.push(`${PN}: item ${id} («${ctx.slice(0, 40)}») has key «${key}», the facts say «${[...exp].join('/')}»`); }
      if (/^(r|s)\d/.test(id)) { const st = sharedStem(ctx, key); if (st) f.push(`${PN}: item ${id} («${ctx.slice(0, 40)}») shares a word with its answer «${key}» (${st})`); }
      return;
    }
    if (/^\d+$/.test(key)) {
      const num = expectNum(mode, id, el, $, d, built.html);
      if (num != null) { if (num !== key) f.push(`${PN}: the box ${id} has the key ${key}, the page gives ${num}`); (T.pat[`${lv}|num`] = T.pat[`${lv}|num`] || []); return; }
      const step = el.attr('data-su2-step');
      orderKeys.push([step || ctx, Number(key)]);
      return;
    }
    // a match line: the key names a right card
    const rightCard = el.next();
    const rights = [];
    el.closest('[style*="flex-direction:column"]').children().each((j, r) => { const t2 = textOf($, $(r).children().last()); if (t2) rights.push(t2); });
    if (!rights.includes(norm(key))) f.push(`${PN}: the key «${key}» of ${id} is no card on the right`);
    (T.straight[group] = T.straight[group] || []).push(textOf($, rightCard) === norm(key) ? 1 : 0);
    T.straightN[group] = rights.length;
    const exp = (FACT[mode] || {})[ctx] || null;
    if (!exp) f.push(`${PN}: no fact for the match item ${id} («${ctx.slice(0, 50)}» ${toks.join(',')})`);
    else if (!exp.has(norm(key))) f.push(`${PN}: ${id} («${ctx.slice(0, 40)}») is matched to «${key}», the facts say «${[...exp].join('/')}»`);
    const st = sharedStem(ctx, key); if (st) f.push(`${PN}: the card ${id} («${ctx.slice(0, 40)}») shares a word with its answer «${key}» (${st})`);
  });
  if (orderKeys.length) {
    const seq = ORDER[mode];
    if (!seq) f.push(`${PN}: number boxes on a page with no order`);
    else {
      const placed = orderKeys.map(([txt, k]) => [seq.indexOf(txt), k]);
      if (placed.some(([i]) => i < 0)) f.push(`${PN}: a step card the gate does not know («${orderKeys.find(([txt]) => seq.indexOf(txt) < 0)[0]}»)`);
      const want = placed.map(([i]) => i).sort((a, b) => a - b);
      placed.forEach(([i, k]) => { if (want.indexOf(i) + 1 !== k) f.push(`${PN}: the step «${seq[i]}» has the key ${k}, the order says ${want.indexOf(i) + 1}`); });
      const ks = orderKeys.map(([, k]) => k).sort((a, b) => a - b);
      if (ks.some((k, i) => k !== i + 1)) f.push(`${PN}: the step keys are not 1 … ${ks.length}`);
      (T.straight.order = T.straight.order || []).push(...orderKeys.map(([, k], i) => (k === i + 1 ? 1 : 0)));
      T.straightN.order = orderKeys.length;
    }
  }
  if (keys.length) { const pk = `${lv}`; (T.pat[pk] = T.pat[pk] || []).push(keys.join('|')); }
  if (!$('[data-c3-item]').length) f.push(`${PN}: no item on the page`);
  return f;
}
const newT = () => ({ pos: {}, len: {}, lenSets: {}, straight: {}, straightN: {}, pat: {} });
function tellFaults(name, T) {
  const f = [];
  for (const [k, arr] of Object.entries(T.pos)) {
    const n = Number(k.split('|')[1]); if (arr.length < 20) continue;
    const fixed = T.lenSets[k.split('|')[0]] && T.lenSets[k.split('|')[0]].size < 2;
    if (fixed) { for (let i = 0; i < n; i++) { const s = arr.filter((x) => x === i).length / arr.length; if (s > 1 / n + 0.25) f.push(`${name}: ticking column ${i + 1} of ${k.split('|')[0]} in every row is right in ${(s * 100).toFixed(0)} %`); } continue; }
    for (let i = 0; i < n; i++) { const s = arr.filter((x) => x === i).length / arr.length; if (Math.abs(s - 1 / n) > THR(1 / n, arr.length)) f.push(`${name}: the right option of ${k.split('|')[0]} stands at place ${i + 1} in ${(s * 100).toFixed(0)} % (n ${arr.length})`); }
  }
  for (const [k, arr] of Object.entries(T.straight)) {
    const n = T.straightN[k] || 2; if (arr.length < 20) continue;
    const s = arr.reduce((a, b) => a + b, 0) / arr.length; if (s - 1 / n > THR(1 / n, arr.length)) f.push(`${name}: ${k} runs straight across in ${(s * 100).toFixed(0)} % (expected about ${(100 / n).toFixed(0)} %)`);
  }
  for (const [k, arr] of Object.entries(T.len)) { if (arr.length < 20 || (T.lenSets[k] && T.lenSets[k].size < 2)) continue; const s = arr.reduce((a, b) => a + b, 0) / arr.length; if (s > 0.62) f.push(`${name}: the right option of ${k} is the longest in ${(s * 100).toFixed(0)} %`); }
  for (const [k, arr] of Object.entries(T.pat)) { if (arr.length < 20) continue; const c = {}; arr.forEach((x) => { c[x] = (c[x] || 0) + 1; }); const kk = Object.keys(c).length, top = Math.max(...Object.values(c)) / arr.length; if (top > Math.max(0.5, 1 / kk + THR(1 / kk, arr.length))) f.push(`${name}: the same keys on ${(top * 100).toFixed(0)} % of the copies (${kk} patterns)`); }
  return f;
}

/* ================================================================ 5b. the fault classes of the review of 2026-12-16 (as in qa/verify-de-su-b.js) */
const keyGroups = (html) => { const g = {}; for (const m of html.matchAll(/data-c3-item="([a-z]+)\d+"[^>]*?data-c3-key="([^"]*)"/g)) (g[m[1]] = g[m[1]] || []).push(m[2]); return g; };
const shapeOf = (ks) => { const map = new Map(); return ks.map((k) => { if (!map.has(k)) map.set(k, String.fromCharCode(97 + map.size)); return map.get(k); }).join(''); };
const PATS = {};
function collectPattern(name, html) {
  for (const [g, ks] of Object.entries(keyGroups(html))) { const P = (PATS[`${name}|${g}`] = PATS[`${name}|${g}`] || { shapes: [], keys: new Set(), raws: [] }); P.shapes.push(shapeOf(ks)); P.raws.push(ks.join('|')); ks.forEach((k) => P.keys.add(k)); }
}
/* the review of 2026-12-17 (rows 7, 8, 9, 12): an answer that depends on the copy's own data (the raft that carried more,
 * where the route starts, whether the winner has more than half, nature or people) must not be the same on most copies.
 * For these types every item's key is counted over all copies; a key on more than 80 % of an item's copies fails. */
const FREE = new Set(['G2-909', 'G2-833', 'G2-826', 'G2-618']);
const FR = {};
function collectFree(id, lv, b) {
  if (!FREE.has(id)) return;
  const add = (item, k) => { const o = (FR[`${id} L${lv}|${item}`] = FR[`${id} L${lv}|${item}`] || {}); o[k] = (o[k] || 0) + 1; };
  for (const m of b.html.matchAll(/data-c3-item="([a-z]+\d+)"[^>]*?data-c3-key="([^"]*)"/g)) if (!/^\d+$/.test(m[2])) add(m[1], m[2]);
  if (b.meta && Array.isArray(b.meta.items)) b.meta.items.forEach((x, i) => { const k = String(x).split(':')[1]; if (k) add('kind' + (i + 1), k); });
}
function freeFaults(F, prefix) {
  const f = [];
  for (const [k, o] of Object.entries(F)) {
    if (!k.startsWith(prefix)) continue;
    const n = Object.values(o).reduce((x, y) => x + y, 0); if (n < 20) continue;
    const [top, c] = Object.entries(o).sort((x, y) => y[1] - x[1])[0];
    if (c / n > 0.8) f.push(`${k}: the same answer «${top}» on ${(c / n * 100).toFixed(0)} % of the copies (an answer that should depend on the copy)`);
  }
  return f;
}
function patternFaults(P, name) {
  const f = [];
  if (P.shapes.length < 20 || P.keys.size > 4 || P.keys.size < 2) return f;
  if (P.shapes.every((x) => new Set(x).size === x.length)) return f;
  const n = Math.max(...P.shapes.map((s) => s.length)); if (n < 2) return f;
  const top = (arr) => { const c = {}; arr.forEach((x) => { c[x] = (c[x] || 0) + 1; }); const [k, v] = Object.entries(c).sort((a, b) => b[1] - a[1])[0]; return [k, v / arr.length]; };
  const [sh, sp] = top(P.shapes), [rw, rp] = top(P.raws);
  if (n >= 3 && sp > 0.6) f.push(`${name}: the answers follow one pattern (${sh}) on ${(sp * 100).toFixed(0)} % of the copies`);
  if (n === 2 && rp > 0.9) f.push(`${name}: the same answers (${rw}) on ${(rp * 100).toFixed(0)} % of the copies`);
  if (P.shapes.every((s) => s.length >= 3 && /^a+$/.test(s))) f.push(`${name}: every item has the same answer on every copy`);
  return f;
}
function teacherFaults(PN, html, extra) {
  const f = [];
  const child = norm(cheerio.load(html, null, false).root().text());
  const pages = (extra || []).filter((x) => /data-c3-teacherpage|data-c3-teacher=/.test(x.bodyHtml || '') || /^Für die (Lehrkraft|Erwachsenen)/.test(x.title || ''));
  const all = norm(pages.map((x) => cheerio.load(x.bodyHtml || '', null, false).root().text()).join(' '));
  const said = norm(pages.map((x) => adultText(x.bodyHtml)).join(' '));
  if (/\bkeine?n? [^.]{0,80}\b(abgebildet|gezeichnet)\b|nicht abgebildet/.test(said)) f.push(`${PN}: the teacher page says what is not on the page («${/[^.]*(abgebildet|gezeichnet)[^.]*/.exec(said)[0].trim().slice(0, 80)}»)`);
  const anyWriting = /schreib/i.test(child) || /data-lcs-prim="writing-row"|data-tx-part="write/.test(html);
  const openWriting = /data-lcs-prim="writing-row"|data-tx-part="write|data-dk-blank="1"/.test(html) || /\bSchreibe\b(?!(,? wie viele| die Zahlen| die richtige Zahl| die richtige Nummer| \d))/.test(child);
  if (/\bschreibt (das Kind|es)\b|\bDanach schreibt\b/.test(said) && !anyWriting) f.push(`${PN}: the teacher page says the child writes; the page has no writing`);
  if (/\b(und )?sortiert\b/.test(said) && !/data-tx-part="sort|data-c3-item="sort|Sortiere|sortiere/.test(html + child)) f.push(`${PN}: the teacher page says the child sorts; the page has no sorting`);
  if (/Lesen Sie den Kasten vor/.test(said) && /data-tx-part=/.test(html) && !/data-tx-part="learn"/.test(html)) f.push(`${PN}: the teacher page reads a box the page does not have`);
  const closed = /data-c3-key="[^"]+"|data-dk-answer="|data-g1-choice="|data-s1-key="/.test(html);
  if (closed && !/Lösung/.test(all)) f.push(`${PN}: closed items but no «Lösung» for the teacher`);
  if (openWriting && !/zählt|keine falsche Antwort|Der eigene|Es zählt/.test(all)) f.push(`${PN}: a writing task with no word on what counts`);
  return f;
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
  for (const x of built.extra) {
    const tt = norm(cheerio.load(x.bodyHtml || '', null, false).root().text() + ' ' + (x.title || ''));
    if (ENGLISH.test(tt)) f.push(`${PN}: an English word on an extra page («${ENGLISH.exec(tt)[0]}»)`);
    const at = unquoted(adultText(x.bodyHtml));
    if (/^Für die (Lehrkraft|Erwachsenen)/.test(x.title || '') && DU.test(at)) f.push(`${PN}: the adults' page says «${DU.exec(at)[0]}» (the adults are addressed as Sie)`);
  }
  return f;
}

/* ================================================================ main */
(async () => {
  const t0 = Date.now();
  const read = (fl) => JSON.parse(fs.readFileSync(path.join(WG, 'i18n', fl), 'utf8'));
  const SE = read('strings.en.json'), SD = read('strings.de.json'), LI = read('level-instructions.json');
  let SS = {}; try { SS = read('strings.sv.json'); } catch (e) { SS = {}; }
  const deW = FOREIGN.germanWords(GERMAN, SD, LI, { B0, BANKS });
  let fpages = 0;
  const deTitles = {}; for (const [id, v] of Object.entries(SD)) if (v && v.title) (deTitles[v.title.toLowerCase()] = deTitles[v.title.toLowerCase()] || []).push(id);
  /* 1. registry */
  ok(IDS.length === 10 || ONLY.length, `${IDS.length} types, not 10`);
  const types = {};
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    types[id] = t;
    ok(t.gradeBand === 'G2', `${id}: grade band ${t.gradeBand}`);
    ok(JSON.stringify(t.onlyLocales) === '["de"]', `${id}: onlyLocales is ${JSON.stringify(t.onlyLocales)}`);
    let refused = false; try { t.build({ theme: null, difficulty: 2, locale: 'en', unit: null }, { rng: makeRng('en'), variant: 1, seedVariant: 1 }); } catch (e) { refused = /German only/.test(e.message); }
    ok(refused, `${id}: an English page is built`);
    for (const [S, loc] of [[SE, 'en'], [SD, 'de']]) ok(S[id] && S[id].title && S[id].title.length <= 70 && S[id].instruction, `${id}: the ${loc} title is missing or over 70 characters, or no instruction`);
    for (const lv of ['1', '2', '3']) for (const loc of ['en', 'de']) ok(LI[id] && LI[id][lv] && LI[id][lv][loc], `${id}: no ${loc} instruction for level ${lv}`);
    ok(LI[id] && new Set(['1', '2', '3'].map((l) => LI[id][l] && LI[id][l].de)).size === 3, `${id}: two levels share an instruction`);
    for (const lv of [1, 2, 3]) {
      const h = [1, 2].map((s) => crypto.createHash('sha1').update(buildPage(t, lv, s).html).digest('hex'));
      ok(h[0] !== h[1], `${id} L${lv}: copies 1 and 2 are the same page`);
    }
  }
  for (const id of [...IDS, ...GIDS]) ok(SD[id] && SD[id].title && deTitles[SD[id].title.toLowerCase()].length === 1, `${id}: the German title «${SD[id] && SD[id].title}» is not unique (${SD[id] && deTitles[(SD[id].title || '').toLowerCase()]})`);
  /* 2. bank */
  const bf = bankFaults(B0).concat(figureFaults(BANKS, 'BANKS'), figureFaults(GERMAN, 'GERMAN')); bf.forEach((x) => ok(false, 'bank: ' + x)); if (!bf.length) pass++;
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
        const pf = pageFaults(t, lv, b, T); pf.forEach((x) => { if (!seen.has(x)) { seen.add(x); ok(false, x + ` (seed ${s})`); } }); if (!pf.length) pass++;
        collectPattern(`${id} L${lv}`, b.html); collectFree(id, lv, b);
        const tq = teacherFaults(`${id} L${lv}`, b.html, b.extra); tq.forEach((x) => { if (!seen.has(x)) { seen.add(x); ok(false, x + ` (seed ${s})`); } }); if (!tq.length) pass++;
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
  const glevels = {};
  const gheavy = {};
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
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message.slice(0, 160)}`); break; }
        gpages++;
        const tl = b.html.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '').length; if (tl > worst[0]) worst = [tl, s];
        gheavy[`${id}|${lv}`] = [...new Set([1, 2, worst[1]])];
        collectPattern(`${id} L${lv}`, b.html); collectFree(id, lv, b);
        if (s <= 40 || s % 10 === 0) { const tq = teacherFaults(`${id} L${lv}`, b.html, b.extra); tq.forEach((x) => { if (!seen.has(x)) { seen.add(x); ok(false, x + ` (seed ${s})`); } }); if (!tq.length) pass++; }
        if (s <= 40 || s % 10 === 0) { const g = germanFaults(id, t, b, lv); g.forEach((x) => { if (!seen.has(x)) { seen.add(x); ok(false, x + ` (seed ${s})`); } }); if (!g.length) pass++; }
        if (s <= 40 || s % 10 === 0) {
          let src = null;
          try { src = twin ? (twin.difficulty[lv] ? buildPage(twin, lv, s, 'en') : null) : buildPage(t, lv, s, t.suGermanSrc || 'en'); } catch (e) { ok(false, `${id} L${lv} seed ${s}: its source page does not build (${e.message.slice(0, 120)})`); }
          fpages++; const ff = FOREIGN.foreignFaults(`${id} L${lv} seed ${s}`, b, src, srcW, deW);
          ff.forEach((x) => { const k = x.replace(/ seed \d+:/, ':'); if (!seen.has(k)) { seen.add(k); ok(false, x); } }); if (!ff.length) pass++;
        }
      }
    }
  }
  for (const id of [...IDS, ...GIDS]) for (const lv of [1, 2, 3]) { const fq = freeFaults(FR, `${id} L${lv}|`); fq.forEach((x) => ok(false, x)); if (FREE.has(id) && !fq.length) pass++; }
  for (const id of GIDS) for (const lv of glevels[id] || []) for (const [k, P] of Object.entries(PATS)) if (k.startsWith(`${id} L${lv}|`)) { const pa = patternFaults(P, k); pa.forEach((x) => ok(false, x)); if (!pa.length) pass++; }
  console.log(`German: ${gpages} pages of ${GIDS.length} types made German (${Object.keys(TWIN_OF).length} twins)`);
  console.log(`foreign text: ${fpages} German pages read against their source text`);

  /* 7. poisons */
  let killed = 0, poisons = 0, controls = 0, cleanN = 0;
  const clean = (name, faults) => { controls++; if (!faults.length) cleanN++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  if (!NO_POISON) {
    const fresh = () => JSON.parse(JSON.stringify(B0));
    clean('BP0 the bank', bankFaults(fresh()));
    { const B = fresh(); B.LUFT.find((x) => x.id === 'kohle').k = 1; judge('BP1 a coal power station that keeps the air clean', bankFaults(B), /fact: «Kohle wird verbrannt, damit wir Strom haben\.» hält die Luft sauber/); }
    { const B = fresh(); B.MARKT[0].f.pic = 'pets/hamster'; judge('BP2 a forbidden picture', bankFaults(B), /pets\/hamster is a picture the brief forbids/); }
    { const B = fresh(); B.FLOH[2].f.pic = 'toys/no_such_thing'; judge('BP3 a picture that does not exist', bankFaults(B), /no_such_thing does not exist/); }
    { const B = fresh(); B.FEST.reverse(); judge('BP4 the holidays reversed', bankFaults(B), /fact: the order of the holidays/); }
    { const B = fresh(); const a = B.KRESSE.find((x) => x.id === 'lw'), w = B.KRESSE.find((x) => x.id === 'w'); [a.cm, w.cm] = [w.cm, a.cm]; judge('BP5 the cress heights at the wrong cups', bankFaults(B), /fact: the cress cup (lw|w)/); }
    { const B = fresh(); B.BURG_TEILE.find((x) => x.de === 'Aufzug').right = true; judge('BP9 a castle part the facts do not hold', bankFaults(B), /fact: Aufzug is a part of a castle/); }
    { const B = fresh(); B.BAU[0].f = { slot: 'burg-neu', de: 'Burg' }; judge('BP6 a slot the gate does not list', bankFaults(B), /a drawing slot \(burg-neu\) the gate does not list/); }
    { const B = fresh(); B.ARZT.find((x) => /Fieber/.test(x[0]))[1] = 1; judge('BP7 fever to the dentist', bankFaults(B), /fact: «Lea hat seit gestern hohes Fieber\.» zum Zahnarzt/); }
    { const B = fresh(); B.BAU[0].f = { art: 'no-such-drawing', de: 'Burg' }; judge('BP8 a page drawing that is not installed', bankFaults(B), /no-such-drawing is not installed/); }
    { const B = fresh(); B.ER.Tim = 'Sie'; judge('BP10 a pronoun that does not fit the name', bankFaults(B), /fact: Tim is «Sie»/); }
    const P = (id, lv, s = 1) => ({ t: types[id] || loadType(id), lv, b: buildPage(types[id] || loadType(id), lv, s) });
    const PF = (p, html, extra) => pageFaults(p.t, p.lv, { ...p.b, html: html == null ? p.b.html : html, extra: extra || p.b.extra }, newT());
    const pL = P('G2-900', 2), pB = P('G2-901', 1), pB2 = P('G2-901', 2), pT = P('G2-902', 2), pT3 = P('G2-902', 3), pK = P('G2-903', 2), pK3 = P('G2-903', 3), pA = P('G2-904', 3), pM = P('G2-905', 2), pF = P('G2-906', 3), pS = P('G2-907', 2), pH = P('G2-908', 2), pR = P('G2-909', 2);
    for (const [n, p] of [['G2-900 L2', pL], ['G2-901 L1', pB], ['G2-901 L2', pB2], ['G2-902 L2', pT], ['G2-902 L3', pT3], ['G2-903 L2', pK], ['G2-903 L3', pK3], ['G2-904 L3', pA], ['G2-905 L2', pM], ['G2-906 L3', pF], ['G2-907 L2', pS], ['G2-908 L2', pH], ['G2-909 L2', pR]]) clean('PP0 ' + n, PF(p));
    judge('PP1 two right options', PF(pL, pL.b.html.replace(/data-c3-right="0"/, 'data-c3-right="1"')), /has 2 right options/);
    judge('PP2 an item without a key', PF(pL, pL.b.html.replace(/data-c3-key="[^"]*"/, 'data-c3-key=""')), /has no key/);
    { const h = pL.b.html.replace(/data-c3-item="r1" data-c3-key="([^"]+)"([\s\S]*?)(?=data-c3-item="r2")/, (blk, k, rest) => { const other = k === SCHMUTZIG ? SAUBER : SCHMUTZIG; return `data-c3-item="r1" data-c3-key="${other}"` + rest.replace(/data-c3-opt="([^"]*)" data-c3-right="([01])"/g, (mm, w) => `data-c3-opt="${w}" data-c3-right="${w === other ? 1 : 0}"`); });
      judge('PP3 a sentence in the wrong air column (key and box agree)', PF(pL, h), /the facts say/); }
    { const m = /data-c3-item="b1" data-c3-key="([^"]+)"/.exec(pB.b.html); const w = [...FACT.bau['Mühle']][0] === m[1] ? [...FACT.bau.Burg][0] : [...FACT.bau['Mühle']][0];
      judge('PP4 a building matched to the wrong purpose', PF(pB, pB.b.html.replace(m[0], `data-c3-item="b1" data-c3-key="${w}"`)), /is matched to|the facts say/); }
    { const h = pH.b.html.replace(/data-c3-key="1"/, 'data-c3-key="X1"').replace(/data-c3-key="2"/, 'data-c3-key="1"').replace(/data-c3-key="X1"/, 'data-c3-key="2"');
      judge('PP5 two holidays swapped', PF(pH, h), /the order says/); }
    { // a sum one euro off: the key and its box agree, only the printed prices catch it
      const h = pM.b.html.replace(/data-c3-item="q2" data-c3-key="(\d+) €"([\s\S]*?)(?=<\/div><\/div>)/, (blk, k, rest) => { const nk = `${Number(k) + 7} €`; return `data-c3-item="q2" data-c3-key="${nk}"` + rest.replace(`data-c3-opt="${k} €" data-c3-right="1"`, `data-c3-opt="${nk}" data-c3-right="1"`); });
      judge('PP6 a market sum that the prices do not give (key and box agree)', PF(pM, h), /the facts say/); }
    { const h = pT.b.html.replace(/data-su2-temp="(-?\d+)"([\s\S]*?)data-lcs-value="(-?\d+)"/, (blk, a, mid, b) => `data-su2-temp="${Number(a) + 2}"${mid}data-lcs-value="${Number(b) + 2}"`);
      judge('PP7 a thermometer that shows another value than its key', PF(pT, h), /the facts say/); }
    judge('PP8 no page for the teacher', PF(pL, null, []), /no page for the teacher/);
    judge('PP9 no safety rule', PF(pR, null, pR.b.extra.map((x) => ({ ...x, bodyHtml: x.bodyHtml.replace(/Sicherheit/g, 'Hinweis') }))), /no safety rule/);
    judge('PP10 an English word on the page', PF(pL, pL.b.html.replace('Kreuze an.', 'Check the box.')), /an English word on the page/);
    judge('PP11 a tally box with the wrong count', PF(pR, pR.b.html.replace(/data-c3-item="w1" data-c3-key="(\d+)"/, (m0, n) => `data-c3-item="w1" data-c3-key="${Number(n) + 1}"`)), /the page gives/);
    { const h = pB2.b.html.replace(/data-c3-multi="1" data-c3-key="([01]+)"([\s\S]*?)data-c3-opt="(Aufzug|Garage|Solaranlage|Parkplatz)" data-c3-right="0"/, (m0, k, mid, w) => `data-c3-multi="1" data-c3-key="${k}"${mid}data-c3-opt="${w}" data-c3-right="1"`);
      judge('PP12 a garage ticked as a part of a castle', PF(pB2, h), /ticked right against the facts|are not its key/); }
    judge('PP13 the teacher addressed with du', PF(pL, null, pL.b.extra.map((x) => ({ ...x, bodyHtml: x.bodyHtml.replace('Sprechen Sie', 'Sprich mit deinen Kindern') }))), /the teacher is addressed as Sie/);
    judge('PP14 a card that names its answer', PF(pB, pB.b.html.replace(/(data-c3-item="b1" data-c3-key="Hier ([^ "]+)[^"]*"[\s\S]*?<span class="s1-word"[^>]*>)([^<]+)/, (m0, a, w) => `${a}${w}hof`)), /shares a word with its answer/);
    { const h = pK.b.html.replace(/data-su2-cup="gruen"/, 'data-su2-cup="leer"');
      judge('PP15 a watered cup in the light drawn without cress', PF(pK, h), /is drawn leer, the test gives gruen/); }
    judge('PP16 a change on the sales list one euro off', PF(pF, pF.b.html.replace(/data-c3-item="z1" data-c3-key="(\d+)"/, (m0, n) => `data-c3-item="z1" data-c3-key="${Number(n) + 1}"`)), /the page gives/);
    judge('PP17 a day of the week out of its rank', PF(pT3, pT3.b.html.replace(/data-c3-item="n1" data-c3-key="(\d)"/, (m0, n) => `data-c3-item="n1" data-c3-key="${(Number(n) % 5) + 1}"`)), /the page gives/);
    judge('PP18 a cress height off the table', PF(pK3, pK3.b.html.replace(/data-c3-item="w1" data-c3-key="(\d+)"/, (m0, n) => `data-c3-item="w1" data-c3-key="${Number(n) + 3}"`)), /the page gives/);
    judge('PP19 a market card that prints another price', PF(pM, pM.b.html.replace(/(data-su2-price="[^|"]+\|)(\d)"/, (m0, a, p) => `${a}${(Number(p) % 5) + 1}"`)), /does not print its price/);
    judge('PP20 a market price no German Wochenmarkt asks', PF(pM, pM.b.html.replace(/(data-su2-price="[^|"]+\|)(\d)"/, (m0, x) => `${x}9"`)), /not what it costs at a German Wochenmarkt/);
    // (a) a constant answer pattern
    { const mk = (f) => ({ shapes: Array.from({ length: 400 }, (_, i) => f(i)), raws: Array.from({ length: 400 }, (_, i) => f(i)), keys: new Set(['hilft', 'tut weh']) });
      clean('PA0 shapes that vary', patternFaults(mk((i) => ['abba', 'aaba', 'abaa', 'abbb', 'aabb', 'abab', 'abbaa'][i % 7]), 'PA'));
      judge('PA1 hilft, tut weh, tut weh, hilft on every copy', patternFaults(mk(() => 'abba'), 'PA'), /follow one pattern \(abba\) on 100 %/);
      judge('PA2 two statements always «richtig»', patternFaults({ shapes: Array(400).fill('aa'), raws: Array(400).fill('richtig|richtig'), keys: new Set(['richtig', 'falsch']) }, 'PA'), /the same answers \(richtig\|richtig\)/);
      // the copy-dependent answers (rows 7, 8, 9, 12): a varied one is clean, a constant one fails
      { const vary = { 'X L2|q1': { 'Gruppe Rot': 196, 'Gruppe Blau': 204 } }, fixed = { 'X L2|grid21': { Wohnhaus: 400 } }, most = { 'X L3|vote4': { nein: 370, ja: 30 } };
        clean('PA3c a copy-dependent answer that varies', freeFaults(vary, 'X L2|'));
        judge('PA3 the route starts at the Wohnhaus on every copy', freeFaults(fixed, 'X L2|'), /the same answer «Wohnhaus» on 100 %/);
        judge('PA4 the winner never has more than half', freeFaults(most, 'X L3|'), /the same answer «nein» on 93 %/); } }
    // (b) a teacher page that names what the page lacks
    { const g = loadType('G1-841'), b = buildPage(g, 1, 1);
      clean('PB0 G1-841 L1 teacher page', teacherFaults('PB', b.html, b.extra));
      judge('PB1 «kein Medikament abgebildet» beside a medicine picture', teacherFaults('PB', b.html, b.extra.map((x) => ({ ...x, bodyHtml: x.bodyHtml.replace('Besprechen Sie:', 'Auf dem Blatt ist kein Medikament abgebildet. Besprechen Sie:') }))), /says what is not on the page/);
      const g2 = loadType('G1-852'), b2 = buildPage(g2, 1, 1);
      clean('PB2 G1-852 L1 teacher page', teacherFaults('PB', b2.html, b2.extra));
      judge('PB3 «Danach schreibt das Kind» on a page without writing', teacherFaults('PB', b2.html, b2.extra.map((x) => ({ ...x, bodyHtml: x.bodyHtml.replace('Gehen Sie danach', 'Danach schreibt das Kind seinen Platz auf. Gehen Sie danach') }))), /the child writes; the page has no writing/);
      const g3 = loadType('G1-898'), b3 = buildPage(g3, 2, 1);
      judge('PB4 the box read aloud on a page without a box', teacherFaults('PB', b3.html, b3.extra.map((x) => ({ ...x, bodyHtml: x.bodyHtml.replace('Stufe 1:', 'Lesen Sie den Kasten vor. Stufe 1:') }))), /reads a box the page does not have/); }
    // (c) a closed item without its answer
    { const g = loadType('G2-905'), b = buildPage(g, 3, 1);
      clean('PC0 G2-905 L3 with its Lösung and what counts', teacherFaults('PC', b.html, b.extra));
      judge('PC1 closed items, no teacher page', teacherFaults('PC', b.html, []), /closed items but no «Lösung»/);
      judge('PC3 a writing task with no word on what counts', teacherFaults('PC', b.html, b.extra.map((x) => ({ ...x, bodyHtml: x.bodyHtml.replace(/Der eigene Teil des Kindes/g, 'Hinweis').replace(/zählt/g, 'gilt').replace(/keine falsche Antwort/g, 'eine Antwort') }))), /a writing task with no word on what counts/); }
    // tells
    { const T = newT(); for (let i = 0; i < 400; i++) { T.pos['x|2'] = (T.pos['x|2'] || []).concat(i % 2); T.straight.v = (T.straight.v || []).concat(i % 4 === 0 ? 1 : 0); T.straightN.v = 4; T.len.x = (T.len.x || []).concat(i % 2); T.pat['1'] = (T.pat['1'] || []).concat('k' + (i % 7)); }
      clean('PT0 an even spread', tellFaults('PT', T)); }
    { const T = newT(); T.pos['x|2'] = Array.from({ length: 400 }, (_, i) => (i % 10 < 7 ? 0 : 1)); judge('PT1 the right option mostly first', tellFaults('PT', T), /stands at place 1 in 70 %/); }
    { const T = newT(); T.straight.v = Array.from({ length: 400 }, (_, i) => (i % 2)); T.straightN.v = 4; judge('PT2 match lines mostly straight across', tellFaults('PT', T), /runs straight across in 50 %/); }
    { const T = newT(); T.len.x = Array.from({ length: 400 }, (_, i) => (i % 4 ? 1 : 0)); judge('PT3 the right option mostly the longest', tellFaults('PT', T), /is the longest in 75 %/); }
    { const T = newT(); T.pat['1'] = Array.from({ length: 400 }, (_, i) => (i % 3 ? 'same' : 'k' + i)); judge('PT4 the same keys on most copies', tellFaults('PT', T), /the same keys on 67 %/); }
    { const T = newT(); T.pos['c|2'] = Array.from({ length: 400 }, (_, i) => (i % 5 ? 0 : 1)); T.lenSets.c = new Set(['a|b']); judge('PT5 one sort column right in most rows', tellFaults('PT', T), /ticking column 1 of c in every row is right in 80 %/); }
    // German
    for (const gid of ['G2-800', 'G2-753', 'G2-914'].filter((x) => GERMAN[x])) {
      const g = loadType(gid); const lv = Number(Object.keys(g.difficulty)[0]); const b = buildPage(g, lv, 1);
      clean(`PG0 ${gid} German L${lv}`, germanFaults(gid, g, b, lv));
      if (gid !== 'G2-800') continue;
      judge('PG1 an English word left on a German page', germanFaults(gid, g, { ...b, html: b.html.replace(/(<div[^>]*data-su-german="k"[^>]*>)/, '$1<p>Draw the picture</p>') }, lv), /an English word on the German page/);
      judge('PG2 a German page without the German mark', germanFaults(gid, g, { ...b, html: b.html.replace('data-su-german="k"', '') }, lv), /no German mark/);
      judge('PG3 a type that is not made German', germanFaults(gid, { ...g, suGermanK: false }, b, lv), /not made German/);
      judge('PG4 the adults addressed with du', germanFaults(gid, g, { ...b, extra: [{ title: 'Für die Erwachsenen: x', bodyHtml: '<p>Lies deinem Kind vor.</p>' }] }, lv), /addressed as Sie/);
      judge('PG6 the flag of the United States on a German page', germanFaults(gid, g, { ...b, html: b.html.replace(/(<div[^>]*data-su-german="k"[^>]*>)/, (m0, x) => x + '<svg><rect fill="#3C3B6E"></rect></svg>') }, lv), /flag of the United States/);
      judge('PG5 a dollar price left on a German page', germanFaults(gid, g, { ...b, html: b.html.replace(/(<div[^>]*data-su-german="k"[^>]*>)/, '$1<p>Preis: $3</p>') }, lv), /dollars, °F, inches or 911/);
    }
    // foreign text: an English source, a Swedish source and a twin
    for (const [pid, srcLoc] of [['G2-800', 'en'], ['G2-753', 'sv'], ['G2-914', 'en']]) {
      if (!GERMAN[pid]) continue;
      const g = loadType(pid); const lv = Object.keys(g.difficulty).map(Number).includes(2) ? 2 : Number(Object.keys(g.difficulty)[0]); const b = buildPage(g, lv, 1);
      const tw = TWIN_OF[pid] ? loadType(TWIN_OF[pid]) : null;
      const src = tw ? buildPage(tw, lv, 1, 'en') : buildPage(g, lv, 1, srcLoc);
      const sw = FOREIGN.sourceStringWords(pid, GERMAN[pid], SE, SS, LI);
      clean(`PF0 ${pid} German L${lv} (foreign text)`, FOREIGN.foreignFaults(pid, b, src, sw, deW));
      const srcOnly = [...FOREIGN.printed(src.html, src.extra).flatMap((x) => FOREIGN.words(x))].find((w) => !deW.has(w) && w.length > 3);
      judge(`PF1 ${pid}: a ${srcLoc} answer key on the German page`, FOREIGN.foreignFaults(pid, { ...b, html: b.html + `<span data-c3-item="pz" data-c3-key="${srcOnly}"></span>` }, src, sw, deW), /source-language word/);
      judge(`PF2 ${pid}: a ${srcLoc} head on the adults' page`, FOREIGN.foreignFaults(pid, { ...b, extra: [...b.extra, { title: 'Für die Erwachsenen: ' + srcOnly, bodyHtml: '' }] }, src, sw, deW), /source-language word/);
    }
  }

  /* 5. render (and the render poisons) */
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-de-su-c');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const pg = await browser.newPage();
    let rendered = 0;
    // a one-line text (white-space nowrap) wider than its own box is cut off or runs past its card; the lints measure
    // boxes, not the text inside a fixed-width one-line box (found on the contact sheet of G2-624, 2026-12-17)
    const clipped = () => pg.evaluate(() => {
      const out = [];
      for (const el of document.querySelectorAll('main.ws-body *')) {
        if (el.closest('svg')) continue;
        const cs = getComputedStyle(el);
        if (cs.whiteSpace !== 'nowrap' || cs.display === 'inline' || !el.clientWidth) continue;
        if (el.scrollWidth > el.clientWidth + 2) out.push(`a one-line text cut off (${el.scrollWidth} px in ${el.clientWidth} px): "${(el.textContent || '').trim().slice(0, 50)}"`);
      }
      return out.slice(0, 3);
    });
    const one = async (id, t, lv, v) => {
      const strs = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de');
      ok(strs.source === 'locale', `${id}: the German strings are not in strings.de.json`);
      const base = `${id}-d${lv}-v${v}`;
      let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings: strs, variant: v, page: pg, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); return; }
      rendered++;
      const q = [].concat(r.qa.lints || [], r.qa.verify || [], await clipped()).map((x) => (typeof x === 'string' ? x : JSON.stringify(x)));
      q.slice(0, 4).forEach((x) => ok(false, `${base}: ${x}`)); if (!q.length) pass++;
      for (const fl of fs.readdirSync(OUTD)) if (fl.startsWith(base)) fs.unlinkSync(path.join(OUTD, fl));
    };
    try {
      for (const id of IDS) { const t = types[id]; if (!t) continue; for (const lv of [1, 2, 3]) for (const v of heavy[`${id}|${lv}`] || [1, 2]) await one(id, t, lv, v); }
      for (const id of GIDS) { const t = loadType(id); for (const lv of glevels[id] || []) for (const v of gheavy[`${id}|${lv}`] || [1, 2]) await one(id, t, lv, v); }
      console.log(`render: ${rendered} pages`);
      if (!NO_POISON) {
        const t = types['G2-901'] || loadType('G2-901'); const strs = withLevelInstruction(resolveStrings('G2-901', 'de', t), 'G2-901', 1, 'de');
        await renderInstance({ type: t, theme: null, difficulty: 1, locale: 'de', strings: strs, variant: 1, page: pg, outDir: OUTD, baseName: 'poison' });
        const base = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const reset = () => pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, base);
        const vfy = async () => t.verify(pg);
        clean('PR0 the rendered G2-901 L1 page', await vfy());
        const PR = async (name, fn, re) => { await reset(); await pg.evaluate(fn); judge(name, await vfy(), re); };
        await PR('PR1 the page stack too tall', () => { const r = document.querySelector('[data-dk]'); const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:240px;width:100px;flex:none;background:#ccc'; r.appendChild(d); }, /stack is|below the body|footer/);
        await PR('PR2 a picture 30 px wide', () => { const i = document.querySelector('img.ws-icon'); i.style.width = '30px'; i.style.height = '30px'; }, /a picture 30 px wide/);
        await PR('PR3 a slot left on the page', () => { const im = document.querySelector('img.ws-icon'); const s = document.createElement('div'); s.className = 's1-slot'; s.setAttribute('data-s1-slot', 'x'); s.style.cssText = 'width:60px;height:60px'; s.textContent = 'Zeichnung folgt: x'; im.replaceWith(s); }, /slot|Zeichnung/i);
        await PR('PR4 a card text overflowing', () => { const c = document.querySelector('.c3-wrap'); c.textContent = c.textContent + ' und noch viel mehr Text, der nicht mehr in die Karte passt und hinausläuft'.repeat(6); }, /does not fit|runs out|overflow|clipped/i);
        await reset(); clean('PR5c the rendered page has no one-line text cut off', await clipped());
        await reset(); await pg.evaluate(() => { const s = document.createElement('span'); s.style.cssText = 'display:inline-block;width:200px;white-space:nowrap'; s.textContent = 'Ich habe meinen ersten Büchereiausweis bekommen!'; document.querySelector('[data-dk]').appendChild(s); });
        judge('PR5 a one-line sentence wider than its box', await clipped(), /one-line text cut off/);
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

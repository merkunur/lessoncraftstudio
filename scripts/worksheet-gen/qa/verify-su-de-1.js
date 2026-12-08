#!/usr/bin/env node
/**
 * verify-su-de-1.js — the gate of Batch SU-1 (German Sachunterricht Klasse 1, Daily Teaching System, 2026-12-08):
 * G1-751 … G1-768 (types/_shared/su-de-1*.js, data/sach/su-de-1.js).
 *
 *   node qa/verify-su-de-1.js [--seeds=400] [--quick] [--no-render] [--sweep=N] [--only=G1-751,...] [--no-poison]
 *
 * Sections:
 *   1  registry  18 types, German only, title <= 70, an en + de instruction per level, three different levels,
 *                American spelling in English, levelSetWords, the copies of a level differ
 *   2  bank      every library picture exists, is colour and not refused; no drawing slot is left (art batch A,
 *                2026-12-08: every page drawing { art } is an installed, locked drawing sachunterricht/<noun> of the
 *                colour-art overlay whose render on disk is the one installed, and shows what the GATE'S OWN table says
 *                it shows: its word, the body language of its sentence, a safe or dangerous place); every fact of the bank against the GATE'S OWN fact table (DGE circle, winter groups,
 *                harvest seasons, body language, KAI, sichtbar …), written here and not read from the bank
 *   3  pages     SEEDS pages a level: every item has a key; an item with options has ONE right option and it is the
 *                key; every key against what the gate reads off the page (the word, the picture, the drawing, the
 *                tree's pointers, the pot's setup) and its own fact table; an order is a permutation; slots listed;
 *                a page drawing shows the installed overlay render; no slot; meta.art is the page's drawings;
 *                no placeholder, no French quotation marks, no space before punctuation, a teacher's page
 *   4  tells     over all SEEDS pages of a level: the right option's place, a column ticked "always", the first
 *                row's key, a match line or an order card that sits straight across; threshold
 *                max(0.12, 3.5·sqrt(p(1-p)/n))
 *   5  render    the heaviest pages of each level and copies 1 and 2 through the real print pipeline: every lint and
 *                the type's own verify (stack 620-740, fit, pictures >= 48 px, slots named and fitting)
 *   6  poisons   every check spoiled once, each must fail with its own message; each against a clean control
 *   7  German    the eleven English-only types made German (su-de-1-german.js): SEEDS German pages a level never refuse,
 *                carry the German mark, keep no English text; German title <= 70 and a German instruction per level;
 *                the English page carries no German mark; rendered in section 5 with the type's own verify
 *                (--only takes these ids too)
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
const B0 = require(path.join(WG, 'data', 'sach', 'su-de-1.js'));
const ART = require(path.join(WG, 'types', '_shared', 'su-de-1-art.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const SEEDS = Number(opt('seeds', QUICK ? 60 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 2 : 6));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const MODE = {
  'G1-751': 'tiere', 'G1-752': 'kai', 'G1-753': 'winter', 'G1-754': 'baum', 'G1-755': 'tag', 'G1-756': 'leben', 'G1-757': 'wahr',
  'G1-758': 'sichtbar', 'G1-759': 'schulweg', 'G1-760': 'kresse', 'G1-761': 'pflege', 'G1-762': 'kreis', 'G1-763': 'ernte',
  'G1-764': 'laub', 'G1-765': 'frueh', 'G1-766': 'feste', 'G1-767': 'stellen', 'G1-768': 'koerper',
};
// (art batch A, 2026-12-08: no mode waits for drawings any more; a slot on any page is a drawing missing)
const WAITS = new Set([]);
/** the modes that draw page drawings (art batch A) */
const ART_MODES = new Set(['kreis', 'ernte', 'laub', 'frueh', 'feste', 'stellen', 'koerper']);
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
/** pages of the child's own (no closed item): one page is the whole level */
const TEMPLATE = { 'tag 3': 1, 'leben 3': 1, 'pflege 3': 1, 'kresse 3': 6 };
const minDistinct = (mode, lv) => TEMPLATE[`${mode} ${lv}`] || 6;

let pass = 0;
const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const norm = (s) => String(s).replace(/­/g, '').replace(/[\s⁠]+/g, ' ').trim();
const esc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** a whole word (Unicode letters; \b is ASCII-only) */
const hasWord = (s, w) => new RegExp(`(?<!\\p{L})${esc(w)}(?!\\p{L})`, 'u').test(s);
const inFonts = (ch) => { const c = ch.codePointAt(0); return c <= 0x24f || (c >= 0x2000 && c <= 0x206f) || [0x2192, 0x20ac].includes(c); };
const SPACE_PUNCT = /\s[.,!?;:](?!\d)/;
const FIXED_ORDER = [['ja', 'nein'], ['richtig', 'falsch']];

/* ================================================================ the gate's own facts (never read from the bank) */
const F = {
  // what the animal gives (level 1: one gift each) and where a product comes from (level 2)
  gives: { 'farm animals/cow': 'Milch', 'farm animals/chicken': 'Eier', 'farm animals/sheep': 'Wolle', 'farm animals/bee': 'Honig' },
  from: { Milch: 'Kuh', 'Käse': 'Kuh', Joghurt: 'Kuh', Butter: 'Kuh', Eier: 'Huhn', Honig: 'Biene', Schinken: 'Schwein' },
  chain: { Gras: 1, Blume: 1, Kuh: 2, Biene: 2, Milch: 3, Honig: 3, 'Käse': 4, Joghurt: 4 },
  // KAI: Kauflächen first, Außenflächen, Innenflächen
  kai: { 'kai-k': [1, 'K', 'Kauflächen'], 'kai-a': [2, 'A', 'Außenflächen'], 'kai-i': [3, 'I', 'Innenflächen'] },
  teeth: { Apfel: 'gut', Karotte: 'gut', 'Käse': 'gut', Wasser: 'gut', Gurke: 'gut', Bonbon: 'schlecht', Lutscher: 'schlecht', Schokolade: 'schlecht', Cola: 'schlecht', Kuchen: 'schlecht' },
  teethSent: [[/morgens und abends/, 'richtig'], [/zwei Minuten/, 'richtig'], [/zuerst die Kauflächen/, 'richtig'], [/Bonbon/, 'falsch'], [/nur die Zähne vorne/, 'falsch'], [/einmal in der Woche/, 'falsch']],
  // winter: Zugvögel / Winterschlaf / Winterruhe / winteraktiv (the German Grundschule groups)
  winter: { Storch: 'zieht', Schwalbe: 'zieht', Igel: 'schlaf', Fledermaus: 'schlaf', 'Eichhörnchen': 'ruhe', Dachs: 'ruhe', Fuchs: 'wach', Hirsch: 'wach', Spatz: 'wach', Specht: 'wach', Elster: 'wach' },
  winterCol: {
    1: { zieht: 'fliegt im Herbst weg', schlaf: 'bleibt im Winter hier', ruhe: 'bleibt im Winter hier', wach: 'bleibt im Winter hier' },
    2: { zieht: 'zieht in den Süden', schlaf: 'hält Winterschlaf', ruhe: 'hält Winterruhe' },
    3: { zieht: 'zieht weg', schlaf: 'Winterschlaf', ruhe: 'Winterruhe', wach: 'bleibt wach' },
  },
  winterQ: [[/Warum fliegen Störche/, 'Im Winter finden sie hier kein Futter.'], [/Was frisst das Eichhörnchen/, 'Nüsse aus seinem Versteck']],
  // the tree: where a pointer may end (tree drawing coordinates)
  treeAt: (x, y) => (y > 216 ? 'Wurzel' : x >= 106 && x <= 134 && y >= 120 && y <= 216 ? 'Stamm' : x >= 188 && x <= 226 && y >= 66 && y <= 122 ? 'Blatt'
    : y < 50 && Math.abs(x - 120) < 40 ? 'Krone' : x < 60 && y >= 56 && y <= 84 ? 'Zweig' : x >= 60 && x <= 110 && y >= 84 && y <= 112 ? 'Ast' : null),
  // the crown circles of the tree drawing: the Zweig pointer ends OUTSIDE them (inside, it reads as the Ast)
  treeCrown: [[120, 52, 40], [76, 66, 34], [164, 66, 34], [46, 82, 24], [196, 82, 24], [104, 92, 28], [140, 92, 28]],
  conifers: ['tree/spruce', 'tree/fir', 'tree/pine'],
  laubNadel: [[/^Blatt$/, 'Laubbaum'], [/^Zapfen$/, 'Nadelbaum'], [/Nadeln/, 'Nadelbaum'], [/breite Blätter/, 'Laubbaum'], [/Herbst bunt/, 'Laubbaum']],
  day: { aufstehen: 1, 'frühstücken': 2, 'in der Schule lernen': 3, 'nachmittags spielen': 4, 'schlafen gehen': 5 },
  daySent: [[/Wecker/, 'morgens'], [/frühstücke/, 'morgens'], [/zur Schule/, 'morgens'], [/Schlafanzug/, 'abends'], [/Abendbrot/, 'abends'], [/ins Bett/, 'abends']],
  life: { Baby: 1, Kindergartenkind: 2, Schulkind: 3, Erwachsener: 4, 'alter Mensch': 5 },
  lifeIcon: { 'leben-baby': 'Baby', 'leben-kleinkind': 'Kindergartenkind', 'leben-schulkind': 'Schulkind', 'leben-erwachsen': 'Erwachsener', 'leben-alt': 'alter Mensch' },
  made: [/Drache/, /Fee /, /Riese/, /Frosch wurde/, /spricht mit/, /fährt mit dem Fahrrad/, /Flügel/],
  real: [/Pferd frisst Gras/, /Huhn legt Eier/, /Kuh gibt Milch/, /Hund bellt/, /Ritter auf Burgen/, /dicke Mauern/, /ritten auf Pferden/, /König trug eine Krone/],
  seen: [[/(?<!\p{L})helle?(?!\p{L})|Reflektor|Licht am|Leuchtband/u, 'hilft'], [/dunkel|dunkl|schwarz/, 'hilft nicht']],
  seenSent: [[/helle Kleidung früher/, 'richtig'], [/Reflektoren leuchten/, 'richtig'], [/sieht der Fahrer mich auch/, 'falsch'], [/Dunkle Kleidung sieht man im Dunkeln gut/, 'falsch']],
  signs: { 'zeichen-z350': 'Hier ist ein Zebrastreifen.', 'zeichen-z136': 'Achtung, hier sind oft Kinder!', 'zeichen-z239': 'Dieser Weg ist für Fußgänger.', ampel: 'Hier gehe ich bei Grün.' },
  cress: { gut: 'grün und kräftig', dunkel: 'gelb, lang und dünn', trocken: 'welk und vertrocknet' },
  // review 2026-12-08: each need belongs to ONE pet (the cat's no longer names the cat, the hamster's no longer fits the
  // cat, the rabbit's no longer fits the dog)
  pet: { 'pets/dog': /Gassi/, 'pets/cat': /Kratzbaum/, 'pets/hamster': /Laufrad/, 'pets/rabbit': /Heu/, 'pets/goldfish': /Aquarium/ },
  petsL2: ['Kaninchen'],
  // DGE-Ernährungskreis 2024
  dge: { Wasser: 1, Apfel: 2, Birne: 2, Karotte: 2, Brokkoli: 2, Erdbeere: 2, 'Walnüsse': 3, Linsen: 3, Brot: 4, Kartoffel: 4, Nudeln: 4, 'Brötchen': 4, Reis: 4, 'Öl': 5, Milch: 6, 'Käse': 6, Joghurt: 6, Fisch: 7, Eier: 7, Schinken: 7 },
  // food a Klasse-1 child puts in another field with a good reason (milk is drunk: Getränke; butter is made of milk)
  dgeTwoFields: ['Milch', 'Butter', 'Saft'],
  // the DGE names the field «Gemüse und Obst» (2024; review 2026-12-08)
  dgeNames: ['', 'Getränke', 'Gemüse und Obst', 'Hülsenfrüchte und Nüsse', 'Getreide, Getreideprodukte und Kartoffeln', 'Öle und Fette', 'Milch und Milchprodukte', 'Fisch, Fleisch, Wurst und Eier'],
  dgeQ: [[/am meisten trinken/, 'Wasser'], [/viel essen/, 'Gemüse und Obst'], [/nur wenig/, 'Öle und Fette']],
  // the main German harvest season
  harvest: { Spargel: 'Frühling', Erdbeere: 'Sommer', Kirsche: 'Sommer', Apfel: 'Herbst', Birne: 'Herbst', 'Kürbis': 'Herbst', 'Grünkohl': 'Winter' },
  leaf: { 'miscellaneous/leaf': 'Ahorn', eichenblatt: 'Eiche', buchenblatt: 'Buche', kastanienblatt: 'Kastanie', lindenblatt: 'Linde' },
  fruitOf: { Ahorn: 'Ahornfrucht', Eiche: 'Eichel', Buche: 'Buchecker', Kastanie: 'Kastanie', Linde: 'Lindenfrucht' },
  fruitTok: { Ahornfrucht: 'ahornfrucht', Eichel: 'miscellaneous/acorn', Buchecker: 'buchecker', Kastanie: 'kastanie', Lindenfrucht: 'lindenfrucht' },
  flower: { 'flowers/tulip': 'Tulpe', 'flowers/daffodil': 'Osterglocke', schneegloeckchen: 'Schneeglöckchen', krokus: 'Krokus' },
  bulbAt: (x, y) => (y > 112 ? 'Wurzeln' : y >= 74 && y <= 112 ? 'Zwiebel' : y < 34 && Math.abs(x - 60) <= 14 ? 'Blüte' : y >= 28 && y <= 66 && Math.abs(x - 60) >= 10 ? 'Blatt' : null),
  fest: { 'thanksgivinng/harvest': 'Erntedank', martinslaterne: 'Sankt Martin', nikolaus: 'Nikolaus', 'tree/fir': 'Weihnachten', faschingsmaske: 'Fasching', 'easter/egg': 'Ostern' },
  festRank: { Erntedank: 1, 'Sankt Martin': 2, Nikolaus: 3, Weihnachten: 4, Fasching: 5, Ostern: 6 },
  place: [[/Zebrastreifen|Ampel bei Grün/, 'sicher'], [/parkenden Autos|Kurve|Einfahrt/, 'gefährlich']],
  // links, rechts, noch einmal links (German Verkehrserziehung; review 2026-12-08)
  step: { 'am Bordstein stehen bleiben': 1, 'nach links schauen': 2, 'nach rechts schauen': 3, 'noch einmal nach links schauen': 4, 'zügig hinübergehen': 5 },
  stepIcon: { 'schritt-stop-kerb': 'am Bordstein stehen bleiben', 'schritt-look-left': 'nach links schauen', 'schritt-look-right': 'nach rechts schauen', 'schritt-look-left-again': 'noch einmal nach links schauen', 'schritt-walk-across': 'zügig hinübergehen' },
  // what each page drawing shows (opened one by one 2026-12-08; never read from the bank)
  art: { walnuesse: 'Walnüsse', linsen: 'Linsen', spargel: 'Spargel', gruenkohl: 'Grünkohl', ahornfrucht: 'Ahornfrucht', eichenblatt: 'Eichenblatt', buchenblatt: 'Buchenblatt', buchecker: 'Buchecker', kastanienblatt: 'Kastanienblatt', kastanie: 'Kastanie', lindenblatt: 'Lindenblatt', lindenfrucht: 'Lindenfrucht', schneegloeckchen: 'Schneeglöckchen', krokus: 'Krokus', martinslaterne: 'Laterne', nikolaus: 'Nikolaus', faschingsmaske: 'Maske', geburtstagstorte: 'Geburtstagstorte', 'zwischen-parkenden-autos': 'parkende Autos', kurve: 'Kurve', einfahrt: 'Einfahrt' },
  bodyArt: { 'hund-freut-sich': 'freut sich', 'katze-schnurrt': 'freut sich', 'hund-knurrt': 'warnt', 'katze-faucht': 'warnt', 'hund-hat-angst': 'hat Angst', 'katze-hat-angst': 'hat Angst' },
  bodyTier: { 'hund-freut-sich': 'Hund', 'hund-knurrt': 'Hund', 'hund-hat-angst': 'Hund', 'katze-schnurrt': 'Katze', 'katze-faucht': 'Katze', 'katze-hat-angst': 'Katze' },
  placeArt: { 'zwischen-parkenden-autos': 'gefährlich', kurve: 'gefährlich', einfahrt: 'gefährlich', 'schritt-walk-across': 'sicher', ampel: 'sicher' },
  body: [[/wedelt.*spielen/, 'freut sich'], [/schnurrt/, 'freut sich'], [/knurrt/, 'warnt'], [/faucht/, 'warnt'], [/zieht den Schwanz ein/, 'hat Angst'], [/duckt sich/, 'hat Angst']],
  bodyRule: [[/knurrt\. Ich gehe langsam weg/, 'richtig'], [/faucht\. Ich streichle sie/, 'falsch'], [/frage, bevor ich/, 'richtig'], [/nehme ihm das Futter weg/, 'falsch']],
};
const byRule = (rules, s) => { const hit = [...new Set(rules.filter(([re]) => re.test(s)).map(([, k]) => k))]; return hit.length === 1 ? hit[0] : null; };
const fromMap = (map, s) => { const hit = Object.keys(map).filter((w) => hasWord(s, w)); const v = [...new Set(hit.map((w) => map[w]))]; return v.length === 1 ? v[0] : null; };

/* ================================================================ 2. the bank, against the gate's facts */
/** refused pictures (lib/picture-refusals.js: refused for pages that NAME the noun in the singular) used here for what
 *  they show, each opened on a contact sheet 2026-12-08: an auditable list, never a loosened check */
const REFUSAL_OK = {
  'At the Supermarket/egg': 'named «Eier» (plural): the tray shows three eggs',
  'activities/knitting': 'named «Wolle»: a ball of wool with two needles',
  'classroom/student': 'captioned «in der Schule lernen»: a child at a school desk',
  'thanksgivinng/harvest': 'named «Erntedank»: a cart full of harvested pumpkins, apples and corn',
};
function bankFaults(B) {
  const f = [];
  const pics = [], slots = [], arts = [];
  const walk = (x, where) => {
    if (!x || typeof x !== 'object') return;
    if (Array.isArray(x)) { x.forEach((y) => walk(y, where)); return; }
    if (typeof x.pic === 'string') pics.push([x.pic, where]);
    if (typeof x.slot === 'string') slots.push([x.slot, where]);
    if (typeof x.art === 'string') arts.push([x.art, where, x.de]);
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
  const ART_BANKS = new Set(['KREIS_ESSEN', 'ERNTE', 'BAEUME', 'FRUEH', 'FESTE', 'GEBURTSTAG', 'STELLEN', 'KOERPER']);
  for (const [a, where, de] of arts) {
    if (!ART_BANKS.has(where)) f.push(`${where}: the page drawing ${a} is in a bank of a page that draws none`);
    artFaults(a).forEach((x) => f.push(`${where}: ${x}`));
    if (where === 'KOERPER') continue;   // the rows below: the sentence and the feeling
    if (F.art[a] !== de) f.push(`${where}: the drawing ${a} is named «${de}», the gate reads «${F.art[a]}»`);
  }
  for (const k of B.KOERPER) {
    if (F.bodyArt[k.art] !== byRule(F.body, k.de)) f.push(`KOERPER: the drawing ${k.art} shows «${F.bodyArt[k.art]}», its sentence «${k.de}» says «${byRule(F.body, k.de)}»`);
    if (F.bodyTier[k.art] !== k.tier) f.push(`KOERPER: the drawing ${k.art} is not a ${k.tier}`);
  }
  for (const x of B.STELLEN) { const tk = x.fig.art || x.fig.svg; if (F.placeArt[tk] !== (x.sicher ? 'sicher' : 'gefährlich')) f.push(`STELLEN: the drawing ${tk} shows a ${F.placeArt[tk]} place, keyed ${x.sicher ? 'sicher' : 'gefährlich'}`); }
  // facts
  for (const [t, g] of B.GIBT_L1) if (F.gives[B.TIERE[t].pic] !== B.GABEN[g].de) f.push(`GIBT_L1: ${B.TIERE[t].de} gives ${B.GABEN[g].de}, the gate reads ${F.gives[B.TIERE[t].pic]}`);
  for (const g of B.GIBT_L2.dairy) if (F.from[B.GABEN[g].de] !== 'Kuh') f.push(`GIBT_L2: ${B.GABEN[g].de} is not from the cow`);
  for (const [g, t] of B.GIBT_L2.other) if (F.from[B.GABEN[g].de] !== B.TIERE[t].de) f.push(`GIBT_L2: ${B.GABEN[g].de} is keyed ${B.TIERE[t].de}, the gate reads ${F.from[B.GABEN[g].de]}`);
  for (const ch of B.KETTEN) { const r = ch.map((x) => F.chain[(B.GABEN[x] || B.TIERE[x]).de]); if (r.some((y, i) => y !== i + 1)) f.push(`KETTEN: the chain ${ch.join('>')} is not in the gate's order`); }
  B.KAI.forEach((k, i) => { const e = Object.values(F.kai).find((v) => v[1] === k.k); if (!e || e[0] !== i + 1 || e[2] !== k.name) f.push(`KAI: ${k.k} ${k.name} is step ${i + 1}, the gate reads ${e && e[0]}`); });
  for (const p of B.ZAHN_GUT) if (F.teeth[p.de] !== 'gut') f.push(`ZAHN_GUT: ${p.de} is keyed good for the teeth, the gate reads ${F.teeth[p.de]}`);
  for (const p of B.ZAHN_SCHLECHT) if (F.teeth[p.de] !== 'schlecht') f.push(`ZAHN_SCHLECHT: ${p.de} is keyed bad for the teeth, the gate reads ${F.teeth[p.de]}`);
  for (const [s, t] of B.ZAHN_SAETZE) if (byRule(F.teethSent, s) !== (t ? 'richtig' : 'falsch')) f.push(`ZAHN_SAETZE: «${s}» is keyed ${t}, the gate reads ${byRule(F.teethSent, s)}`);
  for (const [grp, arr] of Object.entries(B.WINTER)) for (const p of arr) { const want = grp === 'bleibt' ? 'wach' : grp; if (F.winter[p.de] !== want) f.push(`WINTER: ${p.de} is keyed ${grp}, the gate reads ${F.winter[p.de]}`); }
  for (const [x, k] of B.LAUB_NADEL) { const r = byRule(F.laubNadel, x.de); if (r !== (k ? 'Nadelbaum' : 'Laubbaum')) f.push(`LAUB_NADEL: «${x.de}» is keyed ${k ? 'Nadelbaum' : 'Laubbaum'}, the gate reads ${r}`); }
  for (const t of B.TAG) if (!(t.de in F.day)) f.push(`TAG: «${t.de}» is not in the gate's day`);
  { const d = B.TAG.map((t) => F.day[t.de]); if (d.some((x, i) => i && x < d[i - 1])) f.push('TAG: the day is not in order'); }
  for (const l of B.LEBEN) if (F.life[norm(l.de)] !== B.LEBEN.indexOf(l) + 1) f.push(`LEBEN: ${norm(l.de)} is step ${B.LEBEN.indexOf(l) + 1}, the gate reads ${F.life[norm(l.de)]}`);
  for (const [s, t] of B.WAHR_L1.concat(B.WAHR_L2)) { const m = F.made.some((re) => re.test(s)), r = F.real.some((re) => re.test(s)); if (m === r || r !== t) f.push(`WAHR: «${s}» is keyed ${t ? 'real' : 'made up'}, the gate reads ${m === r ? '?' : r ? 'real' : 'made up'}`); }
  for (const [s, h] of B.SICHTBAR) if (byRule(F.seen, s) !== (h ? 'hilft' : 'hilft nicht')) f.push(`SICHTBAR: «${s}» is keyed ${h}, the gate reads ${byRule(F.seen, s)}`);
  for (const [s, t] of B.SICHT_SAETZE) if (byRule(F.seenSent, s) !== (t ? 'richtig' : 'falsch')) f.push(`SICHT_SAETZE: «${s}» is keyed ${t}, the gate reads ${byRule(F.seenSent, s)}`);
  for (const z of B.ZEICHEN) if (F.signs['zeichen-' + z.id] !== z.de) f.push(`ZEICHEN: ${z.id} reads «${z.de}», the gate reads «${F.signs['zeichen-' + z.id]}»`);
  for (const k of B.KRESSE) { const want = !k.licht ? 'dunkel' : !k.wasser ? 'trocken' : 'gut'; if (k.ergebnis !== want) f.push(`KRESSE: pot ${k.id} is keyed ${k.ergebnis}, the gate reads ${want}`); if (B.KRESSE_ERGEBNIS[k.ergebnis] !== F.cress[want]) f.push(`KRESSE: «${B.KRESSE_ERGEBNIS[k.ergebnis]}» for ${want}`); }
  for (const [p, s] of B.PFLEGE_L1) if (!F.pet[p.pic] || !F.pet[p.pic].test(s)) f.push(`PFLEGE_L1: ${p.de} is keyed «${s}», the gate reads ${F.pet[p.pic]}`);
  for (const [p, s] of B.PFLEGE_L1) if (s.toLowerCase().includes(p.de.toLowerCase().slice(0, 5))) f.push(`PFLEGE_L1: the need «${s}» names its own pet (${p.de})`);
  for (const tier of Object.keys(B.PFLEGE_L2)) if (!F.petsL2.includes(tier)) f.push(`PFLEGE_L2: ${tier} has a weekly plan the gate does not hold (a hamster's cage is not cleaned completely every week)`);
  for (const [p] of B.KREIS_ESSEN) if (F.dgeTwoFields.includes(p.de)) f.push(`KREIS_ESSEN: ${p.de} has two defensible fields for a child`);
  { const z = ART.TREE_PIN.zweig[0], a = ART.TREE_PIN.ast[0], d = Math.hypot(z[0] - a[0], z[1] - a[1]);
    if (F.treeCrown.some(([cx, cy, r]) => Math.hypot(z[0] - cx, z[1] - cy) < r + 4)) f.push('the tree: the Zweig pointer ends inside the crown, where it reads as the Ast');
    if (d < 60) f.push(`the tree: the Zweig and Ast pointers are ${Math.round(d)} units apart (at least 60)`); }
  for (const [, tasks] of Object.entries(B.PFLEGE_L2)) for (const [t, k] of tasks) if ((/sauber machen/.test(t) ? 'woche' : 'tag') !== k) f.push(`PFLEGE_L2: «${t}» is keyed ${k}`);
  for (const [p, n] of B.KREIS_ESSEN) if (F.dge[p.de] !== n) f.push(`KREIS_ESSEN: ${p.de} is keyed field ${n}, the gate reads ${F.dge[p.de]}`);
  ART.KREIS.forEach((g) => { if (F.dgeNames[g.n] !== g.name) f.push(`the circle: field ${g.n} is named «${g.name}», the DGE names it «${F.dgeNames[g.n]}»`); });
  for (const [q, o, r] of B.KREIS_FRAGEN) if (byRule(F.dgeQ, q) !== o[r]) f.push(`KREIS_FRAGEN: «${q}» is keyed ${o[r]}, the gate reads ${byRule(F.dgeQ, q)}`);
  const seasonOf = { fruehling: 'Frühling', sommer: 'Sommer', herbst: 'Herbst', winter: 'Winter' };
  for (const [s, arr] of Object.entries(B.ERNTE)) for (const p of arr) if (F.harvest[p.de] !== seasonOf[s]) f.push(`ERNTE: ${p.de} is keyed ${seasonOf[s]}, the gate reads ${F.harvest[p.de]}`);
  for (const t of B.BAEUME) { const tok = t.blatt.pic || t.blatt.art; if (F.leaf[tok] !== t.name) f.push(`BAEUME: the leaf ${tok} is keyed ${t.name}, the gate reads ${F.leaf[tok]}`); if (F.fruitOf[t.name] !== t.frucht.de) f.push(`BAEUME: ${t.name} bears ${t.frucht.de}, the gate reads ${F.fruitOf[t.name]}`); if (F.fruitTok[t.frucht.de] !== (t.frucht.pic || t.frucht.art)) f.push(`BAEUME: the fruit ${t.frucht.de} is drawn as ${t.frucht.pic || t.frucht.art}`); }
  for (const fl of B.FRUEH) if (F.flower[fl.pic || fl.art] !== fl.de) f.push(`FRUEH: ${fl.pic || fl.art} is named ${fl.de}, the gate reads ${F.flower[fl.pic || fl.art]}`);
  B.FESTE.forEach((x, i) => { if (F.fest[x.fig.pic || x.fig.art] !== x.de) f.push(`FESTE: ${x.fig.pic || x.fig.art} is named ${x.de}, the gate reads ${F.fest[x.fig.pic || x.fig.art]}`); if (F.festRank[x.de] !== i + 1) f.push(`FESTE: ${x.de} is place ${i + 1} in the school year, the gate reads ${F.festRank[x.de]}`); });
  for (const s of B.STELLEN) if (byRule(F.place, s.de) !== (s.sicher ? 'sicher' : 'gefährlich')) f.push(`STELLEN: «${s.de}» is keyed ${s.sicher ? 'sicher' : 'gefährlich'}, the gate reads ${byRule(F.place, s.de)}`);
  B.SCHRITTE.forEach((s, i) => { if (F.step[s.de] !== i + 1) f.push(`SCHRITTE: «${s.de}» is step ${i + 1}, the gate reads ${F.step[s.de]}`); if (F.stepIcon['schritt-' + s.id] !== s.de) f.push(`SCHRITTE: the drawing ${s.id} is named «${s.de}»`); });
  for (const k of B.KOERPER) if (byRule(F.body, k.de) !== B.GEFUEHLE[k.g]) f.push(`KOERPER: «${k.de}» is keyed ${B.GEFUEHLE[k.g]}, the gate reads ${byRule(F.body, k.de)}`);
  for (const [s, t] of B.TIER_REGELN) if (byRule(F.bodyRule, s) !== (t ? 'richtig' : 'falsch')) f.push(`TIER_REGELN: «${s}» is keyed ${t}, the gate reads ${byRule(F.bodyRule, s)}`);
  // every text of the bank: no French quotation marks, no space before punctuation, every sign in a page font
  const strs = []; const walkS = (x) => { if (typeof x === 'string') strs.push(x); else if (x && typeof x === 'object') Object.values(x).forEach(walkS); }; walkS(B);
  for (const s of strs) {
    if (/[«»]/.test(s)) f.push(`the bank has French quotation marks («${s.slice(0, 40)}»)`);
    if (SPACE_PUNCT.test(s)) f.push(`the bank: a space before a punctuation mark («${s.slice(0, 40)}»)`);
    const bad = [...s].find((ch) => !inFonts(ch) && ch !== '­'); if (bad) f.push(`the bank: the sign ${bad} is in no page font`);
  }
  return f;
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
/** the label number -> pointer end of a labelled drawing (lines from the pin to the label circle, the number inside) */
function pointers($, svgSel) {
  const out = {};
  const s = $(svgSel).first(); if (!s.length) return out;
  const lines = s.find('line').toArray().map((l) => ['x1', 'y1', 'x2', 'y2'].map((a) => Number($(l).attr(a))));
  s.find('text').each((i, t) => {
    const n = norm($(t).text()); if (!/^\d$/.test(n)) return;
    const x = Number($(t).attr('x')), y = Number($(t).attr('y'));
    const l = lines.find(([, , x2, y2]) => Math.abs(x2 - x) < 1 && Math.abs(y2 - (y - 7)) < 4) || lines.find(([, , x2, y2]) => Math.abs(x2 - x) < 2 && Math.abs(y2 - y) < 12);
    if (l) out[n] = [l[0], l[1]];
  });
  return out;
}
/** the expected key of one item, read by the gate; null: the gate cannot read it */
function expect(mode, lv, id, cx, $, P) {
  const p = id.replace(/\d+$/, ''), T = cx.text;
  switch (mode) {
    case 'tiere':
      if (p === 'v') return one(cx.pics.map((x) => F.gives[x]));
      if (p === 'r') return fromMap(F.from, T);
      if (p === 'w') return /Wolle/.test(T) ? 'Schaf' : null;
      return null;
    case 'kai':
      if (p === 'r') { const g = fromMap(F.teeth, T); return g ? g + ' für die Zähne' : null; }
      if (p === 's') return byRule(F.teethSent, T);
      { const k = one(cx.icons.map((x) => F.kai[x])); if (!k) return null; return p === 'k' ? String(k[0]) : p === 'b' ? k[1] : p === 'w' ? k[2] : null; }
    case 'winter':
      if (p === 'r') { const g = fromMap(F.winter, T); return g ? F.winterCol[lv][g] || null : null; }
      if (p === 'q') return byRule(F.winterQ, T);
      return null;
    case 'baum':
      if (p === 't') {
        const at = P.tree;
        if (lv === 1) { const n = Object.keys(at).filter((k) => F.treeAt(...at[k]) === T); return n.length === 1 ? n[0] : null; }
        const n = id.slice(1); return at[n] ? F.treeAt(...at[n]) : null;
      }
      if (p === 'n') return P.conifer;
      if (p === 'r') return byRule(F.laubNadel, T) || one(cx.pics.map((x) => ({ 'spring/leaf': 'Laubbaum', 'miscellaneous/pinecone': 'Nadelbaum' })[x]));
      return null;
    case 'tag':
      if (p === 'r') return byRule(F.daySent, T);
      return null;
    case 'leben':
      if (p === 'd') return P.today;
      return null;
    case 'wahr': { const m = F.made.some((re) => re.test(T)), r = F.real.some((re) => re.test(T)); return m === r ? null : r ? 'gibt es wirklich' : 'ist erfunden'; }
    case 'sichtbar':
      if (p === 'k') return P.brightKid;
      if (p === 'r') return byRule(F.seen, T);
      if (p === 's') return byRule(F.seenSent, T);
      return null;
    case 'schulweg':
      if (p === 'v') return one(cx.icons.map((x) => F.signs[x]));
      if (p === 'q') return /über die Straße/.test(T) ? 'am Zebrastreifen' : null;
      return null;
    case 'kresse': {
      const L = (/Topf ([ABC])/.exec(T) || [])[1]; const s = L && P.pots[L]; if (!s) return null;
      if (p === 'e') return F.cress[s.licht ? (s.wasser ? 'gut' : 'trocken') : 'dunkel'];
      if (p === 'l') return s.licht ? 'ja' : 'nein';
      if (p === 'w') return s.wasser ? 'ja' : 'nein';
      return null;
    }
    case 'pflege':
      if (p === 'v') { const re = one(cx.pics.map((x) => F.pet[x])); return re ? { re } : null; }
      if (p === 'r') return /sauber machen/.test(T) ? 'einmal in der Woche' : 'jeden Tag';
      return null;
    case 'kreis':
      if (p === 'e') { const n = fromMap(F.dge, T); return n ? String(n) : null; }
      if (p === 'q') return byRule(F.dgeQ, T);
      return null;
    case 'ernte':
      if (p === 'r') return fromMap(F.harvest, T);
      if (p === 'q') return /Erdbeeren/.test(T) ? 'im Sommer' : null;
      return null;
    case 'laub':
      if (p === 'v') { const tree = one(tok(cx).map((x) => F.leaf[x])); return tree ? (lv === 1 ? tree : F.fruitOf[tree]) : null; }
      if (p === 'b') return P.treeOfNumber[id.slice(1)] || null;
      return null;
    case 'frueh':
      if (p === 'v' || p === 'f') return one(tok(cx).map((x) => F.flower[x]));
      if (p === 'z') { const n = Object.keys(P.bulb).filter((k) => F.bulbAt(...P.bulb[k]) === T); return n.length === 1 ? n[0] : null; }
      if (p === 'q') return /früh blühen/.test(T) ? 'In der Zwiebel ist Nahrung für die Pflanze.' : null;
      return null;
    case 'feste':
      if (p === 'v') return one(tok(cx).map((x) => F.fest[x]));
      return null;
    case 'stellen':
      // the sentence and the drawing (a page drawing or a code drawing) must say the same
      if (p === 'r') { const a = byRule(F.place, T), b = one(tok(cx).map((x) => F.placeArt[x])); return a && a === b ? a : null; }
      return null;
    case 'koerper':
      if (p === 'r') { const a = byRule(F.body, T), b = one(cx.arts.map((x) => F.bodyArt[x])); return a && a === b ? a : null; }
      if (p === 's') return byRule(F.bodyRule, T);
      return null;
  }
  return null;
}
/** order items: [prefix] -> the gate's rank of what the card shows */
const ORDER = {
  tiere: { a: (cx) => fromMap(F.chain, cx.text), b: (cx) => fromMap(F.chain, cx.text) },
  tag: { n: (cx) => fromMap(F.day, cx.text) },
  leben: { n: (cx) => { const a = fromMap(F.life, cx.text), b = one(cx.icons.map((x) => F.life[F.lifeIcon[x]])); return a && a === b ? a : null; } },
  feste: { n: (cx) => { const a = fromMap(F.festRank, cx.text), b = one(tok(cx).map((x) => F.festRank[F.fest[x]])); return a && a === b ? a : null; } },
  // the longest step text on the card wins («noch einmal nach links schauen» holds «nach links schauen»)
  stellen: { n: (cx) => { const hit = Object.keys(F.step).filter((w) => hasWord(cx.text, w)).sort((x, y) => y.length - x.length), a = hit.length ? F.step[hit[0]] : null, b = one(cx.icons.map((x) => F.step[F.stepIcon[x]])); return a && a === b ? a : null; } },
};

/** every fault of one built page, and what the tells need */
function pageFaults(id, lv, built, T) {
  const f = [];
  const mode = MODE[id];
  const PN = `${id} L${lv}`;
  const $ = cheerio.load(built.html, null, false);
  $('style').remove();
  const X = cheerio.load(built.extra.map((x) => x.bodyHtml).join(''), null, false);
  const all = norm($.root().text() + ' ' + X.root().text());
  if (/undefined|NaN|\[object|__[A-Z]|\{\p{L}+\}/u.test(all)) f.push(`${PN}: a raw placeholder on the page`);
  { const bad = [...all].filter((ch) => !inFonts(ch)); if (bad.length) f.push(`${PN}: the sign ${bad[0]} is in no page font`); }
  if (/[«»]/.test(all)) f.push(`${PN}: French quotation marks on the page`);
  if (SPACE_PUNCT.test(all.replace(/ …/g, ''))) f.push(`${PN}: a space before a punctuation mark («${(SPACE_PUNCT.exec(all) || [''])[0]}»)`);
  if (!built.extra.length || !/^Für die Lehrkraft/.test(built.extra[0].title || '')) f.push(`${PN}: no teacher's page`);
  else if (!/Lösung|Hinweis/.test(X.root().text())) f.push(`${PN}: the teacher's page has no key and no note`);
  // slots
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
  if (WAITS.has(mode) && JSON.stringify(slots) !== JSON.stringify([...new Set(built.meta.slots || [])].sort())) f.push(`${PN}: meta.slots ${JSON.stringify(built.meta.slots)} is not the page's slots ${JSON.stringify(slots)}`);
  // what the page shows that items refer to
  const P = { tree: pointers($, 'svg[data-s1-icon="baum"]'), bulb: pointers($, 'svg[data-s1-icon="zwiebel"]'), pots: {}, treeOfNumber: {} };
  if (mode === 'baum' && Object.keys(P.tree).length !== (lv === 1 ? 4 : 6)) f.push(`${PN}: the tree has ${Object.keys(P.tree).length} pointers`);
  if (mode === 'baum' && lv === 1) { const r = $('[data-c3-item="n1"] [data-c3-right="1"]'); const card = r.closest('.l2-card'); P.conifer = card.find('[data-c3-pic]').toArray().some((x) => F.conifers.includes($(x).attr('data-c3-pic'))) ? r.attr('data-c3-opt') : '(not the conifer)'; }
  if (mode === 'leben' && lv === 2) P.today = 'Schulkind';
  if (mode === 'sichtbar' && lv === 1) { const r = $('[data-c3-item="k1"] [data-c3-right="1"]'); P.brightKid = r.closest('.l2-card').find('[data-s1-icon="nacht-hell"]').length ? r.attr('data-c3-opt') : '(not the bright child)'; }
  if (mode === 'kresse') $('.l2-card').each((i, c) => { if ($(c).find('[data-c3-item^="e"]').length) return; const t = norm($(c).text()); const L = (/^Topf ([ABC])/.exec(t) || [])[1]; if (!L) return;
    const pics = $(c).find('[data-c3-pic]').map((j, x) => $(x).attr('data-c3-pic')).get(); if (!pics.length) return;
    P.pots[L] = { licht: !pics.includes('around the house/cabinet') && !/dunklen Schrank/.test(t), wasser: !$(c).find('[data-s1-icon="kreuz"]').length && !/nicht gegossen/.test(t) }; });
  if (mode === 'laub' && lv === 3) $('[data-c3-item^="v"]').each((i, e) => { const cx = context($, e); const n = (/(\d)/.exec(cx.text) || [])[1]; const tree = one(tok(cx).map((x) => F.leaf[x])); if (n) P.treeOfNumber[n] = tree; });
  if (mode === 'kreis') { const rows = $('.l2-cream').first().text(); F.dgeNames.slice(1).forEach((nm, i) => { if (!norm(rows).includes(`${i + 1}${nm}`) && !norm(rows).includes(`${i + 1} ${nm}`)) f.push(`${PN}: the legend does not name field ${i + 1} «${nm}»`); }); }
  // the items
  const ids = new Set();
  const groups = {};
  $('[data-c3-item]').each((i, e) => {
    const iid = $(e).attr('data-c3-item'); const key = $(e).attr('data-c3-key');
    if (ids.has(iid)) f.push(`${PN}: the item ${iid} twice`); ids.add(iid);
    if (key == null || key === '') { f.push(`${PN}: the item ${iid} has no key`); return; }
    const opts = $(e).find('[data-c3-opt]').toArray();
    if (opts.length) {
      const right = opts.filter((o) => $(o).attr('data-c3-right') === '1');
      if (right.length !== 1) f.push(`${PN}: the item ${iid} has not one right option (${right.length})`);
      else if ($(right[0]).attr('data-c3-opt') !== key) f.push(`${PN}: the item ${iid}: the right option «${$(right[0]).attr('data-c3-opt')}» is not the key «${key}»`);
      const labs = opts.map((o) => $(o).attr('data-c3-opt')); if (new Set(labs).size !== labs.length) f.push(`${PN}: the item ${iid} offers an option twice`);
      if (T) { const pos = opts.findIndex((o) => $(o).attr('data-c3-right') === '1'); const cols = $(e).closest('[data-s1-cols]').length;
        // options in a fixed order (ja/nein, richtig/falsch) mean what their place says, like the columns of a table
        const fixed = !cols && FIXED_ORDER.some((o) => o.join('|') === labs.join('|'));
        if (fixed) { (T.cols[opts.length] = T.cols[opts.length] || []).push(pos); if (/^\D+1$/.test(iid)) (T.colFirst[opts.length] = T.colFirst[opts.length] || []).push(pos); }
        const k = `${iid.replace(/\d+$/, '')}|${opts.length}|${cols || fixed ? 'col' : 'pos'}`; (T.pos[k] = T.pos[k] || []).push(pos); if (iid.replace(/\D/g, '') === '1') (T.first[k] = T.first[k] || []).push(pos); }
    }
    const cx = context($, e);
    const pfx = iid.replace(/\d+$/, '');
    if (ORDER[mode] && ORDER[mode][pfx]) {
      const r = ORDER[mode][pfx](cx); if (r == null) { f.push(`${PN}: the gate cannot read the card of ${iid} («${cx.text.slice(0, 40)}» ${tok(cx).join(',')})`); return; }
      (groups[pfx] = groups[pfx] || []).push([iid, key, r]); return;
    }
    const want = expect(mode, lv, iid, cx, $, P);
    if (want == null) { f.push(`${PN}: the gate cannot read the item ${iid} («${cx.text.slice(0, 50)}» ${tok(cx).join(',')})`); return; }
    if (want.re ? !want.re.test(key) : want !== key) f.push(`${PN}: «${cx.text.slice(0, 40)}» (${iid}) is keyed «${key}», the gate reads «${want.re || want}»`);
  });
  // orders: keys = the rank among the cards shown; a permutation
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
    const idx = rights.findIndex((r) => { const t = norm(r.text()); const tk = r.find('[data-c3-pic],[data-s1-art],[data-s1-slot]').map((j, x) => $(x).attr('data-c3-pic') || $(x).attr('data-s1-art') || $(x).attr('data-s1-slot')).get(); return t.includes(key) || tk.includes(F.fruitTok[key]); });
    if (idx < 0) { f.push(`${PN}: the key «${key}» of ${$(e).attr('data-c3-item')} names no card on the right`); return; }
    if (T) { const k = `match|${rights.length}`; (T.straight[k] = T.straight[k] || []).push(idx === row.index() ? 1 : 0); }
  });
  if (T) $('[data-s1-cols]').each((i, tb) => { const n = Number($(tb).attr('data-s1-cols')); const its = $(tb).find('[data-c3-item]').toArray(); its.forEach((it, j) => { const pos = $(it).find('[data-c3-opt]').toArray().findIndex((o) => $(o).attr('data-c3-right') === '1'); (T.cols[n] = T.cols[n] || []).push(pos); if (j === 0) (T.colFirst[n] = T.colFirst[n] || []).push(pos); }); });
  return f;
}
const THR = (p, n) => Math.max(0.12, 3.5 * Math.sqrt((p * (1 - p)) / Math.max(1, n)));
/** the tells of one level, over all its pages */
function tellFaults(name, T) {
  const f = [];
  for (const [k, arr] of Object.entries(T.pos)) {
    if (/\|col$/.test(k)) continue;           // tables: the columns are the meaning, counted below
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
  return f;
}
const newT = () => ({ pos: {}, first: {}, cols: {}, colFirst: {}, straight: {} });

/* ================================================================ main */
(async () => {
  const t0 = Date.now();
  const read = (f) => JSON.parse(fs.readFileSync(path.join(WG, 'i18n', f), 'utf8'));
  const SE = read('strings.en.json'), SD = read('strings.de.json'), LI = read('level-instructions.json');
  /* 1. registry */
  ok(IDS.length === 18 || ONLY.length, `${IDS.length} types, not 18`);
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    ok(t.s1Mode === MODE[id], `${id}: mode ${t.s1Mode}, the gate expects ${MODE[id]}`);
    ok(t.s1Waits === WAITS.has(MODE[id]), `${id}: waits-for-drawings is ${t.s1Waits}`);
    ok(JSON.stringify(t.onlyLocales) === '["de"]', `${id}: onlyLocales is ${JSON.stringify(t.onlyLocales)}`);
    let refused = false; try { t.build({ theme: null, difficulty: 2, locale: 'en', unit: null }, { rng: makeRng('en'), variant: 1, seedVariant: 1 }); } catch (e) { refused = /German only/.test(e.message); }
    ok(refused, `${id}: an English page is built`);
    for (const [S, loc] of [[SE, 'en'], [SD, 'de']]) ok(S[id] && S[id].title && S[id].title.length <= 70 && S[id].instruction, `${id}: the ${loc} title is missing or over 70 characters, or no instruction`);
    for (const lv of ['1', '2', '3']) for (const loc of ['en', 'de']) ok(LI[id] && LI[id][lv] && LI[id][lv][loc], `${id}: no ${loc} instruction for level ${lv}`);
    ok(LI[id] && new Set(['1', '2', '3'].map((l) => LI[id][l] && LI[id][l].de)).size === 3, `${id}: two levels share an instruction`);
    const en = JSON.stringify([SE[id], Object.values(LI[id] || {}).map((x) => x.en)]), de = JSON.stringify([SD[id], Object.values(LI[id] || {}).map((x) => x.de)]);
    ok(!/[«»„“]/.test(en), `${id}: German or French quotation marks in the English strings`);
    ok(!/[«»]/.test(de), `${id}: French quotation marks in the German strings`);
    ok(!/(colour|favourite|centre|practis|organis|behaviour|neighbour|grey)/i.test(en), `${id}: British spelling in the English strings`);
    ok(!SPACE_PUNCT.test(de) && !SPACE_PUNCT.test(en), `${id}: a space before a punctuation mark in the strings`);
    ok(!/(?<!\p{L})(ihr|euch|Ihr)(?!\p{L})/u.test(Object.values(LI[id] || {}).map((x) => x.de).join(' ')), `${id}: an instruction speaks to «ihr» (Klasse 1 is du)`);
    ok(typeof t.levelSetWords === 'function', `${id}: no levelSetWords`);
    const sig = {};
    for (const lv of [1, 2, 3]) {
      const ws = [1, 2, 3, 4, 5, 6].map((s) => t.levelSetWords(buildPage(t, lv, s).meta).join('|'));
      ok(ws.every(Boolean), `${id} L${lv}: levelSetWords names no task`);
      if (minDistinct(MODE[id], lv) > 2) ok(ws[0] !== ws[1], `${id} L${lv}: copies 1 and 2 ask the same (levelSetWords)`);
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
      ok(seen.size >= Math.min(minDistinct(MODE[id], lv), SEEDS), `${id} L${lv}: only ${seen.size} distinct pages (at least ${minDistinct(MODE[id], lv)})`);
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
    const fresh = () => { const b = JSON.parse(JSON.stringify(B0)); return b; };
    clean('P0 the bank', bankFaults(fresh()));
    const BP = (name, fn, re) => { const b = fresh(); fn(b); judge(name, bankFaults(b), re); };
    BP('BP1 a food in the wrong field of the circle', (b) => { b.KREIS_ESSEN.find((x) => x[0].de === 'Kartoffel')[1] = 2; }, /Kartoffel is keyed field 2, the gate reads 4/);
    BP('BP2 the hedgehog keyed a migrant', (b) => { b.WINTER.zieht.push(b.WINTER.schlaf[0]); }, /Igel is keyed zieht, the gate reads schlaf/);
    BP('BP3 a picture not in the library', (b) => { b.ZAHN_GUT[0].pic = 'At the Supermarket/no_such_apple'; }, /not in the library/);
    BP('BP4 a black-and-white picture', (b) => { b.TIERE.kuh.pic = 'farm animals bw/cow'; }, /black-and-white|not in the library/);
    BP('BP5 a drawing slot in a page that does not wait', (b) => { b.ZAHN_GUT.push({ slot: 'apfelschnitz', de: 'Apfelschnitz' }); }, /does not wait for drawings/);
    BP('BP5b a drawing slot back where a drawing is', (b) => { b.ERNTE.winter[0] = { slot: 'gruenkohl', de: 'Grünkohl' }; }, /ERNTE: the drawing slot gruenkohl is still a placeholder/);
    BP('BP23 a page drawing not installed', (b) => { b.FRUEH[3] = { art: 'krokus-lila', de: 'Krokus' }; }, /krokus-lila is not an installed page drawing/);
    BP('BP24 a drawing under another word', (b) => { b.ERNTE.winter[0] = { art: 'spargel', de: 'Grünkohl' }; }, /the drawing spargel is named «Grünkohl», the gate reads «Spargel»/);
    BP('BP25 a frightened dog beside the growl sentence', (b) => { b.KOERPER.find((k) => /knurrt/.test(k.de)).art = 'hund-hat-angst'; }, /the drawing hund-hat-angst shows «hat Angst», its sentence «Der Hund knurrt/);
    BP('BP26 a cat drawing in a dog row', (b) => { b.KOERPER.find((k) => /Hund knurrt/.test(k.de)).art = 'katze-faucht'; }, /katze-faucht is not a Hund/);
    BP('BP27 a dangerous place drawn as the zebra crossing', (b) => { b.STELLEN.find((x) => x.id === 'kurve').fig = { svg: 'schritt-walk-across', de: 'Kurve' }; }, /schritt-walk-across shows a sicher place, keyed gefährlich/);
    { const real = CA.entry(ART_THEME, 'kurve'), save = real.render['512']; _artOk.clear(); real.render['512'] = '0'.repeat(40);
      judge('BP28 a render that is not the one installed', bankFaults(fresh()), /the render of sachunterricht\/kurve is not the one installed/); real.render['512'] = save; _artOk.clear(); }
    { const save = ART_LOCK.files['sachunterricht/nikolaus']; _artOk.clear(); ART_LOCK.files['sachunterricht/nikolaus'] = '0'.repeat(40);
      judge('BP29 a drawing that is not the locked one', bankFaults(fresh()), /sachunterricht\/nikolaus is not the locked one/); ART_LOCK.files['sachunterricht/nikolaus'] = save; _artOk.clear(); }
    BP('BP6 a harvest season changed', (b) => { b.ERNTE.sommer.push(b.ERNTE.winter[0]); }, /Grünkohl is keyed Sommer, the gate reads Winter/);
    BP('BP7 a hissing cat keyed afraid', (b) => { b.KOERPER.find((k) => /faucht/.test(k.de)).g = 2; }, /faucht.* is keyed hat Angst, the gate reads warnt/);
    BP('BP8 a dark jacket keyed helpful', (b) => { b.SICHTBAR.find((x) => /dunkle Jacke/.test(x[0]))[1] = true; }, /dunkle Jacke.* is keyed true, the gate reads hilft nicht/);
    BP('BP9 two festivals swapped', (b) => { [b.FESTE[1], b.FESTE[2]] = [b.FESTE[2], b.FESTE[1]]; }, /is place \d in the school year/);
    BP('BP10 a crossing step out of order', (b) => { [b.SCHRITTE[0], b.SCHRITTE[1]] = [b.SCHRITTE[1], b.SCHRITTE[0]]; }, /is step 1, the gate reads 2/);
    BP('BP11 a leaf named for the wrong tree', (b) => { b.BAEUME[0].name = 'Linde'; }, /the leaf miscellaneous\/leaf is keyed Linde, the gate reads Ahorn/);
    BP('BP12 the dry pot keyed green', (b) => { b.KRESSE[2].ergebnis = 'gut'; }, /pot c is keyed gut, the gate reads trocken/);
    BP('BP13 a tooth rule keyed wrong', (b) => { b.ZAHN_SAETZE[3][1] = true; }, /Bonbon.* is keyed true, the gate reads falsch/);
    BP('BP14 a made-up sentence keyed real', (b) => { b.WAHR_L2.find((x) => /Drachen/.test(x[0]))[1] = true; }, /Drachen.* is keyed real, the gate reads made up/);
    BP('BP15 French quotation marks in a text', (b) => { b.SICHT_SAETZE[0][0] += ' «so»'; }, /French quotation marks/);
    BP('BP16 a space before a punctuation mark', (b) => { b.ZEICHEN[0].de = 'Hier ist ein Zebrastreifen .'; }, /a space before a punctuation mark/);
    BP('BP17 a pet need on the wrong pet', (b) => { b.PFLEGE_L1[0][0] = { pic: 'pets/cat', de: 'Katze' }; }, /Katze is keyed «Dieses Tier will jeden Tag Gassi gehen/);
    { const save = ART.KREIS[2].name; ART.KREIS[2].name = 'Nüsse'; judge('BP18 a field of the circle misnamed', bankFaults(fresh()), /field 3 is named «Nüsse»/); ART.KREIS[2].name = save; }
    { const save = ART.TREE_PIN.zweig[0]; ART.TREE_PIN.zweig[0] = [40, 70]; judge('BP19 the Zweig pointer back inside the crown', bankFaults(fresh()), /Zweig pointer ends inside the crown/); ART.TREE_PIN.zweig[0] = save; }
    BP('BP20 a pet need that names its pet', (b) => { b.PFLEGE_L1[1][1] = 'Dieses Tier braucht ein sauberes Katzenklo.'; }, /names its own pet \(Katze\)/);
    BP('BP21 milk back in the food circle', (b) => { b.KREIS_ESSEN.push([{ pic: 'At the Supermarket/milk', de: 'Milch' }, 6]); }, /Milch has two defensible fields/);
    BP('BP22 the hamster back on the weekly plan', (b) => { b.PFLEGE_L2.Hamster = [['den Käfig sauber machen', 'woche']]; }, /Hamster has a weekly plan/);

    const page = (id, lv, s) => buildPage(loadType(id), lv, s);
    const PP = (name, id, lv, fn, re, s = 3) => { const b = page(id, lv, s); clean(`PC ${name}`, pageFaults(id, lv, b)); judge(name, pageFaults(id, lv, fn(b)), re); };
    const rekey = (item, to) => (b) => ({ ...b, html: b.html.replace(new RegExp(`data-c3-item="${item}" data-c3-key="[^"]*"`), `data-c3-item="${item}" data-c3-key="${to}"`) });
    PP('PP1 an animal matched to the wrong gift', 'G1-751', 1, (b) => { const k = /data-c3-item="v1" data-c3-key="([^"]*)"/.exec(b.html)[1]; return rekey('v1', k === 'Milch' ? 'Eier' : 'Milch')(b); }, /is keyed «(Eier|Milch)», the gate reads/);
    PP('PP2 a food in the wrong field', 'G1-762', 2, (b) => { const k = /data-c3-item="e1" data-c3-key="(\d)"/.exec(b.html)[1]; return rekey('e1', k === '7' ? '1' : '7')(b); }, /\(e1\) is keyed «[17]», the gate reads/);
    PP('PP3 a tree pointer swapped', 'G1-754', 2, (b) => ({ ...b, html: b.html.replace(/data-c3-item="t1" data-c3-key="([^"]*)"/, (m, k) => `data-c3-item="t1" data-c3-key="${k === 'Stamm' ? 'Krone' : 'Stamm'}"`) }), /is keyed «(Stamm|Krone)», the gate reads/);
    PP('PP4 two right options', 'G1-753', 1, (b) => ({ ...b, html: b.html.replace(/data-c3-right="0"/, 'data-c3-right="1"') }), /has not one right option/);
    PP('PP5 a raw placeholder', 'G1-758', 2, (b) => ({ ...b, html: b.html.replace('Stimmt das?', 'Stimmt undefined?') }), /raw placeholder/);
    PP('PP6 French quotation marks', 'G1-757', 1, (b) => ({ ...b, html: b.html.replace('Male ein Tier', '«Male» ein Tier') }), /French quotation marks/);
    PP('PP7 a space before a punctuation mark', 'G1-752', 3, (b) => ({ ...b, html: b.html.replace('Stimmt das?', 'Stimmt das ?') }), /a space before a punctuation mark/);
    PP('PP8 a drawing slot on a page with all its pictures', 'G1-753', 2, (b) => ({ ...b, html: b.html.replace('<img ', '<div data-s1-slot="igel">Zeichnung folgt: Igel</div><img ') }), /does not wait for drawings/);
    PP('PP9 no teacher\'s page', 'G1-759', 1, (b) => ({ ...b, extra: [] }), /no teacher's page/);
    PP('PP10 an order with a number twice', 'G1-755', 1, (b) => ({ ...b, html: b.html.replace(/data-c3-item="n2" data-c3-key="\d"/, (m) => m.replace(/key="\d"/, `key="${/data-c3-item="n1" data-c3-key="(\d)"/.exec(b.html)[1]}"`)) }), /are not 1 to|is keyed \d, the gate reads/);
    PP('PP11 a crossing step keyed out of order', 'G1-767', 3, (b) => { const k = /data-c3-item="n1" data-c3-key="(\d)"/.exec(b.html)[1]; return rekey('n1', k === '1' ? '4' : '1')(b); }, /the card n1 is keyed [14], the gate reads/);
    PP('PP12 the wrong child keyed bright', 'G1-758', 1, (b) => ({ ...b, html: b.html.replace(/(data-c3-opt="das dunkle Kind" data-c3-right=")0/, '$11').replace(/(data-c3-opt="das helle Kind" data-c3-right=")1/, '$10').replace('data-c3-key="das helle Kind"', 'data-c3-key="das dunkle Kind"') }), /is keyed «das dunkle Kind», the gate reads/);
    PP('PP13 a cress pot setup swapped', 'G1-760', 2, (b) => ({ ...b, html: b.html.replace('around the house/window', 'around the house/cabinet') }), /the gate reads «(gelb, lang und dünn|nein)»/);
    PP('PP14 meta.art not the page\'s', 'G1-763', 2, (b) => ({ ...b, meta: { ...b.meta, art: [] } }), /meta\.art/);
    PP('PP17 a drawing slot left where a drawing belongs', 'G1-763', 2, (b) => ({ ...b, html: b.html.replace(/<img class="ws-icon" src="[^"]*" alt="" data-s1-art="gruenkohl"[^>]*>/, '<div class="s1-slot" data-s1-slot="gruenkohl">Zeichnung folgt: Grünkohl</div>') }), /a drawing slot is still a placeholder/);
    PP('PP18 a drawing showing another file', 'G1-765', 1, (b) => ({ ...b, html: b.html.replace(/(data-s1-art="krokus"[^>]*>)/, '$1').replace(/src="([^"]*)" alt="" data-s1-art="krokus"/, (m, u) => m.replace(u, u.replace('krokus@3x', 'schneegloeckchen@3x'))) }), /the drawing krokus does not show the installed render/);
    PP('PP19 the growling dog drawn as the happy dog', 'G1-768', 1, (b) => ({ ...b, html: b.html.replace(/data-s1-art="hund-knurrt"/, 'data-s1-art="hund-freut-sich"') }), /the gate cannot read the item r\d \(«Der Hund knurrt[^»]*» hund-freut-sich\)/);
    PP('PP20 a page drawing on a page that draws none', 'G1-753', 2, (b) => ({ ...b, html: b.html.replace('<img ', '<img data-s1-art="krokus" ') }), /a page drawing on a page that draws none/);
    PP('PP15 a sign keyed wrong', 'G1-759', 2, (b) => ({ ...b, html: b.html.replace(/data-c3-item="v1" data-c3-key="[^"]*"/, 'data-c3-item="v1" data-c3-key="Hier gehe ich bei Grün."') }), /is keyed «Hier gehe ich bei Grün\.», the gate reads|names no card/);
    PP('PP16 a bulb pointer swapped', 'G1-765', 3, (b) => ({ ...b, html: b.html.replace(/data-c3-item="z1" data-c3-key="(\d)"/, (m, d) => `data-c3-item="z1" data-c3-key="${d === '1' ? '2' : '1'}"`) }), /\(z1\) is keyed «[12]», the gate reads/);
    // tells
    { const T = newT(); for (let s = 1; s <= 60; s++) pageFaults('G1-762', 3, page('G1-762', 3, s), T); clean('PT0 the right option\'s place (G1-762 L3)', tellFaults('x', T));
      const T2 = newT(); for (let s = 1; s <= 60; s++) { const b = page('G1-762', 3, s); const $ = cheerio.load(b.html, null, false); $('[data-c3-item^="q"]').each((i, e) => { const r = $(e).find('[data-c3-right="1"]').first(); $(e).prepend(r); }); pageFaults('G1-762', 3, { ...b, html: $.html() }, T2); }
      judge('PT1 the right option always first', tellFaults('x', T2), /stands at place 1 in 100 %/); }
    { const T = newT(); T.cols[2] = Array(100).fill(0).map((x, i) => (i < 80 ? 0 : 1)); T.colFirst[2] = T.cols[2].slice(0, 30); judge('PT2 one column right in 80 % of the rows', tellFaults('x', T), /ticking column 1 in every row is right in 80 %/); }
    { const T = newT(); T.straight['match|4'] = Array(100).fill(1); judge('PT3 every match line straight across', tellFaults('x', T), /match runs straight across in 100 %/);
      const T0 = newT(); T0.straight['match|4'] = Array(100).fill(0).map((x, i) => (i % 4 ? 0 : 1)); clean('PT3 control: a quarter straight across', tellFaults('x', T0)); }
    { const T = newT(); T.cols[2] = Array(100).fill(0).map((x, i) => i % 2); T.colFirst[2] = Array(40).fill(0); judge('PT4 the first row always column 1', tellFaults('x', T), /the first row is column 1 in 100 %/); }
  }

  /* 7. made German: the eleven English-only types (types/_shared/su-de-1-german.js). SEEDS pages a level in German:
   *    the build never refuses, the page carries the German mark, no English text is left (no label key whose German
   *    differs, no common English word), the extra pages' titles are German; the strings come from strings.de.json with
   *    a German instruction per level and a title <= 70; the English build carries no German mark */
  const GSPEC = require(path.join(WG, 'data', 'sach', 'su-de-1-german.js')).GERMAN;
  const GIDS = Object.keys(GSPEC).filter((id) => !ONLY.length || ONLY.includes(id));
  const EN_WORD = /(?<!\p{L})(the|and|your|you|with|what|who|draw|circle|this|that|write|picture|grown-up|today|long ago)(?!\p{L})/iu;
  const germanFaults = (id, b) => {
    const f = [], L = GSPEC[id].labels, dv = new Set(Object.values(L).map((x) => String(x).replace(/\s+/g, ' ').trim()));
    const en = new Set(Object.keys(L).filter((k) => !dv.has(k)));
    for (const [w, html] of [['page', b.html]].concat(b.extra.map((p, i) => [`extra page ${i + 1}`, p.bodyHtml]))) {
      const $ = cheerio.load(html, null, false); $('style,script').remove();
      if (w === 'page' && !$('[data-su-german]').length) f.push(`${id}: the German page has no German mark`);
      const texts = [];
      $('*').contents().each((i, n) => { if (n.type === 'text') texts.push(n.data); });
      $('[aria-label],[alt],[title]').each((i, e) => { for (const a of ['aria-label', 'alt', 'title']) { const v = $(e).attr(a); if (v) texts.push(v); } });
      // a word drawn as strokes (a word to trace) has no text node: its source text is data-lcs-text
      $('[data-lcs-text]').each((i, e) => texts.push($(e).attr('data-lcs-text')));
      for (const raw of texts) {
        const x = raw.replace(/\s+/g, ' ').trim();
        if (!x || !/\p{L}/u.test(x)) continue;
        if (en.has(x)) f.push(`${id} ${w}: the English text «${x}» is left`);
        else if (!dv.has(x) && EN_WORD.test(x)) f.push(`${id} ${w}: «${x}» looks English`);
      }
    }
    for (const p of b.extra) if (p.title && EN_WORD.test(p.title)) f.push(`${id}: the extra page title «${p.title}» looks English`);
    // K-712 (review 2026-12-08): the German hallway has a Garderobe, never the blue American lockers
    if (id === 'K-712' && /<rect[^>]*fill="#7FA7D9"/i.test(b.html)) f.push('K-712: an American locker is left on the German page');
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
      const t = loadType('K-713'); const b = buildPage(t, 3, 1);
      clean('PG0 a clean German K-713 page', germanFaults('K-713', b));
      judge('PG1 an English text left on the page', germanFaults('K-713', { ...b, html: b.html.replace('So helfe ich einem anderen Kind.', 'me helping a friend') }), /English text|looks English/);
      const L = GSPEC['K-713'].labels; const k = Object.keys(L).find((x) => L[x] === 'So helfe ich einem anderen Kind.'); const save = L[k]; delete L[k];
      let refused = null; try { buildPage(t, 3, 1); } catch (e) { refused = e.message; } L[k] = save;
      judge('PG2 a label without German', refused ? [refused] : [], /no German for/);
      { const g = loadType('G1-651'), gb2 = buildPage(g, 1, 1);
        clean('PG4 control: a clean German G1-651 L1 page (a word to trace)', germanFaults('G1-651', gb2));
        judge('PG4 a word to trace drawn in English', germanFaults('G1-651', { ...gb2, html: gb2.html.replace('data-lcs-text="Nein! Weg! Hilfe!"', 'data-lcs-text="No! Go! Tell!"') }), /English text «No! Go! Tell!»/); }
      { const k7 = loadType('K-712'), kb = buildPage(k7, 2, 1);
        clean('PG5 control: a clean German K-712 page', germanFaults('K-712', kb));
        ok(/data-su-garderobe/.test(kb.html), 'K-712: the German page has no Garderobe');
        const enk = k7.build({ theme: null, difficulty: 2, locale: 'en', unit: null }, { rng: makeRng('pg5'), variant: 1 });   // level 2 always has the hallway
        judge('PG5 the English hallway (lockers) on the German page', germanFaults('K-712', { ...kb, html: enk.bodyHtml.replace('<div', '<div data-su-german="1"') }), /American locker is left/); }
      judge('PG3 the German mark missing', germanFaults('K-713', { ...b, html: b.html.replace(/ data-su-german="1"/, '') }), /no German mark/);
    }
  }

  /* 5. render */
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-su-de-1');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const pg = await browser.newPage();
    let rendered = 0;
    try {
      for (const id of IDS.concat(GIDS)) {
        const t = loadType(id);
        for (const lv of Object.keys(t.difficulty).map(Number)) for (const v of heavy[`${id}|${lv}`]) {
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
        // the type's own verify, spoiled on a clean rendered page
        const t = loadType('G1-763'); const strs = withLevelInstruction(resolveStrings('G1-763', 'de', t), 'G1-763', 2, 'de');
        await renderInstance({ type: t, theme: null, difficulty: 2, locale: 'de', strings: strs, variant: 1, page: pg, outDir: OUTD, baseName: 'poison' });
        const base = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const reset = () => pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, base);
        clean('PR0 the clean G1-763 L2 page', await t.verify(pg));
        const PR = async (name, fn, re) => { await reset(); await pg.evaluate(fn); judge(name, await t.verify(pg), re); };
        await PR('PR1 a picture 30 px wide', () => { const i = document.querySelector('img.ws-icon'); i.style.width = '30px'; i.style.height = '30px'; }, /a picture 30 px wide/);
        // (art batch A: the page has no slot any more; the slot checks are spoiled on a slot put back in a drawing's place)
        await PR('PR2 a slot without its name', () => { const im = document.querySelector('img[data-s1-art]'); const s = document.createElement('div'); s.className = 's1-slot'; s.setAttribute('data-s1-slot', im.dataset.s1Art); s.style.cssText = 'width:60px;height:60px'; s.textContent = ''; im.replaceWith(s); }, /a drawing slot without its name/);
        await PR('PR3 a slot text that does not fit', () => { const im = document.querySelector('img[data-s1-art]'); const s = document.createElement('div'); s.className = 's1-slot'; s.setAttribute('data-s1-slot', 'x'); s.style.cssText = 'width:60px;height:60px;overflow:hidden'; s.textContent = 'Zeichnung folgt: Donaudampfschifffahrtsgesellschaftskapitän'; s.style.overflowWrap = 'normal'; s.style.hyphens = 'none'; im.replaceWith(s); }, /a slot text does not fit/);
        await PR('PR6 a placeholder slot left on the page', () => { const im = document.querySelector('img[data-s1-art]'); const s = document.createElement('div'); s.className = 's1-slot'; s.setAttribute('data-s1-slot', im.dataset.s1Art); s.style.cssText = 'width:60px;height:60px'; s.textContent = 'Zeichnung folgt: ' + im.dataset.s1Art; im.replaceWith(s); }, /a drawing slot is still a placeholder/);
        await PR('PR7 a drawing that did not load', () => new Promise((res) => { const im = document.querySelector('img[data-s1-art]'); im.onerror = () => res(); im.src = im.src.replace(/[^/]+$/, 'no-such-drawing@3x.webp'); setTimeout(res, 3000); }), /a drawing did not load/);
        await PR('PR4 the page stack too tall', () => { const r = document.querySelector('[data-dk]'); const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:220px;width:100px;flex:none;background:#ccc'; r.appendChild(d); }, /stack|below|footer/);
        await PR('PR5 a table row without one box per column', () => { const it = document.querySelector('[data-s1-cols] [data-c3-item]'); it.querySelector('[data-c3-opt]').remove(); }, /not one box per column/);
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

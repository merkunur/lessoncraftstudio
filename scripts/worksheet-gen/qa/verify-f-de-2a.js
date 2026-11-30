#!/usr/bin/env node
/**
 * verify-f-de-2a.js — the gate of Batch DE-2a (Daily Teaching System Stage F-3, 2026-11-30): the seventeen German
 * Klasse-2 Deutsch pages G2-638 … G2-654 (Satzarten, Begleiter, Schreibschrift, Abschreiben, the Rechtschreibstrategien,
 * Oberbegriffe, Teekesselchen, Sinnschritte, Lesetandem).
 *
 *   node qa/verify-f-de-2a.js [--seeds=400] [--quick] [--no-render] [--sweep=N] [--only=G2-638,...] [--no-poison]
 *
 * It never trusts the factories: it holds its OWN tables of facts (the gender of every noun and of every other name a
 * child gives its picture, how each sentence type begins, which second spelling would ALSO be a word, the vowel before
 * every s, the Merkwort that fits each sentence, the category of every word) and DERIVES each answer itself (the final
 * letter from the longer form, the double consonant from the syllables, the strategy from the hard spot), then judges
 * the banks and the built pages against them.
 *   1  registry  seventeen types; onlyLocales ['de'], another locale refuses; German and English title (at most 70
 *                characters) and an instruction per level in both; levelSetWords of copy 1 and copy 2 differ
 *   2  bank      every rule class of the spelling pages: no compound seam, no loanword, no -ig, no
 *                second spelling that is also a word, a Dehnungs-h only before l, m, n, r, the letter the rule says; every gender and every other name of a
 *                picture; sentence types by their first word; Merkwörter that fit one sentence each; categories; texts
 *                (lengths, lines, syllables); the cursive groups in the teaching order, the measured starts and joins;
 *                every picture a colour library picture and none the batch refused
 *   3  pages     SEEDS seeds a level of every type: every item's key is the gate's own answer; every choice group one
 *                right option; no picture twice; no Merkbild word asked for; the levels differ; enough distinct pages
 *   4  tells     pooled over the seeds: where the right answers sit (places, chip order, straight across, the
 *                Kuckucksei, the strategy), how the answers split on a page
 *   5  render    every type x level x 2 copies through the print pipeline (lints + the type's verify), then the
 *                layout sweep: every DISTINCT page of seeds 1..SWEEP swapped into the page and judged
 *   6  poisons    every check above spoiled once, each must fail with its own message; each against a clean control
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
const B0 = require(path.join(WG, 'data', 'literacy', 'lit-de-2a.js'));
const CW = require(path.join(WG, 'types', '_shared', 'cursive-de-2a.js'));
const DUCT0 = require(path.join(WG, 'data', 'literacy', 'cursive-de-2a-ductus.json'));
const DUCT = DUCT0;
/** the t model's two strokes, judged in em of the measured ductus (the page draws them as they stand there) */
const DOT_R = 4.5 / 74;   // the page's start dot: max(4.5 px, 0.055 em), at its smallest model letter (74 px)
function segX(p, q, r, t) {   // do segments pq and rt cross?
  const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  return d(p, q, r) * d(p, q, t) < 0 && d(r, t, p) * d(r, t, q) < 0;
}
function distToPoly(pt, poly) {
  let best = Infinity;
  for (let i = 1; i < poly.length; i++) { const [a, b] = [poly[i - 1], poly[i]]; const vx = b[0] - a[0], vy = b[1] - a[1]; const L2 = vx * vx + vy * vy || 1; const t = Math.max(0, Math.min(1, ((pt[0] - a[0]) * vx + (pt[1] - a[1]) * vy) / L2)); best = Math.min(best, Math.hypot(pt[0] - a[0] - t * vx, pt[1] - a[1] - t * vy)); }
  return best;
}
function tModelFaults(d) {
  const f = [];
  const B = d.second && d.second.bar;
  if (!B) return ['Schreibschrift: the t has no measured Querstrich'];
  if (Math.abs(B.y + XH_EM) > 0.05) f.push(`Schreibschrift: the measured Querstrich of the t is not on the upper Mittelband (${B.y} em)`);
  // arrow 2 on the bar: every point within one stroke width of the bar's centre line, along the bar, to the right
  const a2 = d.second.arrow, a1 = d.arrow;
  if (a2.some(([x, y]) => Math.abs(y - B.y) > B.h)) f.push(`Schreibschrift: the Querstrich arrow is not on the bar (${a2.map((q) => q[1]).join('/')} against ${B.y} ± ${B.h} em)`);
  if (!(a2[a2.length - 1][0] > a2[0][0] + 0.15) || a2[0][0] < B.x0 - 0.05 || a2[a2.length - 1][0] > B.x1 + 0.05) f.push('Schreibschrift: the Querstrich arrow does not run right along the bar');
  // the two arrows never cross, and arrow 2's head has room before arrow 1
  let cross = false; for (let i = 1; i < a1.length && !cross; i++) for (let k = 1; k < a2.length && !cross; k++) if (segX(a1[i - 1], a1[i], a2[k - 1], a2[k])) cross = true;
  if (cross || distToPoly(a2[a2.length - 1], a1) < 0.06) f.push('Schreibschrift: the arrows of the t cross (a child draws a T over the stem)');
  // dot 2 leaves the bar visible: it covers at most 0.02 em of the bar's length
  const [dx, dy] = d.second.start;
  const over = Math.abs(dy - B.y) < DOT_R + B.h / 2 ? Math.max(0, Math.min(dx + DOT_R, B.x1) - Math.max(dx - DOT_R, B.x0)) : 0;
  if (over > 0.02) f.push(`Schreibschrift: start 2 covers ${over.toFixed(3)} em of the Querstrich`);
  if (!(dx < B.x0 + 0.02)) f.push('Schreibschrift: start 2 is not at the left end of the Querstrich');
  return f;
}
const LESSONS = require(path.join(WG, 'data', 'b6', 'locales', 'cursive-writing.de.json')).lessons['de-va'];

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const SEEDS = Number(opt('seeds', QUICK ? 60 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 12 : SEEDS));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const MODE = { 'G2-638': 'satzarten', 'G2-639': 'begleiter', 'G2-640': 'klein', 'G2-641': 'gross', 'G2-642': 'abschreiben', 'G2-643': 'verlaengern', 'G2-644': 'ableiten',
  'G2-645': 'doppel', 'G2-646': 'cktz', 'G2-647': 'ie', 'G2-648': 'dehnungsh', 'G2-649': 'sz', 'G2-650': 'gespraech', 'G2-651': 'oberbegriffe', 'G2-652': 'teekessel',
  'G2-653': 'sinnschritte', 'G2-654': 'tandem' };
const IDS = Object.keys(MODE).filter((id) => !ONLY.length || ONLY.includes(id));

let pass = 0; const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const noWs = (s) => String(s).replace(/\s+/g, '');

/* ================================================================ the gate's own facts */
/** the gender of every noun the Begleiter page may print, and of every other name a child gives its picture */
const GENDER = { Hund: 'm', Katze: 'f', Pferd: 'n', Ball: 'm', Auto: 'n', Apfel: 'm', Birne: 'f', Ei: 'n', Tisch: 'm', Lampe: 'f', Buch: 'n', Fisch: 'm', Kuh: 'f', Schaf: 'n',
  Igel: 'm', Biene: 'f', Glas: 'n', Stuhl: 'm', Mütze: 'f', Bett: 'n', Löffel: 'm', Banane: 'f', Messer: 'n', Bus: 'm',
  Welpe: 'm', Lamm: 'n', Pony: 'n', Fußball: 'm', Kochlöffel: 'm', Wollmütze: 'f', Lok: 'f', Lokomotive: 'f', Becher: 'm', Kätzchen: 'n', Küken: 'n', Zug: 'm', Osterei: 'n' };
/** other names a seven-year-old gives a picture (picture -> names); each must share the noun's gender */
const ALSO_BY_PIC = { 'pets/dog': ['Welpe'], 'farm animals/sheep': ['Lamm'], 'farm animals/horse': ['Pony'], 'toys/ball': ['Fußball'], 'around the house/spoon': ['Kochlöffel'],
  'clothing/beanie': ['Wollmütze'], 'vehicles/train': ['Lok', 'Lokomotive'], 'around the house/cup': ['Becher'], 'kitchen tools/cup': ['Becher'], 'pets/cat': ['Kätzchen'],
  'animals/duck': ['Küken'], 'easter/egg': ['Osterei'] };
/** pictures the batch read and refused (they show another thing to a child) */
const REFUSED_PICS = new Set(['farm animals/calf', 'birds 2/finch', 'birds 2/sparrow', 'vehicles/boat', 'body parts/knee', 'farm animals/bull', 'vegetables/radish', 'fruits/cherry',
  'fruits/plum', 'forest creatures/deer', 'farm animals/foal', 'spring/puddle', 'At the Supermarket/salt', 'At the Supermarket/sauce', 'tree/walnut', 'At the Supermarket/water',
  'furniture/shelf', 'classroom/paper', 'birds 2/falcon', 'vegetables/lettuce', 'beach/net', 'vegetables/green_beans']);
/** pictures refused for the Begleiter page only (the noun is not printed there, so every other name counts) */
const REFUSED_BEGL = new Set(['toys/doll', 'pets/cat', 'farm animals/cat', 'animals/cat']);
/** lib/picture-refusals.js entries this batch may use, each with its reason */
const LIB_EXEMPT = { 'clothing/boots': 'refused library-wide as a PAIR; German Stiefel is the same word for one boot and for a pair' };
/** words a second spelling would make: a child writing the other spelling writes a real word, so the item is out */
const REAL = new Set(['rat', 'lid', 'bunt', 'tot', 'bat', 'bang', 'hasse', 'nasse', 'offen', 'rosse', 'rate', 'kam', 'wall', 'hertz', 'hacken', 'lacke', 'masse',
  'ratte', 'rad', 'stil', 'fass', 'muss', 'kuss', 'wal', 'bad', 'weis', 'grad', 'bund', 'tod', 'haken', 'stadt', 'statt', 'mus', 'rosen', 'beeren', 'wende', 'läute']);
const SEAMS = ['leuchtturm', 'nachttisch', 'schifffahrt', 'betttuch', 'stofftier', 'hausschuh'];
const FOREIGN = ['baby', 'clown', 'computer', 'handy', 'party', 'cowboy', 'puzzle', 'bulldozer', 'medaille', 'kompass', 'gecko'];
const LONG_VOWEL_BEFORE_K_Z = ['brezel', 'haken', 'laken', 'pokal'];
/** the sentence types by the first word (the gate's own lists) */
const W_WORDS = ['wo', 'wer', 'wie', 'was', 'warum', 'wann', 'welches', 'welche', 'welcher', 'woher', 'wohin', 'wem', 'wen', 'wieso'];
const CALLS = ['hilfe', 'achtung', 'vorsicht', 'hurra', 'juhu', 'oh', 'au', 'aua', 'alles', 'herzlichen', 'toll', 'super', 'schnell', 'pass', 'halt', 'stopp'];
const FINITE = ['ist', 'darf', 'kommt', 'kommst', 'hörst', 'möchtest', 'hast', 'siehst', 'schwimmen', 'schläft', 'kannst', 'gehst', 'magst', 'bist', 'sind', 'hat', 'spielst',
  'gibt', 'fährt', 'brennt', 'frisst', 'können', 'dürfen', 'sollen', 'wollen', 'kann', 'will', 'soll', 'isst', 'trinkt', 'liegt', 'steht', 'bekommt', 'gefällt', 'hilfst', 'weißt',
  'feierst', 'feiert', 'lebt', 'leben', 'haben', 'hört', 'sieht', 'braucht', 'kommen', 'wohnt', 'darfst', 'willst'];
/** commands: the verb first, in the imperative (review: Ausrufesätze without a call word) */
const IMPERATIVES = ['komm', 'geh', 'ruf', 'puste', 'pack', 'füttere', 'lauf', 'gib', 'mach', 'schau', 'bring', 'hol', 'setz', 'wasch', 'hör', 'sei'];
function sentenceKind(s) {
  const w = s.split(/[ ,]/)[0].toLowerCase();
  if (CALLS.includes(w) || IMPERATIVES.includes(w)) return 'E';
  if (W_WORDS.includes(w)) return 'W';
  if (FINITE.includes(w)) return 'J';
  return 'A';
}
const MARK = { A: '.', W: '?', J: '?', E: '!' };
/** Verlängern: the final consonant spelled b, d, g and spoken p, t, k (and the other way) */
const HARD = { b: 'p', d: 't', g: 'k', p: 'b', t: 'd', k: 'g' };
/** the vowel heard before the s (l long, k short, d au/ei/eu) */
const S_VOWEL = { Fuß: 'l', Strauß: 'd', Gießkanne: 'l', Tasse: 'k', Schlüssel: 'k', Kissen: 'k', Schloss: 'k', Messer: 'k', Sessel: 'k', Schüssel: 'k', Fluss: 'k',
  Straße: 'l', heiß: 'd', süß: 'l', gieße: 'l', groß: 'l', Grüße: 'l', Klöße: 'l', nass: 'k', Wasser: 'k', Nuss: 'k', Kuss: 'k', essen: 'k', weiß: 'd', Fass: 'k', Kloß: 'l',
  Gras: 'l', Maus: 'd', Bus: 'k', Glas: 'l', Gruß: 'l', Spaß: 'l', Floß: 'l', draußen: 'd', beißen: 'd', Pass: 'k', Klasse: 'k', Riss: 'k', Biss: 'k', Schuss: 'k', Kasse: 'k',
  Masse: 'k', Gasse: 'k', Soße: 'l', Füße: 'l', müssen: 'k', wissen: 'k', lassen: 'k', fließen: 'l', schließen: 'l', Blumenstrauß: 'd' };
/** the Merkwort that fits a sentence (every card and every practised word judged against every sentence) */
const DEHN_FIT = {
  'Die ___ erklärt uns die Aufgabe.': ['Lehrerin'], 'Die ___ zeigt die Zeit.': ['Uhr'], 'Mein ___ wackelt. Bald fällt er heraus.': ['Zahn'], 'Das ___ legt ein Ei.': ['Huhn'],
  'Ich sitze am Tisch auf einem ___.': ['Stuhl'], 'Der Hase knabbert am ___.': ['Kohl'], 'Mit dem ___ höre ich.': ['Ohr'], 'Der ___ kräht am Morgen.': ['Hahn'],
  'Der Hase knabbert an einer ___.': ['Möhre'], 'Ich fahre mit dem ___ zur Schule.': ['Fahrrad'],
  'Wir ___ mit dem Bus zum Zoo.': ['fahren'], 'Wir ___ in einem gelben Haus.': ['wohnen'], 'Wir ___ bis zwanzig.': ['zählen'], 'Ich möchte noch ___ Saft.': ['mehr'],
  'Kommt ___ morgen mit zum Turnen?': ['ihr'], 'Ich gehe nie ___ Mütze in den Schnee.': ['ohne'], 'Im Keller ist es ___.': ['kühl'] };
/** the categories (the gate's own) */
const CATEGORY = {};
for (const [c, ws] of Object.entries({ Obst: 'Apfel Birne Banane Zitrone Erdbeere Kiwi Ananas Orange Kirsche Traube Pflaume', Kleidung: 'Hose Mütze Schal Kleid Pullover Jacke Rock Socke Hemd Mantel',
  Fahrzeuge: 'Bus Zug Fahrrad Auto Traktor Motorrad Lastwagen Flugzeug Schiff Roller', 'Möbel': 'Tisch Stuhl Bett Sofa Sessel Schrank Regal', Werkzeug: 'Hammer Säge Zange Schraubenzieher Bohrer Bohrmaschine Maßband',
  Musikinstrumente: 'Geige Trommel Gitarre Flöte Trompete Xylophon Klavier Harfe' })) for (const w of ws.split(' ')) CATEGORY[w] = c;
/** the capitals the VA joins to the next letter (the VA chart; review G2-641 «C … Clara» and K; A: its right leg; R: its
 *  leg runs on into the next letter, review round 3) */
const JOINING_CAPS = 'ACEGJKLMQRUYÄÜ';
/** the closing words the reviewer chose for the two Stufe-3 sheets she read */
const CLOSING_SHE_CHOSE = { nmr: ['mir', 'nur', 'nimm'], elb: ['leben', 'bellen', 'bunt'] };
/** the instructions the review rewrote: [id, level, must contain, must NOT contain] */
const STRING_RULES = [
  ['G2-642', 1, 'Findest du einen Fehler, streiche das Wort durch und schreibe es richtig daneben.'], ['G2-642', 2, 'Findest du einen Fehler'], ['G2-642', 3, 'Findest du einen Fehler'],
  ['G2-645', 1, 'Selbstlaut oder Umlaut'], ['G2-645', 2, 'Selbstlaut oder Umlaut'], ['G2-645', 3, 'Selbstlaut oder Umlaut'],
  ['G2-646', 1, 'Steht direkt vor der Lücke ein kurzer Selbstlaut, schreibst du ck. Steht davor ein Mitlaut, au, ei, eu oder ein langer Selbstlaut, schreibst du k.', 'sonst k'],
  ['G2-646', 2, 'Steht direkt vor der Lücke ein kurzer Selbstlaut, schreibst du tz. Steht davor ein Mitlaut, au, ei, eu oder ein langer Selbstlaut, schreibst du z.', 'sonst z'],
  ['G2-649', 1, 'Schreibe ß in die Lücke.', 'Kreise ß ein'],
  ['G2-652', 1, 'keinen Partner'], ['G2-652', 2, 'keinen Partner'], ['G2-652', 3, 'ohne Partner'],
  ['G2-653', 1, 'Kreise jeden Punkt rot ein.', 'nach'], ['G2-653', 2, 'Kreise jeden Punkt rot ein.', 'Male jeden Punkt'], ['G2-653', 3, 'Kreise jeden Punkt rot ein.', 'Male jeden Punkt'],
  ['G2-654', 1, 'das Lesekind', 'du in einer Minute'], ['G2-654', 2, 'das Lesekind', 'du in einer Minute'], ['G2-654', 3, 'Das Lesekind liest mit Betonung'],
];
/** the spelling strategy that explains a hard spot (the gate derives it from the word) */
function strategyOf(w, [from, len]) {
  const lw = w.toLowerCase(), spot = lw.slice(from, from + len);
  if (/^(ä|äu)$/.test(spot)) return 'ab';
  if (spot === 'h' || spot === 'v' || (spot === 'i' && !lw.includes('ie'))) return 'me';
  const oneSyl = (lw.match(/[aeiouäöü]+/g) || []).length === 1;
  if (oneSyl && from + len === w.length) return 've';
  if (/^(nn|ll|pp|ss|mm|tt|ff|ck|tz)$/.test(spot) && !oneSyl) return 'mi';
  return '?';
}
const IE_TWO = ['begonie', 'dahlie', 'hortensie', 'petunie', 'familie', 'lilie', 'linie', 'ferien', 'kastanie'];
const MERK_I = ['Igel', 'Tiger', 'Kiwi', 'Kino', 'Krokodil', 'Biber'];
/** Verlängern: the letter the longer form shows at the end of the stem (the phrase word that carries the stem) */
function verlLetter(stem, long) {
  const fold = (x) => x.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u');
  const toks = long.replace(/-/g, '').split(/\s+/);
  const t = toks.find((x) => fold(x).startsWith(fold(stem))) || (toks.length === 1 ? toks[0] : null);
  return t ? t[stem.length] : null;
}
/** the consonant(s) after the first vowel of a word (the spot a double consonant decides) */
function afterFirstVowel(w) {
  const m = /^[^aeiouäöü]*(ie|ei|eu|au|äu|[aeiouäöü])([^aeiouäöü]*)/i.exec(w);
  if (!m) return null;
  const c = m[2];
  const dbl = /^(nn|ll|pp|ss|mm|tt|ff|bb|dd|gg|rr)/.exec(c);
  if (dbl) return dbl[1];
  return c.length ? (c.length === 1 || /[aeiouäöü]/i.test(w.slice(m.index + m[0].length)) ? c[0] : c) : null;
}

/* ================================================================ 2. the bank */
function bankFaults(B) {
  const f = [];
  const picOk = (p, why) => {
    const i = p.indexOf('/'); const theme = p.slice(0, i), noun = p.slice(i + 1);
    try { resolve.fileUri(theme, noun); } catch (e) { f.push(`${why}: the picture ${p} is not in the library`); return; }
    if (/ (bw|sw)( \d+)?$/i.test(theme)) f.push(`${why}: ${p} is a black-and-white picture`);
    if (REFUSED_PICS.has(p) || (PICTURE_REFUSALS.has(theme + '|' + noun) && !LIB_EXEMPT[p]) || (why === 'Begleiter' && REFUSED_BEGL.has(p))) f.push(`${why}: ${p} is a refused picture`);
  };
  // Satzarten
  for (const g of B.SATZ.groups) {
    g.pics.forEach((p) => picOk(p, 'Satzarten'));
    for (const [s, k] of g.s) {
      if (/[.?!]$/.test(s)) f.push(`Satzarten: "${s}" prints its end mark`);
      if (!/^\p{Lu}/u.test(s)) f.push(`Satzarten: "${s}" starts small`);
      const own = sentenceKind(s);
      if (own !== k) f.push(`Satzarten: "${s}" is a ${k} in the bank, the gate reads ${own}`);
    }
  }
  // Begleiter
  for (const [w, g, p, t] of B.BEGL.nouns) {
    picOk(p, 'Begleiter');
    if (GENDER[w] !== g) f.push(`Begleiter: ${w} is ${g} in the bank, ${GENDER[w] || 'unknown'} to the gate`);
    for (const a of ALSO_BY_PIC[p] || []) if (GENDER[a] !== g) f.push(`Begleiter: the picture of ${w} is also called ${a} (${GENDER[a]}), another gender`);
    const parts = t.split('___');
    if (parts.length !== 3) { f.push(`Begleiter: the text of ${w} has ${parts.length - 1} gaps`); continue; }
    if (/(?<!\p{L})(sehe|habe|hat|kaufe|male|finde|suche|für|ohne|durch|streichle)\s*$/iu.test(parts[0].trim())) f.push(`Begleiter: the first gap of ${w} asks for the accusative`);
    if (!/[.!?]\s*$/.test(parts[1].trim())) f.push(`Begleiter: the second gap of ${w} is not at a sentence start`);
    if (!parts[1].trim().startsWith(w) || !parts[2].trim().startsWith(w)) f.push(`Begleiter: a gap of ${w} is not right before the noun`);
  }
  // Verlängern: the letter is decided by the longer form, and the other spelling is no word
  const verlOwn = (stem, long) => verlLetter(stem, long);
  for (const [w, p, k, long] of B.VERL.items) {
    picOk(p, 'Verlängern');
    const last = w.slice(-1);
    if (last !== k) f.push(`Verlängern: ${w} ends in ${last}, the key is ${k}`);
    if (verlOwn(w.slice(0, -1), long) !== k) f.push(`Verlängern: the longer form of ${w} (${long}) shows ${verlOwn(w.slice(0, -1), long)}, the key is ${k}`);
    const alt = (w.slice(0, -1) + HARD[last]).toLowerCase();
    if (REAL.has(alt)) f.push(`Verlängern: ${w} spelt with ${HARD[last]} (${alt}) is a word too`);
    if (/ig$/.test(w)) f.push(`Verlängern: ${w} ends in -ig`);
  }
  if (B.VERL.items.some((x) => x[0] === B.VERL.model[0])) f.push('Verlängern: the Merkbild word is an item');
  for (const [shown, k, long] of B.VERL.words) {
    if (shown.split('_').length !== 2) { f.push(`Verlängern: "${shown}" has no single gap`); continue; }
    const tok = shown.split(' ').pop(), stem = tok.split('_')[0];
    const alt = tok.replace('_', HARD[k]).toLowerCase();
    if (REAL.has(alt)) f.push(`Verlängern: ${tok.replace('_', k)} spelt ${alt} is a word too`);
    if (verlOwn(stem, long) !== k) f.push(`Verlängern: the longer form of ${tok.replace('_', k)} (${long}) shows ${verlOwn(stem, long)}, the key is ${k}`);
  }
  // Ableiten
  for (const [base, p, plural, k] of B.ABL.bridges) {
    picOk(p, 'Ableiten');
    const from = k === 'äu' ? 'au' : 'a';
    if (!base.toLowerCase().includes(from) || !plural.toLowerCase().includes(k)) f.push(`Ableiten: ${base} -> ${plural} is not ${from} -> ${k}`);
    if (REAL.has(plural.toLowerCase().replace(k, k === 'äu' ? 'eu' : 'e'))) f.push(`Ableiten: ${plural} with e/eu is a word too`);
  }
  const E_WITH_A_RELATIVE = ['eltern', 'stengel'];
  for (const [w, k, rel] of B.ABL.decide) {
    if (!w.toLowerCase().includes(k)) f.push(`Ableiten: ${w} has no ${k}`);
    if (/ä/.test(k) !== !!rel) f.push(`Ableiten: ${w} (${k}) ${rel ? 'has' : 'has no'} related word in the bank`);
    if (rel && !rel.toLowerCase().includes(k === 'äu' ? 'au' : 'a')) f.push(`Ableiten: the related word of ${w} (${rel}) has no a/au`);
    if (!rel && E_WITH_A_RELATIVE.includes(w.toLowerCase())) f.push(`Ableiten: ${w} has a related word with a`);
    // the child sees the word with its vowel as a gap: the other vowel must not make a word too (W_nde: Wände, Wende)
    const other = { 'ä': 'e', 'e': 'ä', 'äu': 'eu', 'eu': 'äu' }[k]; const at = w.toLowerCase().indexOf(k);
    if (other && at >= 0 && REAL.has((w.slice(0, at) + other + w.slice(at + k.length)).toLowerCase())) f.push(`Ableiten: ${w} spelt with ${other} is a word too`);
  }
  // Doppelte Mitlaute
  for (const [w, p, syl, cons] of B.DOPP.two) {
    picOk(p, 'Doppel');
    if (syl.replace(/-/g, '') !== w) f.push(`Doppel: the syllables of ${w} (${syl}) are not the word`);
    if (syl.split('-').length !== 2) f.push(`Doppel: ${w} is not two syllables`);
    const [s1, s2] = syl.split('-');
    if (cons.length === 2 && !(s1.endsWith(cons[0]) && s2.startsWith(cons[1]))) f.push(`Doppel: ${w} does not split its double consonant at the Silbengelenk`);
    if (cons.length === 1 && !(s2.toLowerCase().startsWith(cons) && /[aeiouäöü]$/i.test(s1))) f.push(`Doppel: ${w} (long vowel) does not end its first syllable open before ${cons}`);
    if (afterFirstVowel(w) !== cons) f.push(`Doppel: ${w} is keyed ${cons}, the gate reads ${afterFirstVowel(w)}`);
    const alt = cons.length === 2 ? w.replace(cons, cons[0]) : w.replace(new RegExp(`^(\\P{L}*\\p{L}*?[aeiouäöüAEIOUÄÖÜ])${cons}`, 'u'), `$1${cons}${cons}`);
    if (REAL.has(alt.toLowerCase())) f.push(`Doppel: ${w} spelt ${alt} is a word too`);
    if (SEAMS.includes(w.toLowerCase()) || FOREIGN.includes(w.toLowerCase())) f.push(`Doppel: ${w} is a compound seam or a loanword`);
  }
  for (const [w, p, cons, long] of B.DOPP.one) {
    picOk(p, 'Doppel');
    if (!w.endsWith(cons)) f.push(`Doppel: ${w} does not end in ${cons}`);
    if (afterFirstVowel(w) !== cons) f.push(`Doppel: ${w} is keyed ${cons}, the gate reads ${afterFirstVowel(w)}`);
    if (cons.length === 2 && !long.replace(/-/g, '').includes(cons)) f.push(`Doppel: the longer form of ${w} (${long}) does not show ${cons}`);
    const alt = cons.length === 2 ? w.slice(0, -1) : w + cons;
    if (REAL.has(alt.toLowerCase())) f.push(`Doppel: ${w} spelt ${alt} is a word too`);
    if (/^bus$/i.test(w)) f.push('Doppel: Bus breaks the rule (Busse)');
  }
  for (const [w, n] of B.DOPP.dictate) { const dbl = /(nn|ll|pp|ss|mm|tt|ff|bb|dd|gg|rr)/.test(w); if (dbl !== (n === 2)) f.push(`Doppel: the dictation word ${w} is keyed ${n}`); }
  // ck / tz
  const VOW = 'aeiouäöü';
  for (const [w, p, k] of B.CKTZ.items) {
    picOk(p, 'ck/tz');
    const lw = w.toLowerCase();
    const at = k === 'ck' || k === 'tz' ? lw.indexOf(k) : lw.search(k === 'k' ? /k(?!.*k)/ : /z(?!.*z)/);
    if (at < 0) { f.push(`ck/tz: ${w} has no ${k}`); continue; }
    const before = lw.slice(Math.max(0, at - 2), at);
    if ((k === 'ck' || k === 'tz') && !VOW.includes(before.slice(-1))) f.push(`ck/tz: ${w}: ${k} not after a vowel`);
    if ((k === 'ck' || k === 'tz') && /(au|ei|eu|ie|aa|ee|oo)$/.test(before)) f.push(`ck/tz: ${w}: ${k} after a long vowel`);
    if ((k === 'k' || k === 'z') && !(/[lnr]$/.test(before) || /(au|ei|eu)$/.test(before) || LONG_VOWEL_BEFORE_K_Z.includes(lw))) f.push(`ck/tz: ${w}: ${k} after a short vowel`);
    const alt = k === 'ck' ? lw.replace('ck', 'k') : k === 'tz' ? lw.replace('tz', 'z') : k === 'k' ? lw.slice(0, at) + 'ck' + lw.slice(at + 1) : lw.slice(0, at) + 'tz' + lw.slice(at + 1);
    if (REAL.has(alt)) f.push(`ck/tz: ${w} spelt ${alt} is a word too`);
    if (FOREIGN.includes(lw)) f.push(`ck/tz: ${w} is a loanword`);
  }
  for (const [s, w, k] of B.CKTZ.sentences) if (!s.replace('__', k).includes(w)) f.push(`ck/tz: the sentence "${s}" filled with ${k} is not ${w}`);
  // ie
  for (const [w, p] of B.IE.long) { picOk(p, 'ie'); if (!w.toLowerCase().includes('ie') || IE_TWO.some((x) => w.toLowerCase().includes(x))) f.push(`ie: ${w} is no long ie`); }
  for (const [w, p] of B.IE.short) { picOk(p, 'ie'); if (w.toLowerCase().includes('ie') || !w.toLowerCase().includes('i')) f.push(`ie: ${w} is no short i word`); }
  for (const [w, p] of B.IE.merk) { picOk(p, 'ie'); if (!MERK_I.includes(w)) f.push(`ie: ${w} is no Merkwort with long i`); }
  for (const [s, w, k] of B.IE.sentences) if (!s.replace('__', k).includes(w)) f.push(`ie: "${s}" filled with ${k} is not ${w}`);
  // Dehnungs-h
  const pageWords = B.DEHN.cards.map((c) => c[0]).concat(B.DEHN.words.map((x) => x[0]));
  // a Dehnungs-h stands before l, m, n or r (Uhr, Zahn, Stuhl); an h at the word's end or before a vowel is the
  // silbentrennende h that lengthening shows (Kuh: Kü-he) — it belongs to Verlängern (review: Kuh, Schuh)
  for (const [w, p] of B.DEHN.cards) { picOk(p, 'Dehnungs-h'); if (!/[aeiouäöü]h[lmnr]/i.test(w)) f.push(`Dehnungs-h: ${w} has no Dehnungs-h before l, m, n, r (an end h is silbentrennend)`); }
  for (const [w] of B.DEHN.words) if (!/[aeiouäöü]h[lmnr]/i.test(w)) f.push(`Dehnungs-h: ${w} has no Dehnungs-h before l, m, n, r (an end h is silbentrennend)`);
  for (const [s, k] of B.DEHN.sentences.concat(B.DEHN.words.map((x) => [x[1], x[0]]))) {
    const fit = DEHN_FIT[s];
    if (!fit) { f.push(`Dehnungs-h: the gate has no reading of "${s}"`); continue; }
    if (fit.length !== 1 || fit[0] !== k) f.push(`Dehnungs-h: "${s}" is keyed ${k}, the gate reads ${fit.join('/')}`);
    for (const x of fit) if (!pageWords.includes(x)) f.push(`Dehnungs-h: "${s}" fits ${x}, which is no Merkwort of the page`);
  }
  // ß / ss
  for (const [w, p, k, v] of B.SZ.pics) { picOk(p, 'ß'); if (S_VOWEL[w] !== v) f.push(`ß: ${w}: the vowel before the s is ${v} in the bank, ${S_VOWEL[w]} to the gate`); if ((k === 'ß') !== (v !== 'k')) f.push(`ß: ${w} is keyed ${k} after a ${v} vowel`); }
  for (const [s, w, k, v] of B.SZ.sentences) { if (S_VOWEL[w] !== v) f.push(`ß: ${w}: the vowel is ${v} in the bank, ${S_VOWEL[w]} to the gate`); if ((k === 'ß') !== (v !== 'k')) f.push(`ß: ${w} is keyed ${k} after ${v}`); if (!s.replace('__', k).includes(w)) f.push(`ß: "${s}" filled is not ${w}`); }
  for (const [shown, k, long] of B.SZ.longer) {
    const w = shown.replace('__', k), alt = shown.replace('__', k === 'ß' ? 'ss' : 'ß');
    if (REAL.has(alt.toLowerCase())) f.push(`ß: ${w} spelt ${alt} is a word too`);
    if (!long.replace(/-/g, '').includes(k)) f.push(`ß: the longer form of ${w} has no ${k}`);
    // ss splits at the syllable seam (Flüs-se), ß opens the second syllable (Fü-ße)
    if (k === 'ss' && !/s-s/.test(long)) f.push(`ß: the longer form of ${w} (${long}) does not split its ss`);
    if (k === 'ß' && !/-ß/.test(long)) f.push(`ß: the longer form of ${w} (${long}) does not open with ß`);
  }
  // the Rechtschreibgespräch
  for (const [w, spot, st] of B.GESP.words) { const own = strategyOf(w, spot); if (own !== st) f.push(`Gespräch: ${w} (${w.slice(spot[0], spot[0] + spot[1])}) is keyed ${st}, the gate derives ${own}`); }
  // Oberbegriffe
  for (const [c, ms] of B.OBER.cats) for (const [w, p] of ms) { picOk(p, 'Oberbegriffe'); if (CATEGORY[w] !== c) f.push(`Oberbegriffe: ${w} is ${c} in the bank, ${CATEGORY[w] || 'nothing'} to the gate`); }
  for (const c of B.OBER.collect) if (B.OBER.cats.some((x) => x[0] === c)) f.push(`Oberbegriffe: the collect word ${c} is also a group of the first part`);
  // Teekesselchen
  for (const [w, a, b] of B.TEE.pairs) { picOk(a[0], 'Teekesselchen'); picOk(b[0], 'Teekesselchen'); if (a[0] === b[0]) f.push(`Teekesselchen: ${w}: one picture for both meanings`); }
  for (const [t, w] of B.TEE.jokes) if (!t.includes(w)) f.push(`Teekesselchen: the joke of ${w} does not say ${w}`);
  for (const [w, a, other] of B.TEE.odd || []) { picOk(a[0], 'Teekesselchen'); if (!other || B.TEE.pairs.some((x) => x[0] === w)) f.push(`Teekesselchen: the odd picture ${w} has a partner on the page or no second meaning`); }
  if (!(B.TEE.odd || []).length) f.push('Teekesselchen: no picture without a partner (with three pairs the last match is forced)');
  // the texts
  const wc = (s) => s.replace(/\|/g, ' ').replace(/-/g, '').split(/\s+/).filter((x) => /\p{L}/u.test(x)).length;
  for (const t of B.ABSCHR) { const n = wc(t.sentences.join(' ')); if (n < 45 || n > 64) f.push(`Abschreiben: "${t.title}" has ${n} words`); t.sentences.forEach((s) => { if (!/[.!?]$/.test(s)) f.push(`Abschreiben: "${s}" has no end mark`); }); }
  for (const t of B.SINN) {
    if (t.lines.some((l) => l.replace(/ \| /g, ' ').length > 36)) f.push(`Sinnschritte: "${t.title}" has a line over 36 characters`);
    // the child decides "Satzende oder nicht" at every line end: four or five of them end at a full stop (review)
    const ends = t.lines.slice(0, -1).filter((l) => /[.!?]$/.test(l)).length;
    if (ends < 4 || ends > 5) f.push(`Sinnschritte: "${t.title}" has ${ends} line ends at a full stop (4-5)`);
    const n = wc(t.lines.join(' ')); if (n < 80 || n > 110) f.push(`Sinnschritte: "${t.title}" has ${n} words`);
    t.l1.forEach(([a, b]) => { if (/[.!?]$/.test(a) || !/[.!?]$/.test(b)) f.push(`Sinnschritte: the sentence "${a} ${b}" does not run over exactly one line end`); });
  }
  const LIM = { 1: [55, 66], 2: [90, 106], 3: [138, 156] };
  for (const lv of [1, 2, 3]) for (const t of B.TANDEM[lv]) {
    const n = wc(t.lines.join(' ')); if (n < LIM[lv][0] || n > LIM[lv][1]) f.push(`Lesetandem: "${t.title}" (Stufe ${lv}) has ${n} words`);
    if (lv === 1) for (const w of t.lines.join(' ').split(' ')) for (const s of w.replace(/[.,!?:"„“]/g, '').split('-')) if (s && !/[aeiouäöüy]/i.test(s)) f.push(`Lesetandem: the syllable "${s}" has no vowel`);
  }
  return f;
}
/** the cursive bank: groups in the teaching order, words of taught letters only, measured starts and joins */
const ORDER = LESSONS.flat();
/** the small letters of a word: a noun's capital is the small letter the child knows (Pony: p) — the gate's own rule */
const small = (w) => [...w].map((c, i) => (i === 0 ? c.toLowerCase() : c));
const XH_EM = require(path.join(WG, 'primitives', 'cursive-metrics.json'))['cursive-de-va'].xHeight;
function cursiveFaults(DUCT = DUCT0) {
  const f = [];
  const gs = CW.smallGroups();
  let at = 0;
  for (const g of gs) {
    if (g.letters.length > 3) f.push(`Schreibschrift: a page of ${g.letters.length} letters`);
    if (g.letters.join() !== ORDER.slice(at, at + g.letters.length).join()) f.push(`Schreibschrift: the group ${g.letters.join('')} is not the next letters of the lessons`);
    at += g.letters.length;
    const taught = new Set(ORDER.slice(0, at));
    for (const L of g.letters) {
      const d = DUCT.lower[L];
      if (!d) { f.push(`Schreibschrift: no start for ${L}`); continue; }
      if (!(d.start[0] >= d.inkLeft - 0.02 && d.start[0] <= d.inkRight + 0.02 && d.start[1] > -1.1 && d.start[1] < 0.6)) f.push(`Schreibschrift: the start of ${L} lies outside its letter`);
      if (d.arrow.length < 4) f.push(`Schreibschrift: the arrow of ${L} is too short`);
      // the VA: every small letter begins at the upper Mittelband (l b h k f too: no lead-in from the baseline)
      if ('lbhkf'.includes(L) && Math.abs(d.start[1] + XH_EM) > 0.07) f.push(`Schreibschrift: ${L} does not start on the upper Mittelband (${d.start[1]} em)`);
      // the t: start 1 at its top, the down stroke; start 2 at the left end of the Querstrich, the bar to the right
      if (L === 't') {
        if (!(d.start[1] < -XH_EM - 0.15)) f.push('Schreibschrift: the t does not start at its top');
        if (!(d.start[1] > -0.86)) f.push(`Schreibschrift: the t starts at ${-d.start[1]} em, as high as an l (the VA t is half an Oberband tall)`);
        if (!d.arrow.length || !(d.arrow[d.arrow.length - 1][1] > d.arrow[0][1] + 0.2)) f.push('Schreibschrift: the first arrow of the t does not go down');
        if (!d.second) f.push('Schreibschrift: the t has no second stroke (the Querstrich)');
        else {
          if (Math.abs(d.second.start[1] + XH_EM) > 0.05) f.push('Schreibschrift: the Querstrich of the t does not start on the upper Mittelband');
          if (!(d.second.start[0] < d.start[0])) f.push('Schreibschrift: the Querstrich does not start left of the stem');
          f.push(...tModelFaults(d));
          const a2 = d.second.arrow; if (!(a2[a2.length - 1][0] > a2[0][0] + 0.15 && Math.abs(a2[a2.length - 1][1] - a2[0][1]) < 0.05)) f.push('Schreibschrift: the arrow of the Querstrich does not go right along the line');
        }
      }
    }
    // the Stufe-3 closing words carry every new letter of the page (review: «nimm · mit · nun» did not practise r)
    for (const seed of [1, 2, 3]) {
      const ws = CW.closingWords(g, makeRng('closing-' + seed));
      if (CW.wordsFor(g).length >= 3) {
        const miss = g.letters.filter((L) => !ws.some((w) => small(w).includes(L)));
        if (miss.length && CW.wordsFor(g).some((w) => miss.some((L) => small(w).includes(L)))) f.push(`Schreibschrift: the closing words of ${g.letters.join('')} (${ws.join(', ')}) leave out ${miss.join('')}`);
        const she = CLOSING_SHE_CHOSE[g.letters.join('')];
        if (she && ws.slice().sort().join() !== she.slice().sort().join()) f.push(`Schreibschrift: the closing words of ${g.letters.join('')} are ${ws.join(', ')}, the review chose ${she.join(', ')}`);
      }
    }
    for (const w of CW.wordsFor(g)) {
      if (small(w).some((c) => !taught.has(c))) f.push(`Schreibschrift: the word ${w} has a letter not taught by ${g.letters.join('')}`);
      if (/^\p{Lu}/u.test(w) && !/^\p{Lu}\p{Ll}+$/u.test(w)) f.push(`Schreibschrift: ${w} has a capital inside`);
      if (!small(w).some((c) => g.letters.includes(c))) f.push(`Schreibschrift: the word ${w} has no letter of ${g.letters.join('')}`);
    }
  }
  if (at !== ORDER.length) f.push(`Schreibschrift: the groups cover ${at} of ${ORDER.length} letters`);
  for (const c of [...'AÄBCDEFGHIJKLMNOÖPQRSTUÜVWXYZ']) {
    const d = DUCT.upper[c];
    if (!d) { f.push(`Schreibschrift: no start for ${c}`); continue; }
    if (!(d.start[1] < -0.4) && !'MN'.includes(c)) f.push(`Schreibschrift: the capital ${c} does not start at its top`);
    if (!(d.start[0] >= d.inkLeft - 0.02 && d.start[0] <= d.inkRight + 0.02)) f.push(`Schreibschrift: the start of ${c} lies outside its letter`);
  }
  for (const [w, j] of Object.entries(DUCT.joins)) if (j !== JOINING_CAPS.includes(w[0])) f.push(`Schreibschrift: ${w} is measured ${j ? 'joined' : 'lifted'}, the VA ${JOINING_CAPS.includes(w[0]) ? 'joins' : 'lifts after'} ${w[0]}`);
  for (const c of CW.capGroups(4).flat()) for (const lv of [1, 2]) { const e = CW.capWord(c, lv); if (typeof DUCT.joins[e.word] !== 'boolean') f.push(`Schreibschrift: no join measured for ${e.word}`); if (e.word[0] !== c) f.push(`Schreibschrift: ${e.word} does not start with ${c}`); }
  return f;
}

/* ================================================================ 3. the pages */
function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'de', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
/** the gate's own answer for an item (undefined: the mode is judged by its own block below) */
function ownKey(mode, $, el) {
  const w = $(el).attr('data-l2-word');
  if (mode === 'satzarten') return MARK[sentenceKind($(el).attr('data-l2-sentence') || '')];
  if (mode === 'begleiter') { const g = GENDER[w]; return g ? `${{ m: 'der', f: 'die', n: 'das' }[g]} ${w}|${{ m: 'ein', f: 'eine', n: 'ein' }[g]} ${w}` : null; }
  if (mode === 'verlaengern') {
    const long = $(el).attr('data-l2-long') || '';
    const tok = w.split(' ').pop(); const stem = tok.includes('_') ? tok.split('_')[0] : tok.slice(0, -1);
    return long ? verlLetter(stem, long) : null;
  }
  if (mode === 'ableiten') { const lw = w.toLowerCase(); return lw.includes('äu') ? 'äu' : lw.includes('ä') ? 'ä' : lw.includes('eu') ? 'eu' : 'e'; }
  if (mode === 'doppel') return afterFirstVowel(w);
  if (mode === 'cktz') { const lw = w.toLowerCase(); return lw.includes('ck') ? 'ck' : lw.includes('tz') ? 'tz' : /z/.test(lw) ? 'z' : 'k'; }
  if (mode === 'ie') { if (MERK_I.includes(w)) return 'merk'; return w.toLowerCase().includes('ie') ? 'ie' : 'i'; }
  if (mode === 'sz') {
    if (w.includes('__')) { const long = ($(el).attr('data-l2-long') || '').replace(/-/g, ''); return long.includes('ß') ? 'ß' : long.includes('ss') ? 'ss' : null; }
    return S_VOWEL[w] == null ? null : (S_VOWEL[w] === 'k' ? 'ss' : 'ß');
  }
  if (mode === 'gespraech') { const x = B0.GESP.words.find((y) => y[0] === w); return x ? strategyOf(x[0], x[1]) : null; }
  return undefined;
}
function pageFaults(id, lv, built, $) {
  const f = [];
  const mode = MODE[id];
  $ = $ || cheerio.load(built.html, null, false);
  const P = `${id} L${lv}`;
  // every closed item: its key is the gate's own answer; its choices one right option, and that option is the key
  $('[data-l2-item]').each((k, el) => {
    const key = $(el).attr('data-l2-key'), name = $(el).attr('data-l2-word') || $(el).attr('data-l2-sentence') || $(el).attr('data-l2-item');
    if (!key) { f.push(`${P}: ${name} has no key`); return; }
    const own = ownKey(mode, $, el);
    if (own === null) f.push(`${P}: the gate cannot judge ${name}`);
    else if (own !== undefined && own !== key) f.push(`${P}: ${name} is keyed ${key}, the gate says ${own}`);
    const opts = $(el).find('[data-l2-opt]');
    if (opts.length) {
      if (opts.filter((i, o) => $(o).attr('data-l2-right') === '1').length !== 1) f.push(`${P}: ${name} has not one right option`);
      opts.each((i, o) => { if (($(o).attr('data-l2-right') === '1') !== ($(o).attr('data-l2-opt') === key)) f.push(`${P}: the right option of ${name} is not its key`); });
    }
    const vo = $(el).find('[data-l2-vopt]');
    if (vo.length) {
      const v = S_VOWEL[$(el).attr('data-l2-word')];
      if (vo.filter((i, o) => $(o).attr('data-l2-vright') === '1').length !== 1) f.push(`${P}: ${name}: not one right vowel chip`);
      vo.each((i, o) => { if (($(o).attr('data-l2-vright') === '1') !== ($(o).attr('data-l2-vopt') === v)) f.push(`${P}: the vowel chip of ${name} disagrees with the gate`); });
    }
    if (mode === 'doppel' && $(el).attr('data-l2-vowel') && ($(el).attr('data-l2-vowel') === 'short') !== (key.length === 2)) f.push(`${P}: ${name} is marked ${$(el).attr('data-l2-vowel')} with ${key}`);
    if (mode === 'ableiten' && $(el).attr('data-l2-rel')) { const rel = $(el).attr('data-l2-rel'); if ((rel !== '-') !== /ä/.test(key)) f.push(`${P}: ${name} (${key}) ${rel !== '-' ? 'has' : 'has no'} related word`); }
  });
  // Begleiter texts: the gaps' keys are the gate's articles (ein/eine, then Der/Die/Das at the sentence start)
  if (mode === 'begleiter') $('[data-l2-text]').each((k, el) => {
    const w = $(el).attr('data-l2-word'), g = GENDER[w];
    const keys = $(el).find('[data-l2-gapkey]').map((i, x) => $(x).attr('data-l2-gapkey')).get();
    const want = g ? [{ m: 'ein', f: 'eine', n: 'ein' }[g], { m: 'Der', f: 'Die', n: 'Das' }[g]] : [];
    if (keys.join() !== want.join()) f.push(`${P}: the text of ${w} keys ${keys.join('/')}, the gate says ${want.join('/')}`);
  });
  // Oberbegriffe: five words a group, exactly one of another category, and it carries the Kuckucksei stamp
  if (mode === 'oberbegriffe') $('[data-l2-item]').each((k, el) => {
    const name = $(el).attr('data-l2-key'); const ms = $(el).find('[data-l2-member]');
    if (ms.length !== 5) f.push(`${P}: a group of ${ms.length}`);
    ms.each((i, m) => { if (!CATEGORY[$(m).attr('data-l2-member')]) f.push(`${P}: the gate has no category for ${$(m).attr('data-l2-member')}`); });
    const cuckoo = ms.filter((i, m) => CATEGORY[$(m).attr('data-l2-member')] !== name);
    if (cuckoo.length !== 1) f.push(`${P}: the group ${name} has ${cuckoo.length} words of another group`);
    else if ($(cuckoo[0]).attr('data-l2-cuckoo') !== '1' || $(el).attr('data-l2-cuckookey') !== $(cuckoo[0]).attr('data-l2-member')) f.push(`${P}: the Kuckucksei of ${name} is not stamped`);
  });
  // Dehnungs-h: every sentence fits exactly its key among the Merkwörter on this page
  if (mode === 'dehnungsh') {
    const words = $('[data-l2-card]').map((i, c) => $(c).attr('data-l2-card')).get().concat($('[data-l2-practice]').map((i, c) => $(c).attr('data-l2-practice')).get());
    $('[data-l2-item]').each((k, el) => {
      const s = noWs($(el).text()), key = $(el).attr('data-l2-key');
      const entry = Object.entries(DEHN_FIT).find(([t]) => noWs(t.replace('___', '')) === s);
      if (!entry) { f.push(`${P}: the gate cannot read "${$(el).text().trim()}"`); return; }
      const fit = entry[1].filter((x) => words.includes(x));
      if (fit.length !== 1 || fit[0] !== key) f.push(`${P}: "${entry[0]}" fits ${fit.join('/') || 'nothing'} on this page, keyed ${key}`);
    });
  }
  // Teekesselchen: the left and right pictures are the bank's pairs, both meanings of each word
  if (mode === 'teekessel') {
    const L = $('[data-l2-left]'), R = $('[data-l2-right]');
    const lw = L.map((i, e) => $(e).attr('data-l2-word')).get(), rw = R.map((i, e) => $(e).attr('data-l2-word')).get();
    if (lw.length !== L.length || rw.length !== R.length) f.push(`${P}: a picture without its word`);
    if (lw.slice().sort().join() !== rw.slice().sort().join()) f.push(`${P}: the left and right pictures are not pairs`);
    for (const w of lw) {
      const oddW = (B0.TEE.odd || []).find((x) => x[0] === w);
      if (oddW) { const r = $(`[data-l2-right][data-l2-word="${w}"]`); if ((r.attr('data-l2-pic') || r.find('[data-l2-pic]').attr('data-l2-pic')) !== oddW[1][0]) f.push(`${P}: the picture without a partner is not ${w}`); continue; }
      const pair = B0.TEE.pairs.find((x) => x[0] === w);
      const shown = $(`[data-l2-word="${w}"]`).map((i, e) => $(e).attr('data-l2-pic') || $(e).find('[data-l2-pic]').attr('data-l2-pic')).get().sort().join();
      if (!pair || shown !== [pair[1][0], pair[2][0]].sort().join()) f.push(`${P}: ${w} does not show its two meanings`);
    }
  }
  // Abschreiben: the units are the text in order, in the level's size (word, word group, sentence)
  if (mode === 'abschreiben') {
    const units = $('[data-l2-copy]').map((i, e) => $(e).attr('data-l2-copy')).get();
    const t = B0.ABSCHR.find((x) => x.title === built.meta.text);
    if (!t) f.push(`${P}: the text "${built.meta.text}" is not in the bank`);
    else {
      const all = t.sentences.join(' ').replace(/ \| /g, ' ');
      if (!noWs(all).startsWith(noWs(units.join(' ')))) f.push(`${P}: the copy units are not the text in order`);
      if (lv === 1 && units.some((u) => /\s/.test(u))) f.push(`${P}: a level-1 unit is more than a word`);
      if (lv === 3 && units.some((u) => !/[.!?]$/.test(u))) f.push(`${P}: a level-3 unit is no sentence`);
      if (lv === 2 && units.some((u) => !t.sentences.join(' | ').split(/ \| /).includes(u))) f.push(`${P}: a level-2 unit is no word group of the text`);
    }
  }
  // Lesetandem: the word count is the gate's own count of the text, and it grows line by line
  if (mode === 'tandem') {
    const t = B0.TANDEM[lv].find((x) => x.title === built.meta.text);
    const words = Number($('[data-l2-words]').attr('data-l2-words'));
    const own = t ? t.lines.join(' ').split(/\s+/).filter((x) => /\p{L}/u.test(x)).length : -1;
    if (!t) f.push(`${P}: the text "${built.meta.text}" is not a level-${lv} text`);
    else if (own !== words) f.push(`${P}: the page says ${words} words, the gate counts ${own}`);
    const c = $('[data-l2-count]').map((i, e) => Number($(e).attr('data-l2-count'))).get();
    if (c.some((x, i) => i && x <= c[i - 1])) f.push(`${P}: the word count does not grow`);
    if (c.length && c[c.length - 1] !== words) f.push(`${P}: the last line count is ${c[c.length - 1]}, not ${words}`);
  }
  // a wide flat picture (the mountain) is drawn in its wide box, so it is as tall as the other pictures
  $('[data-l2-pic="camping/mountain"]').each((i, e) => { const st = $(e).attr('style') || ''; const w = Number((/width:(\d+)px/.exec(st) || [])[1]), h = Number((/height:(\d+)px/.exec(st) || [])[1]); if (!(w >= 1.4 * h) || !/object-fit:cover/.test(st)) f.push(`${P}: the mountain is drawn in a square box (it prints at half size)`); });
  // one gap width for every gap on a page (review: «M[  ]se» beside «Bl[ ]tter» told the answer by its width)
  const gw = new Set($('[data-l2-gapkey]').map((i, e) => (/width:\s*([\d.]+)px/.exec($(e).attr('style') || '') || [])[1]).get());
  if (gw.size > 1) f.push(`${P}: gaps of ${[...gw].join(' and ')} px on one page`);
  // Satzarten: four of each end mark on Stufe 2, two or three on Stufe 3, every mark in at least two pictures
  if (mode === 'satzarten' && lv >= 2) {
    const ks = $('[data-l2-item]').map((i, e) => $(e).attr('data-l2-key')).get();
    const n = (c) => ks.filter((k) => k === c).length;
    for (const c of ['.', '?', '!']) {
      if (lv === 2 ? n(c) !== 4 : n(c) < 2 || n(c) > 3) f.push(`${P}: ${n(c)} sentences end in ${c}`);
      const groups = $('[data-l2-group]').filter((i, g) => $(g).find(`[data-l2-key="${c}"]`).length > 0).length;
      if ($('[data-l2-group]').length && groups < 2) f.push(`${P}: ${c} in only ${groups} picture`);
    }
  }
  // Begleiter: a noun whose picture has another name of another gender only where the noun is printed (Stufe 1)
  if (mode === 'begleiter' && lv >= 2) $('[data-l2-item]').each((k, el) => { const w = $(el).attr('data-l2-word'); const n = B0.BEGL.nouns.find((x) => x[0] === w); if (n && n[4] && n[4].l1only) f.push(`${P}: ${w} on a page that does not print it`); });
  // ie: the small colander only at Stufe-2 size
  if (mode === 'ie' && lv === 3) $('[data-l2-item]').each((k, el) => { const w = $(el).attr('data-l2-word'); const n = B0.IE.long.find((x) => x[0] === w); if (n && n[3] && n[3].notL3) f.push(`${P}: ${w} at Stufe-3 size`); });
  // Ableiten: a decision word never repeats a bridge or a word inside it (Mäuse beside Mäuse, Räder beside Fahrräder)
  if (mode === 'ableiten') {
    const br = $('[data-l2-item^="a"]').map((i, e) => $(e).attr('data-l2-word')).get().concat($('[data-l2-item^="a"]').map((i, e) => { const b = B0.ABL.bridges.find((x) => x[2] === $(e).attr('data-l2-word')); return b ? b[0] : ''; }).get()).filter(Boolean).map((x) => x.toLowerCase());
    $('[data-l2-item^="d"]').each((k, el) => { for (const x of [$(el).attr('data-l2-word'), $(el).attr('data-l2-rel')]) { const lx = (x || '').toLowerCase(); if (lx && lx !== '-' && br.some((b) => b.includes(lx) || lx.includes(b))) f.push(`${P}: ${$(el).attr('data-l2-word')} repeats a bridge of the page`); } });
  }
  // Verlängern: nine pictures in three columns (Stufe 1, 2); Stufe 2 a p verb and a b verb, Stufe 3 at least one p
  if (mode === 'verlaengern') {
    if (lv <= 2 && $('[data-l2-item^="v"]').length !== 9) f.push(`${P}: ${$('[data-l2-item^="v"]').length} pictures, not nine`);
    const wk = $('[data-l2-item^="w"]').map((i, e) => $(e).attr('data-l2-key')).get();
    if (lv === 2 && (wk.length !== 2 || !wk.includes('p') || !wk.includes('b'))) f.push(`${P}: the words without a picture are ${wk.join('/')}, not a p verb and a b verb`);
    if (lv === 3 && !wk.includes('p')) f.push(`${P}: no p word without a picture`);
    if (lv === 2 && !$('[data-l2-item^="v"]').filter((i, e) => $(e).attr('data-l2-key') === 'g').length) f.push(`${P}: no g picture on Stufe 2`);
  }
  // Abschreiben: a fold line between the models and the lines (Stufe 1, 2); Stufe 3 the text in a box, Schreibschrift lines
  if (mode === 'abschreiben') {
    const u = $('[data-l2-unit]').length;
    if (lv <= 2 && ($('[data-l2-fold]').length !== u || !$('[data-l2-foldlabel]').text().includes('Hier knicken'))) f.push(`${P}: no fold line «Hier knicken» between the models and the lines`);
    if (lv === 3) {
      if (!$('[data-l2-textbox]').length) f.push(`${P}: the sentences are not in a box at the top`);
      $('[data-l2-unit]').each((k, el) => { const want = $(el).attr('data-l2-copy').length > 34 ? 2 : 1; const got = $(el).find('[data-l2-ruling="lin4"]').length; if (got !== want) f.push(`${P}: sentence ${k + 1} has ${got} Schreibschrift rows, it needs ${want}`); });
    }
  }
  // Doppel: the Merke says what the rule is (one heard consonant after a short vowel is doubled)
  if (mode === 'doppel' && !/Rit-ter/.test($.root().text()) || mode === 'doppel' && !/Na-se/.test($.root().text())) f.push(`${P}: the Merke does not show Rit-ter and Na-se`);
  // Dehnungs-h: the Partnerdiktat the objective names
  if (mode === 'dehnungsh' && !$('[data-l2-partnerdiktat]').text().includes('Partnerkind diktiert')) f.push(`${P}: no Partnerdiktat`);
  // ß: Stufe 1 has only ß, so it offers no ß chip to circle
  if (mode === 'sz' && lv === 1 && $('[data-l2-opt]').length) f.push(`${P}: a ß chip on Stufe 1 (there is nothing to choose)`);
  // Rechtschreibgespräch: Stufe 1 one word for each strategy
  if (mode === 'gespraech' && lv === 1) { const ks = $('[data-l2-item]').map((i, e) => $(e).attr('data-l2-key')).get().sort().join(); if (ks !== 'ab,me,mi,ve') f.push(`${P}: the strategies on Stufe 1 are ${ks}, not one each`); }
  // Oberbegriffe: the Wortspeicher holds more words than the groups take (the last group is no elimination)
  if (mode === 'oberbegriffe') { const st = $('[data-l2-store]').length, gr = $('[data-l2-item]').length; if (st <= gr) f.push(`${P}: the Wortspeicher has ${st} words for ${gr} groups`); const coll = $('[data-l2-collect]').map((i, e) => $(e).attr('data-l2-collect')).get(); $('[data-l2-store]').each((i, e) => { if (coll.includes($(e).attr('data-l2-store'))) f.push(`${P}: ${$(e).attr('data-l2-store')} is in the Wortspeicher and a collect word`); }); }
  // Teekesselchen: one picture without a partner, its box to draw in, and the game
  if (mode === 'teekessel') {
    const odd = $('[data-l2-odd="1"]');
    if (odd.length !== 1 || !(B0.TEE.odd || []).some((x) => x[0] === odd.attr('data-l2-word'))) f.push(`${P}: not one picture without a partner`);
    if (!$('[data-l2-draw="1"]').length) f.push(`${P}: no box to draw the second meaning`);
    if (!$('[data-l2-game]').text().includes('Mein Teekesselchen')) f.push(`${P}: no Teekesselchen game`);
    const onPage = $('[data-l2-left],[data-l2-right]').map((i, e) => $(e).attr('data-l2-word')).get();
    $('[data-l2-joke]').each((i, e) => { if (onPage.includes($(e).attr('data-l2-word'))) f.push(`${P}: the joke of ${$(e).attr('data-l2-word')} is pictured on the page`); });
  }
  // Sinnschritte: the full stops printed black, like every letter (no ring that shows the sentence end before reading)
  if (mode === 'sinnschritte') $('[data-l2-stop]').each((i, e) => { if (/border|background/.test($(e).attr('style') || '') || $(e).text() !== '.') f.push(`${P}: a full stop is not a plain black full stop`); });
  // Lesetandem: the onward rule on Stufe 1 and the Trainerkind who knocks
  if (mode === 'tandem') {
    if (lv === 1 && !$('[data-l2-onward]').text().includes('fang oben wieder an')) f.push(`${P}: no «fang oben wieder an»`);
    if (!$('[data-l2-zone="rules"]').text().includes('klopft das Trainerkind')) f.push(`${P}: rule 3 does not say who knocks`);
  }
  // no picture twice on a page (a plural pair draws its own picture twice, on purpose)
  const pics = [];
  $('[data-l2-item]').each((k, el) => { pics.push(...new Set($(el).find('[data-l2-pic]').map((i, e) => $(e).attr('data-l2-pic')).get())); });
  $('[data-l2-pic]').each((i, e) => { if (!$(e).closest('[data-l2-item]').length && !$(e).closest('[data-l2-merk]').length) pics.push($(e).attr('data-l2-pic')); });
  const dup = pics.find((p, i) => pics.indexOf(p) !== i);
  if (dup) f.push(`${P}: the picture ${dup} twice on the page`);
  // a Merkbild never shows a word or a picture the page asks for
  const merk = $('[data-l2-merk]').text().replace(/-/g, ''), merkPics = $('[data-l2-merk] [data-l2-pic]').map((i, e) => $(e).attr('data-l2-pic')).get();
  $('[data-l2-item]').each((k, el) => {
    const w = $(el).attr('data-l2-word');
    if (w && w.length > 2 && !w.includes('_') && new RegExp(`(?<!\\p{L})${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\p{L})`, 'u').test(merk)) f.push(`${P}: the Merkbild shows ${w}, an item of the page`);
    $(el).find('[data-l2-pic]').each((i, e) => { if (merkPics.includes($(e).attr('data-l2-pic'))) f.push(`${P}: the Merkbild picture ${$(e).attr('data-l2-pic')} is an item of the page`); });
  });
  // the cursive pages: a group in the teaching order, words of letters taught by then; signs by the measured joins
  if (mode === 'klein') {
    const L = built.meta.letters; const at = ORDER.join('').indexOf(L.join(''));
    if (at < 0 || !CW.smallGroups().some((g) => g.letters.join() === L.join())) f.push(`${P}: the letters ${L.join(',')} are no group`);
    else { const taught = new Set(ORDER.slice(0, at + L.length)); for (const w of built.meta.words) { if (small(w).some((c) => !taught.has(c))) f.push(`${P}: the word ${w} has an untaught letter`); if (!small(w).some((c) => L.includes(c))) f.push(`${P}: the word ${w} has no letter of the page`); } }
    if (lv === 3 && built.meta.words.length < 2) f.push(`${P}: ${built.meta.words.length} words on level 3`);
    if (lv === 3) { const g = CW.smallGroups().find((x) => x.letters.join() === L.join()); const can = g ? CW.wordsFor(g) : []; const miss = L.filter((c) => !built.meta.words.some((w) => small(w).includes(c)) && can.some((w) => small(w).includes(c))); if (miss.length) f.push(`${P}: the closing words leave out ${miss.join('')}`); }
    // the t model: two strokes, starts 1 and 2
    $('[data-l2c-ductus="t"]').each((i, e) => { if ($(e).find('[data-l2c-start="2"]').length !== 1 || $(e).find('[data-l2c-startnum]').length !== 2) f.push(`${P}: the t model does not show its two starts 1 and 2`); });
    if (lv < 3 && built.meta.words.length) f.push(`${P}: words on level ${lv}`);
  }
  if (mode === 'gross') {
    $('[data-l2c-join]').each((k, el) => {
      const w = $(el).attr('data-l2c-word');
      if (String(DUCT.joins[w] ? 1 : 0) !== $(el).attr('data-l2c-join')) f.push(`${P}: the sign of ${w} is not its measured join`);
      if (String(JOINING_CAPS.includes(w[0]) ? 1 : 0) !== $(el).attr('data-l2c-join')) f.push(`${P}: the sign of ${w} is not the VA's (${JOINING_CAPS.includes(w[0]) ? 'verbinden' : 'absetzen'})`);
      if ($(el).find('[data-l2c-sign]').attr('data-l2c-sign') !== (DUCT.joins[w] ? 'join' : 'lift')) f.push(`${P}: the sign drawn for ${w} is not its measured join`);
      if (w[0] !== $(el).attr('data-l2c-card')) f.push(`${P}: the word ${w} does not start with ${$(el).attr('data-l2c-card')}`);
    });
  }
  return f;
}
/** what a page puts in its places, for the tell counts */
function places(id, built, $) {
  const mode = MODE[id];
  const items = $('[data-l2-item]').toArray();
  const zc = {};
  const out = { keys: items.map((e) => $(e).attr('data-l2-key')), at: items.map((e) => { const z = $(e).closest('[data-l2-zone]').attr('data-l2-zone') || '-'; zc[z] = (zc[z] || 0) + 1; return `${z}#${zc[z]}`; }), firstRight: [], vRight: [], straight: [], cuckoo: [], gender: [], stratPos: [] };
  items.forEach((e) => {
    const o = $(e).find('[data-l2-opt]').toArray();
    if (o.length >= 2 && mode !== 'gespraech') out.firstRight.push($(o[0]).attr('data-l2-right') === '1' ? 1 : 0);
    const v = $(e).find('[data-l2-vopt]').toArray();
    if (v.length >= 2) out.vRight.push([v.findIndex((x) => $(x).attr('data-l2-vright') === '1'), v.length]);
    if (mode === 'gespraech') out.stratPos.push(o.findIndex((x) => $(x).attr('data-l2-right') === '1'));
    if (mode === 'begleiter') out.gender.push($(e).attr('data-l2-gender'));
    if (mode === 'oberbegriffe') out.cuckoo.push($(e).find('[data-l2-member]').toArray().findIndex((m) => $(m).attr('data-l2-cuckoo') === '1'));
  });
  if (mode === 'teekessel') $('[data-l2-left]').each((i, e) => out.straight.push($(e).attr('data-l2-word') === $(`[data-l2-right="${$(e).attr('data-l2-left')}"]`).attr('data-l2-word') ? 1 : 0));
  return out;
}
/** the tells of one type x level, from the pooled places */
const share = (arr, v) => arr.filter((x) => x === v).length / Math.max(1, arr.length);
function tellFaults(name, T) {
  const f = [];
  const id = name.split(' ')[0], mode = MODE[id];
  if (T.firstRight.length > 50) { const r = share(T.firstRight, 1); if (!(r > 0.4 && r < 0.6)) f.push(`${name}: the right chip stands first ${(r * 100).toFixed(0)} % of the time`); }
  if (T.vRight.length > 50) {
    const byN = {}; T.vRight.forEach(([i, n]) => { (byN[n] = byN[n] || []).push(i); });
    for (const [n, arr] of Object.entries(byN)) { if (arr.length < 50) continue; for (let p = 0; p < n; p++) { const r = share(arr, p); if (r > 1 / n + 0.12) f.push(`${name}: the right vowel chip stands at place ${p + 1} of ${n} ${(r * 100).toFixed(0)} % of the time`); } }
  }
  if (T.straight.length > 50) { const r = share(T.straight, 1); if (!(r > 0.15 && r < 0.55)) f.push(`${name}: a Teekesselchen pair stands straight across ${(r * 100).toFixed(0)} % of the time`); }
  if (T.cuckoo.length > 50) for (let p = 0; p < 5; p++) { const r = share(T.cuckoo, p); if (!(r > 0.12 && r < 0.28)) f.push(`${name}: the Kuckucksei stands at place ${p + 1} ${(r * 100).toFixed(0)} % of the time`); }
  if (T.stratPos.length > 50) for (let p = 0; p < 4; p++) { const r = share(T.stratPos, p); if (r > 0.45) f.push(`${name}: the right strategy is icon ${p + 1} ${(r * 100).toFixed(0)} % of the time`); }
  // a place on the page never holds one answer far more often than the page's own mix
  if (['satzarten', 'verlaengern', 'doppel', 'cktz', 'ableiten', 'ie', 'sz'].includes(mode)) {
    const all = Object.values(T.keysAt).flat();
    // inside its zone: a place holds an answer no more often than the zone's own mix (3.5 standard errors, at least 12 points)
    for (const [i, ks] of Object.entries(T.keysAt)) {
      if (ks.length < 30) continue;
      const zone = Object.entries(T.keysAt).filter(([j]) => j.split('#')[0] === i.split('#')[0]).flatMap(([, a]) => a);
      for (const v of new Set(ks)) { const r = share(ks, v), base = share(zone, v), lim = Math.max(0.12, 3.5 * Math.sqrt(base * (1 - base) / ks.length)); if (Math.abs(r - base) > lim) f.push(`${name}: place ${i} holds ${v} ${(r * 100).toFixed(0)} % of the time (the zone mix: ${(base * 100).toFixed(0)} %)`); }
    }
    const splits = new Set(T.counts.map((c) => { const m = {}; c.split('|').forEach((k) => { m[k] = (m[k] || 0) + 1; }); return JSON.stringify(Object.entries(m).sort()); }));
    if (splits.size < 3 && T.counts.length >= 20 && new Set(all).size > 1 && name !== 'G2-638 L2') f.push(`${name}: the answers always come in the same numbers`);
  }
  if (mode === 'begleiter') { const all = Object.values(T.genderAt).flat(); for (const [i, gs] of Object.entries(T.genderAt)) { if (gs.length < 50) continue; for (const g of ['m', 'f', 'n']) { const r = share(gs, g); if (Math.abs(r - share(all, g)) >= 0.2) f.push(`${name}: row ${Number(i) + 1} is ${g} ${(r * 100).toFixed(0)} % of the time`); } } }
  return f;
}
/** the structure of a page (zones and the attribute names it uses), to tell the levels apart */
function structure($) {
  const z = $('[data-l2-zone],[data-l2c-zone]').map((i, e) => $(e).attr('data-l2-zone') || $(e).attr('data-l2c-zone')).get().join(',');
  const n = {}; $('*').each((i, e) => { for (const k of Object.keys(e.attribs)) if (/^data-l2/.test(k) && !/level/.test(k)) n[k] = (n[k] || 0) + 1; });
  return z + '|' + Object.keys(n).sort().map((k) => k + n[k]).join(',');
}

(async () => {
  const t0 = Date.now();
  // 1. registry
  const SE = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.en.json'), 'utf8')), SD = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.de.json'), 'utf8'));
  const LI = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'level-instructions.json'), 'utf8'));
  ok(IDS.length === 17 || ONLY.length, `${IDS.length} types, not 17`);
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    ok(JSON.stringify(t.onlyLocales) === '["de"]', `${id}: onlyLocales is ${JSON.stringify(t.onlyLocales)}`);
    let refused = false; try { t.build({ theme: null, difficulty: 2, locale: 'en', unit: null }, { rng: makeRng('en-refusal'), variant: 1, seedVariant: 1 }); } catch (e) { refused = /German only/.test(e.message); }
    ok(refused, `${id}: an English page is built`);
    for (const [S, loc] of [[SE, 'en'], [SD, 'de']]) ok(S[id] && S[id].title && S[id].title.length <= 70 && S[id].instruction, `${id}: the ${loc} title is missing or over 70 characters, or no instruction`);
    for (const lv of ['1', '2', '3']) for (const loc of ['en', 'de']) ok(LI[id] && LI[id][lv] && LI[id][lv][loc], `${id}: no ${loc} instruction for level ${lv}`);
    ok(typeof t.levelSetWords === 'function', `${id}: no levelSetWords`);
    for (const [rid, lv, must, mustNot] of STRING_RULES) if (rid === id) { const de = LI[id] && LI[id][lv] && LI[id][lv].de || ''; ok(de.includes(must) && (!mustNot || !de.includes(mustNot)), `${id} L${lv}: the instruction does not say «${must}»${mustNot ? ` (or still says «${mustNot}»)` : ''}`); }
    for (const lv of [1, 2, 3]) { const a = t.levelSetWords(buildPage(t, lv, 1).meta).join('|'), b = t.levelSetWords(buildPage(t, lv, 2).meta).join('|'); ok(a && a !== b, `${id} L${lv}: copy 1 and copy 2 ask the same (levelSetWords)`); }
  }
  // 2. the bank
  const bf = bankFaults(B0); bf.forEach((x) => ok(false, 'bank: ' + x)); if (!bf.length) pass++;
  const cf = cursiveFaults(); cf.forEach((x) => ok(false, 'bank: ' + x)); if (!cf.length) pass++;
  // 3 + 4. pages and tells
  let built = 0;
  const tells = {}, keepT = {};
  for (const id of IDS) {
    const t = loadType(id);
    const lsig = {};
    for (const lv of [1, 2, 3]) {
      const seen = new Set(); const keys = new Set();
      const T = { keysAt: {}, firstRight: [], vRight: [], straight: [], cuckoo: [], genderAt: {}, stratPos: [], counts: [] };
      let firstStruct = '';
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message}`); continue; }
        built++;
        const $ = cheerio.load(b.html, null, false);
        const pf = pageFaults(id, lv, b, $); pf.slice(0, 3).forEach((x) => ok(false, `seed ${s}: ${x}`)); if (!pf.length) pass++;
        seen.add(crypto.createHash('sha1').update(b.html + JSON.stringify(b.extra)).digest('hex'));   // a dictation page differs on its teacher page
        const pl = places(id, b, $);
        pl.keys.forEach((k, i) => { (T.keysAt[pl.at[i]] = T.keysAt[pl.at[i]] || []).push(k); keys.add(k); });
        pl.gender.forEach((g, i) => { (T.genderAt[i] = T.genderAt[i] || []).push(g); });
        T.firstRight.push(...pl.firstRight); T.vRight.push(...pl.vRight); T.straight.push(...pl.straight); T.cuckoo.push(...pl.cuckoo); T.stratPos.push(...pl.stratPos);
        T.counts.push(pl.keys.join('|'));
        if (s === 1) firstStruct = structure($) + '|' + JSON.stringify(b.meta.x || '');
      }
      ok(seen.size >= Math.min(3, SEEDS), `${id} L${lv}: only ${seen.size} distinct pages`);
      lsig[lv] = firstStruct + '|' + [...keys].sort().join(',');
      tells[`${id} L${lv}`] = T;
    }
    ok(lsig[1] !== lsig[2] && lsig[2] !== lsig[3] && lsig[1] !== lsig[3], `${id}: two levels build the same kind of page`);
  }
  for (const [name, T] of Object.entries(tells)) { const tf = tellFaults(name, T); tf.forEach((x) => ok(false, x)); if (!tf.length) pass++; if (!keepT.any && T.firstRight.length > 50) keepT.any = name; if (!keepT.cuckoo && T.cuckoo.length > 50) keepT.cuckoo = name; if (!keepT.keys && /G2-646 L1/.test(name)) keepT.keys = name; }
  console.log(`build: ${built} pages (${SEEDS} seeds a level), ${((Date.now() - t0) / 1000).toFixed(0)} s`);

  // 6. poisons (bank, page, tells), each against its clean control
  let killed = 0, poisons = 0;
  const clean = (name, faults) => { poisons++; if (!faults.length) killed++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  if (!NO_POISON) {
    const fresh = () => JSON.parse(JSON.stringify(B0));
    clean('P0 the bank', bankFaults(fresh()));
    const BP = (name, fn, re) => { const b = fresh(); fn(b); judge(name, bankFaults(b), re); };
    BP('P1 a statement keyed as a question', (b) => { b.SATZ.groups[0].s.find((y) => y[1] === 'A')[1] = 'W'; }, /is a W in the bank, the gate reads A/);
    BP('P2 a sentence printed with its mark', (b) => { b.SATZ.groups[1].s[2][0] += '.'; }, /prints its end mark/);
    BP('P3 a noun with the wrong gender', (b) => { const n = b.BEGL.nouns[0]; n[1] = n[1] === 'f' ? 'm' : 'f'; }, /in the bank, [mfn] to the gate/);
    BP('P4 a text asking for the accusative', (b) => { const n = b.BEGL.nouns[0]; n[3] = `Ich sehe ___ ${n[0]}. ___ ${n[0]} ist schön.`; }, /accusative/);
    BP('P5 a train for der Zug (it is die Lok)', (b) => { b.BEGL.nouns.push(['Zug', 'm', 'vehicles/train', 'Am Bahnhof hält ___ Zug. ___ Zug fährt ab.']); }, /also called Lok/);
    BP('P6 Rad in Verlängern (Rat is a word)', (b) => { b.VERL.items.push(['Rad', 'vehicles/bicycle', 'd', 'Rä-der']); }, /\(rat\) is a word too/);
    BP('P7 König in Verlängern (-ig)', (b) => { b.VERL.items.push(['König', b.VERL.items[0][1], 'g', 'Kö-ni-ge']); }, /König ends in -ig/);
    BP('P8 a final letter keyed wrong', (b) => { const x = b.VERL.items[0]; x[2] = x[0].slice(-1) === 't' ? 'd' : 't'; }, /, the key is /);
    BP('P9 a longer form that shows another letter', (b) => { const x = b.VERL.items[0]; const at = x[0].length - 1; let i = -1, n = -1; for (const ch of x[3]) { i++; if (ch !== '-') n++; if (n === at) break; } x[3] = x[3].slice(0, i) + 'x' + x[3].slice(i + 1); }, /shows x, the key is/);
    BP('P10 Hase in Doppel (hasse is a word)', (b) => { b.DOPP.two.push(['Hase', b.DOPP.two[0][1], 'Ha-se', 's']); }, /Hase spelt Hasse is a word too/);
    BP('P11 a double split away from the Silbengelenk', (b) => { const x = b.DOPP.two.find((y) => y[3].length === 2); x[2] = x[0].slice(0, x[0].indexOf(x[3])) + '-' + x[0].slice(x[0].indexOf(x[3])); }, /Silbengelenk/);
    BP('P12 a long-vowel word keyed double', (b) => { const x = b.DOPP.two.find((y) => y[3].length === 1); x[3] = x[3] + x[3]; }, /the gate reads/);
    BP('P13 Herz in ck/tz (Hertz)', (b) => { b.CKTZ.items.push(['Herz', b.CKTZ.items[0][1], 'z']); }, /Herz spelt hertz is a word too/);
    BP('P14 Haken in ck/tz (hacken is a word)', (b) => { b.CKTZ.items.push(['Haken', b.CKTZ.items[0][1], 'k']); }, /Haken spelt hacken is a word too/);
    BP('P15 tz after a consonant', (b) => { b.CKTZ.items.push(['Kerze', b.CKTZ.items[0][1], 'tz']); }, /Kerze has no tz/);
    BP('P16 ck after a long vowel', (b) => { b.CKTZ.items.push(['Haacke', b.CKTZ.items[0][1], 'ck']); }, /ck after a long vowel/);
    BP('P17 Familie as a long ie', (b) => { b.IE.long.push(['Familie', b.IE.long[0][1]]); }, /Familie is no long ie/);
    BP('P18 a Merkwort sentence the gate has not read', (b) => { b.DEHN.sentences.push(['Mein ___ wackelt.', 'Zahn']); }, /no reading/);
    BP('P19 a Merkwort sentence keyed wrong', (b) => { const x = b.DEHN.sentences.find((y) => y[1] !== 'Huhn'); x[1] = 'Huhn'; }, /is keyed Huhn, the gate reads/);
    BP('P20 ss after a long vowel', (b) => { b.SZ.pics[0][2] = b.SZ.pics[0][2] === 'ß' ? 'ss' : 'ß'; }, /is keyed (ss|ß) after/);
    BP('P21 a longer form that does not split its ss', (b) => { const x = b.SZ.longer.find((y) => y[1] === 'ss'); x[2] = x[2].replace('s-s', '-ss'); }, /does not split its ss/);
    BP('P22 a strategy keyed wrong', (b) => { const x = b.GESP.words[0]; x[2] = x[2] === 'me' ? 'mi' : 'me'; }, /is keyed \w+, the gate derives/);
    BP('P23 a fruit among the clothes', (b) => { b.OBER.cats.find((c) => c[0] === 'Kleidung')[1].push(['Apfel', 'fruits/apple']); }, /Apfel is Kleidung in the bank/);
    BP('P24 one picture for both meanings', (b) => { b.TEE.pairs[0][2][0] = b.TEE.pairs[0][1][0]; }, /one picture for both meanings/);
    BP('P25 a refused picture', (b) => { b.IE.short.push(['Kirsche', 'fruits/cherry']); }, /refused picture|not in the library/);
    BP('P26 a picture not in the library', (b) => { b.SATZ.groups[0].pics = ['vehicles/no_such_truck']; }, /not in the library/);
    BP('P27 a tandem text too short', (b) => { b.TANDEM[3][0].lines = b.TANDEM[3][0].lines.slice(0, 6); }, /Stufe 3\) has \d+ words/);
    BP('P28 a sentence over two line ends', (b) => { b.SINN[0].l1[0] = ['Im Herbst baut Paul.', 'mit Opa einen Drachen.']; }, /exactly one line end/);
    BP('P29 a syllable without a vowel', (b) => { b.TANDEM[1][0].lines[0] = 'Mi-mi ist ei-ne kl-ei-ne Kat-ze.'; }, /syllable "kl" has no vowel/);
    BP('P31 Wände back among the e/ä words (Wende)', (b) => { b.ABL.decide.push(['Wände', 'ä', 'Wand']); }, /Wände spelt with e is a word too/);
    BP('P32 Kuh back among the Merkwörter (silbentrennendes h)', (b) => { b.DEHN.cards.push(['Kuh', 'farm animals/cow']); }, /Kuh has no Dehnungs-h/);
    BP('P33 froh back among the practised words', (b) => { b.DEHN.words.push(['froh', 'Ich bin ___.']); }, /froh has no Dehnungs-h/);
    BP('P34 a Sinnschritt text with one line end at a full stop', (b) => { const t = b.SINN[0]; t.lines = [t.lines.join(' ')].join(' ').match(/.{1,30}(\s|$)/g).map((x) => x.trim()); }, /line ends at a full stop|over 36/);
    BP('P35 no picture without a partner', (b) => { b.TEE.odd = []; }, /no picture without a partner/);
    BP('P36 an imperative read as a statement', (b) => { b.SATZ.groups[0].s.push(['Komm schnell her', 'A']); }, /is a A in the bank, the gate reads E/);
    BP('P37 the racket again for Netz', (b) => { b.CKTZ.items.push(['Netz', 'beach/net', 'tz']); }, /beach\/net is a refused picture/);
    BP('P38 the bean again', (b) => { b.DEHN.cards.push(['Bohne', 'vegetables/green_beans']); }, /green_beans is a refused picture/);
    // the t model, spoiled once each (the clean ductus is the control: the bank check above)
    const DP = (name, fn, re) => { const d = JSON.parse(JSON.stringify(DUCT0)); fn(d.lower.t); judge(name, cursiveFaults(d), re); };
    clean('PD0 the ductus', cursiveFaults(JSON.parse(JSON.stringify(DUCT0))));
    DP('PD1 the bar arrow back at the top of the t', (t) => { t.second.arrow = t.second.arrow.map(([x, y]) => [x, y - 0.2]); }, /arrow is not on the bar/);
    DP('PD2 arrow 1 moved across the bar arrow', (t) => { t.arrow = t.arrow.map(([x, y]) => [x - 0.2, y]); }, /arrows of the t cross/);
    DP('PD3 start 2 on the end of the bar', (t) => { t.second.start = [t.second.bar.x0 + 0.04, t.second.bar.y]; }, /start 2 covers/);
    DP('PD4 the bar measured off the line', (t) => { t.second.bar.y -= 0.12; }, /not on the upper Mittelband|not on the bar/);
    BP('P30 a question keyed as a call', (b) => { b.SATZ.groups[0].s.find((y) => y[1] === 'W')[1] = 'E'; }, /is a E in the bank, the gate reads W/);
    // page poisons: a real page, spoiled once (each against its clean page)
    for (const [id, lv] of [['G2-638', 2], ['G2-639', 2], ['G2-641', 2], ['G2-646', 1], ['G2-648', 2], ['G2-652', 1], ['G2-654', 2], ['G2-642', 2], ['G2-640', 3], ['G2-651', 2], ['G2-643', 1],
      ['G2-642', 3], ['G2-643', 2], ['G2-644', 3], ['G2-645', 1], ['G2-647', 3], ['G2-649', 1], ['G2-650', 1], ['G2-653', 2], ['G2-654', 1], ['G2-639', 3], ['G2-641', 1]]) clean(`PP0 the ${id} L${lv} page`, pageFaults(id, lv, buildPage(loadType(id), lv, 1)));
    const PP = (name, id, lv, fn, re) => { const b = buildPage(loadType(id), lv, 1); fn(b); judge(name, pageFaults(id, lv, b), re); };
    PP('PP1 a sentence keyed with the wrong mark', 'G2-638', 2, (b) => { b.html = b.html.replace(/data-l2-key="[.?!]"/, 'data-l2-key="X"'); }, /is keyed X, the gate says/);
    PP('PP2 a noun keyed with another article', 'G2-639', 2, (b) => { b.html = b.html.replace(/data-l2-key="der /, 'data-l2-key="das '); }, /the gate says der/);
    PP('PP3 two right chips', 'G2-646', 1, (b) => { b.html = b.html.replace(/data-l2-right="0"/, 'data-l2-right="1"'); }, /has not one right option/);
    PP('PP4 a picture twice', 'G2-643', 1, (b) => { const ps = [...b.html.matchAll(/data-l2-pic="([^"]+)"/g)].map((m) => m[1]).filter((p) => p !== 'pets/dog'); b.html = b.html.replace(`data-l2-pic="${ps[1]}"`, `data-l2-pic="${ps[0]}"`); }, /twice on the page/);
    PP('PP5 a Kuckucksei unstamped', 'G2-651', 2, (b) => { b.html = b.html.replace('data-l2-cuckoo="1"', 'data-l2-cuckoo="0"'); }, /is not stamped/);
    PP('PP6 a join sign against its measure', 'G2-641', 2, (b) => { b.html = b.html.replace(/data-l2c-join="([01])"/, (m, v) => `data-l2c-join="${v === '1' ? 0 : 1}"`); }, /not its measured join/);
    PP('PP7 the Merkbild shows an item', 'G2-646', 1, (b) => { const w = /data-l2-item="[^"]+" data-l2-word="([^"]+)"/.exec(b.html)[1]; b.html = b.html.replace(/(data-l2-merk="[^"]*"[^>]*>)/, `$1<span> ${w.slice(0, 3)}-${w.slice(3)} </span>`); }, /Merkbild shows/);
    PP('PP8 an untaught letter in a word', 'G2-640', 3, (b) => { b.meta.words = b.meta.words.concat('zwei'); }, /untaught letter/);
    PP('PP9 a Merkwort sentence keyed with another card', 'G2-648', 2, (b) => { const k = /data-l2-item="s0" data-l2-key="([^"]+)"/.exec(b.html)[1]; const re = /data-l2-card="([^"]+)"/g; let m, o = null; while ((m = re.exec(b.html))) if (m[1] !== k) { o = m[1]; break; } b.html = b.html.replace(`data-l2-item="s0" data-l2-key="${k}"`, `data-l2-item="s0" data-l2-key="${o}"`); }, /on this page, keyed/);
    PP('PP10 a Teekesselchen picture of another word', 'G2-652', 1, (b) => { const $ = cheerio.load(b.html, null, false); const r = $('[data-l2-right]').first(); r.attr('data-l2-word', r.attr('data-l2-word') === 'Hahn' ? 'Nagel' : 'Hahn'); b.html = $.html(); }, /are not pairs|does not show its two meanings/);
    PP('PP11 a word count that the gate does not count', 'G2-654', 2, (b) => { b.html = b.html.replace(/data-l2-words="(\d+)"/, (m, n) => `data-l2-words="${Number(n) + 3}"`); }, /the gate counts/);
    PP('PP12 a copy unit out of the text', 'G2-642', 2, (b) => { b.html = b.html.replace(/data-l2-copy="([^"]+)"/, 'data-l2-copy="Der Hund bellt laut."'); }, /not the text in order|no word group/);
    PP('PP13 a final letter the longer form does not show', 'G2-643', 1, (b) => { b.html = b.html.replace(/(data-l2-item="v0" data-l2-word="[^"]+" data-l2-key=")([a-z])"/, (m, a, k) => `${a}${k === 't' ? 'd' : 't'}"`); }, /the gate says/);
    PP('PP14 two gap widths on a page', 'G2-644', 2, (b) => { b.html = b.html.replace(/(data-l2-gapkey="[^"]+"[^>]*?width:)\s*38px/, '$1 26px'); }, /gaps of .* px on one page/);
    PP('PP15 five full stops on a Stufe-2 Satzarten page', 'G2-638', 2, (b) => { b.html = b.html.replace(/data-l2-key="\?"/, 'data-l2-key="."'); }, /5 sentences end in \.|is keyed \./);
    PP('PP16 the clear tumbler on a page that does not print its noun', 'G2-639', 3, (b) => { b.html = b.html.replace(/(data-l2-item="[^"]*" [^>]*?data-l2-word=")[^"]+"/, '$1Glas"'); }, /Glas on a page that does not print it/);
    PP('PP17 the small colander at Stufe 3', 'G2-647', 3, (b) => { b.html = b.html.replace(/(data-l2-item="p0" data-l2-word=")[^"]+"/, '$1Sieb"'); }, /Sieb at Stufe-3 size/);
    PP('PP18 a decision word that repeats a bridge', 'G2-644', 3, (b) => { const w = /data-l2-item="a0" data-l2-word="([^"]+)"/.exec(b.html)[1]; b.html = b.html.replace(/(data-l2-item="d0" data-l2-word=")[^"]+"/, `$1${w}"`); }, /repeats a bridge/);
    PP('PP19 no fold line', 'G2-642', 1, (b) => { b.html = b.html.split('data-l2-fold="1"').join('data-x="1"'); }, /no fold line/);
    PP('PP20 a long sentence on one Schreibschrift row', 'G2-642', 3, (b) => { b.html = b.html.replace(/data-l2-rows="2"([\s\S]*?)data-l2-ruling="lin4"/, 'data-l2-rows="2"$1data-l2-ruling="x"'); }, /Schreibschrift rows, it needs 2/);
    PP('PP21 a ß chip on Stufe 1', 'G2-649', 1, (b) => { b.html = b.html.replace('data-l2-vgroup="1"', 'data-l2-vgroup="1"><span data-l2-opt="ß"></span'); }, /a ß chip on Stufe 1/);
    PP('PP22 two words of one strategy on Stufe 1', 'G2-650', 1, (b) => { const ks = [...b.html.matchAll(/data-l2-item="[^"]+" data-l2-word="[^"]+" data-l2-key="([^"]+)"/g)].map((m) => m[1]); b.html = b.html.replace(`data-l2-key="${ks[1]}"`, `data-l2-key="${ks[0]}"`); }, /not one each|is keyed/);
    PP('PP23 a Wortspeicher of exactly the groups', 'G2-651', 1, (b) => { const $ = cheerio.load(b.html, null, false); const items = $('[data-l2-item]').map((i, e) => $(e).attr('data-l2-key')).get(); $('[data-l2-store]').each((i, e) => { if (!items.includes($(e).attr('data-l2-store'))) $(e).remove(); }); b.html = $.html(); }, /Wortspeicher has/);
    PP('PP32 a joke whose meanings are pictured on the page', 'G2-652', 2, (b) => { b.html = b.html.replace(/(data-l2-joke="0" data-l2-word=")[^"]+"/, '$1Hahn"'); }, /the joke of Hahn is pictured on the page/);
    PP('PP33 the mountain in a square box', 'G2-643', 2, (b) => { if (!b.html.includes('camping/mountain')) b.html = b.html.replace(/data-l2-pic="[^"]+"/, 'data-l2-pic="camping/mountain"'); b.html = b.html.replace(/(data-l2-pic="camping\/mountain" style="width:)\d+px/, '$178px').replace('object-fit:cover', 'object-fit:contain'); }, /the mountain is drawn in a square box/);
    PP('PP34 a closing word that leaves out the y', 'G2-640', 3, (b) => { b.meta.letters = ['p', 'j', 'y']; b.meta.words = ['ja', 'spielen', 'jubeln']; }, /leave out y/);
    PP('PP24 no picture without a partner', 'G2-652', 2, (b) => { b.html = b.html.replace('data-l2-odd="1"', 'data-x="1"'); }, /not one picture without a partner/);
    PP('PP25 a full stop as a ring', 'G2-653', 2, (b) => { b.html = b.html.replace('<span data-l2-stop="1">.</span>', '<span data-l2-stop="1" style="border:2px solid red"></span>'); }, /not a plain black full stop/);
    PP('PP26 no onward rule', 'G2-654', 1, (b) => { b.html = b.html.replace('data-l2-onward="1"', 'data-x="1"'); }, /fang oben wieder an/);
    PP('PP27 closing words without an r', 'G2-640', 3, (b) => { b.meta.letters = ['n', 'm', 'r']; b.meta.words = ['nimm', 'mit', 'nun']; }, /leave out r/);
    PP('PP28 a C word with the lift sign', 'G2-641', 1, (b) => { b.html = b.html.replace(/(data-l2c-word="C[^"]*"[^>]*data-l2c-join=")1"|(data-l2c-join=")1"([^>]*data-l2c-word="C)/, (m, a, c, d) => a ? `${a}0"` : `${c}0"${d}`); }, /the VA's \(verbinden\)/);
    PP('PP29 the t model with one start', 'G2-640', 1, (b) => { b.html = b.html.split('data-l2c-start="2"').join('data-x="2"'); }, /does not show its two starts/);
    PP('PP30 no Partnerdiktat', 'G2-648', 1, (b) => { b.html = b.html.replace('data-l2-partnerdiktat="1"', 'data-x="1"'); }, /no Partnerdiktat/);
    PP('PP31 Verlängern Stufe 2 without a p verb', 'G2-643', 2, (b) => { b.html = b.html.replace(/(data-l2-item="w\d" data-l2-key=")p"/, '$1b"'); }, /not a p verb and a b verb|is keyed b/);
    // tell poisons: the pooled places, spoiled once
    if (keepT.any) { const T = tells[keepT.any]; clean(`PT0 the tells of ${keepT.any}`, tellFaults(keepT.any, T)); judge('PT1 the right chip always first', tellFaults(keepT.any, Object.assign({}, T, { firstRight: T.firstRight.map(() => 1) })), /stands first 100 %/); }
    if (keepT.cuckoo) { const T = tells[keepT.cuckoo]; clean(`PT2 the tells of ${keepT.cuckoo}`, tellFaults(keepT.cuckoo, T)); judge('PT3 the Kuckucksei always last', tellFaults(keepT.cuckoo, Object.assign({}, T, { cuckoo: T.cuckoo.map(() => 4) })), /Kuckucksei stands at place/); }
    if (keepT.keys) { const T = tells[keepT.keys]; clean(`PT4 the tells of ${keepT.keys}`, tellFaults(keepT.keys, T)); const ks = Object.assign({}, T.keysAt); const p1 = Object.keys(ks)[0]; ks[p1] = ks[p1].map(() => 'ck'); judge('PT5 a place that always holds the same answer', tellFaults(keepT.keys, Object.assign({}, T, { keysAt: ks })), /holds ck 100 %/); }
    console.log(`poisons: ${killed}/${poisons} killed`);
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-f-de-2a');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    const swap = async (html) => { await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, html); await page.evaluate(() => Promise.all([...document.images].map((im) => (im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; }))))); await page.evaluate(() => document.fonts.ready.then(() => 1)); };
    try {
      for (const id of IDS) {
        const t = loadType(id);
        for (const lv of [1, 2, 3]) {
          for (let v = 1; v <= (QUICK ? 1 : 2); v++) {
            const strings = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de');
            const base = `${id}-L${lv}-v${v}`;
            let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings, variant: v, page, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
            const bad = [].concat(r.qa.lints || [], r.qa.verify || []);
            ok(!bad.length, `${base}: ${bad.slice(0, 3).join(' | ')}`);
            for (const x of ['.pdf', '.png', '.html']) try { fs.unlinkSync(path.join(OUTD, base + x)); } catch (e) {}
          }
          // the layout sweep: every distinct page of seeds 1..SWEEP in the rendered page, judged by the type's verify
          const seen = new Set(); const faults = [];
          for (let s = 1; s <= SWEEP; s++) {
            const b = buildPage(t, lv, s); const h = crypto.createHash('sha1').update(b.html).digest('hex'); if (seen.has(h)) continue; seen.add(h);
            await swap(b.html);
            for (const x of await t.verify(page)) faults.push(`seed ${s}: ${x}`);
          }
          swept += seen.size;
          ok(!faults.length, `${id} L${lv} layout sweep (${seen.size} distinct): ${faults.slice(0, 4).join(' | ')}`);
        }
        process.stdout.write(id + ' ');
      }
      // render poisons: a page spoiled in the browser must fail its verify
      if (!NO_POISON) {
        let t, base;
        const set = async (id, lv, v) => { t = loadType(id); const strings = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de'); await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings, variant: v, page, outDir: OUTD, baseName: 'poison-' + id }); base = await page.evaluate(() => document.querySelector('main.ws-body').innerHTML); await swap(base); clean(`PR0 the clean ${id} L${lv} page`, await t.verify(page)); };
        const RP = async (name, fn, re) => { await swap(base); await page.evaluate(fn); judge(name, await t.verify(page), re); };
        await set('G2-645', 1, 1);
        await RP('PR1 a picture shrunk to 20 px', () => { const im = document.querySelector('[data-l2-item] img'); im.style.width = '20px'; im.style.height = '20px'; }, /a picture 20 px wide/);
        await RP('PR2 a card pushed sideways', () => { const c = document.querySelector('[data-l2-item]'); c.style.position = 'relative'; c.style.left = '500px'; }, /collide|runs out|below the body/);
        await RP('PR3 an empty band', () => { const z = document.querySelector('[data-l2-zone="items"]'); z.style.marginTop = '200px'; z.style.flex = '0 0 auto'; }, /empty band|stack|below the body|under the footer/);
        await set('G2-646', 3, 1);
        await RP('PR4 a sentence running out of its box', () => { const s = [...document.querySelectorAll('[data-l2-item] .l2-sent')].find((e) => getComputedStyle(e).whiteSpace === 'nowrap'); s.textContent += ' und dann noch ein ganz langer Nachsatz ohne Ende hier'; }, /runs out of its box|collide|runs out/);
        await set('G2-651', 1, 1);
        await RP('PR12 a member word longer than its box', () => { const s = document.querySelector('[data-l2-member] span'); s.textContent = 'Donaudampfschiff'; }, /runs out of its box/);
        await set('G2-654', 2, 1);
        await RP('PR5 a text line too long for its box', () => { const l = document.querySelector('[data-l2-tline]'); l.textContent += ' und noch viele weitere Wörter, die nicht mehr in die Zeile passen.'; }, /does not fit/);
        await RP('PR6 the word count falls', () => { const c = document.querySelectorAll('[data-l2-count]'); c[1].dataset.l2Count = '1'; }, /word count does not grow/);
        await RP('PR7 the teacher text below 15 px', () => { document.querySelector('[data-lcs-extra-page] [data-l2-teacher]').style.fontSize = '12px'; }, /below 15 px/);
        await page.evaluate(() => { document.querySelector('[data-lcs-extra-page] [data-l2-teacher]').style.fontSize = ''; });
        await set('G2-641', 2, 1);
        await RP('PR8 a start point outside its card', () => { const c = document.querySelector('[data-l2c-start]'); c.setAttribute('transform', 'translate(-300 0)'); }, /start point of .* leaves its card/);
        await RP('PR9 a sign against its join', () => { const c = document.querySelector('[data-l2c-join]'); c.dataset.l2cJoin = c.dataset.l2cJoin === '1' ? '0' : '1'; }, /does not match its measured join/);
        await RP('PR10 a trace word running out of its row', () => { const s = document.querySelector('[data-l2c-chain="word"]'); s.textContent = s.textContent + ' und noch ein ganz langer Satz dazu'; }, /runs out of its row/);
        await RP('PR11 the cursive set in a print font', () => { document.querySelectorAll('[data-lcs-cursive]').forEach((s) => { s.style.fontFamily = 'serif'; }); }, /is not set in the VA/);
      }
    } finally { await browser.close(); }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 60))) console.log('  ✗ ' + x);
  process.exit(fails.length ? 1 : 0);
})();

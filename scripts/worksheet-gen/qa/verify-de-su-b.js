#!/usr/bin/env node
/**
 * verify-de-su-b.js — the gate of Batch DE-SU-B (German Sachunterricht Klasse 1, Daily Teaching System, 2026-12-16):
 * the nine new German Klasse-1 pages G1-951 … G1-959 (types/_shared/su-de-1b.js, data/sach/su-de-1b.js), the German
 * twin G1-950 (of G1-839) and the grade-1 pages made German (types/_shared/su-de-k-german.js with the tables
 * data/sach/su-de-1b-german.js and the banks data/sach/su-de-1b-banks.js).
 *
 *   node qa/verify-de-su-b.js [--seeds=400] [--no-render] [--no-poison] [--only=G1-951,...] [--show=60]
 *
 *   1 registry  9 types, German only (an English page is refused), grade band G1, title <= 70 and unique among the German
 *               titles, a German and an English instruction per level, three different level instructions, copies differ
 *   2 bank      every library picture exists, is colour, is not refused or retired, is none the brief forbids; every page
 *               drawing { art } is installed; a slot only where the gate lists it as "waits for drawings"; every fact of
 *               the bank against the GATE'S OWN table (written here, never read from the bank)
 *   3 pages     SEEDS pages a level: every item has a key; ONE right option and it is the key; every key against the
 *               gate's facts (the card's word, sentence or picture); the order of the steps; no slot but the listed ones,
 *               no placeholder, no English word; a page for the teacher with the key, the safety rule where the class
 *               goes out or uses tools, and the teacher addressed as "Sie" (no du-form outside a quoted child's sentence)
 *   4 tells     over the SEEDS pages of a level: the right option's place, a match line straight across, the right option
 *               the longest, the same keys on most copies, a card that shares a word stem with its answer
 *   5 render    copies 1 and 2 and the heaviest page of each level of the new types, and copies 1 and 2 of every level of
 *               the types made German, through the real print pipeline: every lint and the type's own verify (stack
 *               620-740, fit, pictures >= 48 px, one right option); a listed slot is the only placeholder allowed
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
const B0 = require(path.join(WG, 'data', 'sach', 'su-de-1b.js'));
const BANKS = require(path.join(WG, 'data', 'sach', 'su-de-1b-banks.js'));
const GERMAN = require(path.join(WG, 'data', 'sach', 'su-de-1b-german.js')).GERMAN;
const FOREIGN = require(path.join(WG, 'qa', 'de-su-a-foreign.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const ALL = Array.from({ length: 9 }, (_, i) => 'G1-' + (951 + i));
const IDS = ONLY.length ? ALL.filter((x) => ONLY.includes(x)) : ALL;
const GIDS = ONLY.length ? Object.keys(GERMAN).filter((x) => ONLY.includes(x)) : Object.keys(GERMAN);
const TWIN_OF = { 'G1-950': 'G1-839' };

let pass = 0; const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const norm = (s) => String(s).replace(/­/g, '').replace(/[\s⁠]+/g, ' ').trim();
const THR = (p, n) => Math.max(0.12, 3.5 * Math.sqrt((p * (1 - p)) / Math.max(1, n)));
const ENGLISH = /\b(the|and|you|your|draw|circle|colou?r|write|match|check|trace|count|look|which|what|how|many|picture|yes|with|this|that|are|they|them|grown-?ups?|teacher|answer key)\b/i;
const FORBIDDEN = new Set(['vehicles/fire_truck', 'pets/hamster', 'pets/gerbil']);
/** the pages where the class goes out or uses tools: the teacher's page carries a safety rule */
const SAFETY = new Set(['nadel', 'saeen', 'ort']);
/** the drawings still to be made: the only slots a page may show ("waits for drawings") */
const SLOTS_OK = {
  'G1-951': ['fichtenzweig', 'tanne', 'tannenzweig', 'tannenzapfen'],
  'G1-952': ['kuckuck', 'kranich'],
  'G1-953': ['koerper-badekleidung'],
  'G1-955': ['pflanzkelle', 'spaten'],
  'G1-956': ['stiefel-mit-nuessen'],
  'G1-957': ['sonnenblumenkerne'],
  'G1-958': ['radio', 'kinderzeitschrift'],
  'G1-959': ['postfiliale'],
};
const ALL_SLOTS = new Set(Object.values(SLOTS_OK).flat());
/** a du-form on the teacher's page (outside a quoted sentence of a child) */
const DU = /\b(du|dich|dir|dein|deine|deinen|deinem|deiner|deines)\b/i;
const unquoted = (s) => s.replace(/„[^“]*“/g, ' ').replace(/"[^"]*"/g, ' ');
/** the text of an adults' page that speaks to the adults: every block but the key (the key quotes the child's items) */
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
const FORT = 'fliegt im Herbst fort', BLEIBT = 'bleibt im Winter hier';
const FACT = {
  // a twig or cone (by its picture) or a riddle -> the tree
  nadel: { fichtenzweig: ANY('Fichte'), grankotte: ANY('Fichte'), tallkvist: ANY('Kiefer'), 'camping/pinecone': ANY('Kiefer'), tannenzweig: ANY('Tanne'), tannenzapfen: ANY('Tanne'),
    'Meine Nadeln sind kurz und spitz. Sie stechen.': ANY('Fichte'), 'Meine Zapfen hängen nach unten.': ANY('Fichte'),
    'Meine Nadeln sind lang und wachsen immer zu zweit.': ANY('Kiefer'), 'Mein Stamm ist oben rötlich, unten sind keine Äste.': ANY('Kiefer'),
    'Meine Zapfen stehen aufrecht auf dem Zweig.': ANY('Tanne'), 'Meine Nadeln sind weich und haben unten zwei weiße Streifen.': ANY('Tanne') },
  zug: Object.assign(each(['Storch', 'Schwalbe', 'Kuckuck', 'Kranich'], ANY(FORT)), each(['Amsel', 'Blaumeise', 'Spatz', 'Elster'], ANY(BLEIBT)),
    { 'Sie fliegen nach Süden, wo es im Winter warm ist.': ANY('richtig'), 'Sie fliegen nach Norden, wo es im Winter kalt ist.': ANY('falsch'),
      'Die Schwalbe frisst Insekten. Im Winter findet sie hier keine.': ANY('richtig'), 'Die Amsel findet im Winter hier kein Futter.': ANY('falsch') }),
  koerper: { 'Mein Körper gehört mir.': ANY('richtig'), 'Ich darf Nein sagen, auch zu einem Erwachsenen.': ANY('richtig'),
    'Wenn mich jemand komisch berührt, erzähle ich es einem Erwachsenen, dem ich vertraue.': ANY('richtig'),
    'Ein Geheimnis, das mir Bauchweh macht, muss ich für mich behalten.': ANY('falsch'), 'Wer mich mag, darf mich immer anfassen, auch wenn ich es nicht will.': ANY('falsch'),
    'Wenn mir etwas komisch vorkommt, darf ich weggehen.': ANY('richtig'), 'Wenn mir jemand etwas tut, das ich nicht will, bin ich nie schuld.': ANY('richtig'),
    'Eine Überraschung zum Geburtstag ist ein gutes Geheimnis.': ANY('richtig'), 'Was meine Badekleidung bedeckt, darf jeder anfassen.': ANY('falsch') },
  pausenbrot: Object.assign(each(['Brot', 'Brötchen'], ANY('Getreide')), each(['Gurke', 'Möhre', 'Tomate', 'Radieschen'], ANY('Gemüse')), each(['Apfel', 'Banane'], ANY('Obst')),
    each(['Käse', 'Joghurt'], ANY('Milchprodukte')), { Wasser: ANY('Getränk') }, each(['Schokolade', 'Bonbon', 'Donut', 'Kuchen', 'Keks', 'Cola'], ANY('nicht in die Brotdose'))),
  saeen: { spaten: ANY('Spaten'), 'around the house/rake': ANY('Harke'), 'around the house/watering_can': ANY('Gießkanne'), pflanzkelle: ANY('Pflanzkelle'), 'hospital/gloves': ANY('Handschuhe') },
  advent: { 'jeden Sonntag eine Kerze mehr am Kranz anzünden': ANY('Advent'), 'jeden Tag ein Türchen am Kalender öffnen': ANY('Advent'), 'die Stiefel putzen und vor die Tür stellen': ANY('Nikolaus'),
    'Nüsse und Mandarinen im Stiefel finden': ANY('Nikolaus'), 'das Christkind in die Krippe legen': ANY('Weihnachten'), 'Geschenke unter dem Christbaum auspacken': ANY('Weihnachten') },
  futterhaus: { 'Ich bin ganz schwarz und habe einen gelben Schnabel.': ANY('Amsel'), 'Ich habe eine blaue Kappe und einen gelben Bauch.': ANY('Blaumeise'),
    'Ich bin braun und grau und habe eine schwarze Kehle.': ANY('Spatz'), 'Meine Brust und mein Hals sind orangerot.': ANY('Rotkehlchen') },
  medien: Object.assign(each(['Hörspiel', 'Radio'], ANY('zum Hören')), each(['Buch', 'Brief', 'Kinderzeitschrift'], ANY('zum Lesen auf Papier')), each(['Fernseher', 'Tablet', 'Computer'], ANY('mit Bildschirm'))),
  ort: { Rathaus: ANY('Hier arbeitet die Bürgermeisterin.'), 'Bücherei': ANY('Hier leihe ich mir etwas zum Lesen aus.'), Spielplatz: ANY('Hier schaukle und rutsche ich.'),
    Schwimmbad: ANY('Hier springe ich ins Wasser.'), Arztpraxis: ANY('Hier werde ich untersucht, wenn ich krank bin.'), Bahnhof: ANY('Hier steige ich in den Zug.'),
    'Bäckerei': ANY('Hier kaufe ich Brötchen.'), Wald: ANY('Hier gehe ich spazieren und sehe Tiere.'), Post: ANY('Hier schicke ich einen Brief ab.'), Haltestelle: ANY('Hier warte ich auf den Bus.') },
};
/** the body words and the number each stands at on the swimwear drawing (every level: no unclothed drawing, the fix brief) */
const KOERPER_NR = { 1: { Kopf: 1, Schulter: 2, Arm: 3, Hand: 4, Knie: 5, 'Fuß': 6 } };
/** the multi-pick and the either-or boxes: 1 = a right box */
const PICK = {
  gesund: Object.assign(each(['Brot', 'Brötchen', 'Gurke', 'Möhre', 'Tomate', 'Radieschen', 'Apfel', 'Banane', 'Käse', 'Joghurt', 'Wasser'], 1), each(['Schokolade', 'Bonbon', 'Donut', 'Kuchen', 'Keks', 'Cola'], 0)),
  suess: Object.assign(each(['Brot', 'Brötchen', 'Gurke', 'Möhre', 'Tomate', 'Radieschen', 'Apfel', 'Banane', 'Käse', 'Joghurt'], 0), each(['Schokolade', 'Bonbon', 'Donut', 'Kuchen', 'Keks'], 1)),
  futter: { Apfel: 1, Sonnenblumenkerne: 1, Brot: 0, Keks: 0, Kuchen: 0, Schokolade: 0, Kartoffelchips: 0 },
  // «Was die Badekleidung bedeckt, ist privat»: the words under the swimwear
  privat: { Po: 1, Penis: 1, Vulva: 1, Hoden: 1, Nase: 0, Ohr: 0, Ellbogen: 0, Zeh: 0 },
};
/** the steps in their true order (a page may show the first ones) */
const ORDER = {
  saeen: ['eine Rille ziehen', 'die Samen hineinlegen', 'mit Erde zudecken', 'gießen', 'nach vier Wochen ernten'],
  advent: ['1. Advent', 'Nikolaus', '3. Advent', 'Heiligabend', '1. Weihnachtstag'],
};
/** refused pictures a page of this batch may show, and why (the refusal list guards pages that NAME a picture by its
 *  vocabulary word; these pages name it by another word that is what the picture shows) */
const REFUSAL_OK = {
  'hospital/gloves': 'named Handschuhe (plural): a pair of gloves is what the word names',
  'clothing/boots': 'named Stiefel and used for «die Stiefel putzen»: a pair is what the custom needs',
  'christmas/nativity': 'named Krippe («das Christkind in die Krippe legen»): the German Krippe is the whole nativity scene, on the Christmas page only',
  'activities/swimming': 'named Schwimmbad: a child swimming in a pool shows the place',
  'hospital/medicine': 'named Medikamente (plural) on G1-841 as on its English page: several medicines',
};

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
  for (const t of B.NADEL) { fact(has('nadel', t.zweig.slot || t.zweig.art || t.zweig.pic, t.de), `the twig of ${t.de} in the bank`); fact(has('nadel', t.zapfen.slot || t.zapfen.art || t.zapfen.pic, t.de), `the cone of ${t.de} in the bank`); t.raetsel.forEach((r) => fact(has('nadel', r, t.de), `«${r}» is ${t.de} in the bank`)); }
  for (const b of B.ZUG) fact(has('zug', b.f.de, b.fort ? FORT : BLEIBT), `${b.f.de} ${b.fort ? FORT : BLEIBT} in the bank`);
  fact(JSON.stringify(B.ZUG_COLS) === JSON.stringify([FORT, BLEIBT]), 'the bird columns in the bank');
  B.KOERPER1_WORTE.forEach((w, i) => fact(KOERPER_NR[1][w] === i + 1, `${w} stands at ${i + 1} on the swimwear drawing in the bank`));
  for (const [r, ws] of [[1, B.KOERPER_PRIVAT.ja], [0, B.KOERPER_PRIVAT.nein]]) ws.forEach((w) => fact(PICK.privat[w] === r, `${w} ${r ? 'is' : 'is not'} under the swimwear in the bank`));
  for (const [s, r] of B.ZUG_WARUM) fact(has('zug', s, r ? 'richtig' : 'falsch'), `«${s}» ${r} in the bank`);
  for (const [s, r] of B.KOERPER_SAETZE) fact(has('koerper', s, r ? 'richtig' : 'falsch'), `«${s}» ${r} in the bank`);
  for (const e of B.ESSEN) fact(has('pausenbrot', e.f.de, norm(B.FELD_KOPF[e.feld])) && PICK.gesund[e.f.de] === 1, `${e.f.de} in ${B.FELD_KOPF[e.feld]} in the bank`);
  for (const e of [...B.SUESS, B.COLA]) fact(PICK.gesund[e.f.de] === 0, `${e.f.de} is a sweet in the bank`);
  for (const g of B.GERAETE) fact(has('saeen', g.f.pic || g.f.slot || g.f.art, g.f.de), `the tool ${g.f.pic || g.f.slot} is ${g.f.de} in the bank`);
  fact(JSON.stringify(B.SAAT1.map((x) => x.de)) === JSON.stringify(ORDER.saeen), 'the order of sowing in the bank');
  fact(JSON.stringify(B.TAGE.map((x) => norm(x.de))) === JSON.stringify(ORDER.advent), 'the order of the December days in the bank');
  for (const b of B.BRAEUCHE) fact(has('advent', b.de, b.fest), `«${b.de}» belongs to ${b.fest} in the bank`);
  for (const v of B.FUTTERVOGEL) fact(has('futterhaus', v.merkmal, v.f.de), `«${v.merkmal}» is ${v.f.de} in the bank`);
  for (const x of B.FUTTER) fact(PICK.futter[x.f.de] === (x.gut ? 1 : 0), `${x.f.de} good winter food ${x.gut} in the bank`);
  for (const m of B.MEDIEN) fact(has('medien', m.f.de, B.MEDIEN_COLS[m.k]), `${m.f.de} is ${B.MEDIEN_COLS[m.k]} in the bank`);
  for (const o of B.ORTE) fact(has('ort', o.f.de, o.tun), `${o.f.de}: «${o.tun}» in the bank`);
  return f;
}

/* ================================================================ 3. pages */
function buildPage(t, lv, seed, locale = 'de') {
  const b = t.build({ theme: null, difficulty: lv, locale, unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
const TOK = '[data-c3-pic],[data-s1-icon],[data-s1-art],[data-s1-slot]';
const tokensIn = ($, el) => el.find(TOK).addBack(TOK).map((i, x) => $(x).attr('data-c3-pic') || $(x).attr('data-s1-art') || $(x).attr('data-s1-slot') || $(x).attr('data-s1-icon')).get();
const textOf = ($, el) => { const k = el.clone(); k.find('[data-c3-opt]').remove(); k.find('svg').remove(); k.find('[data-s1-slot]').remove(); return norm(k.text()); };
function expected(mode, cardText, toks) {
  const F = FACT[mode] || {};
  if (F[cardText]) return F[cardText];
  for (const t of toks) if (F[t]) return F[t];
  return null;
}
/** a card that shares a word stem (5 letters) with its answer: the child can match the words without knowing the thing */
const stems = (s) => (norm(s).toLowerCase().match(/[\p{L}]{4,}/gu) || []);
function sharedStem(a, b) {
  for (const x of stems(a)) for (const y of stems(b)) { const n = Math.min(5, x.length, y.length); if (x.slice(0, n) === y.slice(0, n) && (x.startsWith(y.slice(0, 5)) || y.startsWith(x.slice(0, 5)))) return x + '/' + y; }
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
  { const at = unquoted(built.extra.map((x) => adultText(x.bodyHtml)).join(" ")); if (DU.test(at)) f.push(`${PN}: the teacher's page says «${DU.exec(at)[0]}» (the teacher is addressed as Sie)`); }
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
      const P = mode === 'futterhaus' ? PICK.futter : mode === 'koerper' ? PICK.privat : PICK.suess;
      opts.forEach((o) => { if (!(o.w in P)) f.push(`${PN}: no fact for the box ${o.w}`); else if (P[o.w] !== (o.r ? 1 : 0)) f.push(`${PN}: ${o.w} is ticked ${o.r ? 'right' : 'wrong'} against the facts`); });
      if (!opts.some((o) => o.r) || opts.every((o) => o.r)) f.push(`${PN}: the boxes of ${id} are all alike`);
      return;
    }
    if (opts.length) {
      const right = opts.filter((o) => o.r);
      if (right.length !== 1) { f.push(`${PN}: item ${id} has ${right.length} right options`); return; }
      if (right[0].w !== norm(key)) f.push(`${PN}: the right option of ${id} («${right[0].w}») is not its key «${key}»`);
      const ri = opts.findIndex((o) => o.r);
      const pk = `${group}|${opts.length}`; (T.pos[pk] = T.pos[pk] || []).push(ri);
      const lens = opts.map((o) => o.w.length);
      (T.lenSets[group] = T.lenSets[group] || new Set()).add(opts.map((o) => o.w).sort().join('|'));
      if (new Set(lens).size > 1) (T.len[group] = T.len[group] || []).push(lens[ri] === Math.max(...lens) && lens.filter((x) => x === lens[ri]).length === 1 ? 1 : 0);
      let exp;
      if (mode === 'pausenbrot' && /^p\d/.test(id)) {
        const good = opts.filter((o) => PICK.gesund[o.w] === 1);
        opts.forEach((o) => { if (!(o.w in PICK.gesund)) f.push(`${PN}: no fact for the box ${o.w}`); });
        exp = new Set(good.map((o) => o.w));
      } else exp = expected(mode, ctx, toks);
      if (!exp) f.push(`${PN}: no fact for item ${id} («${ctx.slice(0, 50)}»)`);
      else { const hit = opts.filter((o) => exp.has(o.w)); if (hit.length !== 1 || hit[0].w !== norm(key)) f.push(`${PN}: item ${id} («${ctx.slice(0, 40)}») has key «${key}», the facts say «${[...exp].join('/')}»`); }
      if (!/^p\d/.test(id)) { const st = sharedStem(ctx, key); if (st) f.push(`${PN}: item ${id} («${ctx.slice(0, 40)}») shares a word with its answer «${key}» (${st})`); }
      return;
    }
    if (/^\d+$/.test(key)) {
      if (mode === 'koerper') { const nr = KOERPER_NR[1][ctx]; if (nr !== Number(key)) f.push(`${PN}: the word ${ctx} has the key ${key}, the drawing has it at ${nr}`); (T.straight.k = T.straight.k || []).push(Number(key) === i + 1 ? 1 : 0); T.straightN.k = Object.keys(KOERPER_NR[1]).length; return; }
      orderKeys.push([ctx, Number(key)]);
      return;
    }
    // a match line: the key names a right card
    const rightCard = el.next();
    const rights = [];
    el.closest('[style*="flex-direction:column"]').children().each((j, r) => { const t2 = textOf($, $(r).children().last()); if (t2) rights.push(t2); });
    if (!rights.includes(norm(key))) f.push(`${PN}: the key «${key}» of ${id} is no card on the right`);
    (T.straight[group] = T.straight[group] || []).push(textOf($, rightCard) === norm(key) ? 1 : 0);
    T.straightN[group] = rights.length;
    const exp = expected(mode, ctx, toks);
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

/* ================================================================ 5b. the fault classes of the review of 2026-12-16
 * (a) a constant answer pattern: a group of closed items (data-c3-item r1, r2 …) whose answers come from a few columns,
 *     read as a shape (a = the first answer, b = the next new one …) over every copy of a level: one shape on most copies
 *     is a pattern a child follows (G1-953 Stufe 1 «richtig, richtig»; G1-837 «hilft, tut weh, tut weh, hilft»).
 * (b) a teacher page that names what the page lacks: «kein … abgebildet», a child who writes or sorts on a page without
 *     writing or sorting, the box read aloud on a page without a box (G1-841, G1-852, G1-875, G1-898).
 * (c) a closed item without its answer: a page with closed items needs a «Lösung»; a page where the child writes needs
 *     what counts (the 17 dk types had none). */
const keyGroups = (html) => { const g = {}; for (const m of html.matchAll(/data-c3-item="([a-z]+)\d+"[^>]*?data-c3-key="([^"]*)"/g)) (g[m[1]] = g[m[1]] || []).push(m[2]); return g; };
const shapeOf = (ks) => { const map = new Map(); return ks.map((k) => { if (!map.has(k)) map.set(k, String.fromCharCode(97 + map.size)); return map.get(k); }).join(''); };
const PATS = {};
function collectPattern(name, html) {
  for (const [g, ks] of Object.entries(keyGroups(html))) { const P = (PATS[`${name}|${g}`] = PATS[`${name}|${g}`] || { shapes: [], keys: new Set(), raws: [] }); P.shapes.push(shapeOf(ks)); P.raws.push(ks.join('|')); ks.forEach((k) => P.keys.add(k)); }
}
function patternFaults(P, name) {
  const f = [];
  // a group of matching or ordering (many different answers) has no columns to follow
  if (P.shapes.length < 20 || P.keys.size > 4 || P.keys.size < 2) return f;
  // a shape with every answer different (a match, an order, one answer each) has no column to follow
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
  const openWriting = /data-lcs-prim="writing-row"|data-tx-part="write|data-dk-blank="1"/.test(html) || /\bSchreibe\b(?! (die Zahlen|die richtige Zahl|\d))/.test(child);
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
  if (/\b\d{1,2}(:\d{2})? ?(AM|PM|a\.m\.|p\.m\.)(?![\wÄÖÜ])/.test(txt)) f.push(`${PN}: AM/PM on the German page`); // a time, not «AM MARKT»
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
  ok(IDS.length === 9 || ONLY.length, `${IDS.length} types, not 9`);
  const types = {};
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    types[id] = t;
    ok(t.gradeBand === 'G1', `${id}: grade band ${t.gradeBand}`);
    ok(JSON.stringify(t.onlyLocales) === '["de"]', `${id}: onlyLocales is ${JSON.stringify(t.onlyLocales)}`);
    let refused = false; try { t.build({ theme: null, difficulty: 2, locale: 'en', unit: null }, { rng: makeRng('en'), variant: 1, seedVariant: 1 }); } catch (e) { refused = /German only/.test(e.message); }
    ok(refused, `${id}: an English page is built`);
    for (const [S, loc] of [[SE, 'en'], [SD, 'de']]) ok(S[id] && S[id].title && S[id].title.length <= 70 && S[id].instruction, `${id}: the ${loc} title is missing or over 70 characters, or no instruction`);
    ok(SD[id] && deTitles[SD[id].title.toLowerCase()].length === 1, `${id}: its German title is not unique (${SD[id] && deTitles[SD[id].title.toLowerCase()]})`);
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
  const slotSeen = {};
  for (const id of IDS) {
    const t = types[id]; if (!t) continue;
    for (const lv of [1, 2, 3]) {
      const T = newT(); let worst = [0, 1];
      const seen = new Set();
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message}`); continue; }
        pages++;
        (b.html.match(/data-s1-slot="([^"]+)"/g) || []).forEach((m) => { (slotSeen[id] = slotSeen[id] || new Set()).add(`${m.slice(14, -1)} (L${lv})`); });
        const pf = pageFaults(t, lv, b, T); pf.forEach((x) => { if (!seen.has(x)) { seen.add(x); ok(false, x + ` (seed ${s})`); } }); if (!pf.length) pass++;
        collectPattern(`${id} L${lv}`, b.html);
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
  console.log('waits for drawings: ' + Object.entries(slotSeen).map(([id, s]) => `${id} ${[...s].join(' ')}`).join('; '));
  /* 6. German */
  let gpages = 0;
  const glevels = {};
  for (const id of GIDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    ok(SD[id] && SD[id].title && SD[id].title.length <= 70 && SD[id].instruction, `${id}: no German title (<= 70) or instruction`);
    const lvs = Object.keys(t.difficulty).map(Number); glevels[id] = lvs;
    const srcW = FOREIGN.sourceStringWords(id, GERMAN[id], SE, SS, LI);
    const twin = TWIN_OF[id] ? loadType(TWIN_OF[id]) : null;
    for (const lv of lvs) {
      ok(!(LI[id] && LI[id][lv]) || LI[id][lv].de, `${id}: level ${lv} prints its own instruction but has none in German`);
      const seen = new Set();
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message.slice(0, 160)}`); break; }
        gpages++;
        collectPattern(`${id} L${lv}`, b.html);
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
  for (const id of GIDS) for (const lv of glevels[id] || []) for (const [k, P] of Object.entries(PATS)) if (k.startsWith(`${id} L${lv}|`)) { const pa = patternFaults(P, k); pa.forEach((x) => ok(false, x)); if (!pa.length) pass++; }
  console.log(`German: ${gpages} pages of ${GIDS.length} types made German`);
  console.log(`foreign text: ${fpages} German pages read against their source text`);

  /* 7. poisons (bank, page, tells, German, foreign) */
  let killed = 0, poisons = 0, controls = 0, cleanN = 0;
  const clean = (name, faults) => { controls++; if (!faults.length) cleanN++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  if (!NO_POISON) {
    const fresh = () => JSON.parse(JSON.stringify(B0));
    clean('BP0 the bank', bankFaults(fresh()));
    { const B = fresh(); B.ZUG.find((x) => x.id === 'amsel').fort = true; judge('BP1 a blackbird that flies south', bankFaults(B), /fact: Amsel fliegt im Herbst fort/); }
    { const B = fresh(); B.ESSEN[0].f.pic = 'pets/hamster'; judge('BP2 a forbidden picture', bankFaults(B), /pets\/hamster is a picture the brief forbids/); }
    { const B = fresh(); B.MEDIEN[2].f.pic = 'classroom/no_such_thing'; judge('BP3 a picture that does not exist', bankFaults(B), /no_such_thing does not exist/); }
    { const B = fresh(); B.TAGE.reverse(); judge('BP4 the December days reversed', bankFaults(B), /fact: the order of the December days/); }
    { const B = fresh(); B.KOERPER1_WORTE = B.KOERPER1_WORTE.slice().reverse(); judge('BP5 the body words at the wrong numbers', bankFaults(B), /fact: .* on the swimwear drawing/); }
    { const B = fresh(); B.KOERPER_PRIVAT.nein.push('Bauch'); judge('BP9 a word under the swimwear the facts do not hold', bankFaults(B), /fact: Bauch is not under the swimwear/); }
    { const B = fresh(); B.ORTE[0].f = { slot: 'rathaus-neu', de: 'Rathaus' }; judge('BP6 a slot the gate does not list', bankFaults(B), /a drawing slot \(rathaus-neu\) the gate does not list/); }
    { const B = fresh(); B.FUTTER.find((x) => x.id === 'brot').gut = true; judge('BP7 bread as good bird food', bankFaults(B), /fact: Brot good winter food true/); }
    { const B = fresh(); B.ORTE[0].f = { art: 'no-such-drawing', de: 'Rathaus' }; judge('BP8 a page drawing that is not installed', bankFaults(B), /no-such-drawing is not installed/); }
    const P = (id, lv, s = 1) => ({ t: types[id] || loadType(id), lv, b: buildPage(types[id] || loadType(id), lv, s) });
    const PF = (p, html, extra) => pageFaults(p.t, p.lv, { ...p.b, html: html == null ? p.b.html : html, extra: extra || p.b.extra }, newT());
    const pZ = P('G1-952', 2), pM = P('G1-959', 2), pA = P('G1-956', 2), pK = P('G1-953', 2), pN = P('G1-951', 3), pB = P('G1-954', 1), pS = P('G1-954', 2), pV = P('G1-957', 1), pE = P('G1-958', 2), pG = P('G1-955', 2);
    for (const [n, p] of [['G1-952 L2', pZ], ['G1-959 L2', pM], ['G1-956 L2', pA], ['G1-953 L2', pK], ['G1-951 L3', pN], ['G1-954 L1', pB], ['G1-954 L2', pS], ['G1-957 L1', pV], ['G1-958 L2', pE], ['G1-955 L2', pG]]) clean('PP0 ' + n, PF(p));
    judge('PP1 two right options', PF(pZ, pZ.b.html.replace(/data-c3-right="0"/, 'data-c3-right="1"')), /has 2 right options/);
    judge('PP2 an item without a key', PF(pZ, pZ.b.html.replace(/data-c3-key="[^"]*"/, 'data-c3-key=""')), /has no key/);
    { // a bird in the wrong column: the key and the box moved together, only the facts catch it
      const h = pZ.b.html.replace(/data-c3-item="r1" data-c3-key="([^"]+)"([\s\S]*?)(?=data-c3-item="r2")/, (blk, k, rest) => { const other = k === FORT ? BLEIBT : FORT; return `data-c3-item="r1" data-c3-key="${other}"` + rest.replace(/data-c3-opt="([^"]*)" data-c3-right="([01])"/g, (mm, w) => `data-c3-opt="${w}" data-c3-right="${w === other ? 1 : 0}"`); });
      judge('PP3 a bird in the wrong column (key and box agree)', PF(pZ, h), /the facts say/); }
    { const m = /data-c3-item="o1" data-c3-key="([^"]+)"/.exec(pM.b.html); const w = [...FACT.ort.Wald][0] === m[1] ? [...FACT.ort.Post][0] : [...FACT.ort.Wald][0];
      judge('PP4 a place matched to the wrong sentence', PF(pM, pM.b.html.replace(m[0], `data-c3-item="o1" data-c3-key="${w}"`)), /is matched to|the facts say/); }
    { const h = pA.b.html.replace(/data-c3-key="1"/, 'data-c3-key="X1"').replace(/data-c3-key="2"/, 'data-c3-key="1"').replace(/data-c3-key="X1"/, 'data-c3-key="2"');
      judge('PP5 two December days swapped', PF(pA, h), /the order says/); }
    judge('PP6 a body word at the wrong number', PF(pK, pK.b.html.replace(/data-c3-item="w1" data-c3-key="(\d+)"/, (m0, n) => `data-c3-item="w1" data-c3-key="${(Number(n) % 8) + 1}"`)), /the drawing has it at/);
    judge('PP7 a slot the gate does not list on the page', PF(pM, pM.b.html.replace('</div>', '<div class="s1-slot" data-s1-slot="x">Zeichnung folgt: x</div></div>')), /a drawing slot on the page the gate does not list \(x\)/);
    judge('PP8 no page for the teacher', PF(pZ, null, []), /no page for the teacher/);
    judge('PP9 no safety rule on the forest page', PF(pN, null, pN.b.extra.map((x) => ({ ...x, bodyHtml: x.bodyHtml.replace(/Sicherheit/g, 'Hinweis') }))), /no safety rule/);
    judge('PP10 an English word on the page', PF(pZ, pZ.b.html.replace('Kreuze an.', 'Check the box.')), /an English word on the page/);
    judge('PP11 a sweet ticked as healthy', PF(pB, pB.b.html.replace(/data-c3-opt="(Schokolade|Bonbon|Donut|Kuchen|Keks|Cola)" data-c3-right="0"/, 'data-c3-opt="$1" data-c3-right="1"').replace(/data-c3-item="p(\d)" data-c3-key="[^"]*"/, (m0, n) => m0)), /right options|the facts say/);
    { const h = pV.b.html.replace(/data-c3-multi="1" data-c3-key="([01]+)"([\s\S]*?)data-c3-opt="(Brot|Keks|Kuchen)" data-c3-right="0"/, (m0, k, mid, w) => { return `data-c3-multi="1" data-c3-key="${k}"${mid}data-c3-opt="${w}" data-c3-right="1"`; });
      judge('PP12 bread ticked as good bird food', PF(pV, h), /ticked right against the facts|are not its key/); }
    judge('PP13 the teacher addressed with du', PF(pZ, null, pZ.b.extra.map((x) => ({ ...x, bodyHtml: x.bodyHtml.replace('Sprechen Sie', 'Sprich mit deinen Kindern') }))), /the teacher is addressed as Sie/);
    judge('PP14 a card that names its answer', PF(pM, pM.b.html.replace(/(data-c3-item="o1" data-c3-key="Hier ([^ "]+)[^"]*"[\s\S]*?<span class="s1-word"[^>]*>)([^<]+)/, (m0, a, w) => `${a}${w}hof`)), /shares a word with its answer/);
    judge('PP15 a food in the wrong field (key and box agree)', PF(pS, pS.b.html.replace(/data-c3-item="r1" data-c3-key="([^"]+)"([\s\S]*?)(?=data-c3-item="r2")/, (blk, k, rest) => { const other = norm(k) === 'Obst' ? 'Gemüse' : 'Obst'; return `data-c3-item="r1" data-c3-key="${other}"` + rest.replace(/data-c3-opt="([^"]*)" data-c3-right="([01])"/g, (mm, w) => `data-c3-opt="${w}" data-c3-right="${norm(w) === other ? 1 : 0}"`); })), /the facts say/);
    judge('PP16 a garden tool matched to the wrong name', PF(pG, pG.b.html.replace(/data-c3-item="g1" data-c3-key="([^"]+)"/, (m0, k) => `data-c3-item="g1" data-c3-key="${k === 'Harke' ? 'Spaten' : 'Harke'}"`)), /is matched to|the facts say|no card on the right/);
    // (a) a constant answer pattern
    { const mk = (f) => ({ shapes: Array.from({ length: 400 }, (_, i) => f(i)), raws: Array.from({ length: 400 }, (_, i) => f(i)), keys: new Set(['hilft', 'tut weh']) });
      clean('PA0 shapes that vary', patternFaults(mk((i) => ['abba', 'aaba', 'abaa', 'abbb', 'aabb', 'abab', 'abbaa'][i % 7]), 'PA'));
      judge('PA1 hilft, tut weh, tut weh, hilft on every copy', patternFaults(mk((i) => (i % 2 ? 'abba' : 'abba')), 'PA'), /follow one pattern \(abba\) on 100 %/);
      judge('PA2 two statements always «richtig»', patternFaults({ shapes: Array(400).fill('aa'), raws: Array(400).fill('richtig|richtig'), keys: new Set(['richtig', 'falsch']) }, 'PA'), /the same answers \(richtig\|richtig\)/); }
    { const T0 = loadType('G1-837'); const pat = {}; for (let s = 1; s <= 60; s++) { const g = keyGroups(buildPage(T0, 1, s).html).sort || []; (pat.x = pat.x || { shapes: [], raws: [], keys: new Set() }); g.forEach((k) => pat.x.keys.add(k)); pat.x.shapes.push(shapeOf(g)); pat.x.raws.push(g.join('|')); }
      clean('PA3 G1-837 Stufe 1 sorted freely (3:1 allowed)', patternFaults(pat.x, 'G1-837 L1 sort')); }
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
    { const g = loadType('G1-653'), b = buildPage(g, 1, 1);
      clean('PC0 G1-653 L1 with its Lösung', teacherFaults('PC', b.html, b.extra));
      judge('PC1 closed items, no teacher page', teacherFaults('PC', b.html, []), /closed items but no «Lösung»/);
      const g2 = loadType('G1-953'), b2 = buildPage(g2, 3, 1);
      clean('PC2 G1-953 L3 with what counts', teacherFaults('PC', b2.html, b2.extra));
      judge('PC3 a writing task with no word on what counts', teacherFaults('PC', b2.html, b2.extra.map((x) => ({ ...x, bodyHtml: x.bodyHtml.replace(/Der eigene Teil des Kindes/g, 'Hinweis').replace(/zählt/g, 'gilt').replace(/keine falsche Antwort/g, 'eine Antwort') }))), /a writing task with no word on what counts/); }
    // tells: a clean spread, then one bent each way
    { const T = newT(); for (let i = 0; i < 400; i++) { T.pos['x|2'] = (T.pos['x|2'] || []).concat(i % 2); T.straight.v = (T.straight.v || []).concat(i % 4 === 0 ? 1 : 0); T.straightN.v = 4; T.len.x = (T.len.x || []).concat(i % 2); T.pat['1'] = (T.pat['1'] || []).concat('k' + (i % 7)); }
      clean('PT0 an even spread', tellFaults('PT', T)); }
    { const T = newT(); T.pos['x|2'] = Array.from({ length: 400 }, (_, i) => (i % 10 < 7 ? 0 : 1)); judge('PT1 the right option mostly first', tellFaults('PT', T), /stands at place 1 in 70 %/); }
    { const T = newT(); T.straight.v = Array.from({ length: 400 }, (_, i) => (i % 2)); T.straightN.v = 4; judge('PT2 match lines mostly straight across', tellFaults('PT', T), /runs straight across in 50 %/); }
    { const T = newT(); T.len.x = Array.from({ length: 400 }, (_, i) => (i % 4 ? 1 : 0)); judge('PT3 the right option mostly the longest', tellFaults('PT', T), /is the longest in 75 %/); }
    { const T = newT(); T.pat['1'] = Array.from({ length: 400 }, (_, i) => (i % 3 ? 'same' : 'k' + i)); judge('PT4 the same keys on most copies', tellFaults('PT', T), /the same keys on 67 %/); }
    { const T = newT(); T.pos['c|2'] = Array.from({ length: 400 }, (_, i) => (i % 5 ? 0 : 1)); T.lenSets.c = new Set(['a|b']); judge('PT5 one sort column right in most rows', tellFaults('PT', T), /ticking column 1 of c in every row is right in 80 %/); }
    // German
    for (const gid of [GIDS.find((x) => x === 'G1-837') || GIDS[0], 'G1-773', 'G1-950'].filter((x) => GERMAN[x])) {
      const g = loadType(gid); const lv = Number(Object.keys(g.difficulty)[0]); const b = buildPage(g, lv, 1);
      clean(`PG0 ${gid} German L${lv}`, germanFaults(gid, g, b, lv));
      if (gid !== GIDS[0] && gid !== 'G1-837') continue;
      judge('PG1 an English word left on a German page', germanFaults(gid, g, { ...b, html: b.html.replace(/(<div[^>]*data-su-german="k"[^>]*>)/, '$1<p>Draw the picture</p>') }, lv), /an English word on the German page/);
      judge('PG2 a German page without the German mark', germanFaults(gid, g, { ...b, html: b.html.replace('data-su-german="k"', '') }, lv), /no German mark/);
      judge('PG3 a type that is not made German', germanFaults(gid, { ...g, suGermanK: false }, b, lv), /not made German/);
      judge('PG4 the adults addressed with du', germanFaults(gid, g, { ...b, extra: [{ title: 'Für die Erwachsenen: x', bodyHtml: '<p>Lies deinem Kind vor.</p>' }] }, lv), /addressed as Sie/);
    }
    // foreign text: an English source, a Swedish source and the twin
    for (const [pid, srcLoc] of [['G1-837', 'en'], ['G1-773', 'sv'], ['G1-950', 'en']]) {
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
    const OUTD = path.join(require('os').tmpdir(), 'verify-de-su-b');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const pg = await browser.newPage();
    let rendered = 0;
    const SLOT_MSG = /a drawing slot is still a placeholder \(([^)]+)\)/;
    const one = async (id, t, lv, v) => {
      const strs = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de');
      ok(strs.source === 'locale', `${id}: the German strings are not in strings.de.json`);
      const base = `${id}-d${lv}-v${v}`;
      let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings: strs, variant: v, page: pg, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); return; }
      rendered++;
      const q = [].concat(r.qa.lints || [], r.qa.verify || []).map((x) => (typeof x === 'string' ? x : JSON.stringify(x)))
        .filter((x) => { const m = SLOT_MSG.exec(x); return !(m && (SLOTS_OK[id] || []).includes(m[1])); });
      q.slice(0, 4).forEach((x) => ok(false, `${base}: ${x}`)); if (!q.length) pass++;
      for (const fl of fs.readdirSync(OUTD)) if (fl.startsWith(base)) fs.unlinkSync(path.join(OUTD, fl));
    };
    try {
      for (const id of IDS) { const t = types[id]; if (!t) continue; for (const lv of [1, 2, 3]) for (const v of heavy[`${id}|${lv}`] || [1, 2]) await one(id, t, lv, v); }
      for (const id of GIDS) { const t = loadType(id); for (const lv of glevels[id] || []) for (const v of [1, 2]) await one(id, t, lv, v); }
      console.log(`render: ${rendered} pages`);
      if (!NO_POISON) {
        const t = types['G1-959'] || loadType('G1-959'); const strs = withLevelInstruction(resolveStrings('G1-959', 'de', t), 'G1-959', 2, 'de');
        await renderInstance({ type: t, theme: null, difficulty: 2, locale: 'de', strings: strs, variant: 1, page: pg, outDir: OUTD, baseName: 'poison' });
        const base = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const reset = () => pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, base);
        const vfy = async () => t.verify(pg);
        clean('PR0 the rendered G1-959 L2 page (its Post waits for its drawing)', (await vfy()).filter((x) => x !== 'a drawing slot is still a placeholder (postfiliale)'));
        const PR = async (name, fn, re) => { await reset(); await pg.evaluate(fn); judge(name, await vfy(), re); };
        await PR('PR1 the page stack too tall', () => { const r = document.querySelector('[data-dk]'); const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:240px;width:100px;flex:none;background:#ccc'; r.appendChild(d); }, /stack is|below the body|footer/);
        await PR('PR2 a picture 30 px wide', () => { const i = document.querySelector('img.ws-icon'); i.style.width = '30px'; i.style.height = '30px'; }, /a picture 30 px wide/);
        await PR('PR3 a slot left on the page', () => { const im = document.querySelector('img.ws-icon'); const s = document.createElement('div'); s.className = 's1-slot'; s.setAttribute('data-s1-slot', 'x'); s.style.cssText = 'width:60px;height:60px'; s.textContent = 'Zeichnung folgt: x'; im.replaceWith(s); }, /slot|Zeichnung/i);
        await PR('PR4 a match card overflowing', () => { const c = document.querySelector('.c3-wrap'); c.textContent = c.textContent + ' und noch viel mehr Text, der nicht mehr in die Karte passt und hinausläuft und hinausläuft und hinausläuft'; }, /does not fit|runs out|overflow|clipped/i);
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

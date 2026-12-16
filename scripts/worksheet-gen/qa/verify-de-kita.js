#!/usr/bin/env node
/**
 * verify-de-kita.js — the gate of Batch DE-KITA (German Kita Themen, Daily Teaching System, 2026-12-16): the fifteen new
 * German Kita pages K-984 … K-998 (types/_shared/kita-de*.js, data/kita/kita-de.js) and the fifteen English pages made
 * German (types/_shared/kita-de-german.js, data/kita/kita-de-german.js).
 *
 *   node qa/verify-de-kita.js [--seeds=400] [--no-render] [--no-poison] [--only=K-984,...]
 *
 *   1 registry  the new types: German only (an English page is refused), kindergarten band, title <= 70 and unique among
 *               the German titles, a German and an English instruction per level, three different level instructions,
 *               copies 1 and 2 differ
 *   2 bank      every library picture exists, is colour, is not refused, retired or one the brief forbids; every page
 *               drawing is installed; every fact of the bank against the GATE'S OWN tables (written here)
 *   3 pages     SEEDS pages a level: every item has a key; one right option (or a multi key naming every box) that is the
 *               key; every key READ OFF THE PAGE against the gate's facts: the pictures in a basket, the burning flames
 *               (drawn shapes, not names), the dots of a die, the biscuits on a tray, the next lantern / egg mark of a
 *               pattern (the gate finds the period itself), the drawn halves of a boot pair, the track and the animal, the
 *               prints of a trail, the order of the cards (captions and pictures), the dressing order, the mirror half
 *               of the mask (mirrored shape by shape), the job of a thing, who is seen in the dark; no English word; a
 *               slot only where the brief lets a page wait for drawings (K-985); a page for the adults with the key, the
 *               custom of a Fest page and the safety rule (oven, candle, fire, caterpillar, the dark street, the forest)
 *   4 tells     over the SEEDS pages of a level: the right option's place, a match line straight across, the same order /
 *               key pattern on most copies; threshold max(0.12, 3.5*sqrt(p(1-p)/n))
 *   5 render    copies 1 and 2 and the heaviest page of each level through the real print pipeline: every lint and the
 *               type's own verify (stack 620-740, fit, pictures >= 48 px, one right option)
 *   6 German    every type made German: SEEDS German pages a level build, carry no English word and no English sentence
 *               of the page of the same copy; a German title <= 70 and a German instruction per level
 *   7 poisons   every fact check spoiled once with the page kept self-consistent (key and right box moved together), so
 *               only the fact check can see it; each must fail with its own message, each against a clean control
 */
'use strict';
const path = require('path');
const fs = require('fs');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const resolve = require(path.join(WG, 'image-cache', 'resolve.js'));
const { refusedPicture } = require(path.join(WG, 'lib', 'picture-refusals.js'));
const CA = require(path.join(WG, 'lib', 'colour-art.js'));
const S = require(path.join(WG, 'types', '_shared', 'su-de-1-kit.js'));
require(path.join(WG, 'types', '_shared', 'kita-de-modes.js')); // registers the code drawings with the kit
const A = require(path.join(WG, 'types', '_shared', 'kita-de-art.js'));
const B0 = require(path.join(WG, 'data', 'kita', 'kita-de.js'));
const GERMAN = require(path.join(WG, 'data', 'kita', 'kita-de-german.js')).GERMAN;

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const ALL = Array.from({ length: 15 }, (_, i) => 'K-' + (984 + i));
const IDS = ONLY.length ? ALL.filter((x) => ONLY.includes(x)) : ALL;
const GIDS = ONLY.length ? Object.keys(GERMAN).filter((x) => ONLY.includes(x)) : Object.keys(GERMAN);

let pass = 0; const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const norm = (s) => String(s).replace(/­/g, '').replace(/[\s⁠]+/g, ' ').trim();
const THR = (p, n) => Math.max(0.12, 3.5 * Math.sqrt((p * (1 - p)) / Math.max(1, n)));
const ENGLISH = /\b(the|and|you|your|draw|circle|colou?r|write|match|check|trace|count|look|which|what|how|many|picture|yes|with|this|that|are|they|them|grown-?ups?|teacher|answer key|cut|glue|first|next|basket|boots?|tracks?)\b/i;
const FORBIDDEN = new Set(['vehicles/fire_truck', 'pets/hamster', 'pets/gerbil']);
const FORBIDDEN_RX = /thanksgiving|turkey|native_american|cranberry|valentine|hot_?dog|grill/i;

/* ================================================================ the gate's own facts */
// a figure is named by its kind and name; tokenOf gives the mark the kit puts on the page for it
const P = (x) => ({ pic: x }), R = (x) => ({ art: x }), V = (x) => ({ svg: x }), Z = (x) => ({ slot: x });
const tok = ($, el) => $(el).attr('data-c3-pic') || $(el).attr('data-s1-art') || $(el).attr('data-s1-icon') || ($(el).attr('data-s1-slot') ? 'slot:' + $(el).attr('data-s1-slot') : null);
const MARKS = '[data-c3-pic],[data-s1-icon],[data-s1-art],[data-s1-slot]';
const tokensIn = ($, el) => $(el).find(MARKS).addBack(MARKS).map((i, x) => tok($, x)).get();
const tokCache = new Map();
function tokenOf(f) {
  if (f.pic) return f.pic; // the kit marks a library picture with its own name (data-c3-pic)
  if (f.art) return f.art; // and a page drawing with its noun (data-s1-art)
  if (f.slot) return 'slot:' + f.slot;
  const k = JSON.stringify(f);
  if (!tokCache.has(k)) { const $ = cheerio.load(S.fig({ ...f, de: 'x' }, 60)); tokCache.set(k, tok($, $(MARKS).first())); }
  return tokCache.get(k);
}
const table = (pairs) => new Map(pairs.map(([f, v]) => [tokenOf(f), v]));

const PLURAL = { Apfel: 'Äpfel', Birne: 'Birnen', Kartoffel: 'Kartoffeln', 'Kürbis': 'Kürbisse', 'Möhre': 'Möhren', Pflaume: 'Pflaumen', Maiskolben: 'Maiskolben' };
const HARVEST = table([[P('fruits/apple'), 'Äpfel'], [P('fruits/pear'), 'Birnen'], [P('vegetables/potato'), 'Kartoffeln'], [P('vegetables/pumpkin'), 'Kürbisse'], [P('vegetables/carrot'), 'Möhren'], [P('fruits/plum'), 'Pflaumen'], [P('vegetables/corn'), 'Maiskolben']]);
/** the one order of each story / process (the captions of the cards) and the picture each caption must sit on */
const ORDER = {
  martin: ['Martin reitet', 'Der Mann friert', 'Martin teilt', 'Dem Mann ist warm', 'Wir gehen mit Laternen'],
  backen: ['Hände waschen', 'Teig kneten', 'Teig ausrollen', 'Plätzchen ausstechen', 'Im Ofen backen'],
  raupe: ['Eier auf einem Blatt', 'Raupe', 'Puppe', 'Schmetterling'],
};
const CARD_PIC = { 'Martin reitet': R('martin-reitet'), 'Der Mann friert': R('martin-sieht-bettler'), 'Martin teilt': R('martin-teilt-mantel'), 'Dem Mann ist warm': R('bettler-warm'), 'Wir gehen mit Laternen': R('kinder-laternenumzug'),
  'Hände waschen': R('einseifen-wasser-laeuft'), 'Teig kneten': R('teig-kneten'), 'Teig ausrollen': V('teig-ausrollen'), 'Plätzchen ausstechen': V('plaetzchen-ausstechen'), 'Im Ofen backen': V('ofen-plaetzchen'),
  'Eier auf einem Blatt': V('schmetterlingseier'), Raupe: P('insects and bugs/caterpillar'), Puppe: V('puppe'), Schmetterling: V('tagpfauenauge') };
/** clothes: what goes on before what (a chain is only ever ranked inside itself), and their pictures */
const RANK = { Socken: 1, Schuhe: 2, Winterstiefel: 2, Unterhemd: 1, Pullover: 2, Jacke: 3, Handschuhe: 4 };
const CLOTH = { Socken: P('accessories/sock'), Schuhe: P('clothing/shoe'), Winterstiefel: P('clothing/snow_boots'), Unterhemd: V('unterhemd'), Pullover: P('clothing/sweater'), Jacke: P('clothing/jacket'), Handschuhe: P('clothing/mitten') };
const COLD = table([[P('clothing/beanie'), 1], [P('clothing/scarf'), 1], [P('clothing/mitten'), 1], [P('clothing/swimsuit'), 0], [P('clothing/flip-flops'), 0], [P('beach/sun_hat'), 0]]);
const TRACK = { vogel: 'Vogel', hase: 'Hase', kind: 'Kind', fuchs: 'Fuchs', katze: 'Katze', reh: 'Reh' };
const ANIMAL = { Vogel: P('spring/robin'), Hase: R('hare'), Kind: V('kind-winter'), Fuchs: P('forest creatures/fox'), Katze: P('pets/cat'), Reh: P('forest creatures/deer') };
const PLACES = ['Baum', 'Haus', 'Schlitten'];
const PLACE_PIC = { Baum: P('tree/spruce'), Haus: P('miscellaneous/house'), Schlitten: P('winter/sled') };
const FASCHING_WORD = { 'die Maske': R('faschingsmaske'), 'die Krone': P('accessories/crown'), 'der Zauberstab': P('accessories/wand'), 'der Umhang': P('accessories/cape'), 'der Luftballon': P('toys/balloon'),
  'die Luftschlange': V('luftschlange'), 'das Konfetti': V('konfetti'), 'der Clown': V('clown'), 'der Faschingshut': P('accessories/party_hat') };
const FASCHING = new Set(Object.values(FASCHING_WORD).map(tokenOf));
const NOT_FASCHING = new Set([P('spring/easter_egg'), V('adventskranz-klein'), R('martinslaterne')].map(tokenOf));
const JOB = table([[P('tools/ladder'), 'Feuerwehr'], [P('around the house/hose'), 'Feuerwehr'], [P('around the house/fire_extinguisher'), 'Feuerwehr'], [V('feuerwehrhelm'), 'Feuerwehr'],
  [P('bakery/bread'), 'Bäckerei'], [P('bakery/pretzel'), 'Bäckerei'], [P('bakery/bun'), 'Bäckerei'], [P('kitchen tools/rolling_pin'), 'Bäckerei'],
  [P('hospital/stethoscope'), 'Arztpraxis'], [P('hospital/thermometer'), 'Arztpraxis'], [R('pflaster'), 'Arztpraxis'],
  [P('around the house/comb'), 'keiner'], [P('classroom/crayon'), 'keiner'], [P('kitchen tools/spoon'), 'keiner'], [P('toys/ball'), 'keiner']]);
const SEEN = table([[V('kind-nacht-reflex'), 3], [V('kind-nacht-hell'), 2], [V('kind-nacht-dunkel'), 1]]);
/** the person in the picture of each column of the sorting levels (all three pictures show a man) */
const PERSON = { Feuerwehr: 'Feuerwehrmann', 'Bäckerei': 'Bäcker', Arztpraxis: 'Arzt' };
/** what cannot be counted one by one on a Waldtag: never on the counting level */
const UNCOUNTABLE = new Set([R('mossa'), V('stock'), P('insects and bugs/ant')].map(tokenOf));
/** what tells each track apart: the adults' page names exactly the tracks printed */
const TRACK_TEXT = /(Vogel|Hase|Fuchs|Katze|Reh|Kind): /g;
const HELPS = table([[V('warnweste'), 1], [V('reflektor'), 1], [P('tools/flashlight'), 1], [P('accessories/sunglasses'), 0], [P('clothing/coat'), 0], [P('clothing/beanie'), 0]]);
const LEAF = tokenOf({ art: 'eichenblatt' }); // a green leaf: caterpillars eat fresh leaves, not an autumn one
const LANTERN_DE = { kugel: 'rote Kugel', stern: 'gelber Stern', mond: 'blauer Mond' };
const TOKEN_DE = { punkt: 'Punkt', strich: 'Strich', zacke: 'Zickzack', herz: 'Herz', blume: 'Blume' };
/** the pages with a custom of a Fest, and the pages with a safety rule (the words it must say) */
const FEST = { 'K-984': 'Erntedank', 'K-985': 'Sankt Martin', 'K-987': 'Advent', 'K-988': 'Advent', 'K-989': 'Nikolaus', 'K-992': 'Fasching', 'K-993': 'Fasching', 'K-995': 'Ostern' };
const FL = (n) => (n === 1 ? '1 Flamme' : n + ' Flammen');
// text that is wider than its box (a choice chip cut off, a label running out of its card); runs in the page
const CLIPPED = () => [...document.querySelectorAll('main.ws-body *')].filter((e) => !e.closest('svg') && e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 1
  && (getComputedStyle(e).overflowX !== 'visible' || (!e.children.length && e.textContent.trim()))).map((e) => e.textContent.trim().slice(0, 40));
const SAFETY = { 'K-987': [/Backofen öffnet nur ein Erwachsener/, /Allergien/], 'K-988': [/Echte Kerzen brennen nur, wenn ein Erwachsener dabei ist/], 'K-994': [/nur für Erwachsene/, /112/],
  'K-996': [/fassen sie nicht an/, /Brennhaare/], 'K-997': [/Warnweste/], 'K-998': [/Pilze schauen wir nur an/, /nicht essen/, /Zecken/, /Lange Hosen und Ärmel/] };
/** the slots a page may still show (the brief: the page waits for drawings) */
// 2026-12-16: the five Sankt Martin drawings are installed (art batch KITA-1): no page may show a slot any more
const WAITS = { 'K-985': new Set() };
// drawn shapes the gate counts: the paths one burning candle adds to a wreath
const count = (s, re) => (String(s).match(re) || []).length;
const WREATH_BASE = count(A.wreath([], 100), /<path/g), PER_FLAME = count(A.wreath([0], 100), /<path/g) - WREATH_BASE;

/* ================================================================ 1. registry */
const types = {};
function registryFaults(id, t, deStr, enStr, li) {
  const f = [];
  if (!t) return [id + ': does not load'];
  if (JSON.stringify(t.onlyLocales) !== '["de"]') f.push(id + ': not German only');
  if (t.gradeBand !== 'K') f.push(id + ': not the kindergarten band');
  let refused = false; try { t.build({ theme: null, difficulty: 1, locale: 'en' }, { rng: makeRng('x'), variant: 1 }); } catch (e) { refused = true; }
  if (!refused) f.push(id + ': builds an English page');
  const d = deStr[id], e = enStr[id], l = li[id];
  if (!d || !d.title) f.push(id + ': no German title');
  else {
    if (d.title.length > 70) f.push(id + ': German title over 70');
    const dup = Object.entries(deStr).find(([k, v]) => k !== id && v && v.title && v.title.trim().toLowerCase() === d.title.trim().toLowerCase());
    if (dup) f.push(id + ': German title not unique (' + dup[0] + ')');
  }
  if (!e || !e.title) f.push(id + ': no English title');
  if (!l || [1, 2, 3].some((k) => !l[k] || !l[k].de || !l[k].en)) f.push(id + ': not a German and an English instruction per level');
  else if (new Set([1, 2, 3].map((k) => l[k].de)).size !== 3 || new Set([1, 2, 3].map((k) => l[k].en)).size !== 3) f.push(id + ': the three level instructions are not different');
  return f;
}

/* ================================================================ 2. bank */
function picFaults(p, where) {
  const f = [];
  const i = p.indexOf('/'), theme = p.slice(0, i), noun = p.slice(i + 1);
  let src = null; try { src = resolve.sourceFile(theme, noun); } catch (e) { src = null; }
  if (!src || !fs.existsSync(src)) f.push(`${where}: the picture ${p} does not exist`);
  if (/(^|[ _-])bw($|[ _-])|black.?and.?white/i.test(theme)) f.push(`${where}: ${p} is a black-and-white picture`);
  if (FORBIDDEN.has(p.toLowerCase()) || FORBIDDEN_RX.test(p)) f.push(`${where}: ${p} is a picture the brief forbids`);
  if (refusedPicture(theme, noun, 'de')) f.push(`${where}: ${p} is a refused picture`);
  if (resolve.retiredPicture(theme, noun)) f.push(`${where}: ${p} is a retired picture`);
  return f;
}
function bankFaults(B) {
  const f = [];
  const walk = (x, where) => {
    if (Array.isArray(x)) return x.forEach((y, i) => walk(y, `${where}[${i}]`));
    if (!x || typeof x !== 'object') return;
    if (typeof x.pic === 'string') f.push(...picFaults(x.pic, where));
    if (typeof x.art === 'string') { let u = ''; try { u = CA.pageArtUri('sachunterricht', x.art); } catch (e) { u = ''; } if (!u) f.push(`${where}: the page drawing ${x.art} is not installed`); }
    if (typeof x.slot === 'string' && !(where.startsWith('MARTIN[') && WAITS['K-985'].has(x.slot))) f.push(`${where}: a drawing slot (${x.slot})`);
    for (const v of Object.values(x)) if (v && typeof v === 'object') walk(v, where);
  };
  for (const [k, v] of Object.entries(B)) walk(v, k);
  const fact = (cond, msg) => { if (!cond) f.push('fact: ' + msg); };
  const tk = (fg) => tokenOf(fg);
  for (const x of B.ERNTE) fact(PLURAL[x.one] === x.many && HARVEST.get(tk(x.f)) === x.many, `${x.one} / ${x.many} on ${x.f.pic} in the bank`);
  fact(JSON.stringify(B.BACKEN.map((x) => x.text)) === JSON.stringify(ORDER.backen), 'the order of baking in the bank');
  fact(JSON.stringify(B.VERWANDLUNG.map((x) => x.text)) === JSON.stringify(ORDER.raupe), 'the order of the butterfly in the bank');
  for (const x of B.BACKEN.concat(B.VERWANDLUNG)) fact(CARD_PIC[x.text] && tokenOf(CARD_PIC[x.text]) === tk(x.f), `«${x.text}» shows ${JSON.stringify(x.f)} in the bank`);
  fact(B.BACKEN_L1.every((id, i) => i === 0 || B.BACKEN.findIndex((x) => x.id === id) > B.BACKEN.findIndex((x) => x.id === B.BACKEN_L1[i - 1])), 'the three baking steps in the bank');
  for (const [lv, chains] of Object.entries(B.KETTEN)) for (const ch of chains) fact(ch.every((k, i) => i === 0 || RANK[B.KLEIDUNG[k].de] > RANK[B.KLEIDUNG[ch[i - 1]].de]), `the chain ${ch.join('>')} of level ${lv} in the bank`);
  for (const [k, v] of Object.entries(B.KLEIDUNG)) fact(CLOTH[v.de] && tokenOf(CLOTH[v.de]) === tk(v), `${k}: ${v.de} on ${v.pic} in the bank`);
  for (const x of B.SPUREN) fact(TRACK[x.id] === x.de && tokenOf(ANIMAL[x.de]) === tk(x.f), `the track ${x.id} -> ${x.de} in the bank`);
  fact(JSON.stringify(B.VERSTECKE.map((x) => x.de)) === JSON.stringify(PLACES) && B.VERSTECKE.every((x) => tokenOf(PLACE_PIC[x.de]) === tk(x.f)), 'the hiding places in the bank');
  for (const x of B.FASCHING) fact(FASCHING_WORD[x.de] && tokenOf(FASCHING_WORD[x.de]) === tk(x.f), `${x.de} is a Fasching card in the bank`);
  for (const x of B.NICHT_FASCHING) fact(NOT_FASCHING.has(tk(x.f)) && !FASCHING.has(tk(x.f)), `${x.f.de} is not Fasching in the bank`);
  for (const [list, job] of [[B.FEUERWEHR, 'Feuerwehr'], [B.BAECKEREI, 'Bäckerei'], [B.ARZTPRAXIS, 'Arztpraxis']]) for (const x of list) fact(JOB.get(tk(x.f)) === job, `${x.f.de} belongs to ${job} in the bank`);
  for (const x of B.NICHT_FEUERWEHR) fact(JOB.has(tk(x.f)) && JOB.get(tk(x.f)) !== 'Feuerwehr', `${x.f.de} is not fire brigade in the bank`);
  for (const [good, bad] of B.SICHT_PAARE) fact(SEEN.get(tk(B.SICHTBAR[good])) > SEEN.get(tk(B.SICHTBAR[bad])), `${good} is seen better than ${bad} in the bank`);
  for (const x of B.HILFT) fact(HELPS.get(tk(x.f)) === (x.right ? 1 : 0), `${x.f.de} helps to be seen: ${x.right} in the bank`);
  fact(tk(B.RAUPE_FUTTER.right) === LEAF && B.RAUPE_FUTTER.wrong.every((x) => tk(x) !== LEAF), 'a caterpillar eats leaves in the bank');
  for (const [k, v] of Object.entries(B.LATERNEN)) fact(LANTERN_DE[k] === v.de && v.shape === k, `the lantern ${k} in the bank`);
  for (const [k, v] of Object.entries(B.TOKEN_DE)) fact(TOKEN_DE[k] === v, `the egg mark ${k} in the bank`);
  fact(new Set(B.WALD.map((x) => tk(x.f))).size === B.WALD.length, 'the forest bingo pictures in the bank (each once)');
  fact(B.WALD.filter((x) => !UNCOUNTABLE.has(tk(x.f))).length >= 9 && B.WALD.filter((x) => UNCOUNTABLE.has(tk(x.f))).every((x) => B.WALD_NICHT_ZAEHLEN.includes(x.id)), 'nine countable forest finds, the uncountable ones listed, in the bank');
  fact(B.RAUPE_FUTTER.wrong.every((x) => !/cake|sausage|Kuchen|Wurst/i.test(JSON.stringify(x))), 'no picture-book food (Kuchen, Wurst) among the wrong food in the bank');
  return f;
}

/* ================================================================ 3. pages */
function buildPage(t, lv, seed, locale = 'de') {
  const b = t.build({ theme: null, difficulty: lv, locale, unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
const capOf = ($, el) => norm($(el).find('.kd-cap').first().text());
const visible = ($) => { const k = $.root().clone(); k.find('style').remove(); return norm(k.text()); };
/** the continuation of a pattern the gate finds itself: the shortest period that explains every shown place */
function nextOf(seq) {
  for (let p = 1; p < seq.length; p++) if (seq.every((x, i) => x === seq[i % p])) return { next: seq[seq.length % p], p };
  return null;
}
/** the decoration of a mask half as shapes (tag, colour, x, y); the left half is mirrored to the right */
function decoShapes($, svg, side) {
  const out = [];
  $(svg).find('circle,rect,polygon,path').each((i, el) => {
    if ($(el).parents('clipPath,defs').length) return;
    const fill = $(el).attr('fill');
    if (!fill || fill === 'none' || /^#FFFFFF$/i.test(fill)) return;
    const tag = el.tagName;
    let x, y;
    if (tag === 'circle') { x = +$(el).attr('cx'); y = +$(el).attr('cy'); }
    else if (tag === 'rect') { x = +$(el).attr('x') + +$(el).attr('width') / 2; y = +$(el).attr('y') + +$(el).attr('height') / 2; }
    else if (tag === 'polygon') { const n = $(el).attr('points').trim().split(/\s+/).map((p) => p.split(',').map(Number)); x = n.reduce((a, p) => a + p[0], 0) / n.length; y = n.reduce((a, p) => a + p[1], 0) / n.length; }
    else { const m = /^M\s*([\d.-]+)[ ,]([\d.-]+)/.exec($(el).attr('d') || ''); if (!m) return; x = +m[1]; y = +m[2]; }
    if (side === 'L') { if (x >= 100) return; x = 200 - x; }
    out.push(`${tag}|${fill.toUpperCase()}|${Math.round(x)}|${Math.round(y)}`);
  });
  return out.sort().join(' ');
}
/**
 * the right answers of one page's rows (lanterns, eggs): the right box is not in the same place in every row (level 1:
 * one row with the right box on the left, one on the right) and no answer is the answer of more than two rows
 */
function rowAnswerFaults($, mode, lv, rows) {
  const f = [];
  const pos = rows.map((i, it) => { const o = $(it).find('[data-c3-opt]'); return o.index(o.filter((j, x) => $(x).attr('data-c3-right') === '1').get(0)); }).get();
  const val = rows.map((i, it) => $(it).attr('data-c3-key')).get();
  if (pos.length >= 2 && new Set(pos).size < 2) f.push(`${mode}: the right box is at place ${pos[0] + 1} in every row`);
  if (lv === 1 && pos.length >= 2 && !(pos.includes(0) && pos.includes(1))) f.push(`${mode}: level 1 has no right box on the left and on the right`);
  const c = {}; val.forEach((v) => { c[v] = (c[v] || 0) + 1; }); for (const [v, n] of Object.entries(c)) if (n > 2) f.push(`${mode}: «${v}» is the answer of ${n} rows`);
  const seqs = rows.map((i, it) => $(it).parent().children().first().find(mode === 'laternen' ? 'svg[data-s1-icon^="laterne-"]' : 'svg[data-s1-icon^="osterei-"]').map((j, x) => $(x).attr('data-s1-icon')).get().join(' ')).get();
  if (new Set(seqs).size !== seqs.length) f.push(`${mode}: two rows of the page are the same`);
  return f;
}
/** the order of the cut-out cards (their keys left to right) and the place of the first card */
const orderSig = (html, sel = '.kd-cut[data-c3-item]') => { const $ = cheerio.load(html); return $(sel).map((i, c) => $(c).attr('data-c3-key')).get().join(''); };
/**
 * byCopy: [{ 2: sig, 3: sig }, …] for copies 1, 2, … — levels 2 and 3 of a copy never print the same order, and two
 * copies in a row of a level never put the first card in the same place
 */
function orderFaults(name, byCopy, levels) {
  const f = [];
  byCopy.forEach((c, i) => { if (levels.length === 2 && c[levels[0]] && c[levels[0]] === c[levels[1]]) f.push(`${name} copy ${i + 1}: levels ${levels.join(' and ')} print the same order ${c[levels[0]]}`); });
  for (const lv of levels) byCopy.forEach((c, i) => { if (i && c[lv] && byCopy[i - 1][lv] && c[lv].indexOf('1') === byCopy[i - 1][lv].indexOf('1')) f.push(`${name} L${lv}: copies ${i} and ${i + 1} put the first card in the same place`); });
  return f;
}
function pageFaults(id, mode, lv, built, T) {
  const f = [];
  // German number agreement (2026-12-16: the K-989 key said «1 Punkte»): one dot, one heart, one star
  { const txt = cheerio.load(built.html).root().text() + ' ' + (built.extra || []).map((p) => cheerio.load(p.bodyHtml).root().text()).join(' ');
    if (/(^|[^\d,.])1 (Punkte|Herzen|Sterne)\b/.test(txt)) f.push(`${id} L${lv}: «1 Punkte/Herzen/Sterne» (German: 1 Punkt, 1 Herz, 1 Stern)`); }
  const $ = cheerio.load(built.html);
  const items = $('[data-c3-item]');
  const keyed = (it) => $(it).attr('data-c3-key');
  const tell = (bucket, k, v) => { (T[bucket][k] = T[bucket][k] || []).push(v); };
  // every item has a key; one right option that is the key (or a multi key naming every box)
  items.each((i, it) => {
    const k = keyed(it), name = $(it).attr('data-c3-item');
    if (!k) { f.push(`${name}: no key`); return; }
    const o = $(it).find('[data-c3-opt]');
    if (!o.length) return;
    if ($(it).attr('data-c3-multi')) {
      if (o.map((j, x) => $(x).attr('data-c3-right')).get().join('') !== k) f.push(`${name}: the multi key does not match the boxes`);
      tell('pat', `${mode}${lv}|multi-${name}`, k);
    } else {
      const r = o.filter((j, x) => $(x).attr('data-c3-right') === '1');
      if (r.length !== 1) f.push(`${name}: not one right option`);
      else if (norm(r.attr('data-c3-opt')) !== norm(k)) f.push(`${name}: the right option «${r.attr('data-c3-opt')}» is not the key «${k}»`);
      if (r.length === 1) tell('pos', `${mode}${lv}|${o.length}`, o.index(r.get(0)));
    }
  });
  const txt = visible($);
  if (ENGLISH.test(txt)) f.push(`an English word on the page: «${txt.match(ENGLISH)[0]}»`);
  $('[data-s1-slot]').each((i, s) => { const n = $(s).attr('data-s1-slot'); if (!(WAITS[id] && WAITS[id].has(n))) f.push(`a drawing slot (${n})`); });
  // the adults' page: the key, the custom, the safety rule
  const ad = built.extra.find((p) => /^Für die Erwachsenen: /.test(p.title));
  let adText = '';
  if (!ad) f.push('no page for the adults');
  else {
    const $a = cheerio.load(ad.bodyHtml); adText = norm($a.root().text());
    const labels = $a('[data-c3-teacherlabel]').map((i, x) => norm($a(x).text()).replace(/:$/, '')).get();
    const has = (l) => labels.includes(l);
    if (!has('Lösung') || !has('So geht es')) f.push('the adults\' page lacks «So geht es» or «Lösung»');
    if (ENGLISH.test(adText)) f.push(`an English word on the adults' page: «${adText.match(ENGLISH)[0]}»`);
    if (FEST[id] && !has(FEST[id])) f.push(`the adults' page does not tell the custom (${FEST[id]})`);
    if (SAFETY[id]) { if (!has('Sicherheit')) f.push('no safety rule on the adults\' page'); for (const re of SAFETY[id]) if (!re.test(adText)) f.push(`the safety rule does not say ${re}`); }
  }
  /* the keys read off the page, per mode */
  const rightCell = (it) => $(it).find('[data-c3-right="1"]').first().parent();
  const strip = (order) => {
    const cards = $('.kd-cut[data-c3-item]');
    const got = cards.map((i, c) => ({ k: Number(keyed(c)), cap: capOf($, c), t: tokensIn($, c)[0] })).get();
    const sorted = got.slice().sort((a, b) => a.k - b.k);
    if (JSON.stringify(sorted.map((x) => x.k)) !== JSON.stringify(got.map((_, i) => i + 1))) f.push('the cards are not numbered 1 … n');
    const idx = sorted.map((x) => order.indexOf(x.cap));
    if (idx.some((x) => x < 0) || idx.some((x, i) => i && x <= idx[i - 1])) f.push(`the cards in key order are not the story's order: ${sorted.map((x) => x.cap).join(' > ')}`);
    for (const x of got) if (!CARD_PIC[x.cap] || tokenOf(CARD_PIC[x.cap]) !== x.t) f.push(`the card «${x.cap}» shows ${x.t}`);
    if (got.length > 1 && got.every((x, i) => x.k === i + 1)) f.push('the cards are already in order');
    const glue = $('.kd-glue').filter((i, g) => /^\d+$/.test(norm($(g).text()))).length;
    if (glue !== got.length) f.push(`${glue} glue fields for ${got.length} cards`);
    tell('pat', `${mode}${lv}|order`, got.map((x) => x.k).join(''));
  };
  if (mode === 'erntedank') {
    items.each((i, it) => {
      if (lv < 3) {
        const card = $(it).parent();
        const q = norm(card.find('.s1-word').first().text()), want = (/^Wie viele (.+)\?$/.exec(q) || [])[1];
        const ts = tokensIn($, card), n = ts.filter((t) => HARVEST.get(t) === want).length;
        if (!want || String(n) !== keyed(it)) f.push(`erntedank: «${q}» shows ${n}, key ${keyed(it)}`);
        if (lv === 2 && new Set(ts).size !== 2) f.push('erntedank: a level-2 basket without two kinds');
        if (ts.some((t) => !HARVEST.has(t))) f.push('erntedank: a basket picture that is no harvest picture');
      } else {
        const sides = $(it).children('div').map((j, d) => tokensIn($, d).length).get();
        const more = sides[0] > sides[1] ? 'links' : sides[1] > sides[0] ? 'rechts' : null;
        if (sides.length !== 2 || !more || more !== keyed(it)) f.push(`erntedank: baskets ${sides.join('/')} but key ${keyed(it)}`);
      }
    });
  }
  if (mode === 'martin') strip(ORDER.martin);
  if (mode === 'backen') {
    strip(ORDER.backen);
    $('[data-c3-item="z1"]').each((i, it) => { const svg = $(it).parent().find('svg[data-s1-icon^="backblech"]').first(); const stars = count($.html(svg), /<polygon/g); if (String(stars) !== keyed(it)) f.push(`backen: ${stars} biscuits drawn, key ${keyed(it)}`); });
  }
  if (mode === 'raupe') {
    strip(lv === 1 ? ORDER.raupe.slice(1) : ORDER.raupe);
    $('[data-c3-item="f1"]').each((i, it) => {
      if (tokensIn($, rightCell(it))[0] !== LEAF) f.push('raupe: the right food is not the leaves');
      $(it).children().each((j, c) => { if ($(c).find('[data-c3-right="0"]').length && tokensIn($, c)[0] === LEAF) f.push('raupe: leaves among the wrong food'); });
    });
  }
  if (mode === 'advent') {
    const flames = (svgEl) => (count($.html(svgEl), /<path/g) - WREATH_BASE) / PER_FLAME;
    items.each((i, it) => {
      const name = $(it).attr('data-c3-item');
      const host = /^a/.test(name) ? $(it).parent() : $(it);
      const n = flames(host.find('svg[data-s1-icon^="adventskranz"]').first());
      if (/^a/.test(name)) { const want = lv === 3 ? n + 1 : n; if (String(want) !== keyed(it)) f.push(`advent: ${n} flames${lv === 3 ? ' (+1 next Sunday)' : ''}, key ${keyed(it)}`); }
      else {
        const die = host.find('svg[data-s1-icon^="wuerfel"]').first();
        if (die.length) { const pips = count($.html(die), /r="8.5"/g); if (FL(pips) !== keyed(it) || n !== 0) f.push(`advent: a die of ${pips} beside ${n} flames, key ${keyed(it)}`); }
        else if (FL(n + 1) !== keyed(it)) f.push(`advent: ${n} flames on the big wreath, key ${keyed(it)}`);
      }
    });
  }
  if (mode === 'laternen') {
    items.each((i, it) => {
      const seq = $(it).parent().children().first().find('svg[data-s1-icon^="laterne-"]').map((j, x) => $(x).attr('data-s1-icon').split('-')[1]).get();
      const nx = nextOf(seq);
      if (seq.length < 5 || seq.length > 7 || !nx || LANTERN_DE[nx.next] !== keyed(it)) f.push(`laternen: ${seq.join(',')} goes on with ${nx && LANTERN_DE[nx.next]}, key ${keyed(it)}`);
      if (nx && nx.p > 1 && seq[0] === seq[nx.p - 1]) f.push(`laternen: the row ${seq.join(',')} starts inside a run`);
      if (nx && nx.p * 1.5 > seq.length) f.push(`laternen: a pattern of ${nx.p} shown only ${seq.length} times`);
      $(it).find('[data-c3-opt]').each((j, o) => { const k = ($(o).parent().find('svg[data-s1-icon^="laterne-"]').attr('data-s1-icon') || '').split('-')[1]; if (LANTERN_DE[k] !== $(o).attr('data-c3-opt')) f.push(`laternen: the box «${$(o).attr('data-c3-opt')}» sits under a ${k}`); });
    });
  }
  if (mode === 'laternen' || (mode === 'ostereier' && lv < 3)) f.push(...rowAnswerFaults($, mode, lv, $(mode === 'laternen' ? '[data-c3-item^="l"]' : '[data-c3-item^="e"]')));
  if (mode === 'ostereier') {
    if (lv < 3) items.each((i, it) => {
      const egg = $(it).parent().find('svg[data-s1-icon^="osterei-"]').first().attr('data-s1-icon') || '';
      const seq = egg.replace(/^osterei-/, '').split('.').filter((x) => x && x !== 'leer');
      const nx = nextOf(seq);
      if (seq.length < 6 || seq.length > 7 || !nx || TOKEN_DE[nx.next] !== keyed(it)) f.push(`ostereier: ${seq.join(',')} goes on with ${nx && TOKEN_DE[nx.next]}, key ${keyed(it)}`);
      if (nx && nx.p > 1 && seq[0] === seq[nx.p - 1]) f.push(`ostereier: the row ${seq.join(',')} starts inside a run`);
      if (!/^osterei-/.test(egg) || !$(it).parent().find('svg[data-s1-icon^="osterei-"]').first().attr('viewBox').startsWith('0 0 ' + 46 * (seq.length + 1) + ' ')) f.push('ostereier: the eggs are not a row of upright eggs');
      $(it).find('[data-c3-opt]').each((j, o) => { const k = ($(o).parent().find('svg[data-s1-icon^="zeichen-"]').attr('data-s1-icon') || '').slice(8); if (TOKEN_DE[k] !== $(o).attr('data-c3-opt')) f.push(`ostereier: the box «${$(o).attr('data-c3-opt')}» sits under a ${k}`); });
    });
    else $('[data-c3-item="g1"]').each((i, it) => {
      const eggs = $(it).find('svg[data-s1-icon^="ei-"]').map((j, x) => $(x).attr('data-s1-icon')).get();
      const want = eggs.map((e) => (eggs.filter((x) => x === e).length === 2 ? 1 : 0)).join('');
      if (eggs.length !== 6 || want !== keyed(it) || count(want, /1/g) !== 2) f.push(`ostereier: the eggs ${eggs.join(' ')} give ${want}, key ${keyed(it)}`);
    });
  }
  if (mode === 'stiefel') {
    const its = $('[data-c3-item^="s"]');
    const rights = its.map((j, it) => $(it).parent().children().last()).get();
    const inner = (svg) => ($(svg).html() || '');
    const sol = (adText.match(/Stiefel \d+ links: rechts Nummer (\d+)/g) || []).map((s) => Number(/Nummer (\d+)/.exec(s)[1]));
    its.each((i, it) => {
      const left = inner($(it).find('svg[data-s1-icon="stiefel-links"]').first()).replace(/^<g transform="translate\(100 0\) scale\(-1 1\)">/, '').replace(/<\/g>$/, '');
      const match = rights.map((c, j) => (inner($(c).find('svg[data-s1-icon="stiefel-rechts"]').first()) === left ? j : -1)).filter((j) => j >= 0);
      if (match.length !== 1) f.push(`stiefel: boot ${i + 1} has ${match.length} partners`);
      else { tell('straight', `${mode}${lv}|${its.length}`, match[0] === i ? 1 : 0); if (sol[i] !== match[0] + 1) f.push(`stiefel: the adults' key gives boot ${i + 1} the partner ${sol[i]}, the drawing ${match[0] + 1}`); }
    });
    if (new Set(its.map((j, it) => keyed(it)).get()).size !== its.length) f.push('stiefel: two boots with one description');
  }
  if (mode === 'spuren') {
    const its = $('[data-c3-item^="s"]');
    const rights = its.map((j, it) => $(it).parent().children().last()).get();
    its.each((i, it) => {
      const kind = ($(it).find('svg[data-s1-icon^="spur-"]').attr('data-s1-icon') || '').slice(5);
      if (TRACK[kind] !== keyed(it)) f.push(`spuren: the track ${kind} has the key ${keyed(it)}`);
      const at = rights.findIndex((c) => norm($(c).find('.s1-word').text()) === keyed(it));
      if (at < 0) f.push(`spuren: no card «${keyed(it)}»`); else tell('straight', `${mode}${lv}|${its.length}`, at === i ? 1 : 0);
    });
    for (const c of rights) { const w = norm($(c).find('.s1-word').text()); if (!ANIMAL[w] || tokenOf(ANIMAL[w]) !== tokensIn($, c)[0]) f.push(`spuren: the card «${w}» shows ${tokensIn($, c)[0]}`); }
    {
      const shown = new Set(its.map((j, it) => TRACK[($(it).find('svg[data-s1-icon^="spur-"]').attr('data-s1-icon') || '').slice(5)]).get());
      $('[data-c3-item^="w"]').each((j, it) => shown.add(capOf($, it)));
      const part = (/Woran man die Spuren erkennt:?(.*?)(Lösung|$)/.exec(adText) || [])[1] || '';
      const named = new Set([...part.matchAll(TRACK_TEXT)].map((x) => x[1]));
      if ([...shown].sort().join() !== [...named].sort().join()) f.push(`spuren: the adults' page names the tracks ${[...named].join(', ')}, the page prints ${[...shown].join(', ')}`);
    }
    if (lv === 3) {
      const xs = ($('svg[data-s1-icon="spuren-weg"]').html() || '').match(/translate\(([\d.]+) ([\d.]+)\)/g) || [];
      const px = xs.map((p) => Number(/\(([\d.]+) /.exec(p)[1]));
      const X = [90, 270, 450], near = (x) => X.reduce((b, c, j) => (Math.abs(x - c) < Math.abs(x - X[b]) ? j : b), 0);
      const ws = $('[data-c3-item^="w"]');
      const places = ws.first().parent().prev().prev().find('.kd-cap').map((j, d) => norm($(d).text())).get();
      if (JSON.stringify(places) !== JSON.stringify(PLACES)) f.push(`spuren: the places are ${places.join(', ')}`);
      if (px.length !== 24) f.push(`spuren: ${px.length} prints on the map (3 trails of 8)`);
      ws.each((i, it) => {
        const trail = px.slice(i * 8, i * 8 + 8);
        if (near(trail[0]) !== i) f.push(`spuren: trail ${i + 1} does not start at its animal`);
        if (places[near(trail[7])] !== keyed(it)) f.push(`spuren: trail ${i + 1} ends at ${places[near(trail[7])]}, key ${keyed(it)}`);
        const animal = capOf($, it); if (!['Vogel', 'Hase', 'Fuchs', 'Kind'].includes(animal) || tokenOf(ANIMAL[animal]) !== tokensIn($, it)[0]) f.push(`spuren: the walker «${animal}» shows ${tokensIn($, it)[0]}`);
      });
      tell('pat', `${mode}${lv}|trails`, ws.map((i, it) => keyed(it)).get().join('-'));
    }
  }
  if (mode === 'anziehen') {
    const chains = {};
    items.each((i, it) => { const m = /^c(\d)-(\d)$/.exec($(it).attr('data-c3-item')); if (!m) return; const card = $(it).parent(); (chains[m[1]] = chains[m[1]] || []).push({ k: Number(keyed(it)), cap: capOf($, card), t: tokensIn($, card)[0] }); });
    if (Object.keys(chains).length !== { 1: 1, 2: 2, 3: 2 }[lv]) f.push('anziehen: not the chains of the level');
    for (const [c, ch] of Object.entries(chains)) {
      const s = ch.slice().sort((a, b) => a.k - b.k);
      if (JSON.stringify(s.map((x) => x.k)) !== JSON.stringify(ch.map((_, i) => i + 1))) f.push('anziehen: a chain is not numbered 1 … n');
      if (s.some((x, i) => i && !(RANK[x.cap] > RANK[s[i - 1].cap]))) f.push(`anziehen: ${s.map((x) => x.cap).join(' > ')} is not the dressing order`);
      for (const x of ch) if (!CLOTH[x.cap] || tokenOf(CLOTH[x.cap]) !== x.t) f.push(`anziehen: «${x.cap}» shows ${x.t}`);
      if (ch.length > 2 && ch.every((x, i) => x.k === i + 1)) f.push('anziehen: a chain already in order');
      tell('pat', `${mode}${lv}|order${c}`, ch.map((x) => x.k).join(''));
    }
    $('[data-c3-item="k"]').each((i, it) => { const want = $(it).children().map((j, c) => COLD.get(tokensIn($, c)[0])).get().join(''); if (want !== keyed(it)) f.push(`anziehen: the cold-weather boxes give ${want}, key ${keyed(it)}`); });
  }
  if (mode === 'maske') {
    const it = $('[data-c3-item="h1"]');
    const big = $('svg[data-s1-icon="maske"]').first();
    const want = decoShapes($, big, 'L');
    const halves = it.find('svg[data-s1-icon="maskenhaelfte"]').map((j, s) => decoShapes($, s, 'R')).get();
    const hits = halves.map((h, j) => (h === want ? j + 1 : 0)).filter(Boolean);
    if (!want) f.push('maske: the big mask has no decoration on its left half');
    if (new Set(halves).size !== halves.length) f.push('maske: two options are the same half');
    if (hits.length !== 1 || String(hits[0]) !== keyed(it)) f.push(`maske: the mirror half is option ${hits.join('/') || 'none'}, key ${keyed(it)}`);
    if (decoShapes($, big, 'R').split(' ').some((s) => s && Number(s.split('|')[2]) > 100 && !/ELLIPSE/i.test(s))) { /* the right half of the big mask must stay empty */
      const right = []; big.find('circle,rect,polygon,path').each((j, el) => { if (!$(el).parents('clipPath,defs').length && $(el).attr('fill') && !/none|#FFFFFF/i.test($(el).attr('fill'))) { const x = el.tagName === 'rect' ? +$(el).attr('x') : el.tagName === 'circle' ? +$(el).attr('cx') : NaN; if (x >= 100) right.push(el.tagName); } });
      if (right.length) f.push('maske: the half to draw is already coloured');
    }
  }
  if (mode === 'fasching') {
    $('.kd-cut').each((i, c) => { const w = capOf($, c); if (!FASCHING_WORD[w] || tokenOf(FASCHING_WORD[w]) !== tokensIn($, c)[0]) f.push(`fasching: the card «${w}» shows ${tokensIn($, c)[0]}`); });
    if (lv === 3) { const ts = $('.kd-cut').map((i, c) => tokensIn($, c)[0]).get(); if (ts.some((t) => ts.filter((x) => x === t).length !== 2)) f.push('fasching: a memory card without its pair'); }
    $('[data-c3-item="p"],[data-c3-item="g"]').each((i, it) => {
      const ts = $(it).children().map((j, c) => tokensIn($, c)[0]).get();
      const want = $(it).attr('data-c3-item') === 'p' ? ts.map((t) => (FASCHING.has(t) ? 1 : NOT_FASCHING.has(t) ? 0 : 9)).join('') : ts.map((t) => (ts.filter((x) => x === t).length === 2 ? 1 : 0)).join('');
      if (want !== keyed(it)) f.push(`fasching: the boxes give ${want}, key ${keyed(it)}`);
    });
    $('[data-c3-item^="h"]').each((i, it) => {
      const head = norm($(it).parent().find('.s1-word').first().text()).replace(/^Kreuze an: /, '');
      const t = tokensIn($, rightCell(it))[0];
      if (!FASCHING_WORD[head] || tokenOf(FASCHING_WORD[head]) !== t) f.push(`fasching: the row asks «${head}», the right box is on ${t}`);
      if (new Set(tokensIn($, it)).size !== $(it).find('[data-c3-opt]').length) f.push('fasching: a picture twice in a row');
    });
  }
  if (mode === 'feuerwehr') {
    $('[data-c3-item="f"]').each((i, it) => { const want = $(it).children().map((j, c) => (JOB.get(tokensIn($, c)[0]) === 'Feuerwehr' ? 1 : 0)).get().join(''); if (want !== keyed(it)) f.push(`feuerwehr: the boxes give ${want}, key ${keyed(it)}`); });
    items.filter((i, it) => /^r\d+$/.test($(it).attr('data-c3-item'))).each((i, it) => { const t = tokensIn($, it)[0]; if (PERSON[JOB.get(t)] !== keyed(it)) f.push(`feuerwehr: ${t} belongs to ${PERSON[JOB.get(t)]}, key ${keyed(it)}`); if (t === tokenOf(P('around the house/fire_extinguisher'))) f.push('feuerwehr: the Feuerlöscher on a sorting level (a bakery has one too)'); });
  }
  if (mode === 'gesehen') {
    items.filter((i, it) => /^p\d$/.test($(it).attr('data-c3-item'))).each((i, it) => {
      const ts = $(it).children().map((j, c) => tokensIn($, c)[0]).get();
      const r = ts.indexOf(tokensIn($, rightCell(it))[0]);
      if (ts.length !== 2 || SEEN.get(ts[0]) === SEEN.get(ts[1]) || r !== (SEEN.get(ts[0]) > SEEN.get(ts[1]) ? 0 : 1)) f.push(`gesehen: ${ts.join(' / ')}, the right box is ${r + 1}`);
    });
    $('[data-c3-item="h"]').each((i, it) => { const want = $(it).children().map((j, c) => HELPS.get(tokensIn($, c)[0])).get().join(''); if (want !== keyed(it)) f.push(`gesehen: the boxes give ${want}, key ${keyed(it)}`); });
  }
  if (mode === 'wald') {
    const ts = tokensIn($, $.root());
    if (new Set(ts).size !== ts.length) f.push('wald: a picture twice on the card');
    if (ts.length !== (lv === 1 ? 4 : 9)) f.push(`wald: ${ts.length} pictures`);
    if (items.length) f.push('wald: a bingo card has no right answers');
    if (lv === 3) for (const t of ts) if (UNCOUNTABLE.has(t)) f.push(`wald: ${t} cannot be counted one by one (level 3 asks how often)`);
  }
  return f;
}

/* ================================================================ 4. tells */
function tellFaults(T) {
  const f = [];
  for (const [k, arr] of Object.entries(T.pos)) {
    const n = Number(k.split('|')[1]); if (arr.length < 20) continue;
    for (let i = 0; i < n; i++) { const s = arr.filter((x) => x === i).length / arr.length; if (Math.abs(s - 1 / n) > THR(1 / n, arr.length)) f.push(`tell: the right option of ${k.split('|')[0]} stands at place ${i + 1} in ${(s * 100).toFixed(0)} % (n ${arr.length})`); }
  }
  for (const [k, arr] of Object.entries(T.straight)) { if (arr.length < 20) continue; const n = Number(k.split('|')[1]) || 2, s = arr.reduce((a, b) => a + b, 0) / arr.length; if (s - 1 / n > THR(1 / n, arr.length)) f.push(`tell: a line of ${k} runs straight across in ${(s * 100).toFixed(0)} % (chance ${(100 / n).toFixed(0)} %)`); }
  for (const [k, arr] of Object.entries(T.pat)) { if (arr.length < 20) continue; const c = {}; arr.forEach((x) => { c[x] = (c[x] || 0) + 1; }); const kk = Object.keys(c).length, top = Math.max(...Object.values(c)) / arr.length; if (top > Math.max(0.5, 1 / kk + THR(1 / kk, arr.length))) f.push(`tell: ${k} has the same pattern on ${(top * 100).toFixed(0)} % of the copies`); }
  return f;
}

/* ================================================================ 6. the types made German */
/** the sentences of four words or more of an English page (text nodes) */
function englishSentences(e) {
  const $e = cheerio.load(e.html + e.extra.map((p) => p.bodyHtml).join(''));
  const out = new Set();
  $e('*').contents().each((i, n) => { if (n.type === 'text' && !['style', 'script'].includes(n.parent && n.parent.name)) { const s = norm(n.data); if (s.split(' ').length >= 4 && /[a-z]/.test(s)) out.add(s); } });
  return out;
}
/** K-885 (German): both pictures of a pair, and the three to put in order, are drawn the same size */
function k885Faults(html) {
  const $ = cheerio.load(html), f = [];
  const w = (img) => (/width:(\d+)px/.exec($(img).attr('style') || '') || [])[1];
  $('[data-c3-item^="h"]').each((i, it) => { const ws = $(it).find('img[data-c3-pic]').map((j, x) => w(x)).get(); if (ws.length !== 2 || new Set(ws).size !== 1) f.push(`K-885: pair ${i + 1} is drawn ${ws.join(' / ')} px (the size gives the answer away)`); });
  const os = $('[data-c3-item^="o"]');
  if (os.length) { const ws = os.map((i, it) => w($(it).parents().filter((j, p) => $(p).find('img[data-c3-pic]').length > 0).first().find('img[data-c3-pic]').first())).get(); if (ws.length !== 3 || new Set(ws).size !== 1) f.push(`K-885: the three to put in order are drawn ${ws.join(' / ')} px`); }
  if ($('[data-tx6-rank]').length) f.push('K-885: the English rule (the bigger container drawn bigger) is on the German page');
  return f;
}
/** the faults of the German review (2026-12-16) that a German page of a made-German type must not show again */
function madeGermanFaults(id, lv, seed, b) {
  const f = [], kid = visible(cheerio.load(b.html)), all = kid + ' ' + b.extra.map((p) => cheerio.load(p.bodyHtml).root().text()).join(' ');
  if (id === 'K-885') f.push(...k885Faults(b.html));
  if (id === 'K-886' && /data-c3-pic="(classroom\/lunchbox|clothing\/pajamas)"/.test(b.html)) f.push('K-886: a lunchbox or the pyjamas on the page');
  if (id === 'K-890' && /data-c3-pic="occupations\/teacher"/.test(b.html)) f.push('K-890: the library teacher (book or clipboard) for «Erwachsene fragen»');
  if (id === 'K-880' && /(Herrn|Frau) [A-ZÄÖÜ]/.test(kid)) f.push('K-880: a made-up person\'s name on the page');
  if (id === 'K-879' && lv === 3 && b.meta && b.meta.end && b.meta.end[0] !== (seed % 2 ? '?' : '.')) f.push(`K-879: copy ${seed} starts with «${b.meta.end[0]}»`);
  if (id === 'K-768' && /data-c3-pic="(bakery\/(cupcake|muffin)|kitchen tools\/(cup|fork|teapot|frying_pan|plate|spoon))"/.test(b.html)) f.push('K-768: a picture that is no bakery thing');
  if (['K-870', 'K-872'].includes(id) && /\bAna\b/.test(all)) f.push(`${id}: «Ana» (German: Anna)`);
  return f;
}
function germanFaults(id, t, lv, seed, deStr, li) {
  const f = [];
  let b, e;
  try { b = buildPage(t, lv, seed, 'de'); } catch (x) { return [`${id} L${lv}: the German page refuses (${x.message.slice(0, 100)})`]; }
  try { e = buildPage(t, lv, seed, 'en'); } catch (x) { return [`${id} L${lv}: the English page refuses`]; }
  const $ = cheerio.load(b.html);
  const all = [visible($)].concat(b.extra.map((p) => norm(p.title + ' ' + cheerio.load(p.bodyHtml).root().text())));
  for (const s of all) if (ENGLISH.test(s)) { const at = s.search(ENGLISH); f.push(`${id} L${lv}: an English word on the German page: «${s.slice(Math.max(0, at - 30), at + 30)}»`); break; }
  const de = all.join(' ');
  for (const s of englishSentences(e)) if (de.includes(s)) { f.push(`${id} L${lv}: an English sentence on the German page: «${s.slice(0, 60)}»`); break; }
  f.push(...madeGermanFaults(id, lv, seed, b).map((x) => `${x} (L${lv})`));
  if (!deStr[id] || !deStr[id].title || deStr[id].title.length > 70) f.push(`${id}: no German title of 70 or fewer`);
  if (!li[id] || !li[id][lv] || !li[id][lv].de) f.push(`${id} L${lv}: no German level instruction`);
  return f;
}

/* ================================================================ run */
let poisons = 0, killed = 0, controls = 0, cleanN = 0;
function judge(name, faults, re) { poisons++; if (faults.some((x) => re.test(x))) killed++; else fails.push(`POISON NOT KILLED ${name}: ${faults.slice(0, 2).join(' | ') || 'no fault'}`); }
function clean(name, faults) { controls++; if (!faults.length) cleanN++; else fails.push(`CONTROL NOT CLEAN ${name}: ${faults.slice(0, 3).join(' | ')}`); }

(async () => {
  const t0 = Date.now();
  const I = path.join(WG, 'i18n');
  const deStr = JSON.parse(fs.readFileSync(path.join(I, 'strings.de.json'), 'utf8'));
  const enStr = JSON.parse(fs.readFileSync(path.join(I, 'strings.en.json'), 'utf8'));
  const li = JSON.parse(fs.readFileSync(path.join(I, 'level-instructions.json'), 'utf8'));
  /* 1 */
  for (const id of IDS) { try { types[id] = loadType(id); } catch (e) { types[id] = null; } const r = registryFaults(id, types[id], deStr, enStr, li); r.forEach((x) => ok(false, x)); if (!r.length) pass++; }
  /* 2 */
  const bf = bankFaults(B0); bf.forEach((x) => ok(false, 'bank: ' + x)); if (!bf.length) pass++;
  /* 3 + 4 */
  const heavy = {};
  for (const id of IDS) {
    const t = types[id]; if (!t) continue;
    const mode = t.kitaMode;
    for (const lv of [1, 2, 3]) {
      const T = { pos: {}, straight: {}, pat: {} };
      let pageFails = 0, maxLen = 0, maxV = 1;
      for (let v = 1; v <= SEEDS; v++) {
        let b; try { b = buildPage(t, lv, v); } catch (e) { ok(false, `${id} L${lv} v${v}: ${e.message.slice(0, 120)}`); continue; }
        const pf = pageFaults(id, mode, lv, b, T);
        if (pf.length && pageFails < 2) pf.slice(0, 3).forEach((x) => fails.push(`${id} L${lv} v${v}: ${x}`));
        if (pf.length) pageFails++; else pass++;
        if (b.html.length > maxLen) { maxLen = b.html.length; maxV = v; }
      }
      heavy[`${id}|${lv}`] = [...new Set([1, 2, maxV])];
      ok(buildPage(t, lv, 1).html !== buildPage(t, lv, 2).html, `${id} L${lv}: copies 1 and 2 are the same page`);
      const tf = tellFaults(T); tf.forEach((x) => fails.push(`${id} L${lv}: ${x}`)); if (!tf.length) pass++;
      if (pageFails) fails.push(`${id} L${lv}: ${pageFails} of ${SEEDS} pages with faults`);
    }
  }
  /* 3b the order of the cut-out cards and of the foot pair across levels and copies */
  const crossOf = (id, levels, sel) => Array.from({ length: SEEDS }, (_, i) => Object.fromEntries(levels.map((lv) => [lv, orderSig(buildPage(types[id], lv, i + 1).html, sel)])));
  const CROSS = [['K-987', [2, 3]], ['K-987', [1]], ['K-996', [2, 3]], ['K-991', [2, 3], '[data-c3-item^="c2-"]']];
  const crossCache = {};
  for (const [id, lvs, sel] of CROSS) { if (!IDS.includes(id) || !types[id]) continue; const c = crossOf(id, lvs, sel); crossCache[id + lvs.join('')] = c; const of = orderFaults(id, c, lvs); of.slice(0, 3).forEach((x) => fails.push(x)); if (of.length) fails.push(`${id}: ${of.length} order faults across copies`); else pass++; }
  console.log(`pages: ${IDS.length} types x 3 levels x ${SEEDS}`);
  /* 6 */
  for (const id of GIDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, id + ': does not load'); continue; }
    if (!t.onlyLocales || !t.onlyLocales.includes('de') || !t.onlyLocales.includes('en')) ok(false, id + ': not English and German');
    for (const lv of [1, 2, 3]) { let n = 0; for (let v = 1; v <= SEEDS; v++) { const g = germanFaults(id, t, lv, v, deStr, li); if (g.length) { if (n < 2) fails.push(`${g[0]} (v${v})`); n++; } else pass++; } if (n) fails.push(`${id} L${lv}: ${n} German pages with faults`); }
  }
  console.log(`German: ${GIDS.length} types x 3 levels x ${SEEDS}`);

  /* 7 poisons: pages (kept self-consistent), bank, registry, tells, German */
  if (!NO_POISON) {
    const typeOf = (id) => types[id] || loadType(id);
    const PF = (id, lv, b) => pageFaults(id, typeOf(id).kitaMode, lv, b, { pos: {}, straight: {}, pat: {} });
    const edit = (b, fn) => { const $ = cheerio.load(b.html, null, false); fn($); return { ...b, html: $.html() }; };
    /** move the key of a closed item to another option (key and right box together) */
    const setRight = ($, sel) => {
      const it = $(sel).first(); if (!it.length) throw new Error('NO ITEM ' + sel);
      const o = it.find('[data-c3-opt]'); const labels = o.map((i, x) => $(x).attr('data-c3-opt')).get();
      const nk = labels.find((l) => l !== it.attr('data-c3-key')); if (!nk) throw new Error('NO OTHER OPTION ' + sel);
      o.each((i, x) => $(x).attr('data-c3-right', $(x).attr('data-c3-opt') === nk ? '1' : '0')); it.attr('data-c3-key', nk);
    };
    /** flip one box of a multi item (key and box together) */
    const flipMulti = ($, sel, at = 0) => { const it = $(sel).first(); if (!it.length) throw new Error('NO ITEM ' + sel); const o = it.find('[data-c3-opt]').eq(at); const r = o.attr('data-c3-right') === '1' ? '0' : '1'; o.attr('data-c3-right', r); const k = it.attr('data-c3-key'); it.attr('data-c3-key', k.slice(0, at) + r + k.slice(at + 1)); };
    const swapKeys = ($, sel) => { const c = $(sel); const a = c.eq(0).attr('data-c3-key'), b = c.eq(1).attr('data-c3-key'); if (!a || !b) throw new Error('NO PAIR ' + sel); c.eq(0).attr('data-c3-key', b); c.eq(1).attr('data-c3-key', a); };
    const extraEdit = (b, fn) => ({ ...b, extra: b.extra.map((p) => ({ ...p, bodyHtml: fn(p.bodyHtml) })) });
    const PP = (name, id, lv, fn, re, v = 1) => { const b = buildPage(typeOf(id), lv, v); clean(name + ' (control)', PF(id, lv, b)); let bad; try { bad = fn(b); } catch (e) { fails.push(`POISON BROKEN ${name}: ${e.message}`); return; } if (bad.html === b.html && JSON.stringify(bad.extra) === JSON.stringify(b.extra)) { fails.push(`POISON BROKEN ${name}: the page did not change`); return; } judge(name, PF(id, lv, bad), re); };
    PP('P1 a second right option', 'K-997', 1, (b) => edit(b, ($) => { $('[data-c3-item="p1"] [data-c3-right="0"]').first().attr('data-c3-right', '1'); }), /not one right option/);
    PP('P2 a basket miscounted', 'K-984', 1, (b) => edit(b, ($) => setRight($, '[data-c3-item="z1"]')), /erntedank: «Wie viele/);
    PP('P3 the fuller basket wrong', 'K-984', 3, (b) => edit(b, ($) => setRight($, '[data-c3-item="v1"]')), /erntedank: baskets/);
    PP('P4 two story cards swapped', 'K-985', 2, (b) => edit(b, ($) => swapKeys($, '.kd-cut[data-c3-item]')), /story's order/);
    PP('P5 an English word on the page', 'K-986', 1, (b) => ({ ...b, html: b.html.replace('</div>', '<span>Which lantern</span></div>') }), /English word/);
    PP('P6 a slot on a page that may not wait', 'K-987', 1, (b) => edit(b, ($) => { $('img[data-s1-art]').first().replaceWith('<div class="s1-slot" data-s1-slot="x">Zeichnung folgt: x</div>'); }), /drawing slot \(x\)/);
    PP('P7 no safety rule', 'K-998', 2, (b) => extraEdit(b, (h) => h.replace(/Sicherheit/g, 'Hinweis').replace(/Pilze schauen wir nur an/g, 'Pilze')), /safety rule/);
    PP('P8 the flames miscounted', 'K-988', 1, (b) => edit(b, ($) => setRight($, '[data-c3-item="a1"]')), /advent: \d+ flames/);
    PP('P9 one flame too few next Sunday', 'K-988', 3, (b) => edit(b, ($) => setRight($, '[data-c3-item="a1"]')), /advent: \d+ flames \(\+1/);
    PP('P10 the die and the flames apart', 'K-988', 2, (b) => edit(b, ($) => { const it = $('[data-c3-item="w1"]'); it.attr('data-c3-key', FL(Number(it.attr('data-c3-key')[0]) % 4 + 1)); }), /advent: a die of/);
    PP('P11 the biscuits miscounted', 'K-987', 3, (b) => edit(b, ($) => setRight($, '[data-c3-item="z1"]')), /backen: \d+ biscuits/);
    PP('P12 a wrong next lantern', 'K-986', 2, (b) => edit(b, ($) => setRight($, '[data-c3-item="l1"]')), /laternen: .* goes on with/);
    PP('P13 a wrong next egg mark', 'K-995', 1, (b) => edit(b, ($) => setRight($, '[data-c3-item="e1"]')), /ostereier: .* goes on with/);
    PP('P14 the wrong pair of eggs', 'K-995', 3, (b) => edit(b, ($) => { const it = $('[data-c3-item="g1"]'); const k = it.attr('data-c3-key').split(''); k[k.indexOf('1')] = '0'; k[k.indexOf('0') === -1 ? 0 : k.lastIndexOf('0')] = '1'; it.attr('data-c3-key', k.join('')); it.find('[data-c3-opt]').each((i, x) => $(x).attr('data-c3-right', k[i])); }), /ostereier: the eggs/);
    PP('P15 a boot without its partner', 'K-989', 2, (b) => edit(b, ($) => { const s = $('svg[data-s1-icon="stiefel-rechts"]'); s.eq(0).html(s.eq(1).html()); }), /partners/);
    PP('P16 the adults\' boot key wrong', 'K-989', 1, (b) => extraEdit(b, (h) => h.replace(/(Stiefel 1 links: rechts Nummer )(\d)/, (m, a, n) => a + (Number(n) % 3 + 1))), /adults' key gives boot 1/);
    PP('P17 a track on the wrong animal', 'K-990', 1, (b) => edit(b, ($) => { const it = $('[data-c3-item="s1"]'); it.attr('data-c3-key', it.attr('data-c3-key') === 'Hase' ? 'Vogel' : 'Hase'); }), /spuren: the track/);
    PP('P18 an animal card on the wrong picture', 'K-990', 2, (b) => edit(b, ($) => { const w = $('.s1-word').filter((i, x) => ['Fuchs', 'Katze', 'Hase', 'Vogel', 'Kind'].includes(norm($(x).text()))).first(); w.text(norm(w.text()) === 'Katze' ? 'Fuchs' : 'Katze'); }), /spuren: (the card|no card)/);
    PP('P19 a trail key wrong', 'K-990', 3, (b) => edit(b, ($) => { const it = $('[data-c3-item="w1"]'); it.attr('data-c3-key', it.attr('data-c3-key') === 'Baum' ? 'Haus' : 'Baum'); }), /trail 1 ends/);
    PP('P20 the dressing order wrong', 'K-991', 1, (b) => edit(b, ($) => swapKeys($, '[data-c3-item^="c1-"]')), /dressing order/);
    PP('P21 a cold-weather box wrong', 'K-991', 1, (b) => edit(b, ($) => flipMulti($, '[data-c3-item="k"]')), /cold-weather/);
    PP('P22 the mask key on a copy half (shapes)', 'K-992', 2, (b) => edit(b, ($) => setRight($, '[data-c3-item="h1"]')), /mirror half/);
    PP('P23 the mask key on a copy half (grid)', 'K-992', 3, (b) => edit(b, ($) => setRight($, '[data-c3-item="h1"]')), /mirror half/);
    PP('P24 the mask key on a copy half (colours)', 'K-992', 1, (b) => edit(b, ($) => setRight($, '[data-c3-item="h1"]')), /mirror half/);
    PP('P25 a Fasching box flipped', 'K-993', 2, (b) => edit(b, ($) => flipMulti($, '[data-c3-item="p"]')), /fasching: the boxes/);
    PP('P26 the heard word on another picture', 'K-993', 1, (b) => edit(b, ($) => setRight($, '[data-c3-item="h1"]')), /fasching: the row asks/);
    PP('P27 a Fasching card wrongly named', 'K-993', 1, (b) => edit(b, ($) => { const c = $('.kd-cut .kd-cap').first(); c.text(norm(c.text()) === 'die Krone' ? 'der Clown' : 'die Krone'); }), /fasching: the card/);
    PP('P28 a sort row in the wrong column', 'K-994', 2, (b) => edit(b, ($) => setRight($, '[data-c3-item="r1"]')), /feuerwehr: .* belongs to/);
    PP('P29 a fire-brigade box flipped', 'K-994', 1, (b) => edit(b, ($) => flipMulti($, '[data-c3-item="f"]')), /feuerwehr: the boxes/);
    PP('P30 the butterfly circle wrong', 'K-996', 2, (b) => edit(b, ($) => swapKeys($, '.kd-cut[data-c3-item]')), /story's order/);
    PP('P31 the caterpillar eats bread', 'K-996', 3, (b) => edit(b, ($) => setRight($, '[data-c3-item="f1"]')), /raupe: the right food/);
    PP('P32 the wrong child seen better', 'K-997', 1, (b) => edit(b, ($) => setRight($, '[data-c3-item="p1"]')), /gesehen: /);
    PP('P33 a be-seen box flipped', 'K-997', 2, (b) => edit(b, ($) => flipMulti($, '[data-c3-item="h"]')), /gesehen: the boxes/);
    PP('P34 a picture twice on the bingo card', 'K-998', 2, (b) => edit(b, ($) => { const ims = $('img[data-c3-pic],img[data-s1-art]'); ims.last().replaceWith($.html(ims.first())); }), /twice/);
    PP('P36 «1 Punkte» in the boot key', 'K-989', 3, (b) => extraEdit(b, (h) => h.replace(/\d+ (Punkte|Herzen|Sterne)/, '1 $1')), /1 Punkte/);
    PP('P35 the custom left off a Fest page', 'K-989', 1, (b) => extraEdit(b, (h) => h.replace(/>Nikolaus</g, '>Hinweis<').replace(/Nikolaus:/g, 'Hinweis:')), /custom/);
    PP('P36 a baking card on the wrong picture', 'K-987', 2, (b) => edit(b, ($) => { const caps = $('.kd-cut .kd-cap'); const a = caps.eq(0).text(), c = caps.eq(1).text(); caps.eq(0).text(c); caps.eq(1).text(a); }), /the card «/);
    // bank, registry, tells, German
    { const B = JSON.parse(JSON.stringify(B0)); clean('PB0 bank control', bankFaults(B)); B.ERNTE[0].many = 'Apfels'; judge('PB1 a wrong plural', bankFaults(B), /fact: Apfel/); }
    { const B = JSON.parse(JSON.stringify(B0)); B.FEUERWEHR[0].f.pic = 'vehicles/fire_truck'; judge('PB2 a forbidden picture', bankFaults(B), /forbids/); }
    { const B = JSON.parse(JSON.stringify(B0)); B.BACKEN = [B.BACKEN[1], B.BACKEN[0]].concat(B.BACKEN.slice(2)); judge('PB3 the baking order', bankFaults(B), /order of baking/); }
    { const B = JSON.parse(JSON.stringify(B0)); B.HILFT[3].right = true; judge('PB4 sunglasses help to be seen', bankFaults(B), /helps to be seen/); }
    { const B = JSON.parse(JSON.stringify(B0)); B.WALD[1].f = { slot: 'x', de: 'x' }; judge('PB5 a slot in the forest', bankFaults(B), /drawing slot/); }
    { const B = JSON.parse(JSON.stringify(B0)); B.KETTEN[3][0] = ['unterhemd', 'jacke', 'pullover', 'handschuhe']; judge('PB6 a jacket under the jumper', bankFaults(B), /the chain/); }
    { const B = JSON.parse(JSON.stringify(B0)); B.SICHT_PAARE[0] = ['dunkel', 'hell']; judge('PB7 dark clothes seen better', bankFaults(B), /seen better/); }
    { const B = JSON.parse(JSON.stringify(B0)); B.ERNTE[1].f.pic = 'fruits/nopicture'; judge('PB8 a picture that does not exist', bankFaults(B), /does not exist/); }
    { const d = JSON.parse(JSON.stringify(deStr)); clean('PR0 registry control', registryFaults('K-984', typeOf('K-984'), d, enStr, li)); d['K-984'].title = d['K-871'].title; judge('PR1 a German title twice', registryFaults('K-984', typeOf('K-984'), d, enStr, li), /not unique/); }
    { const l = JSON.parse(JSON.stringify(li)); l['K-985'][2].de = l['K-985'][1].de; judge('PR2 two levels with one instruction', registryFaults('K-985', typeOf('K-985'), deStr, enStr, l), /not different/); }
    { const tt = { ...typeOf('K-986'), onlyLocales: ['de', 'en'] }; judge('PR3 not German only', registryFaults('K-986', tt, deStr, enStr, li), /not German only/); }
    { const d = JSON.parse(JSON.stringify(deStr)); d['K-987'].title = 'x'.repeat(71); judge('PR4 a title over 70', registryFaults('K-987', typeOf('K-987'), d, enStr, li), /over 70/); }
    { clean('PT0 tells control', tellFaults({ pos: { 'x1|3': Array.from({ length: 400 }, (_, i) => i % 3) }, straight: { 's|4': Array.from({ length: 100 }, (_, i) => (i % 4 ? 0 : 1)) }, pat: { o: Array.from({ length: 100 }, (_, i) => (i % 2 ? '213' : '312')) } }));
      judge('PT1 the right option mostly first', tellFaults({ pos: { 'x1|3': Array.from({ length: 400 }, (_, i) => (i % 5 ? 0 : 1)) }, straight: {}, pat: {} }), /place 1/);
      judge('PT2 a line straight across', tellFaults({ pos: {}, straight: { 's1|4': Array.from({ length: 100 }, (_, i) => (i % 2)) }, pat: {} }), /straight across/);
      judge('PT3 one order on most copies', tellFaults({ pos: {}, straight: {}, pat: { o: Array.from({ length: 100 }, (_, i) => (i % 10 ? '213' : '312')) } }), /same pattern/); }
    { const t = loadType('K-871'); clean('PG0 German control', germanFaults('K-871', t, 2, 1, deStr, li));
      const wrap = (fn) => ({ ...t, build: (o, c) => { const b = t.build(o, c); return String(o.locale).startsWith('de') ? fn(b) : b; } });
      judge('PG1 an English word on a German page', germanFaults('K-871', wrap((b) => ({ ...b, bodyHtml: b.bodyHtml.replace('</div>', '<span>the bin</span></div>') })), 2, 1, deStr, li), /English word/);
      judge('PG2 a German page that refuses', germanFaults('K-871', { ...t, build: (o, c) => { if (String(o.locale).startsWith('de')) throw new Error('no German'); return t.build(o, c); } }, 2, 1, deStr, li), /refuses/);
      const sents = [...englishSentences(buildPage(t, 2, 1, 'en'))]; const sent = sents.find((s) => !ENGLISH.test(s)) || sents[0];
      judge('PG3 an English sentence on a German page', germanFaults('K-871', wrap((b) => ({ ...b, bodyHtml: b.bodyHtml.replace('</div>', `<span>${sent}</span></div>`) })), 2, 1, deStr, li), /English sentence|English word/);
      const l = JSON.parse(JSON.stringify(li)); delete l['K-871'][2].de; judge('PG4 no German level instruction', germanFaults('K-871', t, 2, 1, deStr, l), /no German level instruction/); }
  }

  if (!NO_POISON) {
    const typeOf = (id) => types[id] || loadType(id);
    const PF = (id, lv, b) => pageFaults(id, typeOf(id).kitaMode, lv, b, { pos: {}, straight: {}, pat: {} });
    const edit = (b, fn) => { const $ = cheerio.load(b.html, null, false); fn($); return { ...b, html: $.html() }; };
    const PN = (name, id, lv, v, fn, re) => { const b = buildPage(typeOf(id), lv, v); clean(name + ' (control)', PF(id, lv, b)); let bad; try { bad = fn(b); } catch (e) { fails.push(`POISON BROKEN ${name}: ${e.message}`); return; } judge(name, PF(id, lv, bad), re); };
    /** every row's right box moved to the first option (key and box together) */
    const allFirst = ($, sel) => $(sel).each((i, it) => { const o = $(it).find('[data-c3-opt]'); const nk = o.first().attr('data-c3-opt'); o.each((j, x) => $(x).attr('data-c3-right', j === 0 ? '1' : '0')); $(it).attr('data-c3-key', nk); });
    /** every row's right box set to one answer value (key and box together) */
    const allValue = ($, sel, v) => $(sel).each((i, it) => { const o = $(it).find('[data-c3-opt]'); o.each((j, x) => $(x).attr('data-c3-right', $(x).attr('data-c3-opt') === v ? '1' : '0')); $(it).attr('data-c3-key', v); });
    PN('PN1 the right lantern in the same place in every row', 'K-986', 2, 1, (b) => edit(b, ($) => allFirst($, '[data-c3-item^="l"]')), /laternen: the right box is at place 1 in every row/);
    PN('PN2 level 1 never right on the left', 'K-986', 1, 1, (b) => edit(b, ($) => $('[data-c3-item^="l"]').each((i, it) => { const o = $(it).find('[data-c3-opt]'); const nk = o.last().attr('data-c3-opt'); o.each((j, x) => $(x).attr('data-c3-right', j === o.length - 1 ? '1' : '0')); $(it).attr('data-c3-key', nk); })), /laternen: level 1 has no right box on the left and on the right/);
    PN('PN3 one lantern the answer of three rows', 'K-986', 2, 1, (b) => edit(b, ($) => allValue($, '[data-c3-item^="l"]', 'rote Kugel')), /laternen: «rote Kugel» is the answer of 3 rows/);
    PN('PN4 the right egg in the same place in every row', 'K-995', 2, 1, (b) => edit(b, ($) => allFirst($, '[data-c3-item^="e"]')), /ostereier: the right box is at place 1 in every row/);
    PN('PN5 a lantern row that starts inside a run', 'K-986', 3, 1, (b) => edit(b, ($) => { const row = $('[data-c3-item^="l"]').filter((i, it) => { const s = $(it).parent().children().first().find('svg[data-s1-icon^="laterne-"]').map((j, x) => $(x).attr('data-s1-icon')).get(); return (nextOf(s) || {}).p === 4; }).first(); if (!row.length) throw new Error('NO AABB ROW'); row.parent().children().first().children().first().remove(); }), /laternen: the row .* starts inside a run/);
    PN('PN6 an egg row that starts inside a run', 'K-995', 2, 1, (b) => edit(b, ($) => { const it = $('[data-c3-item^="e"]').filter((i, x) => { const n = $(x).parent().find('svg[data-s1-icon^="osterei-"]').attr('data-s1-icon').replace('osterei-', '').split('.').filter((y) => y !== 'leer'); const nx = nextOf(n); return nx && nx.p === 3 && n[0] === n[1]; }).first(); if (!it.length) throw new Error('NO AAB ROW'); const svg = it.parent().find('svg[data-s1-icon^="osterei-"]').first(); const n = svg.attr('data-s1-icon').replace('osterei-', '').split('.'); svg.attr('data-s1-icon', 'osterei-' + n.slice(1).concat([n[1]]).join('.')); }), /ostereier: the row .* starts inside a run/);
    PN('PN7 a lying egg band again', 'K-995', 1, 1, (b) => edit(b, ($) => $('svg[data-s1-icon^="osterei-"]').first().attr('viewBox', '0 0 300 120')), /ostereier: the eggs are not a row of upright eggs/);
    PN('PN8 the adults name a track the page does not print', 'K-990', 1, 1, (b) => ({ ...b, extra: b.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace('Kind: ein Stiefel mit Rillen.', 'Kind: ein Stiefel mit Rillen. Reh: zwei spitze Hufhälften.') })) }), /spuren: the adults' page names the tracks/);
    PN('PN9 moss on the counting level', 'K-998', 3, 1, (b) => edit(b, ($) => { const x = $('img[data-c3-pic],img[data-s1-art]').first(); x.removeAttr('data-c3-pic'); x.attr('data-s1-art', 'mossa'); }), /wald: .* cannot be counted/);
    PN('PN10 the Feuerlöscher on a sorting level', 'K-994', 2, 1, (b) => edit(b, ($) => { const it = $('[data-c3-item^="r"]').filter((i, x) => $(x).attr('data-c3-key') === 'Feuerwehrmann').first(); if (!it.length) throw new Error('NO FIRE ROW'); it.find('[data-c3-pic],[data-s1-icon]').first().attr('data-c3-pic', 'around the house/fire_extinguisher'); }), /Feuerlöscher on a sorting level/);
    PN('PN11 two lantern rows the same', 'K-986', 1, 1, (b) => edit(b, ($) => { const rows = $('[data-c3-item^="l"]'); rows.eq(2).parent().children().first().html(rows.eq(1).parent().children().first().html()); }), /laternen: two rows of the page are the same/);
    {
      const real = crossCache['K-98723'] || crossOf('K-987', [2, 3]);
      clean('PO0 card order control', orderFaults('K-987', real, [2, 3]));
      judge('PO1 level 3 prints the order of level 2', orderFaults('K-987', real.map((c, i) => (i === 0 ? { 2: c[2], 3: c[2] } : c)), [2, 3]), /print the same order/);
      judge('PO2 two copies with the first card in one place', orderFaults('K-987', real.map((c, i) => (i === 1 ? { ...c, 2: real[0][2] } : c)), [2, 3]), /put the first card in the same place/);
      const feet = crossCache['K-99123'] || crossOf('K-991', [2, 3], '[data-c3-item^="c2-"]');
      clean('PO3 foot order control', orderFaults('K-991', feet, [2, 3]));
      judge('PO4 the socks first on two copies in a row', orderFaults('K-991', feet.map((c, i) => (i === 1 ? { ...c, 3: feet[0][3] } : c)), [2, 3]), /put the first card in the same place/);
    }
    {
      const t = loadType('K-885'); const b = buildPage(t, 3, 1, 'de');
      clean('PK0 K-885 sizes control (L3)', k885Faults(b.html)); clean('PK0b K-885 sizes control (L2)', k885Faults(buildPage(t, 2, 1, 'de').html));
      judge('PK1 a pair drawn in two sizes', k885Faults(b.html.replace(/(data-c3-pic="[^"]+"[^>]*style="width:)(\d+)px;height:(\d+)px;/, (x, a, n) => `${a}${Number(n) + 40}px;height:${Number(n) + 40}px;`)), /K-885: pair 1 is drawn/);
      const at = b.html.indexOf('data-c3-item="o1"'), cut = b.html.lastIndexOf('data-c3-pic=', at);
      judge('PK2 the three to order in three sizes', k885Faults(b.html.slice(0, cut) + b.html.slice(cut).replace(/style="width:(\d+)px;height:(\d+)px;/, (x, n) => `style="width:${Number(n) + 30}px;height:${Number(n) + 30}px;`)), /K-885: the three to put in order/);
      judge('PK3 the English size rule back on the page', k885Faults(b.html.replace('data-c3-item="h1"', 'data-tx6-rank="1" data-c3-item="h1"')), /English rule/);
      const b6 = buildPage(loadType('K-886'), 2, 1, 'de');
      clean('PK4 K-886 control', madeGermanFaults('K-886', 2, 1, b6));
      judge('PK5 the lunchbox back on K-886', madeGermanFaults('K-886', 2, 1, { ...b6, html: b6.html + '<img data-c3-pic="classroom/lunchbox">' }), /lunchbox/);
      const b9 = buildPage(loadType('K-879'), 3, 2, 'de');
      clean('PK6 K-879 control', madeGermanFaults('K-879', 3, 2, b9));
      judge('PK7 K-879 copy 2 asks first', madeGermanFaults('K-879', 3, 2, { ...b9, meta: { ...b9.meta, end: ['?', '.'] } }), /K-879: copy 2 starts/);
    }
  }

  /* 5. render (and the render poisons) */
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-de-kita');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const pg = await browser.newPage();
    let rendered = 0;
    try {
      const list = IDS.map((id) => [id, types[id]]).concat(GIDS.map((id) => [id, loadType(id)]));
      for (const [id, t] of list) {
        if (!t) continue;
        for (const lv of [1, 2, 3]) for (const v of heavy[`${id}|${lv}`] || [1, 2]) {
          const strs = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de');
          ok(strs.source === 'locale', `${id}: the German strings are not in strings.de.json`);
          const base = `${id}-d${lv}-v${v}`;
          let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings: strs, variant: v, page: pg, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
          rendered++;
          const q = [].concat(r.qa.lints || [], r.qa.verify || []).map((x) => (typeof x === 'string' ? x : JSON.stringify(x)))
            .filter((x) => { const m = /a drawing slot is still a placeholder \(([^)]+)\)/.exec(x); return !(m && WAITS[id] && WAITS[id].has(m[1])); });
          q.push(...(await pg.evaluate(CLIPPED)).map((x) => `text does not fit its box: "${x}"`));
          q.slice(0, 4).forEach((x) => ok(false, `${base}: ${x}`)); if (!q.length) pass++;
          for (const fl of fs.readdirSync(OUTD)) if (fl.startsWith(base)) fs.unlinkSync(path.join(OUTD, fl));
        }
      }
      console.log(`render: ${rendered} pages`);
      if (!NO_POISON) {
        const t = types['K-984'] || loadType('K-984'); const strs = withLevelInstruction(resolveStrings('K-984', 'de', t), 'K-984', 2, 'de');
        await renderInstance({ type: t, theme: null, difficulty: 2, locale: 'de', strings: strs, variant: 1, page: pg, outDir: OUTD, baseName: 'poison' });
        const base = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const reset = () => pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, base);
        const vfy = async () => t.verify(pg);
        clean('PRN0 the rendered K-984 L2 page', await vfy());
        const PR = async (name, fn, re) => { await reset(); await pg.evaluate(fn); judge(name, await vfy(), re); };
        await PR('PRN1 the page stack too tall', () => { const r = document.querySelector('[data-dk]'); const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:240px;width:100px;flex:none;background:#ccc'; r.appendChild(d); }, /stack|below the body|footer/);
        await PR('PRN2 a picture 30 px wide', () => { const i = document.querySelector('img.ws-icon'); i.style.width = '30px'; i.style.height = '30px'; }, /30 px/);
        await PR('PRN3 two right options in the rendered page', () => { const o = document.querySelector('[data-c3-opt][data-c3-right="0"]'); o.setAttribute('data-c3-right', '1'); }, /right/);
        { await reset(); await pg.evaluate(() => { const o = document.querySelector('[data-c3-opt]'); o.style.width = '40px'; o.style.overflow = 'hidden'; o.style.whiteSpace = 'nowrap'; o.textContent = 'Kartoffelkiste Kartoffelkiste'; }); judge('PRN5 a choice chip whose text is cut off', (await pg.evaluate(CLIPPED)).map((x) => 'text does not fit its box: ' + x), /does not fit/); }
        await PR('PRN4 a slot left on the page', () => { const im = document.querySelector('img.ws-icon'); const s = document.createElement('div'); s.className = 's1-slot'; s.setAttribute('data-s1-slot', 'x'); s.style.cssText = 'width:60px;height:60px'; s.textContent = 'Zeichnung folgt: x'; im.replaceWith(s); }, /slot|placeholder/i);
        for (const fl of fs.readdirSync(OUTD)) if (fl.startsWith('poison')) fs.unlinkSync(path.join(OUTD, fl));
      }
    } finally { await browser.close(); }
  }
  if (!NO_POISON) console.log(`poisons: ${killed}/${poisons} killed; controls: ${cleanN}/${controls} clean`);
  console.log(`\n${pass} passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  const SHOW = Number(opt('show', 40));
  if (fails.length) { console.log(fails.slice(0, SHOW).map((x) => '  FAIL ' + x.slice(0, 230)).join('\n')); if (fails.length > SHOW) console.log(`  … ${fails.length - SHOW} more`); }
  process.exit(fails.length ? 1 : 0);
})();

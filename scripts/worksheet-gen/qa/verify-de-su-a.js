#!/usr/bin/env node
/**
 * verify-de-su-a.js — the gate of Batch DE-SU-A (German Vorschule Sachthemen, Daily Teaching System, 2026-12-16):
 * the eighteen new German Vorschule pages K-960 … K-977 (types/_shared/su-de-k*.js, data/sach/su-de-k.js) and the
 * Vorschule pages made German (types/_shared/su-de-k-german.js, data/sach/su-de-k-german.js, su-de-k-banks.js).
 *
 *   node qa/verify-de-su-a.js [--seeds=400] [--no-render] [--no-poison] [--only=K-960,...]
 *
 *   1 registry  18 types, German only (an English page is refused), kindergarten band, title <= 70 and unique among the
 *               German titles, a German and an English instruction per level, three different level instructions,
 *               copies 1 and 2 differ
 *   2 bank      every library picture exists, is colour, is not refused or retired, is none of the pictures the brief
 *               forbids; every page drawing { art } is installed; every fact of the bank against the GATE'S OWN table
 *               (written here, never read from the bank)
 *   3 pages     SEEDS pages a level: every item has a key; an item with options has ONE right option (or the multi key
 *               names every box) and it is the key; every key against the gate's facts and what it reads OFF THE PAGE
 *               (the marbles in a boat, the dots of a vote, the lamp and the shadow of a scene, the order of steps);
 *               no slot, no placeholder, no English word; a page for the adults with the key, and the safety rule on
 *               the pages of an experiment or an outing
 *   4 tells     over the SEEDS pages of a level: the right option's place, a match line straight across, the right
 *               option the longest, the same key pattern on most copies; threshold max(0.12, 3.5*sqrt(p(1-p)/n))
 *   5 render    copies 1 and 2 and the heaviest page of each level through the real print pipeline: every lint and
 *               the type's own verify (stack 620-740, fit, pictures >= 48 px, one right option)
 *   6 German    every type made German: SEEDS German pages a level build (no refusal), carry the German mark and no
 *               English word; a German title <= 70 and a German instruction per level
 *   6b foreign   (fix pass 2026-12-16) no German page of these 84 types prints a word of the source-language (en / sv)
 *                text of the same key: qa/de-su-a-foreign.js, on every 10th page and the first 40 of each level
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
const B0 = require(path.join(WG, 'data', 'sach', 'su-de-k.js'));
const GERMAN = require(path.join(WG, 'data', 'sach', 'su-de-k-german.js')).GERMAN;
const FOREIGN = require(path.join(WG, 'qa', 'de-su-a-foreign.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const ALL = Array.from({ length: 18 }, (_, i) => 'K-' + (960 + i));
const IDS = ONLY.length ? ALL.filter((x) => ONLY.includes(x)) : ALL;
const GIDS = ONLY.length ? Object.keys(GERMAN).filter((x) => ONLY.includes(x)) : Object.keys(GERMAN);

let pass = 0; const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const norm = (s) => String(s).replace(/­/g, '').replace(/[\s⁠]+/g, ' ').trim();
const THR = (p, n) => Math.max(0.12, 3.5 * Math.sqrt((p * (1 - p)) / Math.max(1, n)));
const ENGLISH = /\b(the|and|you|your|draw|circle|colou?r|write|match|check|trace|count|look|which|what|how|many|picture|yes|with|this|that|are|they|them|grown-?ups?|teacher|answer key)\b/i;
const FORBIDDEN = new Set(['vehicles/fire_truck', 'pets/hamster', 'pets/gerbil']);
/** modes whose page is an experiment or an outing: the adults' page carries a safety rule */
const SAFETY = new Set(['schatten', 'notruf', 'saeen', 'krabbel', 'boot', 'strom', 'reparieren', 'schulweg', 'achtsam']);

/* ================================================================ the gate's own facts */
const ANY = (...xs) => new Set(xs);
/** [word on the card or picture token] -> the keys that are right for it (a set: the level-1 and level-2 wordings) */
const FACT = {
  regeln: {}, // the rules: GOOD / BAD sentences below
  helfer: { 'Der Stuhl wackelt. Er ist kaputt.': ANY('Hausmeister'), 'Die Lampe im Flur geht nicht mehr.': ANY('Hausmeister'), 'Ich bin hingefallen. Mein Knie tut weh.': ANY('Erzieherin'), 'Ich finde meine Trinkflasche nicht.': ANY('Erzieherin'), 'Wer kocht heute das Mittagessen?': ANY('Koch'), 'Eine neue Familie möchte die Kita ansehen.': ANY('Kita-Leitung') },
  baum: { bluetenbaum: ANY('Frühling'), 'tree/oak': ANY('Sommer'), 'miscellaneous/autumn': ANY('Herbst'), 'kahler-baum': ANY('Winter') },
  winter: { 'Eichhörnchen': ANY('sammelt Vorräte'), 'Igel': ANY('hält Winterschlaf'), 'Fledermaus': ANY('hält Winterschlaf'), 'Storch': ANY('fliegt in den Süden'), 'Schwalbe': ANY('fliegt in den Süden') },
  ernte: Object.assign({}, ...['Apfel', 'Birne', 'Pflaume', 'Walnüsse'].map((w) => ({ [w]: ANY('am Baum') })), ...['Kartoffel', 'Möhre', 'Zwiebel', 'Radieschen'].map((w) => ({ [w]: ANY('in der Erde') })), ...['Weizen', 'Hafer', 'Mais'].map((w) => ({ [w]: ANY('Getreide vom Feld') }))),
  feste: { martinslaterne: ANY('Sankt Martin'), 'tree/fir': ANY('Weihnachten'), 'easter/egg': ANY('Ostern'), faschingsmaske: ANY('Fasching'), chanukkia: ANY('Chanukka'), zuckerfest: ANY('Zuckerfest'), geburtstagstorte: ANY('Geburtstag'), neujahr: ANY('Silvester') },
  essen: { Gabel: ANY('links'), Messer: ANY('rechts'), Teller: ANY('in der Mitte'), Becher: ANY('oben rechts') },
  notruf: { 'Der Vorhang brennt.': ANY('Notfall'), 'Ein Mensch liegt am Boden und bewegt sich nicht.': ANY('Notfall'), 'Aus dem Fenster vom Nachbarhaus kommt dicker Rauch.': ANY('Notfall'), 'Ich habe mir den Kopf gestoßen. Es tut ein bisschen weh.': ANY('kein Notfall'), 'Ein Kind nimmt mir den Ball weg.': ANY('kein Notfall'), 'Mein Knie blutet ein bisschen.': ANY('kein Notfall'), 'Ich habe Nasenbluten.': ANY('kein Notfall') },
  krabbel: { Regenwurm: ANY('keine Beine'), Schnecke: ANY('keine Beine'), Nacktschnecke: ANY('keine Beine'), 'Käfer': ANY('Beine', '6 Beine'), Ameise: ANY('Beine', '6 Beine'), Spinne: ANY('Beine', '8 Beine') },
  strom: Object.assign({}, ...['Toaster', 'Kühlschrank', 'Waschmaschine', 'Wasserkocher'].map((w) => ({ [w]: ANY('Strom', 'Steckdose') })), ...['Fernseher', 'Tablet', 'Staubsauger'].map((w) => ({ [w]: ANY('Strom') })), { Taschenlampe: ANY('Strom', 'Batterie'), Fernbedienung: ANY('Strom', 'Batterie') }, ...['Schere', 'Löffel', 'Buch', 'Teddy', 'Besen', 'Gießkanne', 'Bausteine', 'Stifte'].map((w) => ({ [w]: ANY('ohne') }))),
  reparieren: { 'Der Teddy hat ein Loch.': ANY('Nadel und Faden'), 'Das Kleid der Puppe hat einen Riss.': ANY('Nadel und Faden'), 'Eine Seite im Buch ist eingerissen.': ANY('Klebefilm'), 'Der Reifen hat keine Luft mehr.': ANY('Luftpumpe'), 'Am Stuhl ist eine Schraube locker.': ANY('Schraubenzieher') },
  schulweg: { 'Ich gehe am Zebrastreifen über die Straße.': ANY('ja'), 'Ich gehe an der Ampel bei Grün über die Straße.': ANY('ja'), 'Ich gehe zwischen parkenden Autos über die Straße.': ANY('nein'), 'Ich gehe in einer Kurve über die Straße.': ANY('nein'), 'Ich gehe direkt vor einem haltenden Bus über die Straße.': ANY('nein') },
};
/** the right and the wrong behaviour sentences (rules, animals) */
const GOOD = new Set(['Ich höre zu, wenn ein Kind erzählt.', 'Nach dem Spielen räume ich die Bausteine weg.', 'Ich bleibe am Tisch sitzen, bis ich fertig bin.', 'Vor dem Essen wasche ich mir die Hände.', 'An der Rutsche warte ich, bis ich dran bin.', 'Ich teile die Stifte mit den anderen.',
  'Ich schaue sie vorsichtig an und setze sie zurück.', 'Ich lasse ihn auf meiner Hand krabbeln und wegfliegen.', 'Ich bleibe weit weg und schaue leise zu.', 'Ich lege ihn zurück auf die feuchte Erde.', 'Ich gebe ihm frisches Wasser und Heu.', 'Ich streichle sie sanft, wenn sie zu mir kommt.',
  'so viel wie eine Erbse']);
const BAD = new Set(['Ich rufe dazwischen, wenn ein Kind erzählt.', 'Ich werfe mit den Bausteinen.', 'Ich nehme einem anderen Kind das Brot vom Teller.', 'Ich spritze die anderen Kinder nass.', 'Ich schubse ein Kind, damit ich zuerst rutschen kann.', 'Ich nehme alle Stifte für mich.',
  'Ich stecke sie in meine Hosentasche und nehme sie mit.', 'Ich halte ihn ganz fest in der Faust.', 'Ich renne schnell hin und will ihn mit den Händen fangen.', 'Ich lege ihn in die Sonne auf den Weg.', 'Ich trage es herum, auch wenn es zappelt.', 'Ich ziehe sie am Schwanz.',
  'Ich lege sie auf den heißen Weg in die Sonne.', 'Ich setze ihn in ein Glas und mache den Deckel zu.', 'Ich klatsche laut in die Hände, damit er erschrickt.', 'Ich lege ihn in einen Becher ohne Erde.', 'Ich gebe ihm Schokolade und Bonbons.', 'Ich halte sie fest, wenn sie weglaufen will.',
  'die ganze Bürste voll']);
/** the multi-pick boxes: right / not right */
const PICK = { Apfel: 1, 'Möhre': 1, 'Käse': 1, Gurke: 1, Bonbon: 0, Lutscher: 0, Schokolade: 0, Cola: 0, Wasser: 1, Erde: 1, Bonbons: 0, 'ein Spielzeugauto': 0,
  'Eichhörnchen': 1, Igel: 1, Fledermaus: 1, Storch: 0, Schwalbe: 0 };
/** refused pictures a page of this batch may show, and why (the refusal list guards pages that NAME a picture by another word) */
const REFUSAL_OK = { 'classroom/scissors': 'named Schere: one pair of scissors is what the German word names', 'miscellaneous/autumn': 'named Baum im Herbst and matched to the season: the picture is a tree in autumn colours' };
/** the steps in their true order (a page may show the last three of them) */
const ORDER = {
  zaehne: ['Zahnpasta auf die Bürste', 'Zähne putzen', 'ausspucken', 'Bürste ausspülen, in den Becher stellen'],
  essen: ['Hände waschen', 'Brot auf den Teller legen', 'Butter darauf streichen', 'Käse darauf legen'],
  saeen: ['ein Loch machen', 'den Samen hineinlegen', 'mit Erde zudecken', 'gießen'],
  schulweg: ['am Bordstein stehen bleiben', 'nach links schauen', 'nach rechts schauen', 'noch einmal nach links schauen'],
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
function bankFaults(B) {
  const f = [];
  const walk = (x, where) => {
    if (Array.isArray(x)) return x.forEach((y, i) => walk(y, `${where}[${i}]`));
    if (!x || typeof x !== 'object') return;
    if (x.pic) f.push(...picFaults(x.pic, where));
    if (x.art) { let u = ''; try { u = CA.pageArtUri('sachunterricht', x.art); } catch (e) { u = ''; } if (!u) f.push(`${where}: the page drawing ${x.art} is not installed`); }
    if (x.slot) f.push(`${where}: a drawing slot (${x.slot})`);
    for (const [k, v] of Object.entries(x)) if (k !== 'f' || typeof v === 'object') walk(v, `${where}.${k}`);
  };
  for (const [k, v] of Object.entries(B)) if (k !== 'LINES') walk(v, k);
  const fact = (cond, msg) => { if (!cond) f.push('fact: ' + msg); };
  const legs = { 0: 'keine Beine', 1: '6 Beine', 2: '8 Beine' };
  for (const x of B.KRABBEL) fact(FACT.krabbel[x.f.de] && FACT.krabbel[x.f.de].has(legs[x.beine]), `${x.f.de} has ${legs[x.beine]} in the bank`);
  for (const x of B.STROM) fact(FACT.strom[x.f.de] && FACT.strom[x.f.de].has(x.strom ? 'Strom' : 'ohne') && (!x.quelle || FACT.strom[x.f.de].has(x.quelle)), `${x.f.de}: electricity ${x.strom} ${x.quelle || ''} in the bank`);
  for (const x of B.WINTER_TIERE) fact(FACT.winter[x.f.de] && FACT.winter[x.f.de].has(B.WINTER_TUN[x.tut].de), `${x.f.de} ${B.WINTER_TUN[x.tut].de} in the bank`);
  for (const x of B.ERNTE) fact(FACT.ernte[x.f.de] && FACT.ernte[x.f.de].has(B.ERNTE_ORT[x.ort]), `${x.f.de} grows ${B.ERNTE_ORT[x.ort]} in the bank`);
  for (const x of B.FESTE) fact(FACT.feste[x.f.pic || x.f.art || x.f.svg] && FACT.feste[x.f.pic || x.f.art || x.f.svg].has(x.fest), `${x.f.pic || x.f.art} belongs to ${x.fest} in the bank`);
  for (const x of B.BAUM_ZEIT) fact(FACT.baum[x.f.pic || x.f.art || x.f.svg] && FACT.baum[x.f.pic || x.f.art || x.f.svg].has(x.zeit), `${x.f.pic || x.f.svg} is ${x.zeit} in the bank`);
  for (const x of B.PROBLEME) fact(FACT.helfer[x.de] && FACT.helfer[x.de].has(B.HELFER[x.wer].de), `«${x.de}» goes to ${B.HELFER[x.wer].de} in the bank`);
  for (const x of B.NOT) fact(FACT.notruf[x.de] && FACT.notruf[x.de].has(x.notruf ? 'Notfall' : 'kein Notfall'), `«${x.de}» notruf ${x.notruf} in the bank`);
  for (const x of B.KAPUTT) fact(FACT.reparieren[x.de] && FACT.reparieren[x.de].has(B.WERKZEUG[x.mit].de), `«${x.de}» is mended with ${B.WERKZEUG[x.mit].de} in the bank`);
  for (const x of B.STELLEN) fact(FACT.schulweg[`Ich gehe ${x.de} über die Straße.`] && FACT.schulweg[`Ich gehe ${x.de} über die Straße.`].has(x.sicher ? 'ja' : 'nein'), `${x.de} safe ${x.sicher} in the bank`);
  for (const x of B.PLATZ) fact(FACT.essen[x.f.de] && FACT.essen[x.f.de].has(B.PLATZ_WORT[x.wo]), `${x.f.de} lies ${B.PLATZ_WORT[x.wo]} in the bank`);
  for (const x of B.REGELN) fact(GOOD.has(x.ok) && BAD.has(x.stopp), `the rule «${x.ok}» / «${x.stopp}» in the bank`);
  for (const x of B.ACHTSAM) fact(GOOD.has(x.gut) && BAD.has(x.schlecht) && BAD.has(x.schlecht2), `the animal «${x.gut}» / «${x.schlecht}» in the bank`);
  for (const x of B.SNACK_GUT) fact(PICK[x.de] === 1, `${x.de} good for the teeth in the bank`);
  for (const x of B.SNACK_SCHLECHT) fact(PICK[x.de] === 0, `${x.de} bad for the teeth in the bank`);
  for (const x of B.SAAT_BRAUCHT) fact(PICK[x.de] === (x.ja ? 1 : 0), `the seed needs ${x.de}: ${x.ja} in the bank`);
  fact(JSON.stringify(B.ZAHN_SCHRITTE.map((x) => x.de)) === JSON.stringify(ORDER.zaehne), 'the order of brushing teeth in the bank');
  fact(JSON.stringify(B.BROT_SCHRITTE.map((x) => x.de)) === JSON.stringify(ORDER.essen), 'the order of making a sandwich in the bank');
  fact(JSON.stringify(B.SAAT.map((x) => x.de)) === JSON.stringify(ORDER.saeen), 'the order of sowing in the bank');
  fact(JSON.stringify(B.BORD.map((x) => x.de)) === JSON.stringify(ORDER.schulweg), 'the order at the kerb in the bank');
  return f;
}

/* ================================================================ 3. pages */
function buildPage(t, lv, seed, locale = 'de') {
  const b = t.build({ theme: null, difficulty: lv, locale, unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
const tokensIn = ($, el) => el.find('[data-c3-pic],[data-s1-icon],[data-s1-art]').addBack('[data-c3-pic],[data-s1-icon],[data-s1-art]')
  .map((i, x) => $(x).attr('data-c3-pic') || $(x).attr('data-s1-art') || $(x).attr('data-s1-icon')).get();
const textOf = ($, el) => { const k = el.clone(); k.find('[data-c3-opt]').remove(); k.find('svg').remove(); return norm(k.text()); };
/** the expected keys of an item from the gate's facts: by the card's words, its sentence, or its picture tokens */
function expected(mode, cardText, toks) {
  const F = FACT[mode] || {};
  for (const [w, set] of Object.entries(F)) if (cardText === w || cardText.startsWith(w + ' ') || cardText.endsWith(' ' + w) || toks.includes(w)) return set;
  return null;
}
function pageFaults(t, lv, built, T) {
  const f = [];
  const PN = `${t.id} L${lv}`;
  const mode = t.skMode;
  const $ = cheerio.load(built.html, null, false); $('style').remove();
  const X = cheerio.load(built.extra.map((x) => x.bodyHtml).join(''), null, false);
  const text = norm($.root().text()), xtext = norm(X.root().text());
  if (/undefined|NaN|\[object|__[A-Z]/.test(text + ' ' + xtext)) f.push(`${PN}: a raw placeholder on the page`);
  if (ENGLISH.test(text)) f.push(`${PN}: an English word on the page («${ENGLISH.exec(text)[0]}»)`);
  if ($('[data-s1-slot]').length) f.push(`${PN}: a drawing slot on the page`);
  if (!built.extra.length || !/^Für die Erwachsenen/.test(built.extra[0].title || '')) f.push(`${PN}: no page for the adults`);
  else if (!/Lösung/.test(xtext)) f.push(`${PN}: the adults' page has no key`);
  if (SAFETY.has(mode) && !/Sicherheit/.test(xtext)) f.push(`${PN}: the adults' page has no safety rule`);
  const keys = [];
  const orderKeys = [];
  $('[data-c3-item]').each((i, e) => {
    const el = $(e), id = el.attr('data-c3-item'), key = el.attr('data-c3-key');
    if (key == null || key === '') { f.push(`${PN}: item ${id} has no key`); return; }
    keys.push(key);
    const group = id.replace(/\d+$/, '');
    const opts = el.find('[data-c3-opt]').map((j, x) => ({ w: norm($(x).attr('data-c3-opt')), r: $(x).attr('data-c3-right') === '1' })).get();
    const card = el.closest('.l2-card').length ? el.closest('.l2-card') : el;
    const ctx = textOf($, card), toks = tokensIn($, card);
    if (el.attr('data-c3-multi')) {
      const flags = opts.map((o) => (o.r ? 1 : 0)).join('');
      if (flags !== key) f.push(`${PN}: the boxes of ${id} (${flags}) are not its key ${key}`);
      opts.forEach((o) => { if (o.w in PICK && PICK[o.w] !== (o.r ? 1 : 0)) f.push(`${PN}: ${o.w} is ticked ${o.r ? 'right' : 'wrong'} against the facts`); else if (!(o.w in PICK)) f.push(`${PN}: no fact for the box ${o.w}`); });
      return;
    }
    if (opts.length) {
      const right = opts.filter((o) => o.r);
      if (right.length !== 1) { f.push(`${PN}: item ${id} has ${right.length} right options`); return; }
      if (right[0].w !== key) f.push(`${PN}: the right option of ${id} («${right[0].w}») is not its key «${key}»`);
      const ri = opts.findIndex((o) => o.r);
      const pk = `${group}|${opts.length}`; (T.pos[pk] = T.pos[pk] || []).push(ri);
      const lens = opts.map((o) => o.w.length);
      (T.lenSets[group] = T.lenSets[group] || new Set()).add(opts.map((o) => o.w).sort().join('|'));
      if (new Set(lens).size > 1) (T.len[group] = T.len[group] || []).push(lens[ri] === Math.max(...lens) && lens.filter((x) => x === lens[ri]).length === 1 ? 1 : 0);
      // the facts
      let exp = null;
      if (mode === 'konferenz') {
        const n = el.find('[data-c3-opt]').map((j, x) => { const c = $(x).closest('.l2-card'); const ic = c.find('[data-s1-icon^="punkte-"]').attr('data-s1-icon') || ''; return Number(ic.slice(7)) || 0; }).get();
        const mx = Math.max(...n);
        if (n.filter((x) => x === mx).length !== 1) f.push(`${PN}: the vote ${id} has no single winner (${n.join(',')})`);
        exp = new Set([opts[n.indexOf(mx)].w]);
      } else if (mode === 'schatten') {
        const ic = el.find('[data-s1-icon^="schatten-"]').map((j, x) => $(x).attr('data-s1-icon')).get();
        const own = ic.length ? ic : toks.filter((x) => /^schatten-/.test(x));
        if (/^Bild /.test(key)) exp = new Set([own.findIndex((x) => x.split('-')[2] === 'away') === 0 ? 'Bild links' : 'Bild rechts']);
        else if (/^(links|rechts)$/.test(key)) exp = new Set([own[0] && own[0].split('-')[1] === 'left' ? 'rechts' : 'links']);
        else if (/^(groß|klein)$/.test(key)) exp = new Set([own[0] && own[0].split('-')[5] === 'near' ? 'groß' : 'klein']);
        if (!own.length) f.push(`${PN}: the scene of ${id} is not on the page`);
      } else if (mode === 'boot' && /^Boot /.test(key)) {
        const n = $('[data-s1-icon^="boot-"]').map((j, x) => Number($(x).find('circle[r="10.5"]').length)).get();
        exp = new Set([n[0] > n[1] ? 'Boot A' : 'Boot B']);
        if (n[0] === n[1]) f.push(`${PN}: both boats carry ${n[0]}`);
      } else if (mode === 'notruf' && id === 'nr') exp = new Set(['112']);
      else if (GOOD.has(right[0].w) || opts.some((o) => GOOD.has(o.w) || BAD.has(o.w))) {
        if (!GOOD.has(right[0].w)) f.push(`${PN}: the right option of ${id} «${right[0].w}» is not a good behaviour`);
        opts.filter((o) => !o.r).forEach((o) => { if (!BAD.has(o.w)) f.push(`${PN}: the wrong option «${o.w}» of ${id} is not a wrong behaviour`); });
        exp = new Set([right[0].w]);
      } else if (mode === 'regeln') {
        const sent = ctx.replace(/^[^:]*: /, '');
        exp = GOOD.has(sent) ? new Set(['okay']) : BAD.has(sent) ? new Set(['Stopp']) : null;
      } else exp = expected(mode, ctx, toks);
      if (mode === 'saeen' && id.startsWith('w')) exp = new Set([key]); // what we sow: the group's choice (an open question)
      if (!exp) f.push(`${PN}: no fact for item ${id} («${ctx.slice(0, 50)}»)`);
      else { const hit = opts.filter((o) => exp.has(o.w)); if (hit.length !== 1 || hit[0].w !== key) f.push(`${PN}: item ${id} («${ctx.slice(0, 40)}») has key «${key}», the facts say «${[...exp].join('/')}»`); }
      return;
    }
    // a number box: a step's place, the marbles in a boat
    if (/^\d+$/.test(key)) {
      if (mode === 'boot') { const n = card.find('[data-s1-icon^="boot-"] circle[r="10.5"]').length; if (n !== Number(key)) f.push(`${PN}: the boat of ${id} carries ${n} marbles, the key says ${key}`); return; }
      orderKeys.push([norm(card.text()), Number(key)]);
      return;
    }
    // a match line: the key names a right card
    const row = el.parent();
    const rightCard = row.children().eq(1);
    const rights = [];
    el.closest('[style*="flex-direction:column"]').children().each((j, r) => { const t2 = textOf($, $(r).children().eq(1)); if (t2) rights.push(t2); });
    if (!rights.includes(key)) f.push(`${PN}: the key «${key}» of ${id} is no card on the right`);
    (T.straight[group] = T.straight[group] || []).push(textOf($, rightCard) === key ? 1 : 0);
    T.straightN[group] = rights.length;
    const exp = expected(mode, ctx, toks);
    if (!exp) f.push(`${PN}: no fact for the match item ${id} («${ctx.slice(0, 50)}»)`);
    else if (!exp.has(key)) f.push(`${PN}: ${id} («${ctx.slice(0, 40)}») is matched to «${key}», the facts say «${[...exp].join('/')}»`);
  });
  if (orderKeys.length) {
    const seq = ORDER[mode];
    if (!seq) f.push(`${PN}: number boxes on a page with no order`);
    else {
      const placed = orderKeys.map(([txt, k]) => [seq.findIndex((s) => txt.includes(s) && !(s === 'nach links schauen' && txt.includes('noch einmal'))), k]);
      if (placed.some(([i]) => i < 0)) f.push(`${PN}: a step card the gate does not know`);
      const want = placed.map(([i]) => i).sort((a, b) => a - b);
      placed.forEach(([i, k]) => { if (want.indexOf(i) + 1 !== k) f.push(`${PN}: the step «${seq[i]}» has the key ${k}, the order says ${want.indexOf(i) + 1}`); });
      const ks = orderKeys.map(([, k]) => k).sort((a, b) => a - b);
      if (ks.some((k, i) => k !== i + 1)) f.push(`${PN}: the step keys are not 1 … ${ks.length}`);
      (T.straight['order'] = T.straight['order'] || []).push(...orderKeys.map(([, k], i) => (k === i + 1 ? 1 : 0)));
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
    const fixed = T.lenSets[k.split('|')[0]] && T.lenSets[k.split('|')[0]].size < 2 && n >= 3;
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

/* ================================================================ 6. the types made German */
function germanFaults(id, t, built, lv) {
  const f = [];
  const PN = `${id} L${lv}`;
  const $ = cheerio.load(built.html, null, false); $('style,script').remove();
  if (!t.suGermanK) f.push(`${PN}: the type is not made German`);
  if (!/data-su-german="k"/.test(built.html)) f.push(`${PN}: the German page carries no German mark`);
  const txt = norm($.root().text());
  if (ENGLISH.test(txt)) f.push(`${PN}: an English word on the German page («${ENGLISH.exec(txt)[0]}»)`);
  if (/\b(AM|PM)\b/.test(txt)) f.push(`${PN}: AM/PM on the German page`);
  for (const x of built.extra) { const tt = norm(cheerio.load(x.bodyHtml || '', null, false).root().text() + ' ' + (x.title || '')); if (ENGLISH.test(tt)) f.push(`${PN}: an English word on an extra page («${ENGLISH.exec(tt)[0]}»)`); }
  return f;
}

/* ================================================================ main */
(async () => {
  const t0 = Date.now();
  const read = (fl) => JSON.parse(fs.readFileSync(path.join(WG, 'i18n', fl), 'utf8'));
  const SE = read('strings.en.json'), SD = read('strings.de.json'), LI = read('level-instructions.json');
  let SS = {}; try { SS = read('strings.sv.json'); } catch (e) { SS = {}; }
  const deW = FOREIGN.germanWords(GERMAN, SD, LI, B0);
  let fpages = 0;
  const deTitles = {}; for (const [id, v] of Object.entries(SD)) if (v && v.title) (deTitles[v.title.toLowerCase()] = deTitles[v.title.toLowerCase()] || []).push(id);
  /* 1. registry */
  ok(IDS.length === 18 || ONLY.length, `${IDS.length} types, not 18`);
  const types = {};
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    types[id] = t;
    ok(t.gradeBand === 'K', `${id}: grade band ${t.gradeBand}`);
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
  /* 2. bank */
  const bf = bankFaults(B0); bf.forEach((x) => ok(false, 'bank: ' + x)); if (!bf.length) pass++;
  /* 3 + 4. pages and tells */
  const heavy = {};
  let pages = 0;
  for (const id of IDS) {
    const t = types[id]; if (!t) continue;
    for (const lv of [1, 2, 3]) {
      const T = newT(); let worst = [0, 1];
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message}`); continue; }
        pages++;
        const pf = pageFaults(t, lv, b, T); pf.slice(0, 3).forEach((x) => ok(false, x + ` (seed ${s})`)); if (!pf.length) pass++;
        if (s <= 40 || s % 10 === 0) { fpages++; const ff = FOREIGN.foreignFaults(`${id} L${lv} seed ${s}`, b, null, FOREIGN.sourceStringWords(id, null, SE, SS, LI), deW); ff.slice(0, 2).forEach((x) => ok(false, x)); if (!ff.length) pass++; }
        if (b.html.length > worst[0]) worst = [b.html.length, s];
      }
      heavy[`${id}|${lv}`] = [...new Set([1, 2, worst[1]])];
      const tf = tellFaults(`${id} L${lv}`, T); tf.forEach((x) => ok(false, x)); if (!tf.length) pass++;
    }
  }
  console.log(`pages: ${pages} built and read`);
  /* 6. German */
  let gpages = 0;
  const S0 = read('strings.de.json');
  for (const id of GIDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    ok(S0[id] && S0[id].title && S0[id].title.length <= 70 && S0[id].instruction, `${id}: no German title (<= 70) or instruction`);
    const lvs = Object.keys(t.difficulty).map(Number);
    const srcW = FOREIGN.sourceStringWords(id, GERMAN[id], SE, SS, LI);
    const twin = FOREIGN.TWIN_OF[id] ? loadType(FOREIGN.TWIN_OF[id]) : null;
    for (const lv of lvs) {
      ok(!(LI[id] && LI[id][lv]) || LI[id][lv].de, `${id}: level ${lv} prints its own instruction but has none in German`);
      const seen = new Set();
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message.slice(0, 160)}`); break; }
        gpages++;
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
  console.log(`German: ${gpages} pages of ${GIDS.length} types made German`);
  console.log(`foreign text: ${fpages} German pages read against their source text`);

  /* 7. poisons (bank, page, tells, German) */
  let killed = 0, poisons = 0, controls = 0, cleanN = 0;
  const clean = (name, faults) => { controls++; if (!faults.length) cleanN++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  if (!NO_POISON) {
    const fresh = () => JSON.parse(JSON.stringify(B0));
    clean('BP0 the bank', bankFaults(fresh()));
    { const B = fresh(); B.KRABBEL.find((x) => x.f.de === 'Spinne').beine = 1; judge('BP1 a spider with six legs', bankFaults(B), /fact: Spinne has 6 Beine/); }
    { const B = fresh(); B.KRABBEL[0].f.pic = 'pets/hamster'; judge('BP2 a forbidden picture', bankFaults(B), /pets\/hamster is a picture the brief forbids/); }
    { const B = fresh(); B.STROM[0].f.pic = 'around the house/no_such_thing'; judge('BP3 a picture that does not exist', bankFaults(B), /no_such_thing does not exist/); }
    { const B = fresh(); B.NOT[0].notruf = false; judge('BP4 a burning curtain that is no emergency', bankFaults(B), /fact: «Der Vorhang brennt\.» notruf false/); }
    { const B = fresh(); B.BROT_SCHRITTE.reverse(); judge('BP5 the sandwich steps reversed', bankFaults(B), /fact: the order of making a sandwich/); }
    { const B = fresh(); B.ACHTSAM[0] = { ...B.ACHTSAM[0], gut: B.ACHTSAM[0].schlecht, schlecht: B.ACHTSAM[0].gut }; judge('BP6 the good and the bad way with an animal swapped', bankFaults(B), /fact: the animal/); }
    { const B = fresh(); B.FESTE[0].f = { slot: 'laterne', de: 'Laterne' }; judge('BP7 a drawing slot', bankFaults(B), /a drawing slot/); }
    const P = (id, lv, s = 1) => ({ t: types[id] || loadType(id), lv, b: buildPage(types[id] || loadType(id), lv, s) });
    const PF = (p, html, extra) => pageFaults(p.t, p.lv, { ...p.b, html: html == null ? p.b.html : html, extra: extra || p.b.extra }, newT());
    const pK = P('K-973', 2), pM = P('K-976', 2), pO = P('K-968', 2), pB = P('K-974', 2), pS = P('K-967', 3), pV = P('K-966', 2), pE = P('K-970', 2), pZ = P('K-968', 3);
    for (const [n, p] of [['K-973 L2', pK], ['K-976 L2', pM], ['K-968 L2', pO], ['K-974 L2', pB], ['K-967 L3', pS], ['K-966 L2', pV], ['K-970 L2', pE], ['K-968 L3', pZ]]) clean('PP0 ' + n, PF(p));
    judge('PP1 two right options', PF(pK, pK.b.html.replace(/data-c3-right="0"/, 'data-c3-right="1"')), /has 2 right options/);
    judge('PP2 an item without a key', PF(pK, pK.b.html.replace(/data-c3-key="[^"]*"/, 'data-c3-key=""')), /has no key/);
    { const m = /data-c3-key="(keine Beine|6 Beine|8 Beine)"/.exec(pK.b.html); const other = m[1] === '8 Beine' ? '6 Beine' : '8 Beine';
      // the key and the right option moved together to a wrong column: only the facts catch it
      let i = 0; const h = pK.b.html.replace(/data-c3-item="[a-z]+1"[\s\S]*?(?=data-c3-item="[a-z]+2")/, (blk) => blk.replace(`data-c3-key="${m[1]}"`, `data-c3-key="${other}"`).replace(/data-c3-opt="([^"]*)" data-c3-right="([01])"/g, (mm, w) => `data-c3-opt="${w}" data-c3-right="${w === other ? 1 : 0}"`));
      void i; judge('PP3 a wrong number of legs (key and box agree)', PF(pK, h), /the facts say/); }
    { const m = /data-c3-key="([^"]+)"/.exec(pM.b.html); const all = ['Nadel und Faden', 'Klebefilm', 'Luftpumpe', 'Schraubenzieher']; const w = all.find((x) => x !== m[1]);
      judge('PP4 a broken thing matched to the wrong tool', PF(pM, pM.b.html.replace(m[0], `data-c3-key="${w}"`)), /is matched to|the facts say/); }
    { const h = pO.b.html.replace(/data-c3-key="1"/, 'data-c3-key="X1"').replace(/data-c3-key="2"/, 'data-c3-key="1"').replace(/data-c3-key="X1"/, 'data-c3-key="2"');
      judge('PP5 two steps swapped', PF(pO, h), /the order says/); }
    judge('PP6 a boat whose key is not its marbles', PF(pB, pB.b.html.replace(/data-c3-item="na" data-c3-key="(\d+)"/, (m0, n) => `data-c3-item="na" data-c3-key="${Number(n) + 1}"`)), /carries \d+ marbles, the key says/);
    judge('PP7 the shadow on the lamp side', PF(pS, pS.b.html.replace(/schatten-left-/g, 'schatten-TMP-').replace(/schatten-right-/g, 'schatten-left-').replace(/schatten-TMP-/g, 'schatten-right-')), /the facts say/);
    judge('PP8 a vote whose key is not the most dots', PF(pV, pV.b.html.replace(/punkte-(\d+)/, 'punkte-99')), /the facts say/);
    judge('PP9 a drawing slot on the page', PF(pK, pK.b.html.replace('</div>', '<div class="s1-slot" data-s1-slot="x">Zeichnung folgt: x</div></div>')), /a drawing slot on the page/);
    judge('PP10 no page for the adults', PF(pK, null, []), /no page for the adults/);
    judge('PP11 no safety rule on an experiment', PF(pB, null, pB.b.extra.map((x) => ({ ...x, bodyHtml: x.bodyHtml.replace(/Sicherheit/g, 'Hinweis') }))), /no safety rule/);
    judge('PP12 an English word on the page', PF(pK, pK.b.html.replace('Kreuze an.', 'Check the box.')), /an English word on the page/);
    judge('PP13 a snack ticked against the facts', PF(pZ, pZ.b.html.replace(/data-c3-multi="1" data-c3-key="([01]+)"/, (m0, k) => `data-c3-multi="1" data-c3-key="${k}"`).replace(/data-c3-opt="(Bonbon|Lutscher|Schokolade|Cola)" data-c3-right="0"/, 'data-c3-opt="$1" data-c3-right="1"')), /ticked right against the facts|are not its key/);
    judge('PP14 the emergency number wrong', PF(pE, pE.b.html.replace('data-c3-item="nr" data-c3-key="112"', 'data-c3-item="nr" data-c3-key="121"').replace(/data-c3-opt="112" data-c3-right="1"/, 'data-c3-opt="112" data-c3-right="0"').replace(/data-c3-opt="121" data-c3-right="0"/, 'data-c3-opt="121" data-c3-right="1"')), /the facts say/);
    // tells: a clean spread, then one bent each way
    { const T = newT(); for (let i = 0; i < 400; i++) { T.pos['x|2'] = (T.pos['x|2'] || []).concat(i % 2); T.straight.v = (T.straight.v || []).concat(i % 4 === 0 ? 1 : 0); T.straightN.v = 4; T.len.x = (T.len.x || []).concat(i % 2); T.pat['1'] = (T.pat['1'] || []).concat('k' + (i % 7)); }
      clean('PT0 an even spread', tellFaults('PT', T)); }
    { const T = newT(); T.pos['x|2'] = Array.from({ length: 400 }, (_, i) => (i % 10 < 7 ? 0 : 1)); judge('PT1 the right option mostly first', tellFaults('PT', T), /stands at place 1 in 70 %/); }
    { const T = newT(); T.straight.v = Array.from({ length: 400 }, (_, i) => (i % 2)); T.straightN.v = 4; judge('PT2 match lines mostly straight across', tellFaults('PT', T), /runs straight across in 50 %/); }
    { const T = newT(); T.pos['c|3'] = Array.from({ length: 400 }, (_, i) => (i % 5 ? 0 : 1)); T.lenSets.c = new Set(['a|b|c']); judge('PT5 one sort column right in most rows', tellFaults('PT', T), /ticking column 1 of c in every row is right in 80 %/); }
    { const T = newT(); T.len.x = Array.from({ length: 400 }, (_, i) => (i % 4 ? 1 : 0)); judge('PT3 the right option mostly the longest', tellFaults('PT', T), /is the longest in 75 %/); }
    { const T = newT(); T.pat['1'] = Array.from({ length: 400 }, (_, i) => (i % 3 ? 'same' : 'k' + i)); judge('PT4 the same keys on most copies', tellFaults('PT', T), /the same keys on 67 %/); }
    // German
    { const g = loadType(GIDS[0]); const b = buildPage(g, 1, 1);
      clean('PG0 ' + GIDS[0] + ' German L1', germanFaults(GIDS[0], g, b, 1));
      judge('PG1 an English word left on a German page', germanFaults(GIDS[0], g, { ...b, html: b.html.replace(/(<div[^>]*data-su-german="k"[^>]*>)/, '$1<p>Draw the picture</p>') }, 1), /an English word on the German page/);
      judge('PG2 a German page without the German mark', germanFaults(GIDS[0], g, { ...b, html: b.html.replace('data-su-german="k"', '') }, 1), /no German mark/);
      judge('PG3 a type that is not made German', germanFaults(GIDS[0], { ...g, suGermanK: false }, b, 1), /not made German/); }
    // foreign text: K-751 (Swedish source) and K-982 (English twin), as the review found them
    for (const [pid, srcLoc] of [['K-751', 'sv'], ['K-982', 'en']]) {
      if (!GERMAN[pid]) continue;
      const g = loadType(pid); const b = buildPage(g, 2, 1);
      const tw = FOREIGN.TWIN_OF[pid] ? loadType(FOREIGN.TWIN_OF[pid]) : null;
      const src = tw ? buildPage(tw, 2, 1, 'en') : buildPage(g, 2, 1, srcLoc);
      const sw = FOREIGN.sourceStringWords(pid, GERMAN[pid], SE, SS, LI);
      clean(`PF0 ${pid} German L2 (foreign text)`, FOREIGN.foreignFaults(pid, b, src, sw, deW));
      const srcOnly = [...FOREIGN.printed(src.html, src.extra).flatMap((x) => FOREIGN.words(x))].find((w) => !deW.has(w) && w.length > 3);
      judge(`PF1 ${pid}: a ${srcLoc} answer key on the German page`, FOREIGN.foreignFaults(pid, { ...b, html: b.html + `<span data-c3-item="pz" data-c3-key="${srcOnly}"></span>` }, src, sw, deW), /source-language word/);
      judge(`PF2 ${pid}: a ${srcLoc} head on the adults' page`, FOREIGN.foreignFaults(pid, { ...b, extra: [...b.extra, { title: 'Für die Erwachsenen: ' + srcOnly, bodyHtml: '' }] }, src, sw, deW), /source-language word/);
      judge(`PF3 ${pid}: a ${srcLoc} option mark`, FOREIGN.foreignFaults(pid, { ...b, html: b.html.replace(/data-c3-opt="[^"]*"/, `data-c3-opt="${srcOnly}"`) + (/data-c3-opt=/.test(b.html) ? '' : `<span data-c3-opt="${srcOnly}"></span>`) }, src, sw, deW), /source-language word/);
    }
  }

  /* 5. render (and the render poisons) */
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-de-su-a');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const pg = await browser.newPage();
    let rendered = 0;
    try {
      for (const id of IDS) {
        const t = types[id]; if (!t) continue;
        for (const lv of [1, 2, 3]) for (const v of heavy[`${id}|${lv}`] || [1, 2]) {
          const strs = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de');
          ok(strs.source === 'locale', `${id}: the German strings are not in strings.de.json`);
          const base = `${id}-d${lv}-v${v}`;
          let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings: strs, variant: v, page: pg, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
          rendered++;
          const q = [].concat(r.qa.lints || [], r.qa.verify || []);
          q.slice(0, 4).forEach((x) => ok(false, `${base}: ${typeof x === 'string' ? x : JSON.stringify(x)}`)); if (!q.length) pass++;
          for (const fl of fs.readdirSync(OUTD)) if (fl.startsWith(base)) fs.unlinkSync(path.join(OUTD, fl));
        }
      }
      console.log(`render: ${rendered} pages`);
      if (!NO_POISON) {
        const t = types['K-973'] || loadType('K-973'); const strs = withLevelInstruction(resolveStrings('K-973', 'de', t), 'K-973', 2, 'de');
        await renderInstance({ type: t, theme: null, difficulty: 2, locale: 'de', strings: strs, variant: 1, page: pg, outDir: OUTD, baseName: 'poison' });
        const base = await pg.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const reset = () => pg.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, base);
        const vfy = async () => t.verify(pg);
        clean('PR0 the rendered K-973 L2 page', await vfy());
        const PR = async (name, fn, re) => { await reset(); await pg.evaluate(fn); judge(name, await vfy(), re); };
        await PR('PR1 the page stack too tall', () => { const r = document.querySelector('[data-dk]'); const d = document.createElement('div'); d.setAttribute('data-dk-box', ''); d.style.cssText = 'height:240px;width:100px;flex:none;background:#ccc'; r.appendChild(d); }, /stack is|below the body|footer/);
        await PR('PR2 a picture 30 px wide', () => { const i = document.querySelector('img.ws-icon'); i.style.width = '30px'; i.style.height = '30px'; }, /a picture 30 px wide/);
        await PR('PR3 two right options in the rendered page', () => { const o = document.querySelector('[data-c3-opt][data-c3-right="0"]'); o.setAttribute('data-c3-right', '1'); }, /right/);
        await PR('PR4 a slot left on the page', () => { const im = document.querySelector('img.ws-icon'); const s = document.createElement('div'); s.className = 's1-slot'; s.setAttribute('data-s1-slot', 'x'); s.style.cssText = 'width:60px;height:60px'; s.textContent = 'Zeichnung folgt: x'; im.replaceWith(s); }, /slot|Zeichnung/i);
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

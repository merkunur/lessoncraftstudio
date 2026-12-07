#!/usr/bin/env node
/**
 * verify-f-de-2b.js — the gate of Batch DE-2b (Daily Teaching System Stage F-3, 2026-12-07): the twenty-one German
 * Klasse-2 Deutsch pages G2-655 … G2-675 (Nachfragen, Hörauftrag, Gesprächsrollen, Stimme, Höflich bitten, Sachtext,
 * Tierplakat, Stichwortkarten, Bücherei, Buch-Steckbrief, Lesetagebuch, Märchen, Nacherzählen, Meinung, Erlebnis,
 * Überarbeiten, Rückmeldung, Einladung, Brief, Gedicht, Auswendig lernen).
 *
 *   node qa/verify-f-de-2b.js [--seeds=400] [--quick] [--no-render] [--sweep=N] [--only=G2-655,...] [--no-poison]
 *
 * It never trusts the factory: it holds its OWN reading of every closed item (how each Stimme sentence is spoken, what the
 * hedgehog eats, where each answer of the fox text stands, which library shelf each task needs, what each fairy tale
 * contains, the order of Rotkäppchen, the revising checklist of Mia's drafts) and DERIVES the rest from the page itself
 * (which trouble a talk bubble shows, which bubble is the polite one, which fact an invitation leaves out, which verse a
 * word ends, which end word rhymes), then judges the bank and every built page against it.
 *   1  registry  21 types; onlyLocales ['de'], another locale refuses; German and English title (at most 70
 *                characters) and an instruction per level in both; levelSetWords names the tasks (the template pages the
 *                same on every copy, by design; every other type varies over the copies)
 *   2  bank      the gate's own reading of every fact the closed items rest on; texts true to their own questions; no
 *                answer word inside a Stimme sentence; every rhyme pair rhymes; every verse end word once; every picture a
 *                colour library picture
 *   3  pages     SEEDS seeds a level of every type: every item's key is the gate's own answer; one right option a group;
 *                no picture twice; no raw placeholder; the levels build different pages; enough distinct pages
 *   4  tells     pooled over the seeds: where the right answers sit, how long they are, how the answers split
 *   5  render    every type x level x 2 copies through the print pipeline (lints + the type's verify), then the layout
 *                sweep: every DISTINCT page of seeds 1..SWEEP swapped into the page and judged
 *   6  poisons   every check above spoiled once, each must fail with its own message; each against a clean control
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
const B0 = require(path.join(WG, 'data', 'literacy', 'lit-de-2b.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const SEEDS = Number(opt('seeds', QUICK ? 60 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 12 : SEEDS));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const MODE = { 'G2-655': 'nachfragen', 'G2-656': 'hoerauftrag', 'G2-657': 'rollen', 'G2-658': 'stimme', 'G2-659': 'bitten', 'G2-660': 'sachtext',
  'G2-661': 'plakat', 'G2-662': 'stichwortkarten', 'G2-663': 'buecherei', 'G2-664': 'buchsteckbrief', 'G2-665': 'lesetagebuch', 'G2-666': 'maerchen',
  'G2-667': 'nacherzaehlen', 'G2-668': 'meinung', 'G2-669': 'erlebnis', 'G2-670': 'ueberarbeiten', 'G2-671': 'rueckmeldung', 'G2-672': 'einladung',
  'G2-673': 'brief', 'G2-674': 'gedicht', 'G2-675': 'auswendig' };
/** pages that are the same on every copy of a level, by design (a form to fill in again and again) */
const TEMPLATE = new Set(['rollen', 'lesetagebuch', 'meinung', 'erlebnis', 'rueckmeldung']);
/** ... and the planning pages at the levels where the child brings the content (their own animal, their own party) */
const TEMPLATE_AT = { plakat: [2, 3], stichwortkarten: [2, 3], einladung: [2] };
const isTemplate = (mode, lv) => TEMPLATE.has(mode) || (TEMPLATE_AT[mode] || []).includes(lv);
const IDS = Object.keys(MODE).filter((id) => !ONLY.length || ONLY.includes(id));

let pass = 0; const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const norm = (s) => String(s).replace(/\s+/g, ' ').trim();
/** a whole word of s, Unicode-aware (\b is ASCII-only) */
const hasWord = (s, w) => new RegExp(`(?<!\\p{L})${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\p{L})`, 'iu').test(s);

/* ================================================================ the gate's own facts */
/** how each Stimme sentence is spoken, read by the gate: [volume, tempo, feeling] (null: the sentence does not decide it) */
const STIMME_READ = {
  'Pst, das Baby schläft.': ['leise', null, null], 'Komm schnell her!': ['laut', null, null], 'Da knackt etwas im Dunkeln!': [null, null, 'angst'],
  'Heute ist mein Geburtstag!': [null, null, 'froh'], 'Hurra, wir haben gewonnen!': ['laut', null, 'froh'], 'Mein Luftballon ist geplatzt.': [null, null, 'traurig'],
  'Beeil dich, der Bus fährt gleich ab!': ['laut', 'schnell', null], 'Gute Nacht, schlaf gut.': ['leise', 'langsam', null], 'Hilfe, da ist ein Gespenst!': [null, null, 'angst'],
  'Ich vermisse meine Oma.': [null, null, 'traurig'], 'Pst, wir schleichen uns an.': ['leise', null, null], 'Hilfe, mein Drachen fliegt weg!': ['laut', null, null],
  'Es war einmal ein kleiner Bär …': [null, 'langsam', null], 'Ich habe meinen Teddy verloren.': [null, null, 'traurig'], 'Pst, die anderen lesen gerade.': ['leise', null, null],
  'Juhu, es schneit!': [null, null, 'froh'], 'Lauf, der Regen kommt!': ['laut', 'schnell', null], 'Und dann schlief der kleine Bär ein …': ['leise', 'langsam', null],
  'Im Keller ist es so dunkel.': [null, null, 'angst'],
};
/** the words the voice signs print (none may stand in a sentence: the sentence would name its own answer) */
const VOICE_WORDS = ['laut', 'leise', 'langsam', 'schnell', 'fröhlich', 'froh', 'traurig', 'ängstlich', 'Angst'];
/** what the hedgehog eats (singular on the picture, plural in the read-aloud text) and what it does not */
const IGEL_EATS = { Käfer: 'Käfer', Regenwurm: 'Regenwürmer', Schnecke: 'Schnecken', Raupe: 'Raupen', Spinne: 'Spinnen' };
const IGEL_NOT = { Banane: 'Banane', Karotte: 'Karotte', Kartoffel: 'Kartoffel', Fisch: 'Fisch' };
const IGEL_SLEEPS = 'Laubhaufen', IGEL_NOT_SLEEP = ['Bett', 'Zelt', 'Stuhl'];
/** the keyword questions of the hedgehog text, with the gate's answer (each answer's content words stand in the text) */
const KEYQ = { 'Bis wann hält der Igel Winterschlaf?': 'bis zum Frühling', 'Wann geht der Igel auf Futtersuche?': 'am Abend', 'Was macht der Igel, wenn er Angst hat?': 'rollt sich zur Kugel',
  'Woraus baut der Igel sein Nest?': 'aus Blättern', 'Was frisst er sich im Herbst an?': 'ein dickes Fettpolster', 'Wann schläft der Igel meistens?': 'am Tag' };
/** the fox text: question -> [paragraph, answer] (the gate's reading) */
const FUCHS_Q = { 'Welche Farbe hat das Fell des Fuchses?': [0, 'rotbraunes Fell'], 'Wie heißt der Schwanz des Fuchses?': [0, 'Lunte'], 'Was frisst der Fuchs am liebsten?': [1, 'Mäuse'],
  'Wo sucht der Fuchs in der Stadt nach Resten?': [1, 'im Müll'], 'Wie heißt die Wohnung des Fuchses?': [2, 'Bau'], 'Wann bekommt die Füchsin ihre Jungen?': [2, 'im Frühling'],
  'Wie sehen die Ohren des Fuchses aus?': [0, 'spitze Ohren'], 'Wo leben Füchse?': [2, 'im Wald, auf Feldern und auch in Städten'] };
/** the right choice of Stufe 1 where it is shorter than the words of the text */
const FUCHS_L1 = { 'Welche Farbe hat das Fell des Fuchses?': 'rotbraun' };
/** two questions of one part never ask the same thing in other words (Wo wohnt … / Wo leben …) */
const SAME_ASK = [/^Wo (wohnt|wohnen|lebt|leben)(?!\p{L})/u];
/** a shelf sign is never a name for books of several shelves (a Sachbuch about Raketen stands under Weltraum) */
const UMBRELLA_SHELF = ['Sachbücher', 'Wissen', 'Bücher', 'Kinderbücher', 'Lesen'];
/** the illustrators of the sample covers who are women (the label follows the name) */
const ILLU_FEMALE = ['Lisa Brück'];
/** the number each tale prints, as the teacher's note must name it */
const TALE_NUM = { rotkaeppchen: 'drei großen Eichen', haensel: 'Drei Tage', bremen: 'keine 3' };
/** the words before a gap that leave a sentence broken (a noun must follow), and never «mit» (it reads as «along») */
const NEEDS_NOUN = ['den', 'dem', 'vom', 'zum', 'zur', 'im', 'aus', 'einem', 'einer', 'einen'];
/** every character a page prints is in the page fonts (Baloo 2 / Nunito: Latin, Latin Extended, general punctuation) */
const inFonts = (ch) => { const c = ch.codePointAt(0); return c <= 0x24f || (c >= 0x2000 && c <= 0x206f) || [0x20ac, 0x2122, 0x2191, 0x2193, 0x2212, 0x2215].includes(c); };
/** the library tasks: task -> shelf (by its sign) */
const FIND = { 'Du suchst ein Buch über Pferde.': 'Tiere', 'Wo stehen die Bilderbücher?': 'Bilderbücher', 'Du willst etwas über Fußball lesen.': 'Sport', 'Du suchst ein Buch über den Mond.': 'Weltraum',
  'Du willst wissen, wie ein Gewitter entsteht.': 'Natur und Wetter', 'Wo stehen die Märchenbücher?': 'Märchen', 'Du suchst ein Buch über Katzen.': 'Tiere', 'Du willst wissen, wie ein Regenbogen entsteht.': 'Natur und Wetter',
  'Du suchst ein Buch über Schwimmen.': 'Sport', 'Du suchst ein Buch über Raketen.': 'Weltraum', 'Du suchst ein Buch mit vielen Bildern und wenig Text für deine kleine Schwester.': 'Bilderbücher',
  'Du suchst das Märchen vom Froschkönig.': 'Märchen', 'Du willst wissen, warum die Blätter im Herbst bunt werden.': 'Natur und Wetter' };
/** the fairy tales: what the gate reads in each (anfang and zahl are DERIVED from the text below) */
const TALE = { rotkaeppchen: { zauber: 0, gutboese: 1, tiere: 1, ende: 1 }, haensel: { zauber: 1, gutboese: 1, tiere: 0, ende: 1 }, bremen: { zauber: 0, gutboese: 1, tiere: 1, ende: 1 } };
const taleAnfang = (t) => (t.text[0].startsWith('Es war einmal') ? 1 : 0);
const taleZahl = (t) => (t.text.some((p) => /(?<!\p{L})(drei|dritten?|sieben|siebten?|3|7)(?!\p{L})/iu.test(p)) ? 1 : 0);
/** Rotkäppchen as German children know it (Grimm): the order of the six scenes; Stufe 1 takes four of them */
const ROTK_ORDER = ['korb', 'wolf', 'blumen', 'bett', 'jaeger', 'fest'];
const ROTK_L1 = ['korb', 'wolf', 'bett', 'fest'];
/** Mia's draft as the gate reads it: each shown sentence against the theme's events -> the four checklist answers and the
 *  two fix keys (the sentence that misses a word, the sentence that belongs at the start) */
function readDraft(d, shown) {
  const startRe = /^(Und dann|Dann|Zuerst|Danach|Später|Kurz danach) /;
  const rows = shown.map((s) => { const m = startRe.exec(s); const rest = m ? s.slice(m[0].length) : s; const ev = d.ev.indexOf(rest);
    const brokenOf = ev < 0 ? d.ev.findIndex((e) => { const w = e.split(' '); return w.some((x, i) => w.slice(0, i).concat(w.slice(i + 1)).join(' ') === rest); }) : -1;
    return { start: m ? m[1] : null, ev: ev >= 0 ? ev : brokenOf, broken: brokenOf >= 0 }; });
  const evs = rows.filter((r) => r.ev >= 0);
  const dann = rows.filter((r) => /^(Und dann|Dann)$/.test(r.start || '')).length;
  const last = rows[rows.length - 1];
  return { rows, dann,
    fehlt: rows.some((r) => r.broken) ? 'ja' : 'nein',
    gleich: dann >= 3 ? 'ja' : dann <= 1 ? 'nein' : '?',
    reihe: evs.every((r, i) => i === 0 || r.ev > evs[i - 1].ev) ? 'ja' : 'nein',
    schluss: last && last.ev < 0 && !last.start ? 'ja' : 'nein',
    miss: rows.findIndex((r) => r.broken) + 1 || '-',
    first: evs.every((r, i) => i === 0 || r.ev > evs[i - 1].ev) ? '-' : rows.findIndex((r) => r.ev === 0) + 1 };
}
/** the picture of each memory-poem word (the picture must show the missing end word) */
const POEM_PIC = { Haus: 'miscellaneous/house', Maus: 'forest creatures/mouse', Tisch: 'around the house/table', Fisch: 'pets/fish', Kuh: 'farm animals/cow', Schuh: 'clothing/shoe',
  Rose: 'flowers/rose', Hose: 'clothing/trousers', Nase: 'body parts/nose', Vase: 'around the house/vase', Glocke: 'christmas/bell', Socke: 'accessories/sock' };
/** the card each trouble needs (by its words) */
const CARD_OF = [['fast', /langsam/], ['quiet', /lauter/], ['word', /bedeutet/], ['show', /zeigen/]];
/** a rhyme by sound: from the last vowel to the end, with ß=s, final d=t, a silent h dropped, ie=i */
function rhymeKey(w) {
  let s = String(w).toLowerCase().replace(/[.,!?;:…]/g, '').replace(/ß/g, 's').replace(/ie/g, 'i').replace(/([aeiouäöü])h/g, '$1').replace(/d$/, 't');
  const m = /[aeiouäöüy]+[^aeiouäöüy]*$/.exec(s); return m ? m[0] : s;
}
const lastWord = (l) => l.replace(/[.,!?…]+$/, '').split(' ').pop();

/* ================================================================ 2. the bank */
function bankFaults(B) {
  const f = [];
  const picOk = (p, why) => {
    if (p === '@leafpile') return;
    const i = p.indexOf('/'); const theme = p.slice(0, i), noun = p.slice(i + 1);
    try { resolve.fileUri(theme, noun); } catch (e) { f.push(`${why}: the picture ${p} is not in the library`); return; }
    if (/ (bw|sw)( \d+)?$/i.test(theme)) f.push(`${why}: ${p} is a black-and-white picture`);
    if (PICTURE_REFUSALS.has(theme + '|' + noun)) f.push(`${why}: ${p} is a refused picture`);
  };
  // Nachfragen: the fast lines run together, the place bubbles say «da» or «dort», the unknown word is a whole word
  for (const l of B.NACH.scenes.fast) if (l.some((x) => /\s/.test(x))) f.push('Nachfragen: a fast bubble has a gap between its words');
  for (const s of B.NACH.scenes.show) if (!/(?<!\p{L})(da|dort|irgendwo)(?!\p{L})/u.test(s)) f.push(`Nachfragen: «${s}» does not leave the place open`);
  for (const s of B.NACH.scenes.quiet) if (/(?<!\p{L})(da|dort|irgendwo)(?!\p{L})/u.test(s)) f.push(`Nachfragen: the quiet bubble «${s}» reads as a place bubble`);
  for (const [k, re] of CARD_OF) if (!re.test(B.NACH.cards[k])) f.push(`Nachfragen: the card for ${k} does not ask for it`);
  // the own scene no card covers: the talker says who with a pronoun only; no place word, a gap between the words
  for (const [s] of B.NACH.who) { if (!/(?<!\p{L})(sie|er|ihr|ihm|ihn)(?!\p{L})/iu.test(s)) f.push(`Nachfragen: the who-scene «${s}» names the person`); if (/(?<!\p{L})(da|dort|irgendwo)(?!\p{L})/u.test(s)) f.push(`Nachfragen: the who-scene «${s}» reads as a place bubble`); }
  if (!/klein/.test(B.NACH.key) || !/zusammen/.test(B.NACH.key) || !/bunt/.test(B.NACH.key)) f.push('Nachfragen: the key under the instruction does not explain the three bubbles');
  // Hörauftrag: the text names every food and place the gate expects, and none of the wrong ones
  const ht = B.HOER.text;
  for (const [p, w] of B.HOER.eatRight) { picOk(p, 'Hörauftrag'); if (!IGEL_EATS[w]) f.push(`Hörauftrag: ${w} is no food of the hedgehog to the gate`); else if (!hasWord(ht, IGEL_EATS[w])) f.push(`Hörauftrag: the text does not say the hedgehog eats ${IGEL_EATS[w]}`); }
  for (const [p, w] of B.HOER.eatWrong) { picOk(p, 'Hörauftrag'); if (!IGEL_NOT[w]) f.push(`Hörauftrag: ${w} is not a wrong food to the gate`); if (hasWord(ht, w) || (IGEL_EATS[w] && hasWord(ht, IGEL_EATS[w]))) f.push(`Hörauftrag: the text names ${w}, so it is no wrong answer`); }
  if (B.HOER.sleepRight.length !== 1 || B.HOER.sleepRight[0][1] !== IGEL_SLEEPS || !hasWord(ht, IGEL_SLEEPS)) f.push('Hörauftrag: the winter place is not the Laubhaufen of the text');
  for (const [p, w] of B.HOER.sleepWrong) { picOk(p, 'Hörauftrag'); if (!IGEL_NOT_SLEEP.includes(w) || hasWord(ht, w)) f.push(`Hörauftrag: ${w} is no wrong place`); }
  for (const [q, a] of B.HOER.keyQ) {
    if (KEYQ[q] !== a) f.push(`Hörauftrag: «${q}» is answered «${a}», the gate reads «${KEYQ[q]}»`);
    for (const w of a.replace(/[.,]/g, '').split(' ').filter((x) => x.length > 3)) if (!hasWord(ht, w)) f.push(`Hörauftrag: «${w}» of the answer to «${q}» is not in the text`);
  }
  // Stimme: the gate's reading, and no sentence names its own answer
  for (const x of B.STIMME) {
    const r = STIMME_READ[x.s];
    if (!r) { f.push(`Stimme: «${x.s}» has no reading`); continue; }
    if (r[0] !== x.v || r[1] !== x.t || r[2] !== x.f) f.push(`Stimme: «${x.s}» is ${[x.v, x.t, x.f].join('/')} in the bank, ${r.join('/')} to the gate`);
    for (const w of VOICE_WORDS) if (hasWord(x.s, w) && [x.v, x.t, x.f].map((v) => v && B.STIMME_WORDS[v]).concat([x.v, x.t, x.f]).includes(w.replace('Angst', 'angst').replace('froh', 'froh'))) f.push(`Stimme: «${x.s}» says ${w}, the answer of its own item`);
    if (/Psst/.test(x.s)) f.push(`Stimme: «${x.s}» spells Pst two ways`);
    if (!x.v && !x.t && !x.f) f.push(`Stimme: «${x.s}» decides nothing`);
  }
  for (const p of Object.values(B.STIMME_PICS)) picOk(p, 'Stimme');
  // Höflich bitten: the request says bitte, the order does not
  for (const [id, p, order, ask] of B.BITTEN) { picOk(p, 'Bitten'); if (!hasWord(ask, 'bitte')) f.push(`Bitten: the request «${ask}» has no bitte`); if (hasWord(order, 'bitte')) f.push(`Bitten: the order «${order}» says bitte`); }
  for (const o of B.BITTEN_REWRITE) if (hasWord(o, 'bitte') || !/!$/.test(o)) f.push(`Bitten: «${o}» is no order`);
  // the punctuation never decides: some requests are no question, some orders are
  if (!B.BITTEN.some((x) => !/\?/.test(x[3]))) f.push('Bitten: every request is a question');
  if (!B.BITTEN.some((x) => /\?!?$/.test(x[2]))) f.push('Bitten: no order is a question');
  // Sachtext: every answer in its own part, in its answer sentence; the wrong options are not in that sentence
  const paras = B.FUCHS.paras.map((p) => p.join(' '));
  for (const q of B.FUCHS.qs) {
    const own = FUCHS_Q[q[0]];
    if (!own) { f.push(`Sachtext: «${q[0]}» has no reading`); continue; }
    if (own[0] !== q[1] || own[1] !== q[2]) f.push(`Sachtext: «${q[0]}» is part ${q[1] + 1} / «${q[2]}» in the bank, part ${own[0] + 1} / «${own[1]}» to the gate`);
    if (!paras[own[0]].includes(own[1].replace(/^(eine?n?|der|die|das) /, ''))) f.push(`Sachtext: the answer to «${q[0]}» is not in part ${own[0] + 1}`);
    paras.forEach((p, i) => { if (i !== own[0] && hasWord(p, own[1])) f.push(`Sachtext: the answer to «${q[0]}» also stands in part ${i + 1}`); });
    if ((q[4] || FUCHS_L1[q[0]]) && q[4] !== FUCHS_L1[q[0]]) f.push(`Sachtext: the Stufe-1 choice of «${q[0]}» is «${q[4]}», the gate reads «${FUCHS_L1[q[0]]}»`);
    const sent = paras[own[0]].split(/(?<=[.!?])\s+/).find((s) => s.includes(own[1].replace(/^(eine?n?|der|die|das) /, '')));
    for (const w of q[3]) { if (w === own[1]) f.push(`Sachtext: «${q[0]}» has its answer as a wrong option`); if (sent && sent.includes(w)) f.push(`Sachtext: the wrong option «${w}» of «${q[0]}» stands in the answer sentence`); }
  }
  for (const x of B.FUCHS.pics) { picOk(x.p, 'Sachtext'); if (/[.!?]$/.test(x.cap)) f.push(`Sachtext: the caption «${x.cap}» ends with a full stop`); }
  for (const re of SAME_ASK) for (const p of [0, 1, 2]) if (B.FUCHS.qs.filter((q) => q[1] === p && re.test(q[0])).length > 1) f.push(`Sachtext: part ${p + 1} asks twice where the fox lives`);
  // Tiere: a word belongs to one field of its animal
  for (const t of B.TIERE) {
    picOk(t.pic, 'Plakat');
    const seen = {};
    for (const [fld] of B.FIELDS) for (const w of t[fld]) { if (seen[w]) f.push(`Plakat: ${w} stands in ${seen[w]} and ${fld} of ${t.name}`); seen[w] = fld; }
  }
  // Bücherei: every task to the gate's shelf
  for (const [task, id] of B.BUECH.find) { const s = B.BUECH.signs.find((x) => x.id === id); if (!FIND[task]) f.push(`Bücherei: «${task}» has no reading`); else if (!s || s.label !== FIND[task]) f.push(`Bücherei: «${task}» leads to ${s ? s.label : id}, the gate reads ${FIND[task]}`); }
  for (const s of B.BUECH.signs) if (UMBRELLA_SHELF.includes(s.label)) f.push(`Bücherei: the shelf «${s.label}» is a name for books of other shelves too`);
  for (const s of B.BUECH.signs) if (B.BUECH.find.filter((x) => x[1] === s.id).length < 2) f.push(`Bücherei: the shelf «${s.label}» has fewer than two tasks (Stufe 2 asks eight)`);
  // Steckbrief covers
  for (const c of B.COVERS) { picOk(c.pic, 'Steckbrief'); if (!!c.illuF !== ILLU_FEMALE.includes(c.illu)) f.push(`Steckbrief: the illustrator ${c.illu} is marked ${c.illuF ? 'a woman' : 'a man'}`); }
  // Märchen: every feature the gate reads or derives from the text
  for (const t of B.MAERCHEN) {
    const own = TALE[t.id]; if (!own) { f.push(`Märchen: ${t.id} has no reading`); continue; }
    const want = Object.assign({ anfang: taleAnfang(t), zahl: taleZahl(t) }, own);
    for (const fe of B.FEATURES) if ((t.has[fe.id] ? 1 : 0) !== want[fe.id]) f.push(`Märchen: ${t.title} ${fe.id} is ${t.has[fe.id]} in the bank, ${want[fe.id]} to the gate`);
  }
  // Rotkäppchen
  if (JSON.stringify(B.ROTK.map((r) => r.id)) !== JSON.stringify(ROTK_ORDER)) f.push('Nacherzählen: the scenes are not in the order of the tale');
  // Überarbeiten: five events a theme, each a V2 rest; the missing word leaves a broken sentence; the start words of a
  // varied draft carry at most one «Dann» and never sound like an ending
  for (const d of B.ENTWURF) {
    if (d.ev.length !== 5 || !d.ev.every((s) => /^\p{Ll}/u.test(s))) f.push(`Überarbeiten: «${d.title}» has not five events that go on after a start word`);
    const [mi, mw] = d.miss; if (!(mi >= 0 && mi < 4) || !hasWord(d.ev[mi], mw)) f.push(`Überarbeiten: the missing word ${mw} is not in event ${mi + 1} of the first four of «${d.title}»`);
    else { const w = d.ev[mi].replace(/[.!?]$/, '').split(' '), at = w.indexOf(mw); if (!NEEDS_NOUN.includes(w[at - 1]) || (w[at + 1] && !/^\p{Ll}/u.test(w[at + 1]))) f.push(`Überarbeiten: without «${mw}» the sentence «${d.ev[mi]}» is still a sentence`); }
    if (d.ev.filter((s) => hasWord(s, mw)).length !== 1) f.push(`Überarbeiten: ${mw} stands in more than one sentence of «${d.title}»`);
    if (!d.schluss || /^(Dann|Und dann) /.test(d.schluss)) f.push(`Überarbeiten: «${d.title}» has no Schluss of its own`);
  }
  if (B.ENTWURF_STARTS.filter((s) => s === 'Dann').length > 1 || B.ENTWURF_STARTS.some((s) => /Schluss|Ende/.test(s))) f.push('Überarbeiten: the varied starts repeat «Dann» or sound like an ending');
  if (B.ENTWURF_WRONG[0] === 0 || B.ENTWURF_WRONG.indexOf(0) < 0) f.push('Überarbeiten: the wrong order keeps the first event first');
  { const pats = Object.values(B.ENTWURF_KINDS).map((k) => B.CHECKLIST.map((q) => k[q.id]).join('')); if (new Set(pats).size !== pats.length) f.push('Überarbeiten: two kinds of draft have the same answers'); }
  // Einladung: every note and birthday names all five facts
  for (const n of B.EINLADUNG.notes.concat(B.EINLADUNG.birthday)) for (const [id] of B.EINLADUNG.facts) if (!n[id]) f.push(`Einladung: a note has no ${id}`);
  if (new Set(B.EINLADUNG.notes.map((n) => n.wozu)).size < 6) f.push('Einladung: fewer than six class events for the note');
  for (const n of B.EINLADUNG.notes) if (!/fest$/.test(n.wozu)) f.push(`Einladung: «zu unserem ${n.wozu}» / «Wir feiern» does not fit`);
  for (const b of B.EINLADUNG.birthday) { if (/Badehose|Badeanzug/.test(b.was)) f.push(`Einladung: «${b.was}» is swimwear for a boy or a girl only`); if (/Bade/.test(b.was) && !/bad/i.test(b.wo)) f.push(`Einladung: swimwear for a party ${b.wo}`); }
  B.EINLADUNG.sample.parts.forEach(([s, id], i) => { if (!id && i > 0 && B.EINLADUNG.sample.parts[i - 1][1] && /^\s+[.,!?;:]/.test(s)) f.push('Einladung: a space before the punctuation after a highlight'); });
  if (!/,$/.test(B.EINLADUNG.sample.anrede)) f.push('Einladung: the sample Anrede has no comma');
  // Brief: Anrede with comma, small letter after it, Gruß, Unterschrift
  for (const L of B.BRIEF) {
    if (!/^(Liebe|Lieber) .+,$/.test(L.anrede)) f.push(`Brief: the Anrede «${L.anrede}» is not «Liebe/Lieber …,»`);
    if (!/^\p{Ll}/u.test(L.text[0])) f.push(`Brief: the letter to ${L.to} goes on with a capital after the comma`);
    if (!L.gruss || !/^(dein|deine) /.test(L.unter)) f.push(`Brief: the letter to ${L.to} has no Gruß or Unterschrift`);
    if ((/^Liebe /.test(L.anrede) && /^Lieber /.test(L.anrede))) f.push('Brief: Anrede');
  }
  // Gedichte: Paarreim, every pair rhymes, every end word once
  for (const g of B.GEDICHTE) {
    const ends = g.st.flat().map(lastWord);
    if (new Set(ends).size !== ends.length) f.push(`Gedicht: «${g.title}» ends two verses with the same word`);
    g.st.forEach((s, si) => { for (let i = 0; i < s.length; i += 2) { const a = lastWord(s[i]), b = lastWord(s[i + 1]); if (rhymeKey(a) !== rhymeKey(b)) f.push(`Gedicht: «${a}» and «${b}» in «${g.title}» do not rhyme`); if (!g.rhymes.some((r) => r[0] === a && r[1] === b)) f.push(`Gedicht: the pair ${a} – ${b} of «${g.title}» is not in its rhyme list`); } });
    for (let i = 0; i < ends.length; i++) for (let j = i + 1; j < ends.length; j++) if (rhymeKey(ends[i]) === rhymeKey(ends[j]) && (i >> 1) !== (j >> 1)) f.push(`Gedicht: «${ends[i]}» and «${ends[j]}» of two pairs rhyme in «${g.title}»`);
    for (const [a, b] of g.third) if (rhymeKey(a) !== rhymeKey(b)) f.push(`Gedicht: the third-stanza words ${a} – ${b} do not rhyme`);
    if (ends.some((w) => ['Hund', 'Mund'].includes(w))) f.push(`Gedicht: «${g.title}» uses the legend's example rhyme`);
  }
  for (const g of B.MERKGEDICHTE) {
    for (const [a, w, p, sw] of g.st.flat()) if (!sw || !a.split(' ').includes(sw)) f.push(`Auswendig: the stressed word «${sw}» is not in «${a}»`);
    g.st.forEach((s) => { for (let i = 0; i < s.length; i += 2) { const a = s[i][1], b = s[i + 1][1]; if (rhymeKey(a) !== rhymeKey(b)) f.push(`Auswendig: «${a}» and «${b}» do not rhyme`); } });
    for (const [a, w, p] of g.st.flat()) { picOk(p, 'Auswendig'); const k = w.replace(/[.,!?]/g, ''); if (POEM_PIC[k] !== p) f.push(`Auswendig: the picture for «${k}» is ${p}, the gate expects ${POEM_PIC[k]}`); }
  }
  return f;
}

/* ================================================================ 3. the pages */
function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'de', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
const txt = ($, el) => norm($(el).text());
/** every fault of one built page: each key against the gate's own answer */
function pageFaults(id, lv, built, B = B0) {
  const f = [];
  const mode = MODE[id];
  const $ = cheerio.load(built.html, null, false);
  const X = cheerio.load(built.extra.map((p) => p.bodyHtml).join(''), null, false);
  const P = `${id} L${lv}`;
  const all = norm($.root().text() + ' ' + X.root().text());
  if (/undefined|NaN|\[object|__[A-Z]/.test(all)) f.push(`${P}: a raw placeholder on the page`);
  { const bad = [...all].filter((ch) => !inFonts(ch)); if (bad.length) f.push(`${P}: the sign ${bad[0]} is in no page font`); }
  $('[data-b2-fact]').each((i, e) => { const n = e.next; if (n && n.type === 'text' && /^\s+[.,!?;:]/.test(n.data)) f.push(`${P}: a space before the punctuation after a highlight`); });
  $('[data-b2-item]').each((i, e) => { if (!$(e).attr('data-b2-key')) f.push(`${P}: item ${$(e).attr('data-b2-item')} has no key`); });
  // (the voice signs repeat on every row by design: a sign is a key, not a content picture)
  const pics = $('[data-b2-pic]').filter((i, e) => !$(e).closest('[data-b2-group]').length).map((i, e) => $(e).attr('data-b2-pic')).get().filter((p) => p !== '@leafpile');
  const dup = pics.find((p, i) => pics.indexOf(p) !== i); if (dup) f.push(`${P}: the picture ${dup} twice on the page`);
  const key = (e) => $(e).attr('data-b2-key');
  // repeated answers: three or more items of one kind never all have the same answer (the fact tables excepted)
  { const by = {}; $('[data-b2-item]').each((i, e) => { const it = $(e).attr('data-b2-item'); if (/^(rotkaeppchen|haensel|bremen)-|^c-|^count$/.test(it) || $(e).attr('data-b2-multi')) return; (by[it.replace(/\d+$/, '')] = by[it.replace(/\d+$/, '')] || []).push(key(e)); });
    for (const [k, ks] of Object.entries(by)) if (ks.length >= 3 && new Set(ks).size === 1) f.push(`${P}: every ${k} item has the answer ${ks[0]}`); }
  const right = (e) => $(e).find('[data-b2-opt]').filter((i, o) => $(o).attr('data-b2-right') === '1');
  if (mode === 'nachfragen') {
    if (!$('[data-b2-cuekey]').length) f.push(`${P}: no key to the bubbles under the instruction`);
    if (lv === 3) { const own = $('[data-b2-ownscene]').map((i, e) => $(e).attr('data-b2-ownscene')).get(); if (own.length !== 2 || own.filter((k) => k === 'who').length !== 1) f.push(`${P}: the own scenes are ${own.join('+')}, not one a card covers and one it does not`); }
    const cardNo = {};
    $('[data-b2-cardno]').each((i, c) => { const t = txt($, $(c).find('[data-b2-card]')); const k = (CARD_OF.find(([, re]) => re.test(t)) || [])[0]; if (k) cardNo[k] = $(c).attr('data-b2-cardno'); });
    if (Object.keys(cardNo).length !== 4) f.push(`${P}: the four question cards are not four kinds`);
    $('[data-b2-item]').each((i, e) => {
      const bub = $(e).find('.b2-bubble').first(), t = txt($, bub);
      const kind = !/\s/.test(t) ? 'fast' : bub.find('span[style*="color"]').length ? 'word' : /(?<!\p{L})(da|dort|irgendwo)(?!\p{L})/u.test(t) ? 'show' : 'quiet';
      if (key(e) !== cardNo[kind]) f.push(`${P}: the scene «${t.slice(0, 30)}» is keyed card ${key(e)}, the gate says ${cardNo[kind]} (${kind})`);
    });
  } else if (mode === 'hoerauftrag') {
    $('[data-b2-item="eat"]').each((i, e) => { const want = $(e).find('[data-b2-opt]').map((j, o) => (IGEL_EATS[$(o).attr('data-b2-opt')] ? '1' : '0')).get().join(''); if (key(e) !== want) f.push(`${P}: the food row is keyed ${key(e)}, the gate says ${want}`); });
    $('[data-b2-item="sleep"]').each((i, e) => { const want = String($(e).find('[data-b2-opt]').map((j, o) => $(o).attr('data-b2-opt')).get().indexOf(IGEL_SLEEPS) + 1); if (key(e) !== want) f.push(`${P}: the winter place is keyed ${key(e)}, the gate says ${want}`); });
    $('[data-b2-item^="k"]').each((i, e) => { const q = txt($, $(e).find('.b2-label').first()); if (key(e) !== KEYQ[q]) f.push(`${P}: «${q}» is keyed «${key(e)}», the gate says «${KEYQ[q]}»`); });
    if (lv >= 2 && !$('[data-b2-item^="k"]').length) f.push(`${P}: no keyword question`);
    const inBox = $('[data-b2-question2]').map((i, e) => txt($, e)).get();
    $('[data-b2-item^="k"]').each((i, e) => { const q = txt($, $(e).find('.b2-label').first()); if (!inBox.includes(q)) f.push(`${P}: «${q}» is not in the Hörauftrag box`); });
  } else if (mode === 'stimme') {
    $('[data-b2-item]').each((i, e) => {
      const s = txt($, $(e).find('.b2-wrap').first()), r = STIMME_READ[s];
      if (!r) { f.push(`${P}: «${s}» has no reading`); return; }
      const want = lv === 1 ? ['v'] : ['v', 't', 'f'].filter((g, k) => r[k]);
      const got = $(e).find('[data-b2-group]').map((j, g) => $(g).attr('data-b2-group')).get();
      if (got.join() !== want.join()) f.push(`${P}: «${s}» asks ${got.join('+')}, the gate says ${want.join('+')}`);
      $(e).find('[data-b2-group]').each((j, g) => { const k = { v: 0, t: 1, f: 2 }[$(g).attr('data-b2-group')]; const rr = $(g).find('[data-b2-opt]').filter((q, o) => $(o).attr('data-b2-right') === '1').map((q, o) => $(o).attr('data-b2-opt')).get(); if (rr.length !== 1 || rr[0] !== r[k]) f.push(`${P}: «${s}» ${$(g).attr('data-b2-group')} is ${rr.join('+') || 'nothing'}, the gate says ${r[k]}`); });
      if (lv === 1 && !r[0]) f.push(`${P}: «${s}» on Stufe 1 does not decide loud or quiet`);
    });
  } else if (mode === 'rollen') {
    const roles = $('[data-b2-role]').map((i, e) => $(e).attr('data-b2-role')).get();
    if (!roles.includes('regel') || roles.length !== (lv === 1 ? 3 : 4)) f.push(`${P}: the role cards are ${roles.join('+')}`);
    const tt = norm(X.root().text()); if (lv === 1 ? !/Drei Kinder/.test(tt) : !/vier Kindern/.test(tt)) f.push(`${P}: the teacher text does not fit the cards of this level`);
  } else if (mode === 'bitten') {
    $('[data-b2-item]').each((i, e) => {
      const opts = $(e).find('[data-b2-says]').toArray(); const polite = opts.map((o) => hasWord(txt($, o), 'bitte'));
      if (polite.filter(Boolean).length !== 1) { f.push(`${P}: a situation has not one polite request`); return; }
      const want = polite[0] ? 'oben' : 'unten'; if (key(e) !== want) f.push(`${P}: a situation is keyed ${key(e)}, the gate says ${want}`);
      if (right(e).length !== 1 || !hasWord(txt($, right(e)), 'bitte')) f.push(`${P}: the right bubble is not the request`);
    });
    const tops = $('[data-b2-item]').map((i, e) => key(e)).get(); if (tops.filter((k) => k === 'oben').length * 2 !== tops.length) f.push(`${P}: the requests are not half on top`);
    const says = (k) => $(`[data-b2-says="${k}"]`).map((i, e) => txt($, e)).get();
    if (!says('bitte').some((s) => !/\?/.test(s)) || !says('befehl').some((s) => /\?/.test(s))) f.push(`${P}: the punctuation tells the request from the order`);
  } else if (mode === 'sachtext') {
    $('[data-b2-item]').each((i, e) => {
      const q = txt($, $(e).find('.b2-wrap').first()), own = FUCHS_Q[q];
      if (!own) { f.push(`${P}: «${q}» has no reading`); return; }
      if (lv === 1) { const w1 = FUCHS_L1[q] || own[1]; if (key(e) !== w1 || txt($, right(e)) !== w1) f.push(`${P}: «${q}» is keyed «${key(e)}», the gate says «${w1}»`); if (right(e).length !== 1) f.push(`${P}: «${q}» has not one right option`); }
      else if (key(e) !== String(own[0] + 1)) f.push(`${P}: «${q}» is keyed part ${key(e)}, the gate says ${own[0] + 1}`);
    });
    const qs = $('[data-b2-item]').map((i, e) => txt($, $(e).find('.b2-wrap').first())).get(); if (new Set(qs).size !== qs.length) f.push(`${P}: a question twice`);
    for (const re of SAME_ASK) if (qs.filter((q) => re.test(q)).length > 1) f.push(`${P}: two questions ask where the fox lives`);
    $('[data-b2-caption]').each((i, e) => { if (/[.!?]$/.test(txt($, e))) f.push(`${P}: the caption «${txt($, e)}» ends with a full stop`); });
  } else if (mode === 'plakat' && lv === 1) {
    const an = B.TIERE.find((t) => t.name === built.meta.animal);
    $('[data-b2-item]').each((i, e) => { const w = txt($, e); const fld = B.FIELDS.map((x) => x[0]).filter((k) => an[k].includes(w)); if (fld.length !== 1 || key(e) !== fld[0]) f.push(`${P}: «${w}» is keyed ${key(e)}, the gate says ${fld.join('/') || 'no field'}`); });
    const ws = $('[data-b2-item]').map((i, e) => txt($, e)).get(); if (new Set(ws).size !== ws.length) f.push(`${P}: a word twice in the word list`);
    if (!ws.includes(an.aussehen[0])) f.push(`${P}: the word list leaves out «${an.aussehen[0]}», what one sees first of ${an.name}`);
  } else if (mode === 'stichwortkarten' && lv === 1) {
    const an = B.TIERE.find((t) => t.name === built.meta.animal);
    const tt = norm(X.root().text());
    $('[data-b2-kcard]').each((i, c) => { const fld = $(c).attr('data-b2-kcard'); if (!an[fld]) return; const it = $(c).find('[data-b2-item]'); const want = it.find('[data-b2-opt]').map((j, o) => (an[fld].includes($(o).attr('data-b2-opt')) ? '1' : '0')).get().join(''); if (key(it) !== want) f.push(`${P}: card ${fld} is keyed ${key(it)}, the gate says ${want}`);
      const rightW = it.find('[data-b2-opt]').filter((j, o) => an[fld].includes($(o).attr('data-b2-opt'))).map((j, o) => $(o).attr('data-b2-opt')).get(); if (!tt.includes(`Karte ${i + 1}: ${rightW.join(', ')}`)) f.push(`${P}: the key of card ${i + 1} does not give its words in full`); });
    if (/\*/.test(tt)) f.push(`${P}: a star note in the key`);
  }
  if (mode === 'stichwortkarten') {
    const ch = $('[data-b2-talkcheck] .b2-label').map((i, e) => txt($, e)).get(); if (ch.length !== 4 || !ch.every((c) => /^Du /.test(c))) f.push(`${P}: the partner's checklist does not speak to the child who presents`);
  } else if (mode === 'buecherei') {
    const shelfOf = {}; $('[data-b2-shelf]').each((i, s) => { shelfOf[txt($, $(s).find('.b2-label'))] = $(s).attr('data-b2-shelf'); });
    if (Object.keys(shelfOf).length !== 6) f.push(`${P}: the plan has not six signed shelves`);
    $('[data-b2-item^="f"]').each((i, e) => { const t = txt($, $(e).find('.b2-wrap')); const want = shelfOf[FIND[t]]; if (!want || key(e) !== want) f.push(`${P}: «${t}» is keyed shelf ${key(e)}, the gate says ${want}`); });
    const fs = $('[data-b2-item^="f"]').map((i, e) => key(e)).get();
    if (fs.length !== (lv === 2 ? 8 : 4)) f.push(`${P}: ${fs.length} shelf tasks`);
    if (lv !== 2 && new Set(fs).size !== fs.length) f.push(`${P}: two tasks lead to one shelf`);
    if (fs.some((k) => fs.filter((x) => x === k).length > 2)) f.push(`${P}: three tasks lead to one shelf`);
    $('[data-b2-shelf]').each((i, s) => { if (UMBRELLA_SHELF.includes(txt($, $(s).find('.b2-label')))) f.push(`${P}: the shelf «${txt($, $(s).find('.b2-label'))}» names books of other shelves too`); });
    if (lv === 3) {
      const rules = txt($, $('[data-b2-rules]')); const n = (/darfst (\d+) Bücher/.exec(rules) || [])[1], w = (/(\d+) Wochen/.exec(rules) || [])[1];
      const r = $('[data-b2-item^="r"]').map((i, e) => key(e)).get(); if (r[0] !== n || r[1] !== w) f.push(`${P}: the rule questions are keyed ${r.join('/')}, the rules say ${n}/${w}`);
    }
  } else if (mode === 'maerchen') {
    const ids = $('[data-b2-tale]').map((i, e) => $(e).attr('data-b2-tale')).get();
    if (ids.length !== (lv === 1 ? 1 : 2)) f.push(`${P}: ${ids.length} tales`);
    if (lv === 1 && ids.includes('bremen')) f.push(`${P}: Stufe 1 reads the least typical tale`);
    const tt = norm(X('[data-b2-teacherpage]').text());
    for (const [tid, n] of Object.entries(TALE_NUM)) if (ids.includes(tid) !== tt.includes(n)) f.push(`${P}: the teacher's note on the number ${ids.includes(tid) ? 'leaves out' : 'names'} ${tid}`);
    if (lv === 3 && !$('.b2-label').filter((i, e) => txt($, e) === 'Mein Märchen heißt:').length) f.push(`${P}: no line for the name of the child's own tale`);
    for (const tid of ids) {
      const t = B.MAERCHEN.find((x) => x.id === tid); if (!t || !TALE[tid]) { f.push(`${P}: the tale ${tid} has no reading`); continue; }
      const want = Object.assign({ anfang: taleAnfang(t), zahl: taleZahl(t) }, TALE[tid]);
      for (const fe of B.FEATURES) { const k = key($(`[data-b2-item="${tid}-${fe.id}"]`)); if (k !== (want[fe.id] ? 'ja' : 'nein')) f.push(`${P}: ${t.title} / ${fe.id} is keyed ${k}, the gate says ${want[fe.id] ? 'ja' : 'nein'}`); }
      const page = X(`[data-b2-taletext="${tid}"]`); if (!page.length || norm(page.find('[data-b2-par]').map((i, p) => X(p).text()).get().join(' ')) !== norm(t.text.join(' '))) f.push(`${P}: the text of ${t.title} is not printed for the children`);
    }
  } else if (mode === 'nacherzaehlen') {
    const ids = lv === 1 ? ROTK_L1 : ROTK_ORDER;
    const letterOf = {}; X('[data-b2-card]').each((i, c) => { letterOf[X(c).attr('data-b2-card')] = norm(X(c).find('.b2-label').first().text()); });
    if (Object.keys(letterOf).length !== ids.length) f.push(`${P}: ${Object.keys(letterOf).length} cut-out cards, the tale needs ${ids.length}`);
    $('[data-b2-item^="g"]').each((i, e) => { const want = letterOf[ids[i]]; if (key(e) !== want) f.push(`${P}: field ${i + 1} is keyed ${key(e)}, the gate says ${want} (${ids[i]})`); });
    const cardOrder = X('[data-b2-card]').map((i, c) => X(c).attr('data-b2-card')).get(); if (cardOrder.join() === ids.join()) f.push(`${P}: the cut-out cards stand in the order of the tale`);
  } else if (mode === 'ueberarbeiten') {
    const title = txt($, $('[data-b2-draft] .l2-head').first()).replace(/^Ein Text von Mia: /, ''); const d = B.ENTWURF.find((x) => x.title === title);
    if (!d) { f.push(`${P}: the draft «${title}» is unknown`); return f; }
    const shown = $('[data-b2-sentence]').map((i, s) => txt($, $(s).find('.l2-sent'))).get();
    if (shown.length !== 5) f.push(`${P}: ${shown.length} sentences in the draft`);
    const r = readDraft(d, shown);
    if (lv === 1) { if (!shown.every((s) => s.startsWith('Dann ')) || r.fehlt === 'ja' || r.reihe === 'nein') f.push(`${P}: the Stufe-1 draft is not five whole events in order, each after a crossed-out Dann`); }
    if (lv >= 2) {
      if (r.gleich === '?') f.push(`${P}: two sentences start with Dann: neither many nor few`);
      if (/Alle Sätze fangen mit/.test($.root().text()) || $('[data-b2-draft] [style*="line-through"]').length) f.push(`${P}: the page tells the child that all sentences start with Dann`);
      if (!$('[data-b2-insertmark]').length) f.push(`${P}: the insertion mark is not drawn`);
      for (const [it, want] of [['miss', r.miss], ['first', r.first]]) { const k = key($(`[data-b2-item="${it}"]`)); if (k !== String(want)) f.push(`${P}: the ${it === 'miss' ? 'missing word' : 'first sentence'} is keyed ${k}, the gate says ${want}`); }
      $('[data-b2-item^="c-"]').each((i, e) => { const id = $(e).attr('data-b2-item').slice(2); if (key(e) !== r[id] || txt($, right(e)) !== r[id]) f.push(`${P}: the checklist question ${id} is keyed ${key(e)}, the gate says ${r[id]}`); });
      if (r.miss !== '-' && !/Jedes passende Wort ist richtig/.test(X.root().text())) f.push(`${P}: the key names one word as the only missing word`);
    }
  } else if (mode === 'einladung') {
    if (lv === 1) {
      const note = B.EINLADUNG.notes.find((n) => n.wozu === built.meta.note); const noteText = txt($, $('[data-b2-note]'));
      $('[data-b2-item^="gap-"]').each((i, e) => { const id = $(e).attr('data-b2-item').slice(4); if (!note || key(e) !== note[id] || !noteText.includes(key(e))) f.push(`${P}: the gap ${id} is keyed «${key(e)}», the note says «${note && note[id]}»`); });
      if ($('[data-b2-item^="gap-"]').length !== 5) f.push(`${P}: not five gaps`);
    }
    if (lv === 3) {
      // which birthday it is: the one whose facts the text names most often (two birthdays share «meinem Geburtstag»)
      const best = (t) => B.EINLADUNG.birthday.map((x) => [x, B.EINLADUNG.facts.filter(([id]) => t.includes(x[id])).length]).sort((p, q) => q[1] - p[1])[0][0];
      const b = txt($, $('[data-b2-bday="b"]')); const bd = best(b);
      const missing = bd ? B.EINLADUNG.facts.map((x) => x[0]).filter((id) => !b.includes(bd[id])) : [];
      if (missing.length !== 1) f.push(`${P}: the second invitation misses ${missing.length} facts`);
      else if (key($('[data-b2-item="missing"]')) !== missing[0]) f.push(`${P}: «what is missing» is keyed ${key($('[data-b2-item="missing"]'))}, the gate says ${missing[0]}`);
      const a = txt($, $('[data-b2-bday="a"]')); const ad = best(a); if (!ad || B.EINLADUNG.facts.some(([id]) => !a.includes(ad[id]))) f.push(`${P}: the first invitation is not complete`);
      for (const [t, who] of [[a, ad], [b, bd]]) if (who && /Bade/.test(t) && !/bad/i.test(who.wo)) f.push(`${P}: swimwear for a party ${who.wo}`);
    }
  } else if (mode === 'brief') {
    const L = B.BRIEF.find((x) => x.anrede === built.meta.letter);
    if (lv === 1) {
      const val = { ort: L.ort, anrede: L.anrede, text: L.text[0], gruss: L.gruss, unter: L.unter };
      const letterOf = {}; $('[data-b2-tag]').each((i, t) => { const id = $(t).attr('data-b2-tag'); if (!txt($, $(t).parent()).includes(val[id])) f.push(`${P}: the tag ${id} does not stand at its part`); letterOf[id] = txt($, t); });
      $('[data-b2-item^="p-"]').each((i, e) => { const id = $(e).attr('data-b2-item').slice(2); if (key(e) !== letterOf[id]) f.push(`${P}: ${id} is keyed ${key(e)}, the gate says ${letterOf[id]}`); });
      if (B.BRIEF_PARTS.every(([id], i) => letterOf[id] === String.fromCharCode(65 + i))) f.push(`${P}: the letters stand in the order of the parts`);
    }
  } else if (mode === 'buchsteckbrief') {
    const illu = (/Mit Bildern von (.+)$/.exec(txt($, $('[data-b2-cv="illu"]'))) || [])[1]; const lab = txt($, $('[data-b2-label="illu"]'));
    const fem = ILLU_FEMALE.includes(illu); if (fem !== /^Illustratorin/.test(lab) || fem !== /Sie hat/.test(lab)) f.push(`${P}: the label «${lab}» does not follow the illustrator ${illu}`);
    if (!$('.b2-label').filter((i, e) => txt($, e) === 'Illustratorin oder Illustrator:').length) f.push(`${P}: the form has no line for the illustrator`);
  } else if (mode === 'gedicht') {
    if (/Absatz/.test(txt($, $('[data-b2-legend]')))) f.push(`${P}: the legend calls a stanza a paragraph`);
    const verses = $('[data-b2-vers]').map((i, v) => txt($, $(v).find('.l2-sent'))).get(); const stanzas = $('[data-b2-stanza]').length;
    const ends = verses.map(lastWord);
    const k = key($('[data-b2-item="count"]')); const wantCount = String(lv === 1 ? verses.length : stanzas); if (k !== wantCount) f.push(`${P}: the count is keyed ${k}, the gate counts ${wantCount}`);
    const wq = (/«([^»]+)»/.exec(txt($, $('[data-b2-item="where"]'))) || [])[1]; const at = ends.map((w, i) => (w === wq ? i + 1 : 0)).filter(Boolean);
    if (at.length !== 1 || key($('[data-b2-item="where"]')) !== String(at[0])) f.push(`${P}: «${wq}» is keyed verse ${key($('[data-b2-item="where"]'))}, the gate finds it at ${at.join('+') || 'none'}`);
    const rq = (/«([^»]+)»/.exec(txt($, $('[data-b2-item="rhyme"]'))) || [])[1]; const partners = ends.filter((w) => w !== rq && rhymeKey(w) === rhymeKey(rq));
    if (partners.length !== 1 || key($('[data-b2-item="rhyme"]')) !== partners[0]) f.push(`${P}: the rhyme on «${rq}» is keyed «${key($('[data-b2-item="rhyme"]'))}», the gate finds ${partners.join('+') || 'none'}`);
    if (!/im Gedicht/.test(txt($, $('[data-b2-item="rhyme"]')))) f.push(`${P}: the rhyme question does not say «im Gedicht» (any rhyme would be right)`);
    if (rq === wq || partners.includes(wq)) f.push(`${P}: two questions ask about «${wq}»`);
  } else if (mode === 'auswendig') {
    const v1 = $('[data-b2-version="1"] .l2-sent').map((i, s) => txt($, s)).get();
    const v2 = $('[data-b2-version="2"] [data-b2-pic]').map((i, p) => $(p).attr('data-b2-pic')).get();
    const want = v1.map((l) => POEM_PIC[lastWord(l)]);
    if (want.join() !== v2.join()) f.push(`${P}: the pictures do not show the end words of the poem`);
    const v3 = $('[data-b2-version="3"] .l2-sent').map((i, s) => txt($, s)).get();
    if (v3.length !== v1.length || v3.some((s, i) => !v1[i].startsWith(s))) f.push(`${P}: the first words are not the beginnings of the verses`);
    const st = $('[data-b2-version="1"] .l2-sent').map((i, s) => $(s).find('[data-b2-stress]').length).get();
    if (lv === 3 ? st.some((n) => n !== 2) : st.some((n) => n > 0)) f.push(`${P}: the stress marks are ${st.join(',')} a verse`);
    if (lv === 3 && !/die unterstrichenen Wörter betonen/.test($.root().text())) f.push(`${P}: the talk list does not ask for the stressed words`);
  }
  return f;
}
/** the places of one page, pooled per type x level */
function places(id, lv, built) {
  const mode = MODE[id];
  const $ = cheerio.load(built.html, null, false);
  const out = { keysAt: {}, multiAt: {}, firstRight: [], lenRight: [], capRight: [], groupFirst: [], meta: [], pattern: [] };
  if (mode === 'ueberarbeiten') { const c = ['fehlt', 'gleich', 'reihe', 'schluss'].map((q) => $(`[data-b2-item="c-${q}"]`).attr('data-b2-key') || '').join(','); if (c !== ',,,') out.pattern.push(c); }
  const items = $('[data-b2-item]').toArray();
  items.forEach((e, i) => {
    const k = $(e).attr('data-b2-key'), at = `${$(e).attr('data-b2-item').replace(/\d+$/, '')}#${i}`;
    if ($(e).attr('data-b2-multi')) k.split('').forEach((c, j) => { (out.multiAt[j] = out.multiAt[j] || []).push(c); });
    else (out.keysAt[at] = out.keysAt[at] || []).push(k);
    const opts = $(e).find('[data-b2-opt]').toArray();
    // the revising checklist is a fact list (ja | nein in that order on every row), not a choice whose place is drawn
    if (opts.length >= 2 && !$(e).attr('data-b2-multi') && !$(e).find('[data-b2-group]').length && !/^c-/.test($(e).attr('data-b2-item'))) {
      const r = opts.findIndex((o) => $(o).attr('data-b2-right') === '1'); out.firstRight.push([r, opts.length]);
      // the length of a TEXT option (a picture option is chosen by its picture; its word only names it)
      if (!$(e).find('[data-b2-opt] img, [data-b2-opt] [data-b2-leafpile]').length) { const cap = opts.map((o) => /^\p{Lu}/u.test(norm($(o).text()))); const odd = cap.filter((c) => c === cap[r]).length === 1 && opts.length > 2; out.capRight.push([odd ? 1 : 0, opts.length]); const lens = opts.map((o) => norm($(o).text()).length); out.lenRight.push([lens[r] === Math.max(...lens) && lens.filter((x) => x === lens[r]).length === 1 ? 1 : 0, opts.length]); }
    }
    $(e).find('[data-b2-group]').each((j, g) => { const o = $(g).find('[data-b2-opt]').toArray(); out.groupFirst.push([$(g).attr('data-b2-group'), o.findIndex((x) => $(x).attr('data-b2-right') === '1'), o.length]); });
  });
  if (mode === 'nacherzaehlen' || mode === 'brief') out.meta.push(JSON.stringify(built.meta.order || ''));
  if (mode === 'einladung') out.meta.push(built.meta.missing || built.meta.note || '');
  return out;
}
const share = (arr, v) => arr.filter((x) => x === v).length / Math.max(1, arr.length);
/** the tells of one type x level, from the pooled places */
function tellFaults(name, T) {
  const f = [];
  // a place never holds one answer much more often than the same kind of item holds it anywhere on the page
  // (3.5 standard errors, at least 12 points)
  for (const [at, ks] of Object.entries(T.keysAt)) {
    if (ks.length < 50) continue;
    const kind = at.split('#')[0];
    const pool = Object.entries(T.keysAt).filter(([j]) => j.split('#')[0] === kind).flatMap(([, a]) => a);
    for (const v of new Set(ks)) { const r = share(ks, v), base = share(pool, v), lim = Math.max(0.12, 3.5 * Math.sqrt(base * (1 - base) / ks.length)); if (r - base > lim) f.push(`${name}: place ${at} holds ${v} ${(r * 100).toFixed(0)} % of the time (the item kind: ${(base * 100).toFixed(0)} %)`); }
    // and one answer never fills the whole kind (the answer would need no reading)
    if (pool.length >= 100 && new Set(pool).size === 1 && !/^(eat|sleep)$/.test(kind)) f.push(`${name}: every ${kind} item has the answer ${pool[0]}`);
  }
  // several right pictures in a row: every place right about as often as the row's own mix
  const allM = Object.values(T.multiAt).flat();
  for (const [j, cs] of Object.entries(T.multiAt)) { if (cs.length < 50) continue; const r = share(cs, '1'), base = share(allM, '1'); if (Math.abs(r - base) > Math.max(0.12, 3.5 * Math.sqrt(base * (1 - base) / cs.length))) f.push(`${name}: picture ${Number(j) + 1} of a row is right ${(r * 100).toFixed(0)} % of the time (the row: ${(base * 100).toFixed(0)} %)`); }
  // the right option: never mostly first, never mostly last, never mostly the longest
  if (T.firstRight.length > 50) {
    const byN = {}; T.firstRight.forEach(([i, n]) => { (byN[n] = byN[n] || []).push(i); });
    for (const [n, arr] of Object.entries(byN)) { if (arr.length < 50) continue; for (let p = 0; p < n; p++) { const r = share(arr, p); if (r > 1 / n + 0.12) f.push(`${name}: the right option stands at place ${p + 1} of ${n} ${(r * 100).toFixed(0)} % of the time`); } }
  }
  // the right option is never the only one written with (or without) a capital much more often than chance
  { const byN = {}; T.capRight.forEach(([x, n]) => { (byN[n] = byN[n] || []).push(x); }); for (const [n, a] of Object.entries(byN)) { if (a.length < 50) continue; const r = share(a, 1); if (r > 1 / n + 0.15) f.push(`${name}: the right option is the only one with its capital or small letter ${(r * 100).toFixed(0)} % of the time`); } }
  { const byN = {}; T.lenRight.forEach(([x, n]) => { (byN[n] = byN[n] || []).push(x); }); for (const [n, a] of Object.entries(byN)) { if (a.length < 50) continue; const r = share(a, 1); if (r > 1 / n + 0.2) f.push(`${name}: the right option is the longest ${(r * 100).toFixed(0)} % of the time`); } }
  if (T.groupFirst.length > 50) {
    const by = {}; T.groupFirst.forEach(([g, i, n]) => { (by[g + n] = by[g + n] || { n, a: [] }).a.push(i); });
    for (const [g, { n, a }] of Object.entries(by)) { if (a.length < 40) continue; for (let p = 0; p < n; p++) { const r = share(a, p); if (r > 1 / n + 0.25) f.push(`${name}: in group ${g} the right sign is number ${p + 1} ${(r * 100).toFixed(0)} % of the time`); } }
  }
  // Mia's checklist: the answers change from copy to copy (at least three patterns, none on more than half the copies)
  if (T.pattern && T.pattern.length > 50) { const vals = new Set(T.pattern); if (vals.size < 3) f.push(`${name}: the checklist has only ${vals.size} answer patterns`); for (const v of vals) if (share(T.pattern, v) > 0.5) f.push(`${name}: the checklist answers ${v} on ${(share(T.pattern, v) * 100).toFixed(0)} % of the copies`); }
  if (T.meta.length > 50) { const vals = new Set(T.meta); for (const v of vals) { const r = share(T.meta, v); if (vals.size > 1 && r > 1 / vals.size + 0.12) f.push(`${name}: the same ${v ? 'choice' : 'page'} ${(r * 100).toFixed(0)} % of the time`); } }
  return f;
}
/** the structure of a page and of its child pages (zones, the attribute names it uses, the task words it prints), to tell
 * the levels apart (a writing level can differ only on its writing page) */
function structure(html) {
  const $ = cheerio.load(html, null, false);
  const z = $('[data-b2-zone]').map((i, e) => $(e).attr('data-b2-zone')).get().join(',');
  const n = {}; $('*').each((i, e) => { for (const k of Object.keys(e.attribs)) if (/^data-b2/.test(k) && !/level/.test(k)) n[k] = (n[k] || 0) + 1; });
  const words = $('.l2-head,.l2-small,.b2-label').map((i, e) => norm($(e).text())).get().join('/');
  return z + '|' + Object.keys(n).sort().map((k) => k + n[k]).join(',') + '|' + words;
}

(async () => {
  const t0 = Date.now();
  // 1. registry
  const SE = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.en.json'), 'utf8')), SD = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.de.json'), 'utf8'));
  const LI = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'level-instructions.json'), 'utf8'));
  ok(IDS.length === 21 || ONLY.length, `${IDS.length} types, not 21`);
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    ok(t.b2Mode === MODE[id], `${id}: mode ${t.b2Mode}, the gate expects ${MODE[id]}`);
    ok(JSON.stringify(t.onlyLocales) === '["de"]', `${id}: onlyLocales is ${JSON.stringify(t.onlyLocales)}`);
    let refused = false; try { t.build({ theme: null, difficulty: 2, locale: 'en', unit: null }, { rng: makeRng('en-refusal'), variant: 1, seedVariant: 1 }); } catch (e) { refused = /German only/.test(e.message); }
    ok(refused, `${id}: an English page is built`);
    for (const [S, loc] of [[SE, 'en'], [SD, 'de']]) ok(S[id] && S[id].title && S[id].title.length <= 70 && S[id].instruction, `${id}: the ${loc} title is missing or over 70 characters, or no instruction`);
    for (const lv of ['1', '2', '3']) for (const loc of ['en', 'de']) ok(LI[id] && LI[id][lv] && LI[id][lv][loc], `${id}: no ${loc} instruction for level ${lv}`);
    ok(typeof t.levelSetWords === 'function', `${id}: no levelSetWords`);
    for (const lv of [1, 2, 3]) {
      const ws = [1, 2, 3, 4, 5, 6].map((s) => t.levelSetWords(buildPage(t, lv, s).meta).join('|'));
      ok(ws.every(Boolean), `${id} L${lv}: levelSetWords names no task`);
      if (isTemplate(MODE[id], lv)) ok(new Set(ws).size === 1, `${id} L${lv}: a template page differs between copies`);
      else ok(new Set(ws).size >= 2, `${id} L${lv}: six copies ask the same (levelSetWords)`);
    }
  }
  // 2. the bank
  const bf = bankFaults(B0); bf.forEach((x) => ok(false, 'bank: ' + x)); if (!bf.length) pass++;
  // 3 + 4. pages and tells
  let built = 0;
  const tells = {};
  for (const id of IDS) {
    const t = loadType(id);
    const lsig = {};
    for (const lv of [1, 2, 3]) {
      const seen = new Set();
      const T = { keysAt: {}, multiAt: {}, firstRight: [], lenRight: [], capRight: [], groupFirst: [], meta: [], pattern: [] };
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message}`); continue; }
        built++;
        const pf = pageFaults(id, lv, b); pf.slice(0, 3).forEach((x) => ok(false, `seed ${s}: ${x}`)); if (!pf.length) pass++;
        seen.add(crypto.createHash('sha1').update(b.html + JSON.stringify(b.extra)).digest('hex'));
        const pl = places(id, lv, b);
        for (const [k, v] of Object.entries(pl.keysAt)) (T.keysAt[k] = T.keysAt[k] || []).push(...v);
        for (const [k, v] of Object.entries(pl.multiAt)) (T.multiAt[k] = T.multiAt[k] || []).push(...v);
        T.firstRight.push(...pl.firstRight); T.lenRight.push(...pl.lenRight); T.capRight.push(...pl.capRight); T.groupFirst.push(...pl.groupFirst); T.meta.push(...pl.meta); T.pattern.push(...pl.pattern);
        if (s === 1) lsig[lv] = structure(b.html + b.extra.map((x) => x.bodyHtml).filter((h) => /data-b2-childpage/.test(h)).join(''));
      }
      // a template is one page; the memory poem has as many pages as the bank has poems; every other page at least three
      const minDistinct = isTemplate(MODE[id], lv) ? 1 : MODE[id] === 'auswendig' ? B0.MERKGEDICHTE.length : MODE[id] === 'maerchen' && lv === 1 ? B0.MAERCHEN.length - 1 : Math.min(3, SEEDS);
      ok(seen.size >= minDistinct, `${id} L${lv}: only ${seen.size} distinct pages`);
      if (!['maerchen', 'ueberarbeiten'].includes(MODE[id]) || true) tells[`${id} L${lv}`] = T;
    }
    ok(lsig[1] !== lsig[2] && lsig[2] !== lsig[3] && lsig[1] !== lsig[3], `${id}: two levels build the same kind of page`);
  }
  // facts are not places: the tale table and Mia's checklist hold the same answer on purpose; the gate judges only the
  // places whose answers the factory draws
  const FACT_PLACES = /^(rotkaeppchen|haensel|bremen)-|^c-|^count#|^r#|^gap-|^miss#|^first#/;
  for (const [name, T] of Object.entries(tells)) { for (const k of Object.keys(T.keysAt)) if (FACT_PLACES.test(k)) delete T.keysAt[k]; const tf = tellFaults(name, T); tf.forEach((x) => ok(false, x)); if (!tf.length) pass++; }
  console.log(`build: ${built} pages (${SEEDS} seeds a level), ${((Date.now() - t0) / 1000).toFixed(0)} s`);

  // 6. poisons (bank, page, tells), each against its clean control
  let killed = 0, poisons = 0;
  const clean = (name, faults) => { poisons++; if (!faults.length) killed++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  if (!NO_POISON) {
    const fresh = () => { const b = JSON.parse(JSON.stringify(B0)); b.BUECH.rules = B0.BUECH.rules; return b; };
    clean('P0 the bank', bankFaults(fresh()));
    const BP = (name, fn, re) => { const b = fresh(); fn(b); judge(name, bankFaults(b), re); };
    BP('P1 a Stimme sentence that names its answer', (b) => { b.STIMME[0].s = 'Pst, sprich leise, das Baby schläft.'; STIMME_READ[b.STIMME[0].s] = ['leise', null, null]; }, /says leise, the answer of its own item/);
    BP('P2 a Stimme sentence keyed against the gate', (b) => { b.STIMME[1].t = 'langsam'; }, /in the bank, .* to the gate/);
    BP('P3 a hedgehog food the text does not name', (b) => { b.HOER.eatRight.push(['fruits/apple', 'Apfel']); }, /Apfel is no food of the hedgehog/);
    BP('P4 a wrong food the text names', (b) => { b.HOER.text += ' Manchmal frisst er auch eine Banane.'; }, /the text names Banane/);
    BP('P5 a keyword answer not in the text', (b) => { b.HOER.keyQ[0][1] = 'bis zum Sommer'; }, /is answered «bis zum Sommer»/);
    BP('P6 a fox answer in the wrong part', (b) => { b.FUCHS.qs[0][1] = 2; }, /part 3 .* in the bank, part 1/);
    BP('P7 a wrong option inside the answer sentence', (b) => { b.FUCHS.qs[2][3] = ['liebsten', 'Käfer']; }, /wrong option «liebsten»/);
    BP('P8 a picture not in the library', (b) => { b.COVERS[0].pic = 'animals/no_such_beast'; }, /not in the library/);
    BP('P9 a black-and-white picture', (b) => { b.STIMME_PICS.langsam = 'animals bw/snail'; }, /black-and-white|not in the library/);
    BP('P10 a poem pair that does not rhyme', (b) => { b.GEDICHTE[0].st[0][1] = 'die Vögel singen hier im Wald.'; }, /do not rhyme/);
    BP('P11 an end word twice', (b) => { b.GEDICHTE[1].st[1][0] = 'Ein Vogel baut ein kleines ein,'; }, /same word|do not rhyme/);
    BP('P12 a library task to another shelf', (b) => { b.BUECH.find[0][1] = 'sport'; }, /leads to Sport, the gate reads Tiere/);
    BP('P13 an animal word in two fields', (b) => { b.TIERE[0].wohnort.push('Käfer'); }, /Käfer stands in futter and wohnort/);
    BP('P14 a fairy tale feature keyed wrong', (b) => { b.MAERCHEN[2].has.zahl = 1; }, /zahl is 1 in the bank, 0 to the gate/);
    BP('P15 a tale that drops «Es war einmal»', (b) => { b.MAERCHEN[0].text[0] = b.MAERCHEN[0].text[0].replace('Es war einmal ein kleines Mädchen.', 'Ein kleines Mädchen lebte in einem Dorf.'); }, /anfang is 1 in the bank, 0 to the gate/);
    BP('P16 Rotkäppchen out of order', (b) => { const r = b.ROTK; [r[1], r[2]] = [r[2], r[1]]; }, /not in the order of the tale/);
    BP('P17 a missing word not in its sentence', (b) => { b.ENTWURF[0].miss = [3, 'Affen']; }, /Affen is not in event 4|more than one sentence/);
    BP('P18 an Anrede without comma', (b) => { b.BRIEF[0].anrede = 'Liebe Oma'; }, /is not «Liebe\/Lieber …,»/);
    BP('P19 a capital after the Anrede', (b) => { b.BRIEF[1].text[0] = 'Wie geht es dir?'; }, /capital after the comma/);
    BP('P20 a request without bitte', (b) => { b.BITTEN[0][3] = 'Gibst du mir die Schere?'; }, /has no bitte/);
    BP('P21 a memory-poem picture of another word', (b) => { b.MERKGEDICHTE[0].st[0][2][2] = 'pets/dog'; }, /the picture for «Tisch» is pets\/dog/);
    BP('P22 a place bubble that names the place', (b) => { b.NACH.scenes.show[0] = 'Der Kleber liegt auf dem Regal.'; }, /does not leave the place open/);
    BP('P23 two kinds of draft with the same answers', (b) => { b.ENTWURF_KINDS.C = Object.assign({}, b.ENTWURF_KINDS.A); }, /two kinds of draft have the same answers/);
    BP('P25 a missing word that leaves a whole sentence', (b) => { b.ENTWURF[4].miss = [0, 'Oma']; }, /is still a sentence/);
    BP('P26 the varied starts with two Dann', (b) => { b.ENTWURF_STARTS[1] = 'Dann'; }, /repeat «Dann»/);
    BP('P27 a who-scene that names the person', (b) => { b.NACH.who[0][0] = 'Wir treffen uns nach der Pause bei Lena.'; }, /names the person/);
    BP('P28 a shelf that names other shelves', (b) => { b.BUECH.signs[4].label = 'Sachbücher'; }, /is a name for books of other shelves/);
    BP('P29 a man marked as the woman illustrator', (b) => { b.COVERS[0].illuF = true; }, /Tom Berg is marked a woman/);
    BP('P30 Badehose in a park', (b) => { b.EINLADUNG.birthday[1].was = 'eine Badehose'; }, /swimwear/);
    BP('P31 a space before a full stop after a highlight', (b) => { b.EINLADUNG.sample.parts[6][0] = ' . Bitte bringt '; }, /space before the punctuation/);
    BP('P32 Psst beside Pst', (b) => { b.STIMME[14].s = 'Psst, die anderen lesen gerade.'; STIMME_READ[b.STIMME[14].s] = ['leise', null, null]; }, /spells Pst two ways/);
    BP('P33 every request a question', (b) => { b.BITTEN.forEach((x) => { x[3] = x[3].replace(/[.!]$/, '?').replace(/\?.*$/, '?'); if (!/\?/.test(x[3])) x[3] += '?'; }); }, /every request is a question/);
    BP('P34 two Wo-wohnt questions in one part', (b) => { b.FUCHS.qs.push(['Wo wohnt der Fuchs?', 2, 'in einem Bau unter der Erde', ['im Müll', 'in einem Nest']]); FUCHS_Q['Wo wohnt der Fuchs?'] = [2, 'in einem Bau unter der Erde']; }, /asks twice where the fox lives/);
    BP('P35 a caption with a full stop', (b) => { b.FUCHS.pics[1].cap += '.'; }, /ends with a full stop/);
    BP('P36 a stressed word not in its verse', (b) => { b.MERKGEDICHTE[0].st[0][0][3] = 'großen'; }, /stressed word «großen» is not in/);
    BP('P37 a class event that does not fit «zu unserem»', (b) => { b.EINLADUNG.notes[0].wozu = 'Lesenacht'; }, /does not fit/);
    BP('P24 the legend rhyme in a poem', (b) => { b.GEDICHTE[0].st[1][2] = 'Sie springen froh mit einem Hund,'; b.GEDICHTE[0].st[1][3] = 'der Frühling kommt mit offnem Mund.'; b.GEDICHTE[0].rhymes[3] = ['Hund', 'Mund']; }, /legend's example rhyme/);
    // page poisons: a real page, spoiled once (each against its clean page)
    const PAGES = [['G2-655', 2], ['G2-655', 3], ['G2-656', 3], ['G2-657', 1], ['G2-658', 2], ['G2-659', 1], ['G2-660', 1], ['G2-660', 2], ['G2-661', 1], ['G2-662', 1], ['G2-663', 2], ['G2-663', 3], ['G2-664', 2], ['G2-666', 1], ['G2-666', 2], ['G2-666', 3],
      ['G2-667', 2], ['G2-670', 2], ['G2-670', 3], ['G2-672', 1], ['G2-672', 3], ['G2-673', 1], ['G2-674', 1], ['G2-674', 2], ['G2-675', 2], ['G2-675', 3]];
    for (const [id, lv] of PAGES) clean(`PP0 the ${id} L${lv} page`, pageFaults(id, lv, buildPage(loadType(id), lv, 1)));
    const PP = (name, id, lv, fn, re) => { const b = buildPage(loadType(id), lv, 1); fn(b); judge(name, pageFaults(id, lv, b), re); };
    const setKey = (b, item, v) => { b.html = b.html.replace(new RegExp(`(data-b2-item="${item}"[^>]*?data-b2-key=")[^"]*"`), `$1${v}"`); };
    PP('PP1 a scene keyed with another card', 'G2-655', 2, (b) => { const k = /data-b2-item="s0" data-b2-key="(\d)"/.exec(b.html)[1]; setKey(b, 's0', k === '1' ? '2' : '1'); }, /the gate says/);
    PP('PP2 a food row keyed wrong', 'G2-656', 3, (b) => { b.html = b.html.replace(/(data-b2-item="eat" data-b2-multi="1" data-b2-key=")(\d)/, (m, a, c) => a + (c === '1' ? '0' : '1')); }, /the food row is keyed/);
    PP('PP3 a keyword question keyed wrong', 'G2-656', 3, (b) => { setKey(b, 'k0', 'im Sommer'); }, /is keyed «im Sommer»/);
    PP('PP4 a voice group with another right sign', 'G2-658', 2, (b) => { const $ = cheerio.load(b.html, null, false); const g = $('[data-b2-group]').first(); g.find('[data-b2-opt]').each((i, o) => $(o).attr('data-b2-right', $(o).attr('data-b2-right') === '1' ? '0' : '1')); b.html = $.html(); }, /the gate says/);
    PP('PP5 a request keyed at the order', 'G2-659', 1, (b) => { const k = /data-b2-item="b0" data-b2-key="(\w+)"/.exec(b.html)[1]; setKey(b, 'b0', k === 'oben' ? 'unten' : 'oben'); }, /the gate says/);
    PP('PP6 a fox question keyed wrong (Stufe 1)', 'G2-660', 1, (b) => { setKey(b, 'q0', 'Bau'); }, /is keyed «Bau»/);
    PP('PP7 a fox question keyed to another part', 'G2-660', 2, (b) => { const k = /data-b2-item="q0" data-b2-key="(\d)"/.exec(b.html)[1]; setKey(b, 'q0', k === '1' ? '2' : '1'); }, /is keyed part/);
    PP('PP8 a poster word keyed to another field', 'G2-661', 1, (b) => { const k = /data-b2-item="w0" data-b2-key="(\w+)"/.exec(b.html)[1]; setKey(b, 'w0', k === 'futter' ? 'wohnort' : 'futter'); }, /the gate says/);
    PP('PP9 a keyword card keyed wrong', 'G2-662', 1, (b) => { b.html = b.html.replace(/(data-b2-item="c0" data-b2-multi="1" data-b2-key=")(\d)/, (m, a, c) => a + (c === '1' ? '0' : '1')); }, /card \w+ is keyed/);
    PP('PP10 a library task keyed to another shelf', 'G2-663', 3, (b) => { const k = /data-b2-item="f0" data-b2-key="(\d)"/.exec(b.html)[1]; setKey(b, 'f0', k === '1' ? '2' : '1'); }, /is keyed shelf/);
    PP('PP11 a rule question against the rules', 'G2-663', 3, (b) => { setKey(b, 'r0', '9'); }, /the rules say/);
    PP('PP12 a tale feature keyed wrong', 'G2-666', 2, (b) => { b.html = b.html.replace(/(data-b2-item="\w+-zauber" data-b2-key=")(ja|nein)"/, (m, a, v) => `${a}${v === 'ja' ? 'nein' : 'ja'}"`); }, /zauber is keyed/);
    PP('PP13 a glue field keyed with another card', 'G2-667', 2, (b) => { const k = /data-b2-item="g0" data-b2-key="(\w)"/.exec(b.html)[1]; setKey(b, 'g0', k === 'A' ? 'B' : 'A'); }, /field 1 is keyed/);
    PP('PP14 the cut-out cards in the order of the tale', 'G2-667', 2, (b) => { const ids = ROTK_ORDER; b.extra[0].bodyHtml = b.extra[0].bodyHtml.replace(/<div class="l2-cut"[\s\S]*<\/div><\/div><\/div><\/div>(?=<\/div>$)/, (m) => m); const X = cheerio.load(b.extra[0].bodyHtml, null, false); const c = X('[data-b2-card]').toArray(); const par = X(c[0]).parent(); const sorted = ids.map((id) => c.find((e) => X(e).attr('data-b2-card') === id)); par.empty(); sorted.forEach((e) => par.append(e)); b.extra[0].bodyHtml = X.html(); }, /stand in the order of the tale/);
    PP('PP15 the missing word keyed to another sentence', 'G2-670', 2, (b) => { const k = /data-b2-item="miss" data-b2-key="([^"]+)"/.exec(b.html)[1]; setKey(b, 'miss', k === '1' ? '2' : '1'); }, /the missing word is keyed/);
    PP('PP16 a checklist answer flipped', 'G2-670', 2, (b) => { const k = /data-b2-item="c-schluss" data-b2-key="(\w+)"/.exec(b.html)[1]; setKey(b, 'c-schluss', k === 'ja' ? 'nein' : 'ja'); }, /schluss is keyed/);
    PP('PP16b the first sentence keyed wrong', 'G2-670', 3, (b) => { const k = /data-b2-item="first" data-b2-key="([^"]+)"/.exec(b.html)[1]; setKey(b, 'first', k === '-' ? '2' : '-'); }, /the first sentence is keyed/);
    PP('PP16c the old Dann header back', 'G2-670', 2, (b) => { b.html = b.html.replace('Verbessere Mias Text.', 'Alle Sätze fangen mit «Dann» an.'); }, /all sentences start with Dann/);
    PP('PP16d a key with one right word', 'G2-670', 2, (b) => { b.html = b.html.replace(/data-b2-item="miss" data-b2-key="-"/, 'data-b2-item="miss" data-b2-key="9"'); b.extra = b.extra.map((x) => ({ title: x.title, bodyHtml: x.bodyHtml.replace(/ Jedes passende Wort ist richtig\./, '') })); }, /the missing word is keyed|one word as the only/);
    PP('PP29 no key to the bubbles', 'G2-655', 2, (b) => { b.html = b.html.replace(/data-b2-cuekey="1"/, ''); }, /no key to the bubbles/);
    PP('PP30 two own scenes of card kinds', 'G2-655', 3, (b) => { b.html = b.html.replace('data-b2-ownscene="who"', 'data-b2-ownscene="fast"'); }, /the own scenes are/);
    PP('PP31 a keyword question not in the box', 'G2-656', 3, (b) => { b.html = b.html.replace(/data-b2-question2="0"[^>]*>[^<]*</, (m) => m.replace(/>[^<]*</, '>Wie heißt der Igel?<')); }, /is not in the Hörauftrag box/);
    PP('PP32 Stufe 1 without the rule keeper', 'G2-657', 1, (b) => { b.html = b.html.replace('data-b2-role="regel"', 'data-b2-role="zuhoer"'); }, /the role cards are/);
    PP('PP33 the colour question with the long right choice', 'G2-660', 1, (b) => { b.html = b.html.replace(/data-b2-key="rotbraun"/, 'data-b2-key="rotbraunes Fell"'); if (!/rotbraunes Fell/.test(b.html)) b.html = b.html.replace(/data-b2-key="[^"]+"/, 'data-b2-key="rotbraunes Fell"'); }, /is keyed «rotbraunes Fell»/);
    PP('PP34 the card key cut to fragments', 'G2-662', 1, (b) => { b.extra = b.extra.map((x) => ({ title: x.title, bodyHtml: x.bodyHtml.replace(/Karte 1: [^\n<]+/, 'Karte 1: nachts, leise') })); }, /does not give its words in full/);
    PP('PP35 the checklist in Ich-form', 'G2-662', 1, (b) => { b.html = b.html.replace('Du sprichst laut und deutlich.', 'Ich spreche laut und deutlich.'); }, /does not speak to the child/);
    PP('PP36 a Sachbücher shelf on the plan', 'G2-663', 2, (b) => { b.html = b.html.replace(/(data-b2-sign="wissen"[\s\S]*?<span class="b2-label"[^>]*>)Natur und Wetter/, '$1Sachbücher'); }, /names books of other shelves/);
    PP('PP37 an illustrator label of the other gender', 'G2-664', 2, (b) => { b.html = /Illustratorin/.test(b.html) ? b.html.replace('>Illustratorin<', '>Illustrator<') : b.html.replace('>Illustrator<', '>Illustratorin<'); }, /does not follow the illustrator/);
    PP('PP38 Stufe 1 with the Bremer Stadtmusikanten', 'G2-666', 1, (b) => { b.html = b.html.replace(/data-b2-tale="\w+"/, 'data-b2-tale="bremen"'); }, /least typical tale|has no reading|tales/);
    PP('PP39 the number note of another tale', 'G2-666', 2, (b) => { b.extra = b.extra.map((x) => ({ title: x.title, bodyHtml: x.bodyHtml.replace(/Bei (Rotkäppchen|Hänsel und Gretel|den Bremer Stadtmusikanten) [^.]*\.(\s*\(?[^)]*\))?/, '') })); }, /teacher's note on the number/);
    PP('PP40 the own tale without its name line', 'G2-666', 3, (b) => { b.html = b.html.replace('Mein Märchen heißt:', 'Mein Märchen:'); }, /no line for the name/);
    PP('PP41 the rhyme question on the where-word', 'G2-674', 1, (b) => { const w = /In welchem Vers steht das Wort «([^»]+)»/.exec(b.html)[1]; b.html = b.html.replace(/reimt sich auf «[^»]+»/, `reimt sich auf «${w}»`); }, /two questions ask about|the rhyme on/);
    PP('PP42 the stanza called a paragraph', 'G2-674', 2, (b) => { b.html = b.html.replace('eine Gruppe von Versen; zwischen zwei Strophen ist eine Lücke', 'ein Absatz im Gedicht'); }, /calls a stanza a paragraph/);
    PP('PP43 Stufe 3 without the stress marks', 'G2-675', 3, (b) => { b.html = b.html.replace(/data-b2-stress="1"/g, ''); }, /the stress marks are/);
    PP('PP44 a sign outside the page fonts', 'G2-670', 2, (b) => { b.extra = b.extra.map((x) => ({ title: x.title, bodyHtml: x.bodyHtml.replace('Einfügezeichen', 'Einfügezeichen ⋎') })); }, /is in no page font/);
    PP('PP45 the punctuation tells the request', 'G2-659', 1, (b) => { const $ = cheerio.load(b.html, null, false); $('[data-b2-says="befehl"]').each((k, e) => { $(e).text($(e).text().replace(/[.!?]+$/, '!')); }); $('[data-b2-says="bitte"]').each((k, e) => { $(e).text($(e).text().replace(/[.!?]+$/, '') + '?'); }); b.html = $.html(); }, /punctuation tells/);
    PP('PP46 a fox caption with a full stop', 'G2-660', 2, (b) => { b.html = b.html.replace('am liebsten</div>', 'am liebsten.</div>'); }, /ends with a full stop/);
    PP('PP47 a space before punctuation after a highlight', 'G2-672', 1, (b) => { const $ = cheerio.load(b.html, null, false); const e = $('[data-b2-fact]').toArray().find((x) => x.next && x.next.type === 'text' && /^[.,!?;:]/.test(x.next.data)) || $('[data-b2-fact]').first()[0]; if (e.next && e.next.type === 'text') e.next.data = ' .' + e.next.data; else $(e).after(' .'); b.html = $.html(); }, /space before the punctuation/);
    PP('PP48 a library task three times on one shelf', 'G2-663', 2, (b) => { const ks = [...b.html.matchAll(/data-b2-item="(f\d)" data-b2-key="(\d)"/g)]; for (const m of ks.slice(1, 4)) b.html = b.html.replace(`data-b2-item="${m[1]}" data-b2-key="${m[2]}"`, `data-b2-item="${m[1]}" data-b2-key="${ks[0][2]}"`); }, /three tasks lead to one shelf|is keyed shelf/);
    { const B2 = Object.assign({}, B0, { TIERE: B0.TIERE.map((t) => Object.assign({}, t, { aussehen: ['Gefieder'].concat(t.aussehen) })) }); const pg = buildPage(loadType('G2-661'), 1, 1); judge('PP49 the poster word list without its first look-word', pageFaults('G2-661', 1, pg, B2), /leaves out «Gefieder»/); }
    PP('PP17 an invitation gap keyed with another fact', 'G2-672', 1, (b) => { setKey(b, 'gap-wo', 'in der Mensa'); }, /the gap wo is keyed/);
    PP('PP18 «what is missing» keyed wrong', 'G2-672', 3, (b) => { const k = /data-b2-item="missing" data-b2-key="(\w+)"/.exec(b.html)[1]; setKey(b, 'missing', k === 'wo' ? 'was' : 'wo'); }, /«what is missing» is keyed/);
    PP('PP19 a letter part keyed with another letter', 'G2-673', 1, (b) => { const k = /data-b2-item="p-anrede" data-b2-key="(\w)"/.exec(b.html)[1]; setKey(b, 'p-anrede', k === 'A' ? 'B' : 'A'); }, /anrede is keyed/);
    PP('PP20 a verse keyed wrong', 'G2-674', 2, (b) => { const k = /data-b2-item="where" data-b2-key="(\d)"/.exec(b.html)[1]; setKey(b, 'where', k === '1' ? '2' : '1'); }, /is keyed verse/);
    PP('PP21 a rhyme keyed wrong', 'G2-674', 2, (b) => { setKey(b, 'rhyme', 'Hund'); }, /the rhyme on .* is keyed «Hund»/);
    PP('PP22 the rhyme question without «im Gedicht»', 'G2-674', 2, (b) => { b.html = b.html.replace('Welches Wort im Gedicht reimt sich auf', 'Was reimt sich auf'); }, /does not say «im Gedicht»/);
    PP('PP23 a memory-poem picture swapped', 'G2-675', 2, (b) => { const ps = [...b.html.matchAll(/data-b2-pic="([^"]+)"/g)].map((m) => m[1]); b.html = b.html.replace(`data-b2-pic="${ps[0]}"`, `data-b2-pic="${ps[1]}"`); }, /pictures do not show the end words|twice on the page/);
    PP('PP23b one answer for every item', 'G2-658', 1, (b) => { b.html = b.html.replace(/(data-b2-item="v\d+" data-b2-key=")\w+"/g, '$1leise"'); }, /every v item has the answer leise/);
    PP('PP24 an item without its key', 'G2-660', 1, (b) => { setKey(b, 'q1', ''); }, /has no key/);
    PP('PP25 a raw placeholder', 'G2-661', 1, (b) => { b.html = b.html.replace('Wörter für dein Plakat', 'Wörter für undefined'); }, /raw placeholder/);
    PP('PP26 a picture twice', 'G2-656', 3, (b) => { const ps = [...b.html.matchAll(/data-b2-pic="([^"@]+)"/g)].map((m) => m[1]); b.html = b.html.replace(`data-b2-pic="${ps[2]}"`, `data-b2-pic="${ps[1]}"`); }, /twice on the page/);
    PP('PP27 two requests on top', 'G2-659', 1, (b) => { const ks = [...b.html.matchAll(/data-b2-item="b(\d)" data-b2-key="(\w+)"/g)]; const u = ks.find((m) => m[2] === 'unten'); b.html = b.html.replace(`data-b2-item="b${u[1]}" data-b2-key="unten"`, `data-b2-item="b${u[1]}" data-b2-key="oben"`); }, /not half on top|the gate says/);
    PP('PP28 a Stimme row asking a group the sentence does not decide', 'G2-658', 3, (b) => { const $ = cheerio.load(b.html, null, false); const it = $('[data-b2-item]').toArray().find((e) => $(e).find('[data-b2-group]').length === 1); $(it).find('[data-b2-group]').after('<div data-b2-group="t" data-b2-gkey="schnell"><div data-b2-opt="langsam" data-b2-right="0"></div><div data-b2-opt="schnell" data-b2-right="1"></div></div>'); b.html = $.html(); }, /asks .* the gate says/);
    // tell poisons: the pooled places, spoiled once
    const pick = (re) => Object.keys(tells).find((n) => re.test(n));
    const tFR = pick(/G2-660 L1/), tM = pick(/G2-656 L2/), tK = pick(/G2-663 L2/), tG = pick(/G2-658 L2/);
    if (tFR) { clean(`PT0 the tells of ${tFR}`, tellFaults(tFR, tells[tFR])); judge('PT1 the right option always first', tellFaults(tFR, Object.assign({}, tells[tFR], { firstRight: tells[tFR].firstRight.map(([i, n]) => [0, n]) })), /stands at place 1 of 3/); judge('PT2 the right option always the longest', tellFaults(tFR, Object.assign({}, tells[tFR], { lenRight: tells[tFR].lenRight.map(([x, n]) => [1, n]) })), /is the longest/);  judge('PT2b the right option always the only capital', tellFaults(tFR, Object.assign({}, tells[tFR], { capRight: tells[tFR].capRight.map(([x, n]) => [1, n]) })), /only one with its capital/);}
    if (tM) { clean(`PT3 the tells of ${tM}`, tellFaults(tM, tells[tM])); const m = JSON.parse(JSON.stringify(tells[tM].multiAt)); m[0] = m[0].map(() => '1'); judge('PT4 the first picture of a row always right', tellFaults(tM, Object.assign({}, tells[tM], { multiAt: m })), /picture 1 of a row is right/); }
    if (tK) { clean(`PT5 the tells of ${tK}`, tellFaults(tK, tells[tK])); const ks = JSON.parse(JSON.stringify(tells[tK].keysAt)); const p1 = Object.keys(ks).find((k) => /^f#/.test(k)); ks[p1] = ks[p1].map(() => '3'); judge('PT6 a task that always leads to shelf 3', tellFaults(tK, Object.assign({}, tells[tK], { keysAt: ks })), /holds 3 100 %/); }
    if (tG) { clean(`PT7 the tells of ${tG}`, tellFaults(tG, tells[tG])); judge('PT8 the right voice sign always first', tellFaults(tG, Object.assign({}, tells[tG], { groupFirst: tells[tG].groupFirst.map(([g, i, n]) => [g, 0, n]) })), /the right sign is number 1/); }
    const tC = pick(/G2-670 L2/);
    if (tC) { clean(`PT9 the checklist patterns of ${tC}`, tellFaults(tC, tells[tC])); judge('PT10 one checklist pattern on every copy', tellFaults(tC, Object.assign({}, tells[tC], { pattern: tells[tC].pattern.map(() => 'ja,ja,ja,nein') })), /only 1 answer patterns|on 100 %/); judge('PT11 one pattern on most copies', tellFaults(tC, Object.assign({}, tells[tC], { pattern: tells[tC].pattern.map((p, i) => (i % 4 ? 'nein,nein,nein,nein' : p)) })), /on [5-9]\d %/); }
    console.log(`poisons: ${killed}/${poisons} killed`);
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-f-de-2b');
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
            for (const x of fs.readdirSync(OUTD).filter((n) => n.startsWith(base))) try { fs.unlinkSync(path.join(OUTD, x)); } catch (e) {}
          }
          // the layout sweep: every distinct page of seeds 1..SWEEP in the rendered page, judged by the type's verify
          // (the extra pages are judged in the renders above; the sweep swaps the child's page)
          const seenS = new Set(); const faults = [];
          for (let s = 1; s <= SWEEP; s++) {
            const b = buildPage(t, lv, s); const h = crypto.createHash('sha1').update(b.html).digest('hex'); if (seenS.has(h)) continue; seenS.add(h);
            await swap(b.html);
            for (const x of await t.verify(page)) faults.push(`seed ${s}: ${x}`);
          }
          swept += seenS.size;
          ok(!faults.length, `${id} L${lv} layout sweep (${seenS.size} distinct): ${faults.slice(0, 4).join(' | ')}`);
        }
        process.stdout.write(id + ' ');
      }
      // render poisons: a page spoiled in the browser must fail its verify
      if (!NO_POISON) {
        let t, base;
        const set = async (id, lv, v) => { t = loadType(id); const strings = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de'); await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings, variant: v, page, outDir: OUTD, baseName: 'poison-' + id }); base = await page.evaluate(() => document.querySelector('main.ws-body').innerHTML); clean(`PR0 the clean ${id} L${lv} page`, await t.verify(page)); };
        const RP = async (name, fn, re) => { await swap(base); await page.evaluate(fn); judge(name, await t.verify(page), re); };
        await set('G2-656', 1, 1);
        await RP('PR1 a picture shrunk to 20 px', () => { const im = document.querySelector('[data-b2-opt] img'); im.style.width = '20px'; im.style.height = '20px'; }, /a picture 20 px wide/);
        await RP('PR2 the leaf pile shrunk', () => { const p = document.querySelector('[data-b2-leafpile]'); p.style.width = '40px'; p.style.height = '40px'; }, /leaf pile is too small/);
        await RP('PR3 an empty band', () => { const z = document.querySelector('[data-b2-zone="helped"]'); z.style.marginTop = '260px'; }, /empty band|stack|below the body|under the footer/);
        await RP('PR4 two right options in a row of one', () => { document.querySelectorAll('[data-b2-item="sleep"] [data-b2-opt]').forEach((o) => { o.dataset.b2Right = '1'; }); }, /sleep: not one right option/);
        await set('G2-658', 2, 1);
        await RP('PR5 a voice group with two right signs', () => { document.querySelectorAll('[data-b2-group] [data-b2-opt]').forEach((o) => { o.dataset.b2Right = '1'; }); }, /has not one right option/);
        await set('G2-655', 1, 1);
        // a talk bubble has a fixed size: a longer sentence must be reported, not clipped
        await RP('PR6 a sentence too long for its bubble', () => { const w = document.querySelector('.b2-bubble'); w.textContent += ' und dann noch ein ganz langer Nachsatz, der nicht mehr in die Sprechblase passt und immer weiter geht'; }, /does not fit its box/);
        await RP('PR7 a drawing out of its frame', () => { const s = document.querySelector('svg[data-lcs-prim="sk-art"]'); if (s) { const g = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); g.setAttribute('cx', '-40'); g.setAttribute('cy', '10'); g.setAttribute('r', '8'); s.appendChild(g); } }, /runs out of its frame/);
        await RP('PR8 a scene without its key', () => { document.querySelector('[data-b2-item]').dataset.b2Key = ''; }, /no key/);
        await set('G2-667', 2, 1);
        await RP('PR9 the teacher text below 15 px', () => { document.querySelector('[data-lcs-extra-page] [data-b2-teacher]').style.fontSize = '12px'; }, /below 15 px/);
        await RP('PR10 two cut-out cards on top of each other', () => { const c = document.querySelectorAll('[data-b2-card]'); c[1].style.position = 'relative'; c[1].style.left = `-${c[1].getBoundingClientRect().left - c[0].getBoundingClientRect().left}px`; }, /two cut-out cards overlap/);
        await RP('PR11 a cut-out page into its footer', () => { const c = document.querySelector('[data-b2-childpage="cards"]'); c.style.paddingTop = '900px'; }, /runs into its footer/);
        await set('G2-664', 1, 1);
        await RP('PR12 a one-line text out of its box', () => { const s = document.querySelector('[data-b2-label] .l2-head'); s.style.whiteSpace = 'nowrap'; s.textContent = 'Illustratorin und Illustrator und Zeichnerin'; }, /runs out of its box|collide|off the page|out of its card/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 60))) console.log('  ✗ ' + x);
  process.exit(fails.length ? 1 : 0);
})();
